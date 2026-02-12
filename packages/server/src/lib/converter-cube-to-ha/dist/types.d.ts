/**
 * 泛型键值对结构。
 *
 * @public
 */
export type KeyValueType = Record<string, any>;
/**
 * 能力的基础描述。
 *
 * @public
 */
export interface CapabilityInformationType {
    capability: string;
    name?: string;
    permission: string;
    settings?: KeyValueType;
    priority?: number;
}
/**
 * Cube 设备的基础信息与能力列表。
 *
 * @public
 */
export interface InformationType {
    serialNumber: string;
    friendlyName: string;
    type: string;
    manufacturer?: string;
    model?: string;
    firmwareVersion?: string;
    displayCategory: string;
    capabilities: CapabilityInformationType[];
}
/**
 * 向 HA 发布的数据结构。
 *
 * @public
 */
export interface Cube2HaResultType {
    topic: string;
    payload: string;
}
/**
 * HA 控制命令转换为 Cube 控制结构时的结果。
 *
 * @public
 */
export interface Ha2CubeResultType {
    type: string;
    capability: string;
    name?: string;
    payload: KeyValueType;
}
/**
 * Cube 状态告知 HA 的载荷结构。
 *
 * @public
 */
export interface Cube2HaPayloadType {
    capability: string;
    name?: string;
    payload: KeyValueType;
}
/**
 * HA 侧下发的原始载荷。
 *
 * @public
 */
export interface Ha2CubePayloadType {
    topic: string;
    payload: string;
}
/**
 * Home Assistant 设备字段定义。
 *
 * @public
 */
export interface HaEntityDeviceDefType {
    configuration_url?: string;
    connections?: string[][];
    hw_version?: string;
    identifiers: string;
    manufacturer?: string;
    model?: string;
    model_id?: string;
    name?: string;
    serial_number?: string;
    suggested_area?: string;
    sw_version?: string;
    via_device?: string;
}
/**
 * Home Assistant 实体配置定义。
 *
 * @public
 */
export interface HaEntityConfigDefType {
    platform: string;
    default_entity_id: string;
    unique_id: string;
    availability_topic?: string;
    config_topic: string;
    state_topic: string;
    command_topic?: string;
    availability_template: string;
    command_template?: string;
    value_template?: string;
    name: string;
    device: HaEntityDeviceDefType;
    icon?: string;
    device_class?: string;
    payload_available?: boolean;
    payload_not_available?: boolean;
}
/**
 * 生成实体时使用的上下文参数。
 *
 * @public
 */
export interface GenerateEntitiesParam {
    serialNumber: string;
    friendlyName: string;
    manufacturer?: string;
    model?: string;
    firmwareVersion?: string;
    displayCategory: string;
    capability: CapabilityInformationType;
}
/**
 * 生成实体 ID 所需的字段。
 *
 * @public
 */
export interface GenerateEntityIdParam {
    platform: string;
    serialNumber: string;
    capability: string;
    name?: string;
    settingsKey?: string;
}
/**
 * 生成实体名称时使用的字段。
 *
 * @public
 */
export interface GenerateEntityNameParam {
    capability: string;
    name?: string;
    settingsKey?: string;
}
/**
 * 能力和实体的映射关系。
 *
 * @public
 */
export interface CapabilityEntityMap {
    capabilityInformation: CapabilityInformationType;
    entities: HaEntityConfigDefType[];
    payload?: {};
}
/**
 * @public
 * 设置能力对应的实体名称
 */
export interface CapabilityForEntityNameParam {
    capability: string;
    name?: string;
    settingsKey?: string;
    entityName: string;
}
//# sourceMappingURL=types.d.ts.map