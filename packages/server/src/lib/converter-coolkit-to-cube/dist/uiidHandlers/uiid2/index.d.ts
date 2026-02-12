import { IDevice } from '../../lib/coolkit-device-protocol/lib';
import { ChannelProtocol } from '../../types/coolkit/device';
import { Uiid } from '../../types/coolkit/uiid';
import { Capability, Permission } from '../../types/cube/capability';
import { Category } from '../../types/cube/category';
import BaseDeviceOperate from '../BaseOperate';
/** 双通道插座 (Dual channel socket) */
export default class Uiid2 extends BaseDeviceOperate {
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
                    permission: Permission;
                    values: string[];
                };
            };
        })[];
    };
}
//# sourceMappingURL=index.d.ts.map