import _ from 'lodash-es';
import { WebSocket } from 'ws';
import config from '../../config';

export interface HAWsMsg {
    id: number
    type: typeof WS_TYPE[keyof typeof WS_TYPE]
    event: {
        event_type: typeof WS_EVENT_TYPE[keyof typeof WS_EVENT_TYPE]
        data: AnyObject
    }
}
export interface HAWsResponse<T = AnyObject> {
    id: number
    type: typeof WS_TYPE.RESULT
    success: boolean
    result: T
}
export type onMessageListener = (message: HAWsMsg) => void;


class HomeAssistantWsError extends Error {
    constructor(...args: Parameters<typeof Error>) {
        super(...args);
    }
}
const genLog = (log: string) => `[HomeAssistantWs] ${log}`;
const DO_NOT_RECONNECT = 4000;
export const WS_TYPE = {
    GET_CONFIG_ENTRIES: 'config_entries/get',
    CONFIG_DEVICE_REGISTRY_LIST: 'config/device_registry/list',
    CONFIG_ENTITY_REGISTRY_LIST: 'config/entity_registry/list',
    SUBSCRIBE_EVENTS: 'subscribe_events',
    GET_STATES: 'get_states',
    AUTH_REQUIRED: 'auth_required',
    AUTH_OK: 'auth_ok',
    AUTH_INVALID: 'auth_invalid',
    EVENT: 'event',
    RESULT: 'result',
    AUTH: 'auth',
    PING: 'ping',
    PONG: 'pong'
} as const;
export const WS_EVENT_TYPE = {
    DEVICE_REGISTRY_UPDATED: 'device_registry_updated',
    ENTITY_REGISTRY_UPDATED: 'entity_registry_updated',
    STATE_CHANGED: 'state_changed',
} as const;

class Ws {
    private messageId = 0;
    private _authed = false;
    private socket: WebSocket | null = null;
    private _reconnectDuration = 5000;
    private reconnectDuration = this._reconnectDuration;
    private reconnectDurationStep = this._reconnectDuration;
    private reconnectMaxDuration = 60000;
    private reconnectTimeout: NodeJS.Timeout | null = null;
    private hbInterval: NodeJS.Timeout | null = null;
    private pendingMessageTimeout = 30000;
    private pendingMessages: Map<number, {
        resolve: (value: HAWsResponse) => void,
        reject: (reason: HomeAssistantWsError) => void,
        timeout: NodeJS.Timeout
    }> = new Map();
    private listener: { message: Set<onMessageListener> } = {
        message: new Set()
    };

    get authed() {
        return this._authed;
    }
    get connected() {
        return this.socket?.readyState === WebSocket.OPEN;
    }

    async load() {
        return new Promise((resolve, reject) => {
            let end = false;
            const ended = (fn: CallableFunction, ...params: unknown[]) => {
                if (!end) {
                    end = true;
                    fn(...params);
                }
            };
            const { websocketApiURL, token } = config.homeassistant;
            if (!token) {
                return reject(new HomeAssistantWsError('can not find token'));
            }
            this.socket?.close?.();
            this.socket = new WebSocket(websocketApiURL);
            this.socket.on('open', () => {
                logger.info(genLog('socket open'));
                this._authed = false;
                this.reconnectDuration = this._reconnectDuration;
                this.closeReconnect();
                this.startHbInterval();
            });
            this.socket.on('error', (err) => {
                const wsError = new HomeAssistantWsError(err.message);
                ended(reject, wsError);
                logger.error(wsError, genLog('socket error happen'));
            });
            this.socket.on('close', (code) => {
                logger.warn(genLog(`socket close with code: ${code}`));
                this.endHbInterval();
                this._authed = false;
                if (code !== DO_NOT_RECONNECT) {
                    this.handleReconnect();
                }
            });
            this.socket.on('message', (raw) => {
                try {
                    const message = _.isString(raw) ? raw : raw.toString();
                    const json = JSON.parse(message);
                    switch (json.type) {
                        case WS_TYPE.PONG: { break; }
                        case WS_TYPE.AUTH_REQUIRED: {
                            logger.info(genLog('auth start'));
                            this.sendMsg({ type: WS_TYPE.AUTH, access_token: config.homeassistant.token });
                            break;
                        }
                        case WS_TYPE.AUTH_INVALID: {
                            logger.warn(genLog('auth invalid'));
                            break;
                        }
                        case WS_TYPE.AUTH_OK: {
                            logger.info(genLog('auth ok'));
                            this._authed = true;
                            this.subscribeWsEvent();
                            ended(resolve, this.socket);
                            break;
                        }
                        default:
                            logger.info(genLog(`onMessage: ${message}`));
                            this._onMessage(json);
                    }
                } catch (err) {
                    const error = new HomeAssistantWsError((err as Error).message);
                    ended(reject, error);
                    logger.error(error, genLog('onMessage error happen'));
                }
            });
        });
    }
    async unload() {
        try {
            Object.keys(this.listener).forEach((key) => this.off(key as (keyof typeof this.listener)));
            if (this.socket) {
                this.socket.close(DO_NOT_RECONNECT);
                this.socket = null;
            }
        } catch (err) {
            logger.error(new HomeAssistantWsError((err as Error).message), genLog('unload error happen'));
        }
    }
    async request<T = AnyObject>(params: { type: string } & AnyObject): Promise<HAWsResponse<T>> {
        return new Promise((resolve, reject) => {
            if (!this.connected) {
                this.handleReconnect();
                return reject(new HomeAssistantWsError('request ws not connect'));
            }
            if (!this.authed) {
                return reject(new HomeAssistantWsError('request ws not auth'));
            }
            const id = this.getMessageId();
            const timeout = setTimeout(() => {
                const pendingItem = this.pendingMessages.get(id);
                if (pendingItem) {
                    pendingItem.reject(new HomeAssistantWsError(`request id: ${id} timeout`));
                    this.pendingMessages.delete(id);
                }
            }, this.pendingMessageTimeout);
            // @ts-ignore
            this.pendingMessages.set(id, { resolve, reject, timeout });
            this.sendMsg({ ...params, id });
        });
    }
    on(key: keyof typeof this.listener, fn: onMessageListener | Array<onMessageListener>) {
        if (_.isArray(fn)) {
            fn.forEach(i => this.listener[key].add(i));
        } else {
            this.listener[key].add(fn);
        }
    }
    off(key: keyof typeof this.listener, fn?: onMessageListener) {
        if (fn) {
            this.listener[key].delete(fn);
        } else {
            this.listener[key].clear();
        }
    }

