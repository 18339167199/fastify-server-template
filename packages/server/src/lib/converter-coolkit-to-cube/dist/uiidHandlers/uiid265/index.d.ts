import { IDevice } from '../../lib/coolkit-device-protocol/lib';
import { CUBEToCoolkitOptions } from '../../types/converter';
import { CoolkitDeviceParams } from '../../types/coolkit/deviceParams';
import { Uiid } from '../../types/coolkit/uiid';
import { Capability, Permission } from '../../types/cube/capability';
import { Category } from '../../types/cube/category';
import { CUBEState } from '../../types/cube/state';
import BaseDeviceOperate from '../BaseOperate';
/** 虚拟无线按键 (Virtual wireless button) */
export default class Uiid265 extends BaseDeviceOperate {
    static uiid: Uiid;
    constructor(device: IDevice);
    defaultCategoryAndCapabilities: {
        category: Category;
        capabilities: {
            capability: Capability;
            permission: Permission;
            settings: {
                actions: {
                    type: string;
                    permission: string;
                    values: string[];
                };
            };
        }[];
    };
    protected _coolkitStateToCUBEStateMiddleware(coolkitState: CoolkitDeviceParams): CUBEState;
    protected _CUBEStateToCoolkitStateMiddleware(CUBEState: CUBEState, options?: CUBEToCoolkitOptions): CoolkitDeviceParams;
}
//# sourceMappingURL=index.d.ts.map