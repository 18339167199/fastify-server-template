import { IDevice } from '../../lib/coolkit-device-protocol/lib';
import { ChannelProtocol } from '../../types/coolkit/device';
import { CoolkitDeviceParams } from '../../types/coolkit/deviceParams';
import { Uiid } from '../../types/coolkit/uiid';
import { Capability, Permission } from '../../types/cube/capability';
import { Category } from '../../types/cube/category';
import { CUBEState } from '../../types/cube/state';
import BaseDeviceOperate from '../BaseOperate';
/** 新版WIFI门磁（New version of wifi door sensor） */
export default class Uiid154 extends BaseDeviceOperate {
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
    protected _coolkitStateToCUBEStateMiddleware(coolkitState: CoolkitDeviceParams): CUBEState;
}
//# sourceMappingURL=index.d.ts.map