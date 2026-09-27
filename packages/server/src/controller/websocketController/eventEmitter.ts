import EventEmitter from 'events';

export enum WsAction {
    SyncDevice = 'yncDevice'
}

export const eventEmitter = new EventEmitter();