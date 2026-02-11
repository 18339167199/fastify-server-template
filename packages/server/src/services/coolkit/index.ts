import _ from 'lodash-es';
import Service from '../service';
import CoolkitCloud from './coolkitCloud';
import CoolkitWebsocket from './coolkitWebsocket';
import config from '../../config';
import type { DeviceListItemD } from '../../lib/coolkit-api/dist/api/device';
import type { WsMessageEvent, WsReconnectEvent } from './coolkitWebsocket';

class CoolkitDevice {
    readonly device: DeviceListItemD;
    constructor(device: DeviceListItemD) {
        this.device = device;
    }
    get uiid(): number {
        return _.get(this.device, ['itemData', 'extra', 'uiid']);
    }
    get deviceId(): string {
        return _.get(this.device, ['itemData', 'deviceid']);
    }
    get params(): AnyObject {
        return _.get(this.device, ['itemData', 'params']);
    }
}

class Coolkit extends Service {
    private readonly coolkitCloud: CoolkitCloud;
    private readonly coolkitWebsocket: CoolkitWebsocket;
    private coolkitDeviceMap: Record<string, CoolkitDevice>;

    constructor() {
        super();
        const { appId, appSecret } = config.coolkit;
        this.coolkitCloud = new CoolkitCloud({ appId, appSecret });
        this.coolkitWebsocket = new CoolkitWebsocket({ appId });
        this.coolkitDeviceMap = {};
    }

    async load() {
        if (this.coolkitCloud.logged()) {
            await this.coolkitCloud.refreshAt();
            const { at, region, user: { apikey } } = this.coolkitCloud.getCoolkitApiInfo()!;
            await Promise.allSettled([
                this.fetchAndStoreDeviceMap(),
                this.coolkitWebsocket.init({ at, region, apikey })
            ]);
        }
        this.coolkitWebsocket.onMessage(this.onMessage.bind(this));
        this.coolkitWebsocket.onReconnect(this.onReconnect.bind(this));
    }
    async unload() {
        this.coolkitWebsocket.close();
    }
    async fetchAndStoreDeviceMap() {
        const { error, data } = await this.coolkitCloud.getDeviceList();
        if (error !== 0 || !data) {
            return;
        }
        for (const device of data) {
            this.coolkitDeviceMap[device.itemData.deviceid] = new CoolkitDevice(device);
        }
        return this.coolkitDeviceMap;
    }

    private onMessage(ev: WsMessageEvent) {
        logger.info(ev);
    }
    private onReconnect(ev: WsReconnectEvent) {
        logger.info(ev);
    }
}

export default Coolkit;
