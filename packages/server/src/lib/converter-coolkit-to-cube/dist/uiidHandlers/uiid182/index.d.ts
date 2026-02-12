import { IDevice } from '../../lib/coolkit-device-protocol/lib';
import { CoolkitGraphToCUBEGraphOptions, CoolkitToCUBEOptions, CUBEToCoolkitOptions } from '../../types/converter';
import { ChannelProtocol } from '../../types/coolkit/device';
import { CoolkitDeviceParams } from '../../types/coolkit/deviceParams';
import { Uiid } from '../../types/coolkit/uiid';
import { Capability, Permission } from '../../types/cube/capability';
import { Category } from '../../types/cube/category';
import { CUBEState } from '../../types/cube/state';
import BaseDeviceOperate, { CategoryAndCapabilitiesSnapshot } from '../BaseOperate';
import { CUBECapabilityGraphData } from '../../types/cube/graph';
import { CoolkitDeviceConfig } from '../../types/coolkit/deviceGraph';
/** 功率检测插座过载告警 -- 多通道协议 (Power detection socket overload alarm --multi-channel protocol)*/
export default class Uiid182 extends BaseDeviceOperate {
    static uiid: Uiid;
    protected _channelProtocolType: ChannelProtocol;
    constructor(device: IDevice);
    defaultCategoryAndCapabilities: {
        category: Category;
        capabilities: ({
            capability: Capability;
            permission: Permission;
            settings?: undefined;
        } | {
            capability: Capability;
            permission: Permission;
            settings: {
                resolution: {
                    permission: string;
                    type: string;
                    value: number;
                };
                timeZoneOffset: {
                    permission: string;
                    type: string;
                    min: number;
                    max: number;
                    value: number;
                };
                actions?: undefined;
            };
        } | {
            capability: Capability;
            permission: Permission;
            settings: {
                actions: {
                    type: string;
                    permission: string;
                    values: string[];
                };
                resolution?: undefined;
                timeZoneOffset?: undefined;
            };
        })[];
    };
    protected _coolkitStateToCUBECategoryAndCapabilitiesMiddleware(coolkitState: CoolkitDeviceParams, options?: CoolkitToCUBEOptions): CategoryAndCapabilitiesSnapshot;
    protected _coolkitStateToCUBEStateMiddleware(coolkitState: CoolkitDeviceParams, options?: CoolkitToCUBEOptions): CUBEState;
    protected _CUBEStateToCoolkitStateMiddleware(CUBEState: CUBEState, options?: CUBEToCoolkitOptions): CoolkitDeviceParams;
    convertCoolkitGraphResultToCUBEGraphResult(data: CoolkitDeviceConfig, options?: CoolkitGraphToCUBEGraphOptions): CUBECapabilityGraphData;
}
//# sourceMappingURL=index.d.ts.map