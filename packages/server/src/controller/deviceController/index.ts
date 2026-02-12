import Controller from '../controller';
// import ConverterCoolkit2CUBE from '../../lib/converter-coolkit-to-cube';
// import ConverterCUBE2HA from '../../lib/converter-cube-to-ha';

import type JobService from '../../services/jobs';
import type MqttService from '../../services/mqtt';
import type MdnsService from '../../services/mdns';
import type { MDNSDevice } from '../../services/mdns';
import type Coolkit from '../../services/coolkit';

interface Dependencies {
    mqttService: MqttService
    jobService: JobService
    mdnsService: MdnsService
    coolkit: Coolkit
}

interface MqttParams {
    topic: string
    payload: string
}

const genLog = (log: string) => `[DeviceController] ${log}`;

const mqttTopicParser = {
    HAOnline(topic: string) {
        return topic === 'homeassistant/status';
    },
    HAControlDevice(topic: string) {
        const topicComponent = topic.split('/');
        return topicComponent[0] === 'cube2ha' && topicComponent.includes('set');
    }
};

class DeviceController extends Controller {
    private dependencies: Dependencies;
    // private Cube2HA?: ConverterCUBE2HA;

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
    mqttControlDevice(params: MqttParams) {
        try {
            logger.info(genLog(`mqttControlDevice: ${JSON.stringify(params)}`));
            const { topic, payload } = params;
            const deviceId = topic.split('/').at(2);
            if (!deviceId) {
                logger.warn(genLog('mqttControlDevice have not deviceId'));
                return;
            }
            const controlPayload = JSON.parse(payload);
            console.log(controlPayload);
        } catch (err) {
            logger.error(err, genLog('mqttControlDevice error'));
        }
    }

    // private initCube2HA() {
    //     const deviceMap = this.dependencies.coolkit.getCoolkitDeviceMap();
    //     this.Cube2HA = new ConverterCUBE2HA();
    // }
    private onMqttMessage(params: MqttParams) {
        const { topic } = params;
        if (mqttTopicParser.HAControlDevice(topic)) {
            this.mqttControlDevice(params);
        }
    }
    private onMdnsResponse(response: MDNSDevice) {
        logger.debug(`[DeviceController] mdns ${JSON.stringify(response)}`);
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
