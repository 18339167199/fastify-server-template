import { IDevice } from '../../lib/coolkit-device-protocol/lib';
import { ChannelProtocol } from '../../types/coolkit/device';
import { CoolkitDeviceParams } from '../../types/coolkit/deviceParams';
import { Uiid } from '../../types/coolkit/uiid';
import { Capability, Permission } from '../../types/cube/capability';
import { Category } from '../../types/cube/category';
import { CUBEState } from '../../types/cube/state';
import ZigbeeDeviceOperate from '../zigbee';
/** Zigbee窗帘DIY改装件 (Zigbee Curtain DIY Modification Parts)*/
export default class Uiid7034 extends ZigbeeDeviceOperate {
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
                supportedModes: {
                    type: string;
                    permission: string;
                    values: string[];
                };
                percentageRange?: undefined;
            };
        } | {
            capability: Capability;
            permission: Permission;
            settings: {
                percentageRange: {
                    permission: string;
                    type: string;
                    min: number;
                    max: number;
                    step: number;
                };
                supportedModes?: undefined;
            };
        })[];
    };
    protected _coolkitStateToCUBEStateMiddleware(coolkitState: CoolkitDeviceParams): CUBEState;
    protected _CUBEStateToCoolkitStateMiddleware(CUBEState: CUBEState): CoolkitDeviceParams;
}
//# sourceMappingURL=index.d.ts.map