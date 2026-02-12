import { IDevice } from '../../lib/coolkit-device-protocol/lib';
import { CoolkitDeviceParams } from '../../types/coolkit/deviceParams';
import { Uiid } from '../../types/coolkit/uiid';
import { Capability, CapabilityBody, Permission } from '../../types/cube/capability';
import { Category } from '../../types/cube/category';
import { CUBEState } from '../../types/cube/state';
import BaseDeviceOperate from '../BaseOperate';
import { CoolkitControlCommands, CUBEToCoolkitOptions } from '../../types/converter';
/** UIID：104 - RGB五色灯_支持随调和场景 ( RGB five-color lights support adjusting scenes) */
export default class Uiid104 extends BaseDeviceOperate {
    static uiid: Uiid;
    constructor(device: IDevice);
    defaultCategoryAndCapabilities: {
        category: Category;
        capabilities: ({
            capability: Capability;
            permission: Permission;
            settings?: undefined;
            name?: undefined;
        } | {
            capability: Capability;
            permission: Permission;
            settings: {
                colorTemperatureKelvin: {
                    permission: string;
                    type: string;
                    min: number;
                    max: number;
                    precision: number;
                };
                supportedValues?: undefined;
            };
            name?: undefined;
        } | {
            capability: Capability;
            permission: Permission;
            name: string;
            settings: {
                supportedValues: {
                    type: string;
                    permission: string;
                    values: string[];
                };
                colorTemperatureKelvin?: undefined;
            };
        })[];
    };
    protected _coolkitStateToCUBEStateMiddleware(coolkitState: CoolkitDeviceParams): CUBEState;
    protected _CUBEStateToCoolkitStateMiddleware(CUBEState: CUBEState, options?: CUBEToCoolkitOptions): CoolkitDeviceParams;
    convertCUBEDataToCoolkitState({ state, capabilities, options }: {
        state?: CUBEState;
        capabilities?: CapabilityBody[];
        options?: CUBEToCoolkitOptions;
    }): CoolkitControlCommands;
}
//# sourceMappingURL=index.d.ts.map