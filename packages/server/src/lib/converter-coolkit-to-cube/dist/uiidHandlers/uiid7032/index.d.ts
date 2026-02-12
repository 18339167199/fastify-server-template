import { IDevice } from '../../lib/coolkit-device-protocol/lib';
import { CoolkitGraphToCUBEGraphOptions } from '../../types/converter';
import { ChannelProtocol } from '../../types/coolkit/device';
import { CoolkitDeviceConfig } from '../../types/coolkit/deviceGraph';
import { CoolkitDeviceParams } from '../../types/coolkit/deviceParams';
import { Uiid } from '../../types/coolkit/uiid';
import { Capability, CapabilityBody, Permission } from '../../types/cube/capability';
import { Category } from '../../types/cube/category';
import { CUBECapabilityGraphData, CUBECapabilityGraphParams } from '../../types/cube/graph';
import { CUBEState } from '../../types/cube/state';
import { CategoryAndCapabilitiesSnapshot } from '../BaseOperate';
import ZigbeeDeviceOperate from '../zigbee';
/** 水浸 (water immersion sensor)*/
export default class Uiid7032 extends ZigbeeDeviceOperate {
    static uiid: Uiid;
    protected _channelProtocolType: ChannelProtocol;
    constructor(device: IDevice);
    defaultCategoryAndCapabilities: {
        category: Category;
        capabilities: ({
            capability: Capability;
            permission: Permission;
            settings: {
                resolution: {
                    permission: string;
                    type: string;
                    value: number;
                };
                uploadThresholdNode: {
                    permission: string;
                    type: string;
                };
                actions?: undefined;
                inchingDelay?: undefined;
                inchingEnable?: undefined;
                inchingSwitch?: undefined;
                breakerAction?: undefined;
                supportedSetting?: undefined;
            };
        } | {
            capability: Capability;
            permission: Permission;
            settings?: undefined;
        } | {
            capability: Capability;
            permission: Permission;
            settings: {
                actions: {
                    permission: string;
                    type: string;
                    values: string[];
                };
                resolution?: undefined;
                uploadThresholdNode?: undefined;
                inchingDelay?: undefined;
                inchingEnable?: undefined;
                inchingSwitch?: undefined;
                breakerAction?: undefined;
                supportedSetting?: undefined;
            };
        } | {
            capability: Capability;
            permission: Permission;
            settings: {
                inchingDelay: {
                    max: number;
                    min: number;
                    permission: string;
                    type: string;
                    unit: string;
                    value: number;
                };
                inchingEnable: {
                    permission: string;
                    type: string;
                    value: boolean;
                };
                inchingSwitch: {
                    permission: string;
                    type: string;
                    value: string;
                    values: string[];
                };
                resolution?: undefined;
                uploadThresholdNode?: undefined;
                actions?: undefined;
                breakerAction?: undefined;
                supportedSetting?: undefined;
            };
        } | {
            capability: Capability;
            permission: Permission;
            settings: {
                breakerAction: {
                    permission: string;
                    type: string;
                    value: string;
                    values: string[];
                };
                supportedSetting: {
                    permission: string;
                    type: string;
                    value: {
                        supported: {
                            name: string;
                            value: {
                                value: number;
                                min_range: number;
                                max_range: number;
                            };
                        }[];
                    };
                };
                resolution?: undefined;
                uploadThresholdNode?: undefined;
                actions?: undefined;
                inchingDelay?: undefined;
                inchingEnable?: undefined;
                inchingSwitch?: undefined;
            };
        })[];
    };
    protected _coolkitStateToCUBEStateMiddleware(coolkitState: CoolkitDeviceParams): CUBEState;
    protected _coolkitStateToCUBECategoryAndCapabilitiesMiddleware(coolkitState: CoolkitDeviceParams): CategoryAndCapabilitiesSnapshot;
    protected _CUBEStateToCoolkitStateMiddleware(CUBEState: CUBEState): CoolkitDeviceParams;
    protected _CUBECapabilitiesToCoolkitState(capabilities: CapabilityBody[]): CoolkitDeviceParams;
    convertCubeGraphParamsToCoolkitGraphParams(params: CUBECapabilityGraphParams): Record<string, unknown> | null;
    convertCoolkitGraphResultToCUBEGraphResult(data: CoolkitDeviceConfig, options?: CoolkitGraphToCUBEGraphOptions): CUBECapabilityGraphData;
}
//# sourceMappingURL=index.d.ts.map