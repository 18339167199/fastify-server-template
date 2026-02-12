import { IDevice } from '../../lib/coolkit-device-protocol/lib';
import { CUBEToCoolkitOptions } from '../../types/converter';
import { ChannelProtocol } from '../../types/coolkit/device';
import { CoolkitDeviceParams } from '../../types/coolkit/deviceParams';
import { Uiid } from '../../types/coolkit/uiid';
import { Capability, Permission } from '../../types/cube/capability';
import { Category } from '../../types/cube/category';
import { CUBEState } from '../../types/cube/state';
import { CategoryAndCapabilitiesSnapshot } from '../BaseOperate';
import ZigbeeDeviceOperate from '../zigbee';
/** 温控阀 (thermostat) */
export default class Uiid7017 extends ZigbeeDeviceOperate {
    static uiid: Uiid;
    protected _channelProtocolType: ChannelProtocol;
    constructor(device: IDevice);
    defaultCategoryAndCapabilities: {
        category: Category;
        capabilities: ({
            capability: Capability;
            permission: Permission;
            name?: undefined;
            settings?: undefined;
        } | {
            capability: Capability;
            permission: Permission;
            name: string;
            settings: {
                temperatureUnit: {
                    type: string;
                    permission: string;
                    value: string;
                    values: string[];
                };
                temperatureRange: {
                    type: string;
                    permission: string;
                    min: number;
                    max: number;
                    step: number;
                };
                weeklySchedule?: undefined;
                supportedModes?: undefined;
                temperatureCalibration?: undefined;
            };
        } | {
            capability: Capability;
            permission: Permission;
            name: string;
            settings: {
                temperatureUnit: {
                    type: string;
                    permission: string;
                    value: string;
                    values: string[];
                };
                temperatureRange: {
                    type: string;
                    permission: string;
                    min: number;
                    max: number;
                    step: number;
                };
                weeklySchedule: {
                    type: string;
                    permission: string;
                    value: {
                        maxEntryPerDay: number;
                        Sunday: never[];
                        Monday: never[];
                        Tuesday: never[];
                        Wednesday: never[];
                        Thursday: never[];
                        Friday: never[];
                        Saturday: never[];
                    };
                };
                supportedModes?: undefined;
                temperatureCalibration?: undefined;
            };
        } | {
            capability: Capability;
            permission: Permission;
            name: string;
            settings?: undefined;
        } | {
            capability: Capability;
            permission: Permission;
            name: string;
            settings: {
                supportedModes: {
                    type: string;
                    permission: string;
                    values: string[];
                };
                temperatureUnit?: undefined;
                temperatureRange?: undefined;
                weeklySchedule?: undefined;
                temperatureCalibration?: undefined;
            };
        } | {
            capability: Capability;
            permission: Permission;
            settings: {
                temperatureRange: {
                    type: string;
                    permission: string;
                    min: number;
                    max: number;
                    step?: undefined;
                };
                temperatureUnit: {
                    type: string;
                    permission: string;
                    value: string;
                    values: string[];
                };
                temperatureCalibration: {
                    type: string;
                    permission: string;
                    min: number;
                    max: number;
                    step: number;
                    value: number;
                };
                weeklySchedule?: undefined;
                supportedModes?: undefined;
            };
            name?: undefined;
        })[];
    };
    protected _coolkitStateToCUBEStateMiddleware(coolkitState: CoolkitDeviceParams): CUBEState;
    protected _coolkitStateToCUBECategoryAndCapabilitiesMiddleware(coolkitState: CoolkitDeviceParams): CategoryAndCapabilitiesSnapshot;
    protected _CUBEStateToCoolkitStateMiddleware(CUBEState: CUBEState, options?: CUBEToCoolkitOptions): CoolkitDeviceParams;
}
//# sourceMappingURL=index.d.ts.map