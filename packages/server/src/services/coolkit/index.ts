import path from 'node:path';
import fs from 'node:fs';
import _ from 'lodash-es';
import Service from '../service';
import CoolkitCloud from './coolkitCloud';
import CoolkitWebsocket from './coolkitWebsocket';
import config from '../../config';
import type { DeviceListItemD } from '../../lib/coolkit-api/dist/api/device';
import type { WsMessageEvent, WsReconnectEvent } from './coolkitWebsocket';

const genLog = (log: string) => `[Coolkit] ${log}`;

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
    private storePath: string;

    constructor() {
        super();
        const { appId, appSecret } = config.coolkit;
        this.coolkitCloud = new CoolkitCloud({ appId, appSecret });
        this.coolkitWebsocket = new CoolkitWebsocket({ appId });
        this.coolkitDeviceMap = {};
        this.storePath = path.resolve('../../.data/coolkit.json');
    }

    async load() {
        if (fs.existsSync(this.storePath)) {
            this.reStore();
            logger.info(genLog(`reStore result: ${JSON.stringify(this.coolkitCloud.getCoolkitApiInfo())}`));
            this.coolkitCloud.init();
        } else {
            this.store();
        }

        if (this.coolkitCloud.logged()) {
            //  await this.coolkitCloud.refreshAt();
            const { at, region, user: { apikey } } = this.coolkitCloud.getCoolkitApiInfo()!;
            await Promise.allSettled([
                this.fetchAndStoreDeviceMap(),
                this.coolkitWebsocket.init({ at, region, apikey })
            ]);
        }

        this.coolkitWebsocket.onMessage(this.onMessage.bind(this));
        this.coolkitWebsocket.onReconnect(this.onReconnect.bind(this));

        logger.info(genLog(`deviceList: ${JSON.stringify(Object.keys(this.coolkitDeviceMap))}`));
    }
    async unload() {
        this.coolkitWebsocket.close();
    }
    async login(params: Parameters<typeof this.coolkitCloud.login>[0]) {
        const resp = await this.coolkitCloud.login(params);
        if (resp.error === 0) {
            this.store();
        }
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
    async getCoolkitDeviceMap() {
        return this.coolkitDeviceMap;
    }

    private store() {
        try {
            const dir = path.dirname(this.storePath);
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir, { recursive: true });
            }
            const writeData = JSON.stringify(this.coolkitCloud.getCoolkitApiInfo() ?? {}, null, 4);
            logger.info(`writeData: ${JSON.stringify(writeData)}`);
            fs.writeFileSync(this.storePath, writeData, 'utf-8');
        } catch (err) {
            logger.error(err, genLog('store error'));
        }
    }
    private reStore() {
        try {
            const storeInfo = fs.readFileSync(this.storePath, 'utf-8');
            const data = JSON.parse(storeInfo);
            this.coolkitCloud.setCoolkitApiInfo(data);
        } catch (err) {
            logger.error(err, genLog('reStore error'));
        }
    }
    private onMessage(ev: WsMessageEvent) {
        const { data } = ev;
        logger.info(genLog(`ws message ${data}`));
    }
    private onReconnect(ev: WsReconnectEvent) {
        logger.info(ev);
    }
}

export default Coolkit;
