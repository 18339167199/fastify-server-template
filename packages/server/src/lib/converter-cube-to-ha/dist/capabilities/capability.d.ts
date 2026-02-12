import { CapabilityInformationType, Cube2HaPayloadType, Cube2HaResultType, GenerateEntitiesParam, Ha2CubePayloadType, Ha2CubeResultType, HaEntityConfigDefType } from '../types';
export declare function capabilityUpdated2HaResult(data: Cube2HaPayloadType, entities: HaEntityConfigDefType[]): Cube2HaResultType[] | null | undefined;
export declare function capabilityInformation2HaResult(data: CapabilityInformationType, entities: HaEntityConfigDefType[]): Cube2HaResultType[] | null | undefined;
export declare function ha2CapabilityControlCommand(data: Ha2CubePayloadType, capabilityInformation: CapabilityInformationType, entities: HaEntityConfigDefType[]): Ha2CubeResultType[] | null | undefined;
export declare function generateEntities(data: GenerateEntitiesParam, entities: HaEntityConfigDefType[]): HaEntityConfigDefType[];
//# sourceMappingURL=capability.d.ts.map