import { IDevice } from '../../lib/coolkit-device-protocol/lib';
import { CoolkitControlCommands, CUBEToCoolkitOptions } from '../../types/converter';
import { CoolkitDeviceParams } from '../../types/coolkit/deviceParams';
import { Uiid } from '../../types/coolkit/uiid';
import { CapabilityBody } from '../../types/cube/capability';
import { CUBEState } from '../../types/cube/state';
import BaseDeviceOperate, { CategoryAndCapabilitiesSnapshot } from '../BaseOperate';
/** iFan03智能风扇灯 (I fan03 smart fan light)*/
export default class Uiid34 extends BaseDeviceOperate {
    static uiid: Uiid;
    constructor(device: IDevice);
    defaultCategoryAndCapabilities: CategoryAndCapabilitiesSnapshot;
    /** 长连接上报数据处理 */
    private handleWanDeviceStateToIHostState;
    private getSwitches;
    protected _coolkitStateToCUBEStateMiddleware(coolkitState: CoolkitDeviceParams): CUBEState;
    protected _CUBEStateToCoolkitStateMiddleware(CUBEState: CUBEState): CoolkitDeviceParams;
    convertCUBEDataToCoolkitState({ state, capabilities, options }: {
        state?: CUBEState;
        capabilities?: CapabilityBody[];
        options?: CUBEToCoolkitOptions;
    }): CoolkitControlCommands;
}
//# sourceMappingURL=index.d.ts.map