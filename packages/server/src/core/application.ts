import fs from 'node:fs';
import WebSocketController from '../controller/websocketController';
import HomeAssistantService from '../services/homeassistant';
import MqttService from '../services/mqtt';
import JobService from '../services/jobs';
import path from 'node:path';

const genLog = (log: string) => `[Application] ${log}`;

class Application {
    /** services */
    private readonly mqttService: MqttService;
    private readonly homeassistantService: HomeAssistantService;
    private readonly jobService: JobService;
    /** controller */
    public readonly websocketController: WebSocketController;

    constructor() {
        ['uncaughtException', 'unhandledRejection'].forEach(event => {
            process.on(event, (err) => logger.error(err, '[process] unhandledError'));
        });
        ['SIGINT', 'SIGTERM'].forEach(event => {
            process.on(event, this.unload.bind(this));
        });

        this.jobService = new JobService();
        this.mqttService = new MqttService();
        this.homeassistantService = new HomeAssistantService();
        this.websocketController = new WebSocketController({
            mqttService: this.mqttService,
            jobService: this.jobService
        });
    }

    /**
     * 按一定的顺序加载每个 service
     */
    async load() {
        try {
            await this.jobService.load();
        } catch (err) {
            logger.error(err, genLog('load jobs error'));
        }

        try {
            await this.mqttService.load();
        } catch (err) {
            logger.error(err, genLog('load mqttService error'));
        }

        try {
            await this.homeassistantService.load();
        } catch (err) {
            logger.error(err, genLog('load homeassistantService error'));
        }

        const resp = await this.homeassistantService.wsGetEntityList();
        if (resp.success) {
            const entityList = resp.result;
            const sonoffEntityList = entityList.filter(item => item.entity_id.includes('sonoff'));
            await fs.promises.writeFile(path.resolve('../../entityList.json'), JSON.stringify(sonoffEntityList, null, 4), 'utf-8');
        }
    }
    /**
     * 按和 load 相反的顺序卸载每个 service
     */
    async unload() {
        try {
            await this.homeassistantService.unload();
        } catch (err) {
            logger.error(err, genLog('unload homeassistantService error'));
        }

        try {
            await this.mqttService.unload();
        } catch (err) {
            logger.error(err, genLog('unload mqttService error'));
        }

        try {
            this.jobService.unload();
        } catch (err) {
            logger.error(err, genLog('unload jobService error'));
        }
    }
}

export default Application;
