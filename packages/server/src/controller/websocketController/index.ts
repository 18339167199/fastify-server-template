import _ from 'lodash-es';
import Controller from '../controller';
import routes from './routes';

import type { RawData } from 'ws';
import type { WebSocket } from '@fastify/websocket';
import type MqttService from '../../services/mqtt';
import type JobService from '../../services/jobs';

export interface Deps {
    mqttService: MqttService
    jobService: JobService
}
export interface SocketRequest<T = AnyObject> {
    action: string
    seq: string
    data?: T
}
export interface SocketResponse extends SocketRequest {
    error: number
    msg?: string
}
export interface SocketBroadcast {
    action: string
    data?: AnyObject
}
export interface HandlerParams<T = AnyObject> {
    socket: WebSocket
    request: SocketRequest<T>,
    responseOk: (params?: Parameters<InstanceType<typeof WebSocketController>['responseOk']>[2]) => void
    responseFailed: (params: Parameters<InstanceType<typeof WebSocketController>['responseFailed']>[2]) => void
    broadcast: InstanceType<typeof WebSocketController>['broadcast']
    deps: Deps
}

export interface RouteCtx {
    server: WebSocketController
    deps: Deps
}

type RouteHandlerReturn = Omit<SocketResponse, 'action' | 'seq'>;

export interface Route {
    auth?: boolean
    handler: (
        (() => RouteHandlerReturn) |
        ((socket: WebSocket) => RouteHandlerReturn) |
        ((socket: WebSocket, ctx: RouteCtx) => RouteHandlerReturn)
    )
}

const genLog = (log: string) => `[WebSocketController] ${log}`;
const PING = 'ping';
const PONG = 'pong';
const LAST_HB = 'lastHb';
const ID = 'id';
const HB_TIMEOUT_MS = 60000;
const AUTH = 'auth';
const AUTH_TIMEOUT = 'authTimeout';

class WebSocketController extends Controller {
    private deps: Deps;
    private socketsMap = new Map<string, WebSocket>;
    private hbInterval: NodeJS.Timeout | null = null;
    private ctx;
    private routes = new Map<string, Route>;

    constructor(deps: Deps) {
        super();
        this.deps = deps;
        this.ctx = {
            server: this,
            deps: this.deps
        };
    }

    load() {
        this.loadRoutes(routes);
    }
    unload() {
        try {
            [...this.socketsMap.keys()].forEach(id => this.deleteSocket(id));
            this.socketsMap.clear();
        } catch (err) {
            logger.error(err, genLog('unload error'));
        }
    }

    hasSocketId(id: string) {
        return this.socketsMap.has(id);
    }
    handleSocketConnect(id: string, socket: WebSocket) {
        _.set(socket, ID, id);
        _.set(socket, LAST_HB, Date.now());
        _.set(socket, AUTH_TIMEOUT, setTimeout(() => this.deleteSocket(id), HB_TIMEOUT_MS));
        socket.on('error', (err) => logger.error(err, genLog('socket error happen')));
        socket.on('close', () => this.deleteSocket(id));
        socket.on('message', (rawData) => this.onMessage(socket, rawData));
        this.addSocket(id, socket);
    }
    socketSend(socket: WebSocket, data: string | AnyObject) {
        const _data = _.isString(data) ? data : JSON.stringify(data);
        socket.send(_data);
    }
    responseOk(socket: WebSocket, request: SocketRequest, response?: Pick<SocketResponse, 'data' | 'msg'>) {
        this.socketSend(socket, {
            error: 0,
            seq: request.seq,
            action: `${request.action}Rsp`,
            data: response?.data,
            msg: response?.msg
        });
    }
    responseFailed(socket: WebSocket, request: SocketRequest, response: Pick<SocketResponse, 'error' | 'data' | 'msg'>) {
        const data = {
            error: response.error,
            seq: request.seq,
            action: `${request.action}Resp`,
            data: response.data,
            msg: response?.msg
        };
        logger.warn(genLog(`responseFailed, data: ${JSON.stringify(data)}`));
        this.socketSend(socket, data);
    }
    broadcast(data: SocketBroadcast, filterFn?: (socket: WebSocket) => boolean) {
        const values = [...this.socketsMap.values()];
        const socketList = filterFn ? values.filter(socket => filterFn(socket)) : values;
        if (socketList.length > 0) {
            socketList.forEach(socket => {
                try {
                    this.socketSend(socket, data);
                } catch (err) {
                    logger.error(err, genLog(`broadcast to ${_.get(socket, ID)} error`));
                }
            });
        }
    }
    broadcastToAuthedSocket(data: SocketBroadcast) {
        return this.broadcast(data, (socket) => this.socketAuthed(socket));
    }

