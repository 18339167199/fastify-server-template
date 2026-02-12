import Controller from '../controller';

import type JobService from '../../services/jobs';
import type MqttService from '../../services/mqtt';
import type MdnsService from '../../services/mdns';
import type { MDNSDevice } from '../../services/mdns';

interface Dependencies {
    mqttService: MqttService
    jobService: JobService
    mdnsService: MdnsService
}

const genLog = (log: string) => `[DeviceController] ${log}`;

class DeviceController extends Controller {
    private dependencies: Dependencies;

    constructor(dependencies: Dependencies) {
        super();
        this.dependencies = dependencies;
    }

    load() {
        this.dependencies.mqttService.onMessage(this.onMqttMessage.bind(this));
        this.dependencies.mdnsService.onResponse(this.onMdnsResponse.bind(this));
        this.execMdnsJob(true);
    }
    unload() {
        this.execMdnsJob(false);
    }

    private onMqttMessage(params: { topic: string, payload: string }) {
        logger.info(genLog(`params: ${JSON.stringify(params)}`));
    }
    private onMdnsResponse(response: MDNSDevice) {
        logger.info(`[DeviceController] mdns ${JSON.stringify(response)}`);
    }
    private execMdnsJob(start: boolean) {
        const JOB_NAME = 'mdns-job';
        const { mdnsService, jobService } = this.dependencies;
        if (start) {
            this.dependencies.mdnsService.queryEWeLinkTcp();
            jobService.add(JOB_NAME, '0/30 * * * * ?', mdnsService.queryEWeLinkTcp.bind(mdnsService));
        } else {
            jobService.delete(JOB_NAME);
        }
    }
}

export default DeviceController;
