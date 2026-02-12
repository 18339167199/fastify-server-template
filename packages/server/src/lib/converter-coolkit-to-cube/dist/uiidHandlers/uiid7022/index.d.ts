import { IDevice } from '../../lib/coolkit-device-protocol/lib';
import { ChannelProtocol } from '../../types/coolkit/device';
import { CoolkitDeviceParams } from '../../types/coolkit/deviceParams';
import { Uiid } from '../../types/coolkit/uiid';
import { Capability, Permission } from '../../types/cube/capability';
import { Category } from '../../types/cube/category';
import { CUBEState } from '../../types/cube/state';
import ZigbeeDeviceOperate from '../zigbee';
/** Zigbee电量统计插座-三通道协议 (Zigbee power statistics socket - three channel protocol)*/
export default class Uiid7022 extends ZigbeeDeviceOperate {
    static uiid: Uiid;
    protected _channelProtocolType: ChannelProtocol;
    constructor(device: IDevice);
    defaultCategoryAndCapabilities: {
        category: Category;
        capabilities: ({
            capability: Capability;
            permission: Permission;
            name?: undefined;
        } | {
            capability: Capability;
            permission: Permission;
            name: string;
        })[];
    };
    protected _coolkitStateToCUBEStateMiddleware(coolkitState: CoolkitDeviceParams): CUBEState;
    protected _CUBEStateToCoolkitStateMiddleware(CUBEState: CUBEState): CoolkitDeviceParams;
}
//# sourceMappingURL=index.d.ts.map