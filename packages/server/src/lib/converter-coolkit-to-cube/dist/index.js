"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CoolkitConverterRegistry = exports.CoolkitAndCUBEConverter = void 0;
const uiid_1 = require("./constants/uiid");
const initCloud_1 = require("./utils/coolkit/initCloud");
const lib_1 = require("./lib/coolkit-device-protocol/lib");
/**
 * 负责 CoolKit 与 Cube/iHost 之间的双向数据转换。
 *
 * @public
 */
class CoolkitAndCUBEConverter {
    constructor(device, handler) {
        this.device = device;
        this.uiidHandler = handler;
    }
    /**
     * 根据云端返回的设备条目创建转换器实例。
     *
     * @param item - 云端设备条目
     * @returns 转换器实例
     *
     * @public
     */
    static fromCloudItem(item) {
        if (!(0, initCloud_1.isDeviceItem)(item)) {
            throw new Error('Cloud item not supported!');
        }
        const device = (0, lib_1.initDeviceList)([item]).devices[0];
        const UiidHandler = uiid_1.uiidMap.get(device.uiid);
        if (!UiidHandler) {
            throw new Error(`UIID ${device.uiid} not supported!`);
        }
        const handler = new UiidHandler(device);
        return new CoolkitAndCUBEConverter(device, handler);
    }
    /**
     * 尝试根据云端条目创建转换器，若不支持则返回 `null`。
     *
     * @param item - 云端设备条目
     * @returns 转换器实例或 `null`
     *
     * @public
     */
    static tryCreate(item) {
        try {
            return CoolkitAndCUBEConverter.fromCloudItem(item);
        }
        catch {
            return null;
        }
    }
    /**
     * 设备唯一标识。
     *
     * @public
     */
    get deviceId() {
        return this.device.deviceid;
    }
    /**
     * 设备的完整信息对象。
     *
     * @public
     */
    get deviceInfo() {
        return this.device;
    }
    /**
     * 将 CoolKit 上报载荷转换为 Cube/iHost 状态。
     *
     * @param payload - CoolKit 上报的数据
     * @param options - 转换时的可选配置
     * @returns Cube/iHost 侧的转换结果
     *
     * @public
     */
    toCubeState(payload, options) {
        if (payload.deviceId !== this.deviceId) {
            throw new Error(`Payload deviceId ${payload.deviceId} does not match converter device ${this.deviceId}`);
        }
        const result = {
            deviceId: this.deviceId,
            data: {
                state: null
            }
        };
        const { state, category, capabilities } = this.uiidHandler.convertCoolkitStateToCubeData(payload.data.params, options);
        result.data.state = state;
        result.data.capabilities = capabilities;
        result.data.category = category;
        return result;
    }
    /**
     * 将 Cube/iHost 控制指令转换为 CoolKit 侧写入参数。
     *
     * @param request - Cube/iHost 的控制请求
     * @returns CoolKit 侧需要写入的载荷
     *
     * @public
     */
    toCoolkitCommands(request, options) {
        if (request.deviceId !== this.deviceId) {
            throw new Error(`Command target ${request.deviceId} does not match converter device ${this.deviceId}`);
        }
        const result = {
            deviceId: this.deviceId,
            data: {
                params: []
            }
        };
        const { state, capabilities = [] } = request.data;
        const params = this.uiidHandler.convertCUBEDataToCoolkitState({ state, capabilities, options });
        if (!params || Object.keys(params).length === 0) {
            return result;
        }
        result.data.params = params;
        return result;
    }
    /**
     * 将 Cube/iHost 查询数据参数转换为 CoolKit 侧查询参数。
     *
     * @param request - Cube/iHost 的查询请求参数
     * @returns CoolKit 侧需要写入的查询参数
     *
     * @public
     */
    toCoolkitGraph(request, options) {
        if (request.deviceId !== this.deviceId) {
            throw new Error(`Graph target ${request.deviceId} does not match converter device ${this.deviceId}`);
        }
        if (!this.uiidHandler.convertCubeGraphParamsToCoolkitGraphParams) {
            throw new Error(`UIID${this.uiidHandler.uiid} does not support convert query chart historical params`);
        }
        return {
            deviceId: this.device.deviceid,
            data: this.uiidHandler.convertCubeGraphParamsToCoolkitGraphParams(request.data, options)
        };
    }
    toCubeGraph(request, options) {
        if (request.deviceId !== this.deviceId) {
            throw new Error(`Graph target ${request.deviceId} does not match converter device ${this.deviceId}`);
        }
        if (!this.uiidHandler.convertCoolkitGraphResultToCUBEGraphResult) {
            throw new Error(`UIID${this.uiidHandler.uiid} does not support convert chart historical data`);
        }
        return {
            deviceId: this.device.deviceid,
            data: this.uiidHandler.convertCoolkitGraphResultToCUBEGraphResult(request.data, options)
        };
    }
    /**
     * 生成同步所需的设备快照（包含完整状态与能力配置）。
     *
     * @param deviceState - 可选的设备原始状态，默认取设备缓存
     * @param options
     * @returns 设备快照
     *
     * @public
     */
    buildSnapshot(deviceState, options) {
        return this.uiidHandler.buildSnapshot(deviceState, options);
    }
}
exports.CoolkitAndCUBEConverter = CoolkitAndCUBEConverter;
/**
 * 多设备转换器的注册与调度器。
 *
 * 维护 `deviceId` 与转换器实例之间的映射关系。
 *
 * @public
 */
