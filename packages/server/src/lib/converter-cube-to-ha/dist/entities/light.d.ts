import { CapabilityInformationType, Cube2HaPayloadType, Cube2HaResultType, Ha2CubePayloadType, Ha2CubeResultType, HaEntityConfigDefType, KeyValueType } from '../types';
export interface LightDef extends HaEntityConfigDefType {
    brightness?: boolean;
    schema: string;
    supported_color_modes: string[];
    brightness_scale?: number;
    color_temp_kelvin?: boolean;
    max_kelvin?: number;
    min_kelvin?: number;
    max_mireds?: number;
    min_mireds?: number;
    effect?: boolean;
    effect_list?: string[];
    flash?: boolean;
    /**
     * 额外参数: 是否拥有自定义开尔文范围
     */
    isCustomKelvin?: boolean;
}
export declare function cube2HaByUpdatedCommand(data: Cube2HaPayloadType, entity: HaEntityConfigDefType): Cube2HaResultType[] | null | undefined;
export declare function cube2HaByInformationCommand(data: CapabilityInformationType, entity: HaEntityConfigDefType): Cube2HaResultType[] | null | undefined;
export declare function ha2cubeByCommandTopic(data: Ha2CubePayloadType, entity: HaEntityConfigDefType, capabilityInformation: CapabilityInformationType): Ha2CubeResultType[] | null | undefined;
export declare function getDefinition(entity: HaEntityConfigDefType): KeyValueType;
//# sourceMappingURL=light.d.ts.map