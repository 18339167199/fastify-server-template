import { IDevice } from '../../lib/coolkit-device-protocol/lib';
import { ChannelProtocol } from '../../types/coolkit/device';
import { Uiid } from '../../types/coolkit/uiid';
import { Capability, Permission } from '../../types/cube/capability';
import { Category } from '../../types/cube/category';
import ZigbeeDeviceOperate from '../zigbee';
/** 三通道开关 (Three channel switch) */
export default class Uiid7012 extends ZigbeeDeviceOperate {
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
}
//# sourceMappingURL=index.d.ts.map