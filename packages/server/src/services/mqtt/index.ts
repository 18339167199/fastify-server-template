import mqtt from 'mqtt';
import _ from 'lodash-es';
import config from '../../config';
import Service from '../service';
import type { MqttClient, IClientSubscribeOptions, IClientPublishOptions } from 'mqtt';
import EventEmitter from 'node:events';

type MessageCallback = (params: { topic: string, payload: string }) => void;

const genLog = (log: string) => `[MQTT] ${log}`;

class MqttError extends Error {
    constructor(...args: any[]) {
        super(...args);
    }
}

const SUBSCRIBE_TOPICS: Array<string | { topic: string, options?: IClientSubscribeOptions }> = [
    'homeassistant/status',
    { topic: 'cube2ha/#', options: { qos: 1 } },
];

const MESSAGE_EVENT = 'message';

class MqttService extends Service {
    private instance: MqttClient | null = null;
    private TIMEOUT = 60000;
    private lastSeq: number = -1;
    private eventEmitter: EventEmitter = new EventEmitter();

    load() {
        return new Promise((resolve, reject) => {
            const { brokerURL, hostClientId, username, password } = config.mqtt;
            this.instance = mqtt.connect(brokerURL, {
                clientId: hostClientId,
                username,
                password,
                clean: true,
                keepalive: this.TIMEOUT / 1000,
                protocolId: 'MQTT',
                protocolVersion: 5,
                reconnectPeriod: 2500,
                connectTimeout: 10000,
                properties: {
                    sessionExpiryInterval: 0
                }
            });
            this.instance.once('error', (err) => {
                reject(err);
            });
            this.instance.once('connect', () => {
                resolve(this.instance);
                this.handleConnect();
            });
        });
    }
    unload() {
        return new Promise((resolve, reject) => {
            if (this.instance) {
                return this.instance.end(true, (err) => {
                    if (err) {
                        logger.error(err, genLog('end error'));
                        reject(err);
                    } else {
                        resolve(true);
                    }
                });
            }
            resolve(true);
        });
    }

    genSeq() {
        const now = Date.now();
        const seq = now === this.lastSeq ? now + 1 : now;
        this.lastSeq = seq;
        return seq.toString();
    }
    subscribe(topic: string, options?: IClientSubscribeOptions) {
        return new Promise((resolve, reject) => {
            if (!this.instance) {
                return reject(new MqttError('subscribe, instance not found'));
            }
            if (!this.connected) {
                return reject(new MqttError('subscribe, not connect'));
            }
            const timeout = setTimeout(() => reject(new MqttError('subscribe timeout')), this.TIMEOUT);
            this.instance.subscribe(topic, options, (err) => {
                clearTimeout(timeout);
                if (err) {
                    reject(new MqttError(err));
                } else {
                    resolve(true);
                }
            });
        });
    }
    unsubscribe(topic: string | string[]) {
        return new Promise((resolve, reject) => {
            if (!this.instance) {
                return reject(new MqttError('unsubscribe, instance not found'));
            }
            if (!this.connected) {
                return reject(new MqttError('unsubscribe, not connect'));
            }
            const timeout = setTimeout(() => reject(new MqttError('unsubscribe timeout')), this.TIMEOUT);
            this.instance.unsubscribe(topic, (err) => {
                clearTimeout(timeout);
                if (err) {
                    reject(new MqttError(err));
                } else {
                    resolve(true);
                }
            });
        });
    }
    publish(topic: string, payload: string | object, options?: IClientPublishOptions) {
        return new Promise((resolve, reject) => {
            if (!this.instance) {
                return reject(new MqttError('publish, instance not found'));
            }
            if (!this.connected) {
                return reject(new MqttError('publish, not connect'));
            }
            const _payload = _.isString(payload) ? payload : JSON.stringify(payload);
            const _options: mqtt.IClientPublishOptions = _.merge(
                {
                    qos: 0,
                    retain: false,
                    properties: {
                        userProperties: {
                            reqClientId: config.mqtt.hostClientId,
                            reqSequence: this.genSeq(),
                        },
                    },
                },
                options ?? {}
            );
            const timeout = setTimeout(() => reject(new MqttError('publish timeout')), this.TIMEOUT);
            this.instance.publish(topic, _payload, _options, (err) => {
                clearTimeout(timeout);
                if (err) {
                    reject(new MqttError(err));
                } else {
                    resolve(true);
                }
            });
        });
    }
    connected() {
        return this.instance?.connected ?? false;
    }
    onMessage(callback: MessageCallback) {
        this.eventEmitter.addListener('MESSAGE_EVENT', callback);
    }
    offMessage(callback: MessageCallback) {
        this.eventEmitter.addListener(MESSAGE_EVENT, callback);
    }

    private handleConnect() {
        if (this.instance) {
            this.onConnect();
            this.instance.on('error', (err) => { logger.error(err); });
            this.instance.on('disconnect', () => { logger.warn(genLog('disconnect')); });
            this.instance.on('connect', this.onConnect.bind(this));
            this.instance.on('message', this.handleMessage.bind(this));
            SUBSCRIBE_TOPICS.forEach(topic => {
                if (_.isString(topic)) {
                    this.subscribe(topic);
                } else {
                    this.subscribe(topic.topic, topic.options);
                }
            });
        }
    }
    private onConnect() {
        logger.info(genLog('connect'));
    }
    private handleMessage(topic: string, _payload: Buffer<ArrayBufferLike>) {
        const payload = _payload.toString();
        logger.info(genLog(`onMessage, topic: ${topic}; payload: ${payload}`));
    }
}

export default MqttService;
