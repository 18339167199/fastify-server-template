import { Cube2HaPayloadType, Cube2HaResultType, Ha2CubePayloadType, Ha2CubeResultType, InformationType, KeyValueType, CapabilityForEntityNameParam } from './types';
/**
 * CUBE 到 HA 协议转换器类
 *
 * 该类负责将 CUBE 物模型协议转换为 Home Assistant (HA) 协议，
 * 实现设备信息、状态和控制命令的双向转换。
 *
 * @public
 */
export default class Converter {
    private capabilityEntityMap;
    /**
     * 创建一个新的转换器实例
     *
     * @param information - 包含设备信息和能力列表的对象
     *
     * @example
     * ```typescript
     * const converter = new Converter({
     *   serialNumber: 'device-123',
     *   friendlyName: 'My Device',
     *   type: 'light',
     *   displayCategory: 'light',
     *   capabilities: [
     *     {
     *       capability: 'power',
     *       permission: 'readWrite'
     *     }
     *   ]
     * });
     * ```
     */
    constructor(information: InformationType);
    /**
     * 解析来自 HA 的控制命令，转换为 CUBE 可识别的命令格式
     *
     * @param data - 来自 HA 的原始载荷数据
     * @returns 转换后的 CUBE 命令数组，如果没有有效数据则返回 null 或 undefined
     *
     * @example
     * ```typescript
     * const cubeCommands = converter.parseHaPayload({
     *   topic: 'homeassistant/light/device-123/set',
     *   payload: '{"state":"ON"}'
     * });
     * ```
     */
    parseHaPayload(data: Ha2CubePayloadType): null | undefined | Ha2CubeResultType[];
    /**
     * 解析来自 CUBE 的设备状态更新，转换为 HA 可识别的状态格式
     *
     * @param data - 来自 CUBE 的状态更新载荷
     * @returns 转换后的 HA 状态数据，如果没有匹配的能力则返回 null 或 undefined
     *
     * @example
     * ```typescript
     * const haResults = converter.parseCubeUpdatedCommand({
     *   capability: 'power',
     *   payload: { state: 'on' }
     * });
     * ```
     */
    parseCubeUpdatedCommand(data: Cube2HaPayloadType[]): null | undefined | Cube2HaResultType[];
    /**
     * 解析设备信息，生成 HA 实体配置
     *
     * @param data - 包含设备能力和信息的对象
     * @returns HA 实体配置数据，如果没有有效的功能则返回 null 或 undefined
     */
    parseCubeInformation(data: InformationType): null | undefined | Cube2HaResultType[];
    /**
     * 处理设备在线状态变更
     *
     * @param payload - 包含在线状态的对象
     * @returns HA 可识别的可用性状态数据
     *
     * @example
     * ```typescript
     * const availability = converter.parseCubeAvailability({ online: true });
     * ```
     */
    parseCubeAvailability(payload: {
        online: boolean;
    }): Cube2HaResultType | null | undefined;
    /**
     * 获取 HA 实体配置信息
     *
     * @returns 包含实体配置主题和载荷的数组
     *
     * @example
     * ```typescript
     * const entityConfigs = converter.getEntityConfig();
     * for (const config of entityConfigs) {
     *   console.log('Topic:', config.topic);
     *   console.log('Config:', config.configPayload);
     * }
     * ```
     */
    getEntityConfig(): {
        topic: string;
        configPayload: KeyValueType;
    }[];
    /**
     * 设置实体 ID 映射关系
     *
     * @param newEntityId - 新的实体 ID
     * @param oldEntityId - 原始实体 ID
     *
     * @example
     * ```typescript
     * converter.setEntityId('new-entity-id', 'old-entity-id');
     * ```
     */
    setEntityId(newEntityId: string, oldEntityId: string): void;
    /**
     * 设置实体 ID 映射关系
     *
     * @param params - 新的实体 ID
     *
     * @example
     * ```typescript
     * converter.setCapabilityForEntityName([{capability: "toggle", name: "1", entityName: "channel_1"}]);
     * ```
     */
    setCapabilityForEntityName(params: CapabilityForEntityNameParam[]): void;
}
export type { CapabilityInformationType, CapabilityEntityMap, CapabilityForEntityNameParam, Cube2HaResultType, Ha2CubeResultType, HaEntityDeviceDefType, HaEntityConfigDefType, InformationType, Cube2HaPayloadType, Ha2CubePayloadType, KeyValueType } from './types';
//# sourceMappingURL=index.d.ts.map