import { IDevice } from '../../lib/coolkit-device-protocol/lib';
import { ChannelProtocol } from '../../types/coolkit/device';
import { CoolkitDeviceParams } from '../../types/coolkit/deviceParams';
import { Uiid } from '../../types/coolkit/uiid';
import { CapabilityBody } from '../../types/cube/capability';
import { Category } from '../../types/cube/category';
import { CUBEState } from '../../types/cube/state';
import BaseDeviceOperate from '../BaseOperate';
import { CoolkitControlCommands, CUBEToCoolkitOptions } from '../../types/converter';
/** dual r3 lite 多功能双通道开关_支持电机模式 (Multifunctional dual-channel switch supports motor mode) */
export default class Uiid165 extends BaseDeviceOperate {
    static uiid: Uiid;
    protected _channelProtocolType: ChannelProtocol;
    /** 通道数 */
    protected get _toggleLength(): number;
    constructor(device: IDevice);
    protected _coolkitStateToCUBECategoryAndCapabilitiesMiddleware(coolkitState: CoolkitDeviceParams): {
        category: Category;
        capabilities: CapabilityBody[];
    };
    protected _coolkitStateToCUBEStateMiddleware(coolkitState: CoolkitDeviceParams): CUBEState;
    protected _CUBEStateToCoolkitStateMiddleware(CUBEState: CUBEState, options?: CUBEToCoolkitOptions): CoolkitDeviceParams;
    convertCUBEDataToCoolkitState({ state, capabilities, options }: {
        state?: CUBEState;
        capabilities?: CapabilityBody[];
        options?: CUBEToCoolkitOptions;
    }): CoolkitControlCommands;
}
//# sourceMappingURL=index.d.ts.map