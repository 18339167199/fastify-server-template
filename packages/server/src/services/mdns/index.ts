import _ from 'lodash-es';
import mdns, { MulticastDNS, type ResponsePacket } from 'multicast-dns';
import Service from '../service';
import { base64Decrypt } from '../../utils/encryption';
import { EventEmitter } from 'node:events';

export enum ELanType {
    /** 单通道 (single channel) */
    Plug = 'plug',
    /** 多通道 (multi-channel)*/
    Strip = 'strip',
    /** DualR3 */
    MultifunSwitch = 'multifun_switch',
    /** 温湿度开关 (Temperature and humidity switch)*/
    THPlug = 'th_plug',
    /** 功率检查插座 (Power check socket)*/
    EnhancedPlug = 'enhanced_plug',
    /** RF-Bridge */
    RF = 'rf',
    /** 风扇灯 (fan light)*/
    FanLight = 'fan_light',
    /** 灯球+灯泡 (Lamp ball + light bulb)*/
    Light = 'light',
}

export interface MDNSDevice {
    /** 设备 id (device id) */
    deviceId: string;
    /** 设备类型 (device type) */
    type: ELanType;
    /** 已加密的数据 (Encrypted data)*/
    encryptedData: string;
    /** 设备ip (device ip) */
    ip: string;
    /** 端口 (port)*/
    port: number;
    /** 目标地址 (target address)*/
    target: string;
    /** 加密时初始化向量的 Base64 值 (Base64 of initialization vector during encryption值)*/
    iv: string;
    /** 是否在线 (Is online)*/
    isOnline?: boolean;
    /** 子设备id，若为uiid128 堆叠式网关，则有这个子设备id */
    _subDeviceId?: string;
}

export interface MDNSCache {
    discoveryTimestamp: number
    device: MDNSDevice
}

export interface MDNSEncryptResponse {
    ptr: string;
    txt: {
        txtvers: number;
        id: string;
        type: ELanType;
        apivers: number;
        seq: number;
        encrypt: true;
        iv: string;
        data1?: string;
        data2?: string;
        data3?: string;
        data4?: string;
    };
    srv: {
        priority?: number;
        weight?: number;
        port: number;
        target: string;
    };
    a: string;
    aDomain: string;
}

class Mdns extends Service {
    private instance: MulticastDNS;
    private cacheDeviceList: Record<string, MDNSCache> = {};
    private event: EventEmitter;

    constructor() {
        super();
        this.event = new EventEmitter();
        this.instance = mdns();
        this.instance.on('response', this._onResponse.bind(this));
    }

    load() {
        this.queryEWeLinkTcp();
    }
    async unload() {
        return new Promise((resolve) => {
            this.event.removeAllListeners();
            this.instance.destroy(() => resolve(true));
        });
    }

    getCacheDeviceList() {
        return _.cloneDeep(this.cacheDeviceList);
    }
    queryEWeLinkTcp() {
        this.instance.query({
            questions: [
                {
                    name: '_ewelink._tcp.local',
                    type: 'PTR'
                }
            ]
        });
    }
    onResponse(callback: (response: MDNSDevice) => void) {
        this.event.addListener('response', callback);
    }
    offResponse(callback: (response: MDNSDevice) => void) {
        this.event.removeListener('response', callback);
    }

    private setCache(deviceId: string, device: MDNSDevice) {
        this.cacheDeviceList[deviceId] = { discoveryTimestamp: Date.now(), device };
    }
    private getCache(deviceId: string) {
        return this.cacheDeviceList[deviceId]?.device;
    }
    private parseResponseList(response: ResponsePacket) {
        const { answers, additionals } = response;
        if (!Array.isArray(answers)) {
            return null;
        }
        const responseDataList = [...answers, ...additionals];
        if (responseDataList.length === 0) {
            return null;
        }

        const reg = /eWeLink_/gi;
        const result = {} as MDNSEncryptResponse;
        for (const item of responseDataList) {
            switch (item.type) {
                case 'PTR':
                    if (reg.test(item.data)) result.ptr = item.data;
                    break;
                case 'A':
                    result.a = item.data;
                    result.aDomain = item.name;
                    break;
                case 'SRV':
                    result.srv = item.data;
                    break;
                case 'TXT': {
                    const txtArr = item.data.toString().split(/(?<!\{.*),(?!\}.*)/);
                    const txtData: Record<string, unknown> = {};
                    for (const str of txtArr) {
                        const [key, value] = str.split('=');
                        try {
                            txtData[key] = JSON.parse(value);
                        } catch {
                            txtData[key] = value;
                        }
                    }
                    result.txt = txtData as MDNSEncryptResponse['txt'];
                    break;
                }
            }
        }
        return result;
    }
    private updateDeviceDomain(data: MDNSEncryptResponse) {
        if (data.a && data.aDomain) {
            const deviceId = data.aDomain.split('.')[0].split('eWeLink_')[1];
            const cache = this.getCache(deviceId);
            if (cache) {
                cache.ip = data.a;
                this.setCache(deviceId, cache);
            }
        }
    }
    private buildParams(data: MDNSEncryptResponse): MDNSDevice | null {
        const { ptr, txt, a, srv } = data;
        const data1 = _.get(txt, 'data1', '');
        const data2 = _.get(txt, 'data2', '');
        const data3 = _.get(txt, 'data3', '');
        const data4 = _.get(txt, 'data4', '');
        const deviceId = ptr?.split('.')[0].split(/eWeLink_/gi)[1];
        try {
            if (!deviceId || !txt?.iv) {
                return null;
            }
            return {
                deviceId,
                _subDeviceId: txt?.id,
                type: txt?.type,
                encryptedData: `${data1}${data2}${data3}${data4}`,
                ip: a,
                port: srv?.port,
                target: srv?.target,
                iv: base64Decrypt(txt.iv),
            };
        } catch {
            return null;
        }
    }
    private _onResponse(response: ResponsePacket) {
        const parsed = this.parseResponseList(response);
        if (!parsed) {
            return;
        }

        this.updateDeviceDomain(parsed);
        const params = this.buildParams(parsed);
        if (!params) {
            return;
        }

        const { ip, target, deviceId } = params;
        const cache = this.getCache(deviceId);
        if (!ip && target) {
            if (!cache || cache.ip) {
                return;
            }
            this.instance.query({ questions: [{ name: target, type: 'A' }] });
        }
        if (!ip || !target) {
            return;
        }

        params.isOnline = true;
        if (cache && !ip) {
            params.ip = cache.ip;
        }
        this.event.emit('response', params);
        this.setCache(deviceId, params);
    }
}

export default Mdns;
