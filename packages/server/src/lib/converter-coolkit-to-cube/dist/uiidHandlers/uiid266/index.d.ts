import { IDevice } from '../../lib/coolkit-device-protocol/lib';
import { CoolkitToCUBEOptions, CUBEToCoolkitOptions } from '../../types/converter';
import { CoolkitDeviceParams } from '../../types/coolkit/deviceParams';
import { Uiid } from '../../types/coolkit/uiid';
import { CapabilityBody } from '../../types/cube/capability';
import { CUBEState } from '../../types/cube/state';
import BaseDeviceOperate, { CategoryAndCapabilitiesSnapshot } from '../BaseOperate';
/** 空气质量传感器 (air quality sensor) */
export default class Uiid266 extends BaseDeviceOperate {
    static uiid: Uiid;
    constructor(device: IDevice);
    defaultCategoryAndCapabilities: Required<CategoryAndCapabilitiesSnapshot>;
    protected _coolkitStateToCUBECategoryAndCapabilitiesMiddleware(coolkitState: CoolkitDeviceParams, options?: CoolkitToCUBEOptions): CategoryAndCapabilitiesSnapshot;
    protected _coolkitStateToCUBEStateMiddleware(coolkitState: CoolkitDeviceParams, options?: CoolkitToCUBEOptions): CUBEState;
    protected _CUBEStateToCoolkitStateMiddleware(CUBEState: CUBEState, options?: CUBEToCoolkitOptions): CoolkitDeviceParams;
    protected _CUBECapabilitiesToCoolkitState(capabilities: CapabilityBody[]): CoolkitDeviceParams;
}
//# sourceMappingURL=index.d.ts.map