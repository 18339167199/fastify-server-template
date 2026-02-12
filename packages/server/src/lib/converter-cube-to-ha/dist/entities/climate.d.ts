import { CapabilityInformationType, Cube2HaPayloadType, Cube2HaResultType, Ha2CubePayloadType, Ha2CubeResultType, HaEntityConfigDefType, KeyValueType } from '../types';
export interface ClimateDef extends HaEntityConfigDefType {
    current_temperature_template?: string;
    current_temperature_topic?: string;
    max_temp?: number;
    min_temp?: number;
    mode_command_template?: string;
    mode_command_topic?: string;
    mode_state_template?: string;
    mode_state_topic?: string;
    modes?: string[];
    temperature_command_template?: string;
    temperature_command_topic?: string;
    temperature_state_template?: string;
    temperature_state_topic?: string;
    temperature_unit?: string;
    temp_step?: string;
}
export declare function cube2HaByUpdatedCommand(data: Cube2HaPayloadType, entity: HaEntityConfigDefType): Cube2HaResultType[] | null | undefined;
export declare function cube2HaByInformationCommand(data: CapabilityInformationType, entity: HaEntityConfigDefType): Cube2HaResultType[] | null | undefined;
export declare function ha2cubeByCommandTopic(data: Ha2CubePayloadType, entity: HaEntityConfigDefType, capabilityInformation: CapabilityInformationType): Ha2CubeResultType[] | null | undefined;
export declare function getDefinition(entity: HaEntityConfigDefType): KeyValueType;
//# sourceMappingURL=climate.d.ts.map