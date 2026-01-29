import _ from 'lodash-es';
import UserHandler from './handler/user';
import DeviceHandler from './handler/device';
import Controller from '../controller';

import type { RawData } from 'ws';
import type { WebSocket } from '@fastify/websocket';
import type MqttService from '../../services/mqtt';
import type JobService from '../../services/jobs';

export interface Dependencies {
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
    dependencies: Dependencies
}

const genLog = (log: string) => `[WebSocketController] ${log}`;
const PING = 'ping';
const PONG = 'pong';
const LAST_HB = 'lastHb';
const ID = 'id';
const HB_TIMEOUT_MS = 60000;
const AUTH = 'auth';
const AUTH_TIMEOUT = 'authTimeout';
const NO_AUTH_ACTION_WHITE_LIST = [
    'user.connectionAuth'
];

class WebSocketController extends Controller {
    private dependencies: Dependencies;
    private socketsMap = new Map<string, WebSocket>;
    private handlerMap: AnyObject;
    private hbInterval: NodeJS.Timeout | null = null;

    constructor(dependencies: Dependencies) {
        super();
        this.dependencies = dependencies;
        this.handlerMap = {
            user: new UserHandler(),
            device: new DeviceHandler()
        };
    }

    load() {}
    unload() {
        [...this.socketsMap.keys()].forEach(id => this.deleteSocket(id));
        this.socketsMap.clear();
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
            action: `${request.action}Resp`,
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
    broadcast(data: SocketBroadcast) {
        for (const socket of this.socketsMap.values()) {
            this.socketSend(socket, data);
        }
    }

    private onMessage(socket: WebSocket, rawData: RawData) {
        try {
            const text = rawData.toString();
            if (text === PING) {
                _.set(socket, LAST_HB, Date.now());
                return this.socketSend(socket, PONG);
            }

            const request = JSON.parse(text) as SocketRequest;
            const isSocketAuthed = this.socketAuthed(socket);
            if (!isSocketAuthed && !NO_AUTH_ACTION_WHITE_LIST.includes(request.action)) {
                return this.responseFailed(socket, request, { error: 401 });
            }

            logger.info(genLog(`handle message: ${text}`));
            const { action, seq } = request || {};
            if (!action || !seq) {
                return this.responseFailed(socket, request, { error: 400, msg: '\'action\' or \'seq\' is required' });
            }
            const [moduleName = '', funName = ''] = action.split('.');
            const handler = this.handlerMap[moduleName];
            if (!handler || !handler[funName]) {
                logger.warn(genLog('can\'t find handler function'));
                return this.responseFailed(socket, request, { error: 402, msg: 'can not find handler function' });
            }
            const handlerParams: HandlerParams = {
                socket,
                request,
                responseOk: (data) => this.responseOk(socket, request, data),
                responseFailed: (data) => this.responseFailed(socket, request, data),
                broadcast: (data) => this.broadcast.bind(data),
                dependencies: this.dependencies
            };
            handler[funName](handlerParams);
        } catch (err) {
            logger.error(err, genLog('onMessage error happen'));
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
}

export default WebSocketController;
