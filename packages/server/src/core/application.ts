import HomeAssistantService from '../services/homeassistant';
import MqttService from '../services/mqtt';
import JobService from '../services/jobs';
import MdnsService from '../services/mdns';
import WebSocketController from '../controller/websocketController';
import DeviceController from '../controller/deviceController';
import type Service from '../services/service';
import type Controller from '../controller/controller';
import Coolkit from '../services/coolkit';

const genLog = (log: string) => `[Application] ${log}`;

class Application {
    /** services */
    public readonly mqttService: MqttService;
    public readonly homeassistantService: HomeAssistantService;
    public readonly jobService: JobService;
    public readonly mdnsService: MdnsService;
    public readonly coolkit: Coolkit;
    /** controller */
    public readonly websocketController: WebSocketController;
    public readonly deviceController: DeviceController;

    private serviceLoadSeq: Service[] = [];
    private controllerLoadSeq: Controller[] = [];

    constructor() {
        ['uncaughtException', 'unhandledRejection'].forEach(event => {
            process.on(event, (err) => logger.error(err, '[process] unhandledError'));
        });
        ['SIGINT', 'SIGTERM'].forEach(event => {
            process.on(event, this.unload.bind(this));
        });

        const jobService = new JobService();
        const mqttService = new MqttService();
        const homeassistantService = new HomeAssistantService();
        const mdnsService = new MdnsService();
        const coolkit = new Coolkit();
        this.jobService = jobService;
        this.mqttService = mqttService;
        this.homeassistantService = homeassistantService;
        this.mdnsService = mdnsService;
        this.coolkit = coolkit;
        this.serviceLoadSeq = [jobService, coolkit, mdnsService, mqttService, homeassistantService];

        const websocketController = new WebSocketController({
            mqttService,
            jobService
        });
        const deviceController = new DeviceController({
            mqttService,
            jobService,
            mdnsService,
            coolkit
        });
        this.websocketController = websocketController;
        this.deviceController = deviceController;
        this.controllerLoadSeq = [websocketController, deviceController];
    }

    /**
     * 按一定的顺序加载每个 service
     */
    async load() {
        for (const service of this.serviceLoadSeq) {
            await this.loadService(service);
        }
        for (const controller of this.controllerLoadSeq) {
            await this.loadController(controller);
        }
        logger.info(genLog('load done'));
    }
    /**
     * 按和 load 相反的顺序卸载每个 service
     */
    async unload() {
        for (const controller of this.controllerLoadSeq.reverse()) {
            await this.unloadController(controller);
        }
        for (const service of this.serviceLoadSeq.reverse()) {
            await this.unloadService(service);
        }
    }


    private async loadController(controller: Controller) {
        try {
            await controller.load();
        } catch (err) {
            logger.error(err, genLog(`${controller.constructor.name} load error`));
        }
    }
    private async unloadController(controller: Controller) {
        try {
            await controller.unload();
        } catch (err) {
            logger.error(err, genLog(`${controller.constructor.name} load error`));
        }
    }
    private async loadService(service: Service) {
        try {
            await service.load();
        } catch (err) {
            logger.error(err, genLog(`${service.constructor.name} load error`));
        }
    }
    private async unloadService(service: Service) {
        try {
            await service.unload();
        } catch (err) {
            logger.error(err, genLog(`${service.constructor.name} load error`));
        }
    }
}

export default Application;
