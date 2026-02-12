import { IDevice } from '../../lib/coolkit-device-protocol/lib';
import { CoolkitDeviceParams } from '../../types/coolkit/deviceParams';
import { Uiid } from '../../types/coolkit/uiid';
import { Capability, Permission } from '../../types/cube/capability';
import { Category } from '../../types/cube/category';
import { CUBEState } from '../../types/cube/state';
import ZigbeeDeviceOperate from '../zigbee';
/** Zigbee 2 通道场景开关 (Zigbee 2 channel scene switch)*/
export default class Uiid1002 extends ZigbeeDeviceOperate {
    static uiid: Uiid;
    constructor(device: IDevice);
    defaultCategoryAndCapabilities: {
        category: Category;
        capabilities: {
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
        }[];
    };
    protected _coolkitStateToCUBEStateMiddleware(coolkitState: CoolkitDeviceParams): CUBEState;
}
//# sourceMappingURL=index.d.ts.map