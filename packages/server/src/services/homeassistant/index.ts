import _ from 'lodash-es';
import Service from '../service';
import Ws, { WS_EVENT_TYPE, WS_TYPE, type HAWsMsg } from './ws';
// import CoreApi from './coreApi';
// import SupervisorApi from './supervisorApi';

// class HomeAssistantServiceError extends Error {
//     constructor(...args: any[]) {
//         super(...args);
//     }
// }

interface HAEntity {
    area_id: string | null
    config_entry_id: string
    created_at: number
    device_id: string
    disabled_by: string | null
    entity_category: string | null
    entity_id: string
    has_entity_name: boolean
    hidden_by: string | null
    icon: string | null
    id: string
    labels: Array<string>
    modified_at: number
    name: string
    original_name: string
    platform: string
    unique_id: string
}

interface HADevice {
    area_id: string
    config_entries: Array<string>
    configuration_url: string | null
    created_at: number
    disabled_by: string | null
    entry_type: string
    hw_version: string
    id: string
    identifiers: Array<[string, any]>
    labels: Array<string>
    manufacturer: string
    model: string | null
    model_id: string | null
    modified_at: number
    name: string
    name_by_user: string | null
    serial_number: string
    sw_version: string
    via_device_id: Array<string>
}

const genLog = (log: string) => `[HomeAssistantService] ${log}`;

class HomeAssistantService extends Service {
    private ws = new Ws();
    // private coreApi: CoreApi;
    // private supervisorApi: SupervisorApi;
    private entityList: Array<HAEntity> = [];
    private deviceList: Array<HADevice> = [];

    async load() {
        this.ws.on('message', this.onWsMessage.bind(this));
        await this.ws.load();
        await Promise.allSettled([this.handleHADeviceUpdate(), this.handleHAEntityUpdate()]);
    }
    async unload() {
        await this.ws.unload();
        this.ws.off('message', this.onWsMessage.bind(this));
        this.entityList = [];
        this.deviceList = [];
    }

    getHADeviceList() {
        return _.clone(this.deviceList);
    }
    getHAEntityList() {
        return _.clone(this.entityList);
    }
    wsCallService() {
        return this.ws.request({
            type: 'call_service',
            domain: 'switch',
            service: 'turn_on',
            target: {
                entity_id: 'switch.10018dc44e_power'
            }
        });
    }
    wsGetEntityList() {
        return this.ws.request<Array<HAEntity>>({ type: WS_TYPE.CONFIG_ENTITY_REGISTRY_LIST });
    }
    wsGetDeviceList() {
        return this.ws.request<Array<HADevice>>({ type: WS_TYPE.CONFIG_DEVICE_REGISTRY_LIST });
    }

    private async handleHADeviceUpdate() {
        try {
            const resp = await this.wsGetDeviceList();
            if (resp.success) {
                this.deviceList = resp.result;
                return;
            }
            logger.warn(genLog(`handleHADeviceUpdate with resp: ${JSON.stringify(resp)}`));
        } catch (err) {
            logger.error(err, genLog('handleHADeviceUpdate error'));
        }
    }
    private async handleHAEntityUpdate() {
        try {
            const resp = await this.wsGetEntityList();
            if (resp.success) {
                this.entityList = resp.result;
                return;
            }
            logger.warn(genLog(`handleHADeviceUpdate with resp: ${JSON.stringify(resp)}`));
        } catch (err) {
            logger.error(err, genLog('handleHADeviceUpdate error'));
        }
    }
    private handleStateChanged() {

    }
    private onWsMessage(message: HAWsMsg) {
        const { type, event } = message || {};
        if (type === WS_TYPE.EVENT && event.event_type === WS_EVENT_TYPE.DEVICE_REGISTRY_UPDATED) {
            this.handleHADeviceUpdate();
        } else if (type === WS_TYPE.EVENT && event.event_type === WS_EVENT_TYPE.ENTITY_REGISTRY_UPDATED) {
            this.handleHAEntityUpdate();
        } else if (type === WS_TYPE.EVENT && event.event_type === WS_EVENT_TYPE.STATE_CHANGED) {
            this.handleStateChanged();
        }
    }
}

export default HomeAssistantService;
