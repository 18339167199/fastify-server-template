import { ChannelProtocol } from '../types/coolkit/device';
import { CapabilityBody } from '../types/cube/capability';
import { Category } from '../types/cube/category';
import { CoolkitDeviceParams } from '../types/coolkit/deviceParams';
import { CUBEState } from '../types/cube/state';
import { IDevice } from '../lib/coolkit-device-protocol/lib';
import { CUBECapabilityGraphData, CUBECapabilityGraphParams } from '../types/cube/graph';
import { CoolkitGraphToCUBEGraphOptions, CoolkitToCUBEOptions, CUBEToCoolkitOptions, CUBEGraphToCoolkitGraphOptions, CoolkitControlCommands, CoolkitDeviceSnapshot } from '../types/converter';
import { CoolkitDeviceConfig } from '../types/coolkit/deviceGraph';
/** 设备相关操作的公共类 (设备相关操作的公共类) */
export default class BaseDeviceOperate {
    /** 设备的 deviceId (deviceId of device) */
    protected device: IDevice;
    /** 设备默认的设备类别和能力配置 (IDevice default device category and capability configuration) */
    defaultCategoryAndCapabilities: CategoryAndCapabilitiesSnapshot;
    /** 设备支持的通道协议 (Channel protocol supported by the device) */
    protected _channelProtocolType: ChannelProtocol;
    constructor(device: IDevice);
    /** 外部直接获取设备信息 (Get device information associated with handler) */
    get deviceInfo(): IDevice;
    /** 获取设备 UIID (Get device UIID) */
    get uiid(): number;
    /** 多通道设备的通道数 (Number of channels for multi-channel devices) */
    protected get _toggleLength(): number;
    /** =================================================== CoolKit 设备状态 => CUBE 设备数据 Begin (CoolKit device status => CUBE device data Begin) =================================================== */
    /**
     * 将设备状态转换为 CUBE 数据，包括 capabilities、category 和 state
     * Convert device status to CUBE data, including capabilities, category, and state
     *
     * @param coolkitState - 设备云端协议状态
     * @param options - 自定义额外传参
     * @returns - capabilities（能力）、category（类别） 和 state（状态）
     */
    convertCoolkitStateToCubeData(coolkitState: CoolkitDeviceParams, options?: CoolkitToCUBEOptions): {
        state: CUBEState | null | undefined;
        capabilities: CapabilityBody[] | undefined;
        category: Category | undefined;
    };
    /**
     * 将 Coolkit 查询到的图表数据结果转化成 CUBE/iHost 支持的图表数据结果
     * Convert the chart data results queried by Coolkit into chart data results supported by CUBE/iHost
     */
    convertCoolkitGraphResultToCUBEGraphResult?(data: CoolkitDeviceConfig, options?: CoolkitGraphToCUBEGraphOptions): CUBECapabilityGraphData;
    /**
     * Coolkit 设备状态转化成 CUBE 设备状态
     * eWeLink device state is converted into CUBE state
     */
    protected _coolkitStateToCUBEState(coolkitState: CoolkitDeviceParams, capabilities?: CapabilityBody[], options?: CoolkitToCUBEOptions): CUBEState | null;
    /** 通过 Coolkit 状态生成 CUBE category 和 capabilities (Generate CUBE category and capabilities through Coolkit status) */
    protected _coolkitStateToCUBECategoryAndCapabilities(coolkitState: CoolkitDeviceParams, options?: CoolkitToCUBEOptions): CategoryAndCapabilitiesSnapshot;
    protected _coolkitStateToCUBEStateMiddleware?(coolkitState: CoolkitDeviceParams, options?: CoolkitToCUBEOptions): CUBEState;
    protected _coolkitStateToCUBECategoryAndCapabilitiesMiddleware(coolkitState: CoolkitDeviceParams, options?: CoolkitToCUBEOptions): CategoryAndCapabilitiesSnapshot;
    /**
     * 生成同步所需的设备快照（包含完整状态与能力配置）
     *
     * @param deviceState - 可选的设备原始状态，默认取设备缓存
     * @param options
     * @returns 设备快照
     *
     * @public
     */
    buildSnapshot(deviceState?: Record<string, unknown>, options?: CoolkitToCUBEOptions): CoolkitDeviceSnapshot;
    /** =================================================== CoolKit 设备状态 => CUBE 设备数据 Over (CoolKit device status => CUBE device data Over) =================================================== */
    /** =================================================== CUBE 设备数据 => CoolKit 设备状态 Begin (CUBE device data => CoolKit device status Begin) =================================================== */
    /** 将 CUBE 协议数据转换为设备命令参数 (Convert CUBE protocol data into device command parameters) */
    convertCUBEDataToCoolkitState({ state, capabilities, options }: {
        state?: CUBEState;
        capabilities?: CapabilityBody[];
        options?: CUBEToCoolkitOptions;
    }): CoolkitControlCommands;
    convertCubeGraphParamsToCoolkitGraphParams?(params: CUBECapabilityGraphParams, options?: CUBEGraphToCoolkitGraphOptions): Record<string, unknown> | null;
    /** CUBE 能力状态 => Coolkit 设备状态 (CUBE capability status => Coolkit device status) */
    protected _CUBEStateToCoolkitState(CUBEState: CUBEState, options?: CUBEToCoolkitOptions): CoolkitDeviceParams | null;
    /** CUBE 能力配置 => Coolkit 设备状态 (CUBE capability configuration => Coolkit device status) */
    protected _CUBECapabilitiesToCoolkitState?(capabilities: CapabilityBody[]): CoolkitDeviceParams;
    protected _CUBEStateToCoolkitStateMiddleware?(CUBEState: CUBEState, options?: CUBEToCoolkitOptions): CoolkitDeviceParams;
}
export interface CategoryAndCapabilitiesSnapshot {
    category?: Category;
    capabilities?: CapabilityBody[];
}
//# sourceMappingURL=BaseOperate.d.ts.map