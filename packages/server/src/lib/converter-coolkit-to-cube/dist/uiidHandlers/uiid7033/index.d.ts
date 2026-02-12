import { IDevice } from '../../lib/coolkit-device-protocol/lib';
import { CoolkitDeviceParams } from '../../types/coolkit/deviceParams';
import { Uiid } from '../../types/coolkit/uiid';
import { CapabilityBody } from '../../types/cube/capability';
import { CUBEState } from '../../types/cube/state';
import { CategoryAndCapabilitiesSnapshot } from '../BaseOperate';
import ZigbeeDeviceOperate from '../zigbee';
/** SNZB 防水 温度/温湿度传感器 (SNZB waterproof temperature/temperature and humidity sensor)*/
export default class Uiid7033 extends ZigbeeDeviceOperate {
    static uiid: Uiid;
    constructor(device: IDevice);
    protected _coolkitStateToCUBECategoryAndCapabilitiesMiddleware(coolkitState: CoolkitDeviceParams): CategoryAndCapabilitiesSnapshot;
    protected _coolkitStateToCUBEStateMiddleware(coolkitState: CoolkitDeviceParams): CUBEState;
    protected _CUBECapabilitiesToCoolkitState(capabilities: CapabilityBody[]): CoolkitDeviceParams;
}
//# sourceMappingURL=index.d.ts.map