import { CoolkitDeviceSnapshot, CoolkitGraphParams, CoolkitGraphToCUBEGraphOptions, CoolkitParams, CoolkitResult, CoolkitToCUBEOptions, CUBEParams, CUBEResult, CUBEToCoolkitOptions, CUBEGraphToCoolkitGraphOptions } from './types/converter';
import { CloudItem } from './types/coolkit/cloudDevice';
import { CUBEGraphParams, CoolkitGraphResult, CUBEGraphResult } from './types/converter';
import { type IDevice } from './lib/coolkit-device-protocol/lib';
/**
 * 负责 CoolKit 与 Cube/iHost 之间的双向数据转换。
 *
 * @public
 */
export declare class CoolkitAndCUBEConverter {
    private readonly device;
    private readonly uiidHandler;
    private constructor();
    /**
     * 根据云端返回的设备条目创建转换器实例。
     *
     * @param item - 云端设备条目
     * @returns 转换器实例
     *
     * @public
     */
    static fromCloudItem(item: CloudItem): CoolkitAndCUBEConverter;
    /**
     * 尝试根据云端条目创建转换器，若不支持则返回 `null`。
     *
     * @param item - 云端设备条目
     * @returns 转换器实例或 `null`
     *
     * @public
     */
    static tryCreate(item: CloudItem): CoolkitAndCUBEConverter | null;
    /**
     * 设备唯一标识。
     *
     * @public
     */
    get deviceId(): string;
    /**
     * 设备的完整信息对象。
     *
     * @public
     */
    get deviceInfo(): IDevice;
    /**
     * 将 CoolKit 上报载荷转换为 Cube/iHost 状态。
     *
     * @param payload - CoolKit 上报的数据
     * @param options - 转换时的可选配置
     * @returns Cube/iHost 侧的转换结果
     *
     * @public
     */
    toCubeState(payload: CoolkitParams, options?: CoolkitToCUBEOptions): CUBEResult;
    /**
     * 将 Cube/iHost 控制指令转换为 CoolKit 侧写入参数。
     *
     * @param request - Cube/iHost 的控制请求
     * @returns CoolKit 侧需要写入的载荷
     *
     * @public
     */
    toCoolkitCommands(request: CUBEParams, options?: CUBEToCoolkitOptions): CoolkitResult;
    /**
     * 将 Cube/iHost 查询数据参数转换为 CoolKit 侧查询参数。
     *
     * @param request - Cube/iHost 的查询请求参数
     * @returns CoolKit 侧需要写入的查询参数
     *
     * @public
     */
    toCoolkitGraph(request: CUBEGraphParams, options?: CUBEGraphToCoolkitGraphOptions): CoolkitGraphResult;
    toCubeGraph(request: CoolkitGraphParams, options?: CoolkitGraphToCUBEGraphOptions): CUBEGraphResult;
    /**
     * 生成同步所需的设备快照（包含完整状态与能力配置）。
     *
     * @param deviceState - 可选的设备原始状态，默认取设备缓存
     * @param options
     * @returns 设备快照
     *
     * @public
     */
    buildSnapshot(deviceState?: Record<string, unknown>, options?: CoolkitToCUBEOptions): CoolkitDeviceSnapshot;
}
/**
 * 多设备转换器的注册与调度器。
 *
 * 维护 `deviceId` 与转换器实例之间的映射关系。
 *
 * @public
 */
export declare class CoolkitConverterRegistry {
    private readonly converters;
    constructor(initialItems?: CloudItem[]);
    /**
     * 注册指定设备，并返回对应的转换器实例。
     *
     * @param item - 云端设备条目
     * @returns 转换器实例
     *
     * @public
     */
    register(item: CloudItem): CoolkitAndCUBEConverter | null;
    /**
     * 删除指定设备的转换器。
     *
     * @param deviceId - 设备标识
     *
     * @public
     */
    unregister(deviceId: string): void;
    /**
     * 获取指定设备的转换器实例。
     *
     * @param deviceId - 设备标识
     * @returns 转换器实例或 `null`
     *
     * @public
     */
    get(deviceId: string): CoolkitAndCUBEConverter | null;
    /**
     * 将 CoolKit 上报载荷转换为 Cube/iHost 状态。
     *
     * @param payload - CoolKit 上报的数据
     * @param options - 转换时的可选配置
     * @returns Cube/iHost 侧的转换结果
     *
     * @public
     */
    toCubeState(payload: CoolkitParams, options?: CoolkitToCUBEOptions): CUBEResult;
    /**
     * 将 Cube/iHost 控制载荷转换为 CoolKit 命令。
     *
     * @param request - Cube/iHost 的控制请求
     * @returns CoolKit 侧的写入结果
     *
     * @public
     */
    toCoolkitCommands(request: CUBEParams, options?: CUBEToCoolkitOptions): CoolkitResult;
    /**
     * 将 Cube/iHost 的查询图表参数转化为 Coolkit 的查询图表参数。
     *
     * @param request - Cube/iHost 的图表请求参数
     * @returns CoolKit 侧长连接/局域网协议的图表请求参数
     *
     * @public
     */
    toCoolkitGraph(request: CUBEGraphParams, options?: CUBEGraphToCoolkitGraphOptions): CoolkitGraphResult;
    /**
     * 将 Coolkit 的图表数据集转化成 CUBE/iHost 侧的图表数据集。
     *
     * @param request - Coolkit 的图表数据集
     * @returns UBE/iHost 侧的图表数据集
     *
     * @public
     */
    toCUBEGraph(request: CoolkitGraphParams, options?: CoolkitGraphToCUBEGraphOptions): CUBEGraphResult;
    /**
     * 获取指定设备的快照信息（包含完整状态与能力配置）。
     *
     * @param deviceId - 设备标识
     * @param deviceState - 可选的设备原始状态
     * @returns 设备快照或 `null`
     *
     * @public
     */
    snapshot(deviceId: string, deviceState?: Record<string, unknown>, options?: CoolkitToCUBEOptions): CoolkitDeviceSnapshot | null;
}
//# sourceMappingURL=index.d.ts.map