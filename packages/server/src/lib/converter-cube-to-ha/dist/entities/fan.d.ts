import { CapabilityInformationType, Cube2HaPayloadType, Cube2HaResultType, Ha2CubePayloadType, Ha2CubeResultType, HaEntityConfigDefType, KeyValueType } from '../types';
export interface FanDef extends HaEntityConfigDefType {
    preset_mode_command_template?: string;
    preset_mode_command_topic?: string;
    preset_mode_state_topic?: string;
    preset_mode_value_template?: string;
    preset_modes?: string[];
    state_value_template?: string;
}
export declare function cube2HaByUpdatedCommand(data: Cube2HaPayloadType, entity: HaEntityConfigDefType): Cube2HaResultType[] | null | undefined;
export declare function cube2HaByInformationCommand(data: CapabilityInformationType, entity: HaEntityConfigDefType): Cube2HaResultType[] | null | undefined;
export declare function ha2cubeByCommandTopic(data: Ha2CubePayloadType, entity: HaEntityConfigDefType, capabilityInformation: CapabilityInformationType): Ha2CubeResultType[] | null | undefined;
export declare function getDefinition(entity: HaEntityConfigDefType): KeyValueType;
//# sourceMappingURL=fan.d.ts.map