class CoolkitConverterRegistry {
    constructor(initialItems) {
        this.converters = new Map();
        initialItems?.forEach((item) => {
            const converter = CoolkitAndCUBEConverter.tryCreate(item);
            if (converter) {
                this.converters.set(converter.deviceId, converter);
            }
        });
    }
    /**
     * 注册指定设备，并返回对应的转换器实例。
     *
     * @param item - 云端设备条目
     * @returns 转换器实例
     *
     * @public
     */
    register(item) {
        try {
            const converter = CoolkitAndCUBEConverter.fromCloudItem(item);
            this.converters.set(converter.deviceId, converter);
            return converter;
        }
        catch {
            return null;
        }
    }
    /**
     * 删除指定设备的转换器。
     *
     * @param deviceId - 设备标识
     *
     * @public
     */
    unregister(deviceId) {
        this.converters.delete(deviceId);
    }
    /**
     * 获取指定设备的转换器实例。
     *
     * @param deviceId - 设备标识
     * @returns 转换器实例或 `null`
     *
     * @public
     */
    get(deviceId) {
        return this.converters.get(deviceId) ?? null;
    }
    /**
     * 将 CoolKit 上报载荷转换为 Cube/iHost 状态。
     *
     * @param payload - CoolKit 上报的数据
     * @param options - 转换时的可选配置
     * @returns Cube/iHost 侧的转换结果
     *
     * @public
     */
    toCubeState(payload, options) {
        const converter = this.converters.get(payload.deviceId);
        if (!converter) {
            return {
                deviceId: payload.deviceId,
                data: {
                    state: null
                }
            };
        }
        return converter.toCubeState(payload, options);
    }
    /**
     * 将 Cube/iHost 控制载荷转换为 CoolKit 命令。
     *
     * @param request - Cube/iHost 的控制请求
     * @returns CoolKit 侧的写入结果
     *
     * @public
     */
    toCoolkitCommands(request, options) {
        const converter = this.converters.get(request.deviceId);
        if (!converter) {
            return {
                deviceId: request.deviceId,
                data: {
                    params: []
                }
            };
        }
        return converter.toCoolkitCommands(request, options);
    }
    /**
     * 将 Cube/iHost 的查询图表参数转化为 Coolkit 的查询图表参数。
     *
     * @param request - Cube/iHost 的图表请求参数
     * @returns CoolKit 侧长连接/局域网协议的图表请求参数
     *
     * @public
     */
    toCoolkitGraph(request, options) {
        const converter = this.converters.get(request.deviceId);
        if (!converter) {
            return {
                deviceId: request.deviceId,
                data: {}
            };
        }
        return converter.toCoolkitGraph(request, options);
    }
    /**
     * 将 Coolkit 的图表数据集转化成 CUBE/iHost 侧的图表数据集。
     *
     * @param request - Coolkit 的图表数据集
     * @returns UBE/iHost 侧的图表数据集
     *
     * @public
     */
    toCUBEGraph(request, options) {
        const converter = this.converters.get(request.deviceId);
        if (!converter) {
            return {
                deviceId: request.deviceId,
                data: {}
            };
        }
        return converter.toCubeGraph(request, options);
    }
    /**
     * 获取指定设备的快照信息（包含完整状态与能力配置）。
     *
     * @param deviceId - 设备标识
     * @param deviceState - 可选的设备原始状态
     * @returns 设备快照或 `null`
     *
     * @public
     */
    snapshot(deviceId, deviceState, options) {
        const converter = this.converters.get(deviceId);
        if (!converter) {
            return null;
        }
        return converter.buildSnapshot(deviceState, options);
    }
}
exports.CoolkitConverterRegistry = CoolkitConverterRegistry;
//# sourceMappingURL=index.js.map