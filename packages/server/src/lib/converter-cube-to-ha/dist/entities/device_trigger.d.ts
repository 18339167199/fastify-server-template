import { CapabilityInformationType, Cube2HaPayloadType, Cube2HaResultType, Ha2CubePayloadType, Ha2CubeResultType, HaEntityConfigDefType, KeyValueType } from '../types';
export interface DeviceTriggerDef extends HaEntityConfigDefType {
    automation_type: string;
    topic: string;
    type: string;
    subtype: string;
    component?: string;
}
export declare function cube2HaByUpdatedCommand(data: Cube2HaPayloadType, entity: HaEntityConfigDefType): Cube2HaResultType[] | null | undefined;
export declare function cube2HaByInformationCommand(data: CapabilityInformationType, entity: HaEntityConfigDefType): Cube2HaResultType[] | null | undefined;
export declare function ha2cubeByCommandTopic(data: Ha2CubePayloadType, entity: HaEntityConfigDefType, capabilityInformation: CapabilityInformationType): Ha2CubeResultType[] | null | undefined;
export declare function getDefinition(entity: HaEntityConfigDefType): KeyValueType;
//# sourceMappingURL=device_trigger.d.ts.map