import { Cube2HaResultType, GenerateEntitiesParam, GenerateEntityIdParam, HaEntityConfigDefType, KeyValueType } from '../types';
/**
 *
 * @param data
 * @returns
 * default_entity_id生成规则: `${serialnumber}_{capability}_{name}_{settingskey}`
 */
export declare function generateDefaultEntityIdAndName(data: GenerateEntityIdParam): {
    defaultEntityId: string;
    entityName: string;
};
export declare function getValueByScope(beforeNum: number, beforeRange: {
    min: number;
    max: number;
}, afterRange: {
    min: number;
    max: number;
}): number;
export declare function getDefinition(entity: HaEntityConfigDefType): KeyValueType;
export declare function mergeArrayItem(source: any[], target: any[]): void;
export declare function generateEntityConfig(data: GenerateEntitiesParam, platform: string, settingsKey?: string): HaEntityConfigDefType;
export declare function camelToSnake(str: string): string;
export declare function mergeArrayAndObjItem(source: Cube2HaResultType[], target: Cube2HaResultType[]): void;
export declare const buildEntityName: (template: string, params: Record<string, string>) => string;
//# sourceMappingURL=utils.d.ts.map