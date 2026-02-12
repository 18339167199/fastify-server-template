import { EventEmitter } from 'node:events';
import CoolkitWs from '../../lib/coolkit-ws';
import type { IReconnectEvent } from '../../lib/coolkit-ws/src/ts/interfaces';
import type { CoolkitRegion } from '../../types';

export interface WsMessageEvent {
    data: any
    type: string
    target: WebSocket
}
export type WsReconnectEvent = IReconnectEvent;

const MESSAGE_EVENT = 'message';
const RECONNECT_EVENT = 'reconnect';
const genLog = (log: string) => `[CoolkitWs] ${log}`;

class CoolkitWebsocket {
    private appId: string;
    private CoolkitWs: typeof CoolkitWs;
    private eventEmitter: EventEmitter;

    constructor(params: { appId: string }) {
        this.appId = params.appId;
        this.CoolkitWs = CoolkitWs;
        this.eventEmitter = new EventEmitter();
    }

    async init(params: {
        region: CoolkitRegion
        at: string
        apikey: string
    }) {
        if (this.CoolkitWs.isWsConnected()) {
            return { error: 0 };
        }
        const resp = await this.CoolkitWs.init({
            userAgent: 'pc_ewelink',
            appid: this.appId,
            ...params,
            maxRetry: 5,
            maxRetryInterval: 600,
        });
        // @ts-ignore
        this.CoolkitWs.on('message', this.handleMessage.bind(this));
        this.CoolkitWs.on('reconnect', this.handleReconnect.bind(this));
        return resp;
    }
    close() {
        this.eventEmitter.removeAllListeners();
        this.CoolkitWs.close();
    }
    async updateThing(data: {
        deviceid: string
        ownerApikey: string
        params: AnyObject
    }) {
        if (this.CoolkitWs.isWsConnected()) {
            logger.warn(genLog('updateThing ws not connected'));
            return {
                error: -1,
            };
        }
        logger.info(genLog(`updateThing: ${JSON.stringify(data)}`));
        return await this.CoolkitWs.updateThing(data);
    }
    onMessage(callback: (ev: WsMessageEvent) => void) {
        this.eventEmitter.addListener(MESSAGE_EVENT, callback);
    }
    offMessage(callback: (ev: WsMessageEvent) => void) {
        this.eventEmitter.removeListener(MESSAGE_EVENT, callback);
    }
    onReconnect(callback: (ev: WsReconnectEvent) => void) {
        this.eventEmitter.addListener(RECONNECT_EVENT, callback);
    }
    offReconnect(callback: (ev: WsReconnectEvent) => void) {
        this.eventEmitter.removeListener(RECONNECT_EVENT, callback);
    }

    private handleMessage(ev: WsMessageEvent) {
        const { data } = ev || {};
        if (data === 'pong') {
            return;
        }
        this.eventEmitter.emit(MESSAGE_EVENT, ev);
    }
    private handleReconnect(ev: WsReconnectEvent) {
        this.eventEmitter.emit(RECONNECT_EVENT, ev);
    }
}

export default CoolkitWebsocket;
