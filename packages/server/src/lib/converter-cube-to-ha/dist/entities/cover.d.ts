import { CapabilityInformationType, Cube2HaPayloadType, Cube2HaResultType, Ha2CubePayloadType, Ha2CubeResultType, HaEntityConfigDefType, KeyValueType } from '../types';
export interface CoverDef extends HaEntityConfigDefType {
    set_position_template?: string;
    set_position_topic?: string;
    position_topic?: string;
    position_template?: string;
    payload_open?: string;
    payload_close?: string;
    payload_stop?: string;
    state_open?: string;
    state_opening?: string;
    state_closing?: string;
    state_closed?: string;
    state_stopped?: string;
    position_closed?: number;
    position_open?: number;
}
export declare function cube2HaByUpdatedCommand(data: Cube2HaPayloadType, entity: HaEntityConfigDefType): Cube2HaResultType[] | null | undefined;
export declare function cube2HaByInformationCommand(data: CapabilityInformationType, entity: HaEntityConfigDefType): Cube2HaResultType[] | null | undefined;
export declare function ha2cubeByCommandTopic(data: Ha2CubePayloadType, entity: HaEntityConfigDefType, capabilityInformation: CapabilityInformationType): Ha2CubeResultType[] | null | undefined;
export declare function getDefinition(entity: HaEntityConfigDefType): KeyValueType;
//# sourceMappingURL=cover.d.ts.map