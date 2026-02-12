import { IDevice } from '../../lib/coolkit-device-protocol/lib';
import { ChannelProtocol } from '../../types/coolkit/device';
import { CoolkitDeviceParams } from '../../types/coolkit/deviceParams';
import { Uiid } from '../../types/coolkit/uiid';
import { Capability, Permission } from '../../types/cube/capability';
import { Category } from '../../types/cube/category';
import { CUBEState } from '../../types/cube/state';
import BaseDeviceOperate from '../BaseOperate';
/** 律动灯带-蓝牙版(rhythm Light strip Bluetooth version) */
export default class Uiid137 extends BaseDeviceOperate {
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
    protected _coolkitStateToCUBEStateMiddleware(coolkitState: CoolkitDeviceParams): {};
    protected _CUBEStateToCoolkitStateMiddleware(CUBEState: CUBEState): {};
}
//# sourceMappingURL=index.d.ts.map