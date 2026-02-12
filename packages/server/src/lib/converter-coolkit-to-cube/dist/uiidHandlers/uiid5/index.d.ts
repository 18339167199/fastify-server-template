import { IDevice } from '../../lib/coolkit-device-protocol/lib';
import { CoolkitGraphToCUBEGraphOptions } from '../../types/converter';
import { ChannelProtocol } from '../../types/coolkit/device';
import { CoolkitDeviceParams } from '../../types/coolkit/deviceParams';
import { Uiid } from '../../types/coolkit/uiid';
import { Capability, Permission } from '../../types/cube/capability';
import { Category } from '../../types/cube/category';
import BaseDeviceOperate, { CategoryAndCapabilitiesSnapshot } from '../BaseOperate';
import { CUBEState } from '../../types/cube/state';
import { TActivePower } from '../../lib/coolkit-device-protocol/lib/ts/type/TControlType';
import { CUBECapabilityGraphData, CUBECapabilityGraphParams } from '../../types/cube/graph';
import { CoolkitDeviceConfig } from '../../types/coolkit/deviceGraph';
/** 功率检测单通道插座 (Power detection single channel socket) */
export default class Uiid5 extends BaseDeviceOperate {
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
    convertCubeGraphParamsToCoolkitGraphParams(params: CUBECapabilityGraphParams): Partial<Pick<import("../../lib/coolkit-device-protocol/lib").IDeviceParams, "hundredDaysKwh" | "getKwh_00" | "getKwh_01" | "getHoursKwh" | "getHistory">> | Partial<Pick<import("../../lib/coolkit-device-protocol/lib").IDeviceParams, "oneKwh" | "startTime" | "endTime">> | null;
    convertCoolkitGraphResultToCUBEGraphResult(data: CoolkitDeviceConfig, options?: CoolkitGraphToCUBEGraphOptions): CUBECapabilityGraphData;
    protected _coolkitStateToCUBECategoryAndCapabilitiesMiddleware(): CategoryAndCapabilitiesSnapshot;
    protected _coolkitStateToCUBEStateMiddleware(coolkitState: CoolkitDeviceParams): CUBEState;
    protected _CUBEStateToCoolkitStateMiddleware(CUBEState: CUBEState): TActivePower | Partial<Pick<import("../../lib/coolkit-device-protocol/lib").IDeviceParams, "oneKwh" | "startTime" | "endTime">>;
}
//# sourceMappingURL=index.d.ts.map