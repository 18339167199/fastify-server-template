import { CUBEToCoolkitOptions, CoolkitControlCommands } from '../../types/converter';
import { CapabilityBody } from '../../types/cube/capability';
import { CUBEState } from '../../types/cube/state';
import BaseDeviceOperate from '../BaseOperate';
export default class ZigbeeDeviceOperate extends BaseDeviceOperate {
    /**
     * zigbee 设备局域网控制不需要 path，通过 zigbee pro 网关进行控制
     * @param param CUBE 指令
     * @returns 控制指令数组
     */
    convertCUBEDataToCoolkitState({ state, capabilities, options }: {
        state?: CUBEState;
        capabilities?: CapabilityBody[];
        options?: CUBEToCoolkitOptions;
    }): CoolkitControlCommands;
}
//# sourceMappingURL=index.d.ts.map