    private async onMessage(socket: WebSocket, rawData: RawData) {
        let requestBody: SocketRequest | null = null;
        try {
            const text = rawData.toString();
            if (text === PING) {
                _.set(socket, LAST_HB, Date.now());
                return this.socketSend(socket, PONG);
            }

            requestBody = JSON.parse(text) as SocketRequest;
            logger.info(genLog(`handle message: ${text}`));

            const { action, seq } = requestBody || {};
            if (!action || !seq) {
                return this.responseFailed(socket, requestBody, { error: 400, msg: 'action or seq is required' });
            }

            const route = this.routes.get(action);
            if (!route) {
                return this.responseFailed(socket, requestBody, { error: 404, msg: 'action not found' });
            }

            const needAuth = route.auth || true;
            if (needAuth && !this.socketAuthed(socket)) {
                return this.responseFailed(socket, requestBody, { error: 401, msg: 'unauthorized' });
            }

            const handler = route.handler;
            if (typeof handler !== 'function') {
                logger.warn(genLog(`action: ${action}, can't find handler function`));
                return this.responseFailed(socket, requestBody, { error: 402, msg: 'can not find handler function' });
            }

            const data = await handler(socket, this.ctx);
            if (data.error === 0) {
                this.responseOk(socket, requestBody, data);
            } else {
                this.responseFailed(socket, requestBody, data);
            }
        } catch (err) {
            logger.error(err, genLog('onMessage error happen'));
            if (!requestBody) {
                logger.warn(genLog(`parse rawData error, rawData: ${rawData.toString()}`));
                return this.socketSend(socket, {
                    error: 500,
                    seq: `${Date.now()}`,
                    msg: `parse message error, rawData ${rawData.toString()}`
                });
            }
            this.responseFailed(socket, requestBody, { error: 500, msg: _.get(err, 'message', 'unknown') });
        }
    }
    private startHbInterval() {
        if (this.hbInterval) {
            return;
        }
        logger.info(genLog('start hbInterval'));
        this.hbInterval = setInterval(() => {
            const now = Date.now();
            const hbTimeoutIdList: Array<string> = [];
            [...this.socketsMap.entries()].forEach(([id, socket]) => {
                const lastHb = _.get(socket, LAST_HB, 0) as number;
                const diff = now - lastHb;
                if (diff > HB_TIMEOUT_MS * 1.5) {
                    logger.info(genLog(`socket hb timeout, diff: ${diff}`));
                    hbTimeoutIdList.push(id);
                }
            }, HB_TIMEOUT_MS);
            hbTimeoutIdList.forEach(id => this.deleteSocket(id));
        }, HB_TIMEOUT_MS);
    }
    private endHbInterval() {
        if (this.hbInterval) {
            logger.info(genLog('end hbInterval'));
            clearInterval(this.hbInterval);
            this.hbInterval = null;
        }
    }
    private addSocket(id: string, socket: WebSocket) {
        this.socketsMap.set(id.toString(), socket);
        if (!this.hbInterval) {
            this.startHbInterval();
        }
    }
    private deleteSocket(id: string) {
        const socket = this.socketsMap.get(id);
        if (socket) {
            socket.close();
            this.socketsMap.delete(id);
        }
        if (this.socketsMap.size === 0) {
            this.endHbInterval();
        }
    }
    private socketAuthed(socketOrId: string | WebSocket) {
        const socket = _.isString(socketOrId) ? this.socketsMap.get(socketOrId) : socketOrId;
        return socket ? _.get(socket, AUTH) === true : false;
    }
    private loadRoutes(routesMap: Record<string, Record<string, Route | Route['handler']>>) {
        this.routes.clear();
        Object.entries(routesMap).forEach(entry => {
            const [namespace, routeObject] = entry;
            const routeObjectEntries = Object.entries(routeObject);
            routeObjectEntries.forEach(([key, route]) => {
                const action = `${namespace}.${key}`;
                if (typeof route === 'function') {
                    this.routes.set(action, { auth: true, handler: route });
                } else {
                    this.routes.set(action, route);
                }
            });
        });
    }
}

export default WebSocketController;
