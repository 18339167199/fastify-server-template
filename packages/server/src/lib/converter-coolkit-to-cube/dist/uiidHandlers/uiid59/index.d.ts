import { IDevice } from '../../lib/coolkit-device-protocol/lib';
import { ChannelProtocol } from '../../types/coolkit/device';
import { CoolkitDeviceParams } from '../../types/coolkit/deviceParams';
import { Uiid } from '../../types/coolkit/uiid';
import { Capability, Permission } from '../../types/cube/capability';
import { Category } from '../../types/cube/category';
import { CUBEState } from '../../types/cube/state';
import BaseDeviceOperate from '../BaseOperate';
/** 灯带模式映射: number --> string */
export declare const effectList: string[];
/** 律动灯带 (Rhythm light strip) */
export default class Uiid59 extends BaseDeviceOperate {
    static uiid: Uiid;
    protected _channelProtocolType: ChannelProtocol;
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
            name: string;
            permission: Permission;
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
    protected _CUBEStateToCoolkitStateMiddleware(CUBEState: CUBEState): CoolkitDeviceParams;
}
//# sourceMappingURL=index.d.ts.map