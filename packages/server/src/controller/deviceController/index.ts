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

class DeviceController extends Controller {
    private dependencies: Dependencies;
    private MDNS_JOB_NAME = 'mdns-job';

    constructor(dependencies: Dependencies) {
        super();
        this.dependencies = dependencies;
    }

    load() {
        const { jobService, mdnsService } = this.dependencies;
        jobService.add(this.MDNS_JOB_NAME, '0/30 * * * * ?', mdnsService.queryEWeLinkTcp.bind(mdnsService));
        mdnsService.onResponse(this.onMdnsResponse.bind(this));
    }
    unload() {
        this.dependencies.jobService.delete(this.MDNS_JOB_NAME);
    }

    private onMdnsResponse(response: MDNSDevice) {
        logger.info(`[DeviceController] mdns ${JSON.stringify(response)}`);
    }
}

export default DeviceController;
