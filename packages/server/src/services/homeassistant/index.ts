import Service from '../service';
import Ws, { WS_TYPE, type HAWsMsg } from './ws';
// import CoreApi from './coreApi';
// import SupervisorApi from './supervisorApi';

// class HomeAssistantServiceError extends Error {
//     constructor(...args: any[]) {
//         super(...args);
//     }
// }

const genLog = (log: string) => `[HomeAssistantService] ${log}`;

class HomeAssistantService extends Service {
    private ws: Ws;
    // private coreApi: CoreApi;
    // private supervisorApi: SupervisorApi;

    constructor() {
        super();
        this.ws = new Ws();
        // this.coreApi = new CoreApi();
        // this.supervisorApi = new SupervisorApi();
    }

    async load() {
        await this.ws.load();
        this.ws.on('message', this.onWsMessage.bind(this));
    }
    async unload() {
        await this.ws.unload();
        this.ws.off('message', this.onWsMessage.bind(this));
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
        return this.ws.request<Array<any>>({ type: WS_TYPE.CONFIG_ENTITY_REGISTRY_LIST });
    }

    private onWsMessage(message: HAWsMsg) {
        logger.info(genLog(` ===============> message: ${JSON.stringify(message)}`));
    }
}

export default HomeAssistantService;