    private sendMsg(data: AnyObject | string) {
        try {
            if (this.socket && this.connected) {
                this.socket.send(_.isString(data) ? data : JSON.stringify(data));
                return true;
            }
            logger.warn(genLog('socket not connect or not auth'));
            return false;
        } catch (err) {
            logger.error(new HomeAssistantWsError((err as Error).message), genLog('sendMsg error happen'));
            return false;
        }
    }
    private getMessageId() {
        return ++this.messageId;
    }
    private subscribeWsEvent() {
        const events = [
            { type: WS_TYPE.SUBSCRIBE_EVENTS, event_type: WS_EVENT_TYPE.DEVICE_REGISTRY_UPDATED },
            { type: WS_TYPE.SUBSCRIBE_EVENTS, event_type: WS_EVENT_TYPE.ENTITY_REGISTRY_UPDATED },
            { type: WS_TYPE.SUBSCRIBE_EVENTS, event_type: WS_EVENT_TYPE.STATE_CHANGED }
        ];
        events.forEach(ev => this.request({ ...ev }));
    }
    private closeReconnect() {
        if (this.reconnectTimeout) {
            clearTimeout(this.reconnectTimeout);
            this.reconnectTimeout = null;
        }
    }
    private handleReconnect() {
        if (this.reconnectTimeout) {
            return;
        }
        logger.info(genLog(`handleReconnect connect after ${this.reconnectDuration}`));
        this.reconnectTimeout = setTimeout(async () => {
            try {
                await this.load();
            } catch {
                logger.warn(genLog('handleReconnect connect failed!'));
                this.reconnectDuration = Math.min(this.reconnectMaxDuration, this.reconnectDuration + this.reconnectDurationStep);
                this.closeReconnect();
                this.handleReconnect();
            }
        }, this.reconnectDuration);
    }
    private startHbInterval() {
        if (this.hbInterval) {
            return;
        }
        logger.info(genLog('start hbInterval'));
        this.hbInterval = setInterval(() => {
            if (this.socket) {
                this.sendMsg({ id: this.getMessageId(), type: WS_TYPE.PING });
            }
        }, 15000);
    }
    private endHbInterval() {
        if (this.hbInterval) {
            logger.info(genLog('end hbInterval'));
            clearInterval(this.hbInterval);
            this.hbInterval = null;
        }
    }
    private _onMessage(data: HAWsMsg | HAWsResponse) {
        if (data.type === WS_TYPE.RESULT && _.isNumber(data.id) && this.pendingMessages.has(data.id)) {
            const { resolve, timeout } = this.pendingMessages.get(data.id)!;
            clearTimeout(timeout);
            resolve(data as HAWsResponse);
            this.pendingMessages.delete(data.id);
        } else {
            [...this.listener.message.values()].forEach(fn => fn(data as HAWsMsg));
        }
    }
}

export default Ws;
