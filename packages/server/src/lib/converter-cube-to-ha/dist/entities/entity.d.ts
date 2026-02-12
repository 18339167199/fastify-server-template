import { CapabilityInformationType, Cube2HaPayloadType, Cube2HaResultType, Ha2CubePayloadType, Ha2CubeResultType, HaEntityConfigDefType, KeyValueType } from '../types';
export declare function setDefaultEntityId(default_entity_id: string, entity: HaEntityConfigDefType): void;
export declare function cube2HaByUpdatedCommand(data: Cube2HaPayloadType): Cube2HaResultType[] | null | undefined;
export declare function cube2HaByInformationCommand(data: CapabilityInformationType): Cube2HaResultType[] | null | undefined;
export declare function ha2cubeByCommandTopic(data: Ha2CubePayloadType, capabilityInformation?: CapabilityInformationType): Ha2CubeResultType[] | null | undefined;
export declare function getDefinition(entity: HaEntityConfigDefType): KeyValueType | undefined;
//# sourceMappingURL=entity.d.ts.map