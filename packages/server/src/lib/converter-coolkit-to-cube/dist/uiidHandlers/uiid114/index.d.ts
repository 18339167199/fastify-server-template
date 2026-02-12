import { IDevice } from '../../lib/coolkit-device-protocol/lib';
import { ChannelProtocol } from '../../types/coolkit/device';
import { Uiid } from '../../types/coolkit/uiid';
import { Capability, Permission } from '../../types/cube/capability';
import { Category } from '../../types/cube/category';
import BaseDeviceOperate from '../BaseOperate';
/** 三通道插座 (three channel socket)*/
/** 三通道使用多通道协议 */
export default class Uiid114 extends BaseDeviceOperate {
    static uiid: Uiid;
    protected _channelProtocolType: ChannelProtocol;
    constructor(device: IDevice);
    defaultCategoryAndCapabilities: {
        category: Category;
        capabilities: ({
            capability: Capability;
            permission: Permission;
            name?: undefined;
            settings?: undefined;
        } | {
            capability: Capability;
            permission: Permission;
            name: string;
            settings?: undefined;
        } | {
            capability: Capability;
            permission: Permission;
            name: string;
            settings: {
                actions: {
                    type: string;
                    permission: string;
                    values: string[];
                };
            };
        })[];
    };
}
//# sourceMappingURL=index.d.ts.map