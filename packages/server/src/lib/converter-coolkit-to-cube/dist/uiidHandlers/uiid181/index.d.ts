import { IDevice } from '../../lib/coolkit-device-protocol/lib';
import { ChannelProtocol } from '../../types/coolkit/device';
import { CoolkitDeviceParams } from '../../types/coolkit/deviceParams';
import { Uiid } from '../../types/coolkit/uiid';
import { CapabilityBody } from '../../types/cube/capability';
import { CUBEState } from '../../types/cube/state';
import BaseDeviceOperate, { CategoryAndCapabilitiesSnapshot } from '../BaseOperate';
import { CUBEToCoolkitOptions, CoolkitControlCommands } from '../../types/converter';
/** 恒温恒湿改装件 (Constant temperature and humidity modification parts)*/
export default class Uiid181 extends BaseDeviceOperate {
    static uiid: Uiid;
    protected _channelProtocolType: ChannelProtocol;
    constructor(device: IDevice);
    defaultCategoryAndCapabilities: CategoryAndCapabilitiesSnapshot;
    protected _coolkitStateToCUBECategoryAndCapabilitiesMiddleware(): CategoryAndCapabilitiesSnapshot;
    protected _coolkitStateToCUBEStateMiddleware(coolkitState: CoolkitDeviceParams): CUBEState;
    protected _CUBEStateToCoolkitStateMiddleware(CUBEState: CUBEState, options?: CUBEToCoolkitOptions): CoolkitDeviceParams;
    convertCUBEDataToCoolkitState({ state, capabilities, options }: {
        state?: CUBEState;
        capabilities?: CapabilityBody[];
        options?: CUBEToCoolkitOptions;
    }): CoolkitControlCommands;
}
//# sourceMappingURL=index.d.ts.map