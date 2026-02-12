import { IDevice } from '../../lib/coolkit-device-protocol/lib';
import { CoolkitDeviceParams } from '../../types/coolkit/deviceParams';
import { Uiid } from '../../types/coolkit/uiid';
import { Capability, Permission } from '../../types/cube/capability';
import { Category } from '../../types/cube/category';
import { CUBEState } from '../../types/cube/state';
import BaseDeviceOperate from '../BaseOperate';
/** WiFi门磁(Wi fi gate) */
export default class Uiid102 extends BaseDeviceOperate {
    static uiid: Uiid;
    constructor(device: IDevice);
    defaultCategoryAndCapabilities: {
        category: Category;
        capabilities: {
            capability: Capability;
            permission: Permission;
        }[];
    };
    /**
     * 把电压 0-3v 转换成电量百分比 0-100%
     * voltage 为浮点数
     * batteryPercentage 为整数
     * Convert voltage 0-3v into battery percentage 0-100%
     * voltage is a floating point number
     * batteryPercentage is an integer
     */
    private changeVoltageToBattery;
    /**
     * 取电量值，防止电压变化导致电量忽高忽低
     * 输入数字范围	返回值
     * Get the power value to prevent voltage changes from causing the power to go up and down.
     * Input numeric range return value
     * 0  - 20	 10
     * 21 - 40	 30
     * 41 - 60	 50
     * 61 - 80	 70
     * 81 - 100  90
     */
    private convertToRange;
    protected _coolkitStateToCUBEStateMiddleware(coolkitState: CoolkitDeviceParams): CUBEState;
}
//# sourceMappingURL=index.d.ts.map