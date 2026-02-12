import { IDevice } from '../../lib/coolkit-device-protocol/lib';
import { CoolkitDeviceParams } from '../../types/coolkit/deviceParams';
import { Uiid } from '../../types/coolkit/uiid';
import { Capability, Permission } from '../../types/cube/capability';
import { Category } from '../../types/cube/category';
import { CUBEState } from '../../types/cube/state';
import ZigbeeDeviceOperate from '../zigbee';
import { CoolkitToCUBEOptions, CUBEToCoolkitOptions } from '../../types/converter';
import { ChannelProtocol } from '../../types/coolkit/device';
/** 双色灯 (bicolor lamp) */
export default class Uiid1258 extends ZigbeeDeviceOperate {
    static uiid: Uiid;
    protected _channelProtocolType: ChannelProtocol;
    constructor(device: IDevice);
    defaultCategoryAndCapabilities: {
        category: Category;
        capabilities: ({
            capability: Capability;
            permission: Permission;
            settings?: undefined;
        } | {
            capability: Capability;
            permission: Permission;
            settings: {
                colorTemperatureKelvin: {
                    permission: string;
                    type: string;
                    min: number;
                    max: number;
                    precision: number;
                };
            };
        })[];
    };
    protected _coolkitStateToCUBEStateMiddleware(coolkitState: CoolkitDeviceParams, options?: CoolkitToCUBEOptions): CUBEState;
    protected _CUBEStateToCoolkitStateMiddleware(CUBEState: CUBEState, options?: CUBEToCoolkitOptions): CoolkitDeviceParams;
}
//# sourceMappingURL=index.d.ts.map