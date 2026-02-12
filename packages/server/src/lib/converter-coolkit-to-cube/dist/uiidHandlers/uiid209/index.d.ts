import { IDevice } from '../../lib/coolkit-device-protocol/lib';
import { ChannelProtocol } from '../../types/coolkit/device';
import { Uiid } from '../../types/coolkit/uiid';
import { Capability, Permission } from '../../types/cube/capability';
import { Category } from '../../types/cube/category';
import BaseDeviceOperate from '../BaseOperate';
/** 单通道触摸开关 (Single channel touch switch) */
/** 单通道使用多通道协议 */
export default class Uiid209 extends BaseDeviceOperate {
    static uiid: Uiid;
    protected _channelProtocolType: ChannelProtocol;
    constructor(device: IDevice);
    defaultCategoryAndCapabilities: {
        category: Category;
        capabilities: {
            capability: Capability;
            permission: Permission;
        }[];
    };
}
//# sourceMappingURL=index.d.ts.map