"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const lodash_1 = require("lodash");
const device_1 = require("../types/coolkit/device");
const capability_1 = require("../types/cube/capability");
const CUBEStateToCoolkitState_1 = __importDefault(require("./common/CUBEStateToCoolkitState"));
const coolkitStateToCUBEState_1 = __importDefault(require("./common/coolkitStateToCUBEState"));
/** 设备相关操作的公共类 (设备相关操作的公共类) */
class BaseDeviceOperate {
    constructor(device) {
        /** 设备支持的通道协议 (Channel protocol supported by the device) */
        this._channelProtocolType = device_1.ChannelProtocol.OTHER;
        this.device = device;
    }
    /** 外部直接获取设备信息 (Get device information associated with handler) */
    get deviceInfo() {
        return this.device;
    }
    /** 获取设备 UIID (Get device UIID) */
    get uiid() {
        return this.device.uiid;
    }
    /** 多通道设备的通道数 (Number of channels for multi-channel devices) */
    get _toggleLength() {
        if (!this.defaultCategoryAndCapabilities) {
            return 1;
        }
        if (!Array.isArray(this.defaultCategoryAndCapabilities.capabilities)) {
            return 1;
        }
        let toggleLength = 0;
        this.defaultCategoryAndCapabilities.capabilities.forEach((item) => {
            if (item.capability === capability_1.Capability.TOGGLE) {
                toggleLength++;
            }
        });
        return toggleLength;
    }
    /** =================================================== CoolKit 设备状态 => CUBE 设备数据 Begin (CoolKit device status => CUBE device data Begin) =================================================== */
    /**
     * 将设备状态转换为 CUBE 数据，包括 capabilities、category 和 state
     * Convert device status to CUBE data, including capabilities, category, and state
     *
     * @param coolkitState - 设备云端协议状态
     * @param options - 自定义额外传参
     * @returns - capabilities（能力）、category（类别） 和 state（状态）
     */
    convertCoolkitStateToCubeData(coolkitState, options) {
        const { category, capabilities } = this._coolkitStateToCUBECategoryAndCapabilities(coolkitState, options);
        const CUBEState = this._coolkitStateToCUBEState(coolkitState, capabilities, options);
        return {
            state: CUBEState,
            category,
            capabilities
        };
    }
    /**
     * Coolkit 设备状态转化成 CUBE 设备状态
     * eWeLink device state is converted into CUBE state
     */
    _coolkitStateToCUBEState(coolkitState, capabilities, options) {
        if (!this.uiid) {
            return null;
        }
        // TODO: 某些全局能力可抽
        const rssi = (0, lodash_1.get)(coolkitState, 'rssi');
        const sledOnline = (0, lodash_1.get)(coolkitState, 'sledOnline');
        const battery = (0, lodash_1.get)(coolkitState, 'battery');
        const isSupportRssi = rssi && capabilities?.find(({ capability }) => capability === capability_1.Capability.RSSI);
        const isSupportNetworkLed = sledOnline && capabilities?.find(({ capability }) => capability === capability_1.Capability.NETWORK_LED);
        const isSupportBattery = battery && capabilities?.find(({ capability }) => capability === capability_1.Capability.BATTERY);
        const isSupportStartup = capabilities?.find(({ capability }) => capability === capability_1.Capability.STARTUP);
        const isSupportToggleStartup = capabilities?.find(({ capability }) => capability === capability_1.Capability.TOGGLE_STARTUP);
        const CUBEState = {};
        if (isSupportRssi) {
            (0, lodash_1.assign)(CUBEState, { [capability_1.Capability.RSSI]: { rssi } });
        }
        if (isSupportNetworkLed) {
            (0, lodash_1.assign)(CUBEState, { [capability_1.Capability.NETWORK_LED]: { powerState: sledOnline } });
        }
        if (isSupportBattery) {
            (0, lodash_1.assign)(CUBEState, { [capability_1.Capability.BATTERY]: { battery } });
        }
        if (isSupportToggleStartup && this._channelProtocolType === device_1.ChannelProtocol.MULTI_PROTOCOL) {
            const configure = (0, lodash_1.get)(coolkitState, 'configure', []);
            if (configure.length > 0) {
                const toggleStartupParams = {};
                configure.forEach((item) => {
                    if ((0, lodash_1.isNumber)(item.outlet)) {
                        (0, lodash_1.set)(toggleStartupParams, `${item.outlet + 1}`, { startup: item.startup });
                    }
                });
                (0, lodash_1.assign)(CUBEState, { [capability_1.Capability.TOGGLE_STARTUP]: toggleStartupParams });
            }
        }
        switch (this._channelProtocolType) {
            case device_1.ChannelProtocol.SINGLE_PROTOCOL:
                (0, lodash_1.assign)(CUBEState, coolkitStateToCUBEState_1.default.getSingleProtocolIHostState(coolkitState));
                isSupportStartup && (0, lodash_1.assign)(CUBEState, coolkitStateToCUBEState_1.default.singleStartup(coolkitState));
                break;
            case device_1.ChannelProtocol.SINGLE_MULTI_PROTOCOL:
                (0, lodash_1.assign)(CUBEState, coolkitStateToCUBEState_1.default.getSingleMultiProtocolIHostState(coolkitState));
                isSupportStartup && (0, lodash_1.assign)(CUBEState, coolkitStateToCUBEState_1.default.singleMultiStartup(coolkitState));
                break;
            case device_1.ChannelProtocol.MULTI_PROTOCOL:
                (0, lodash_1.assign)(CUBEState, coolkitStateToCUBEState_1.default.getMultiProtocolIHostState(coolkitState, this._toggleLength));
                break;
            default:
        }
        (0, lodash_1.assign)(CUBEState, this._coolkitStateToCUBEStateMiddleware?.(coolkitState, options));
        // 去掉对象中不合法的值(Remove illegal value)
        if (CUBEState) {
            Object.keys(CUBEState).forEach((key) => {
                if ((0, lodash_1.isEmpty)(CUBEState[key])) {
                    delete CUBEState[key];
                }
            });
        }
        return CUBEState;
    }
    /** 通过 Coolkit 状态生成 CUBE category 和 capabilities (Generate CUBE category and capabilities through Coolkit status) */
    _coolkitStateToCUBECategoryAndCapabilities(coolkitState, options) {
        const categoryAndCapabilities = this._coolkitStateToCUBECategoryAndCapabilitiesMiddleware(coolkitState, options);
        const { category } = categoryAndCapabilities;
        let capabilities = [...(categoryAndCapabilities.capabilities ?? [])];
        if ((0, lodash_1.get)(coolkitState, 'rssi')) {
            capabilities.push({
                capability: capability_1.Capability.RSSI,
                permission: capability_1.Permission.UPDATED
            });
        }
        if ((0, lodash_1.get)(coolkitState, 'battery')) {
            capabilities.push({
                capability: capability_1.Capability.BATTERY,
                permission: capability_1.Permission.UPDATED
            });
        }
        capabilities = (0, lodash_1.uniqWith)(capabilities, lodash_1.isEqual);
        return { category, capabilities };
    }
    _coolkitStateToCUBECategoryAndCapabilitiesMiddleware(coolkitState, options) {
        return this.defaultCategoryAndCapabilities;
    }
    /**
     * 生成同步所需的设备快照（包含完整状态与能力配置）
     *
     * @param deviceState - 可选的设备原始状态，默认取设备缓存
     * @param options
     * @returns 设备快照
     *
     * @public
     */
    buildSnapshot(deviceState, options) {
        const fallbackState = (deviceState ?? this.device.params ?? {});
        const safeDeviceState = { ...fallbackState };
        const { state, capabilities, category } = this.convertCoolkitStateToCubeData(safeDeviceState, options);
        return {
            device: this.device,
            CUBEState: state ?? null,
            categoryAndCapabilities: {
                capabilities,
                category
            }
        };
    }
    /** =================================================== CoolKit 设备状态 => CUBE 设备数据 Over (CoolKit device status => CUBE device data Over) =================================================== */
    /** =================================================== CUBE 设备数据 => CoolKit 设备状态 Begin (CUBE device data => CoolKit device status Begin) =================================================== */
    /** 将 CUBE 协议数据转换为设备命令参数 (Convert CUBE protocol data into device command parameters) */
    convertCUBEDataToCoolkitState({ state, capabilities, options }) {
        const coolkitState = {};
        const { isInLan = false } = options ?? {};
        if (state) {
            (0, lodash_1.assign)(coolkitState, this._CUBEStateToCoolkitState(state, options));
        }
        if (capabilities) {
            (0, lodash_1.assign)(coolkitState, this._CUBECapabilitiesToCoolkitState?.(capabilities));
        }
        if (!isInLan) {
            return [{ state: coolkitState }];
        }
        // 局域网需要返回设备请求路径
        const coolkitCommandsInLan = [];
        if (coolkitState.sledOnline) {
            coolkitCommandsInLan.push({
                path: device_1.ControlPath.SLED_ONLINE1,
                state: {
                    ...(0, lodash_1.pick)(coolkitState, 'sledOnline')
                }
            });
        }
        switch (this._channelProtocolType) {
            case device_1.ChannelProtocol.SINGLE_PROTOCOL:
                if (coolkitState.switch) {
                    coolkitCommandsInLan.push({
                        path: device_1.ControlPath.SWITCH,
                        state: {
                            ...(0, lodash_1.pick)(coolkitState, 'switch')
                        }
                    });
                }
                if (coolkitState.startup) {
                    coolkitCommandsInLan.push({
                        path: device_1.ControlPath.STARTUP,
                        state: {
                            ...(0, lodash_1.pick)(coolkitState, 'startup')
                        }
                    });
                }
                break;
            case device_1.ChannelProtocol.SINGLE_MULTI_PROTOCOL:
            case device_1.ChannelProtocol.MULTI_PROTOCOL:
                if (coolkitState.switches) {
                    coolkitCommandsInLan.push({
                        path: device_1.ControlPath.SWITCHES,
                        state: {
                            ...(0, lodash_1.pick)(coolkitState, 'switches')
                        }
                    });
                }
                if (coolkitState.configure) {
                    coolkitCommandsInLan.push({
                        path: device_1.ControlPath.STARTUPS,
                        state: {
                            ...(0, lodash_1.pick)(coolkitState, 'configure')
                        }
                    });
                }
                break;
        }
        const isLightControl = [capability_1.Capability.BRIGHTNESS, capability_1.Capability.COLOR_TEMPERATURE, capability_1.Capability.COLOR_RGB].some((ability) => (0, lodash_1.get)(state, [ability]));
        if (isLightControl) {
            coolkitCommandsInLan.push({
                path: device_1.ControlPath.DIMMABLE,
                state: coolkitState
            });
        }
        return coolkitCommandsInLan;
    }
    /** CUBE 能力状态 => Coolkit 设备状态 (CUBE capability status => Coolkit device status) */
    _CUBEStateToCoolkitState(CUBEState, options) {
        if (!this.uiid) {
            return null;
        }
        const coolkitState = {};
        // 网络指示灯全局处理
        const sledOnline = (0, lodash_1.get)(CUBEState, [capability_1.Capability.NETWORK_LED, 'powerState']);
        (0, lodash_1.assign)(coolkitState, { sledOnline });
        switch (this._channelProtocolType) {
            case device_1.ChannelProtocol.SINGLE_PROTOCOL:
                (0, lodash_1.assign)(coolkitState, CUBEStateToCoolkitState_1.default.getSingleProtocolDeviceState(CUBEState));
                (0, lodash_1.assign)(coolkitState, CUBEStateToCoolkitState_1.default.singleStartup(CUBEState));
                break;
            case device_1.ChannelProtocol.SINGLE_MULTI_PROTOCOL:
                (0, lodash_1.assign)(coolkitState, CUBEStateToCoolkitState_1.default.getSingleMultiProtocolDeviceState(CUBEState));
                (0, lodash_1.assign)(coolkitState, CUBEStateToCoolkitState_1.default.singleMultiStartup(CUBEState));
                break;
            case device_1.ChannelProtocol.MULTI_PROTOCOL:
                (0, lodash_1.assign)(coolkitState, CUBEStateToCoolkitState_1.default.getMultiProtocolDeviceState(CUBEState));
                (0, lodash_1.assign)(coolkitState, CUBEStateToCoolkitState_1.default.multiStartup(CUBEState));
                break;
            default:
        }
        (0, lodash_1.assign)(coolkitState, this._CUBEStateToCoolkitStateMiddleware?.(CUBEState, options));
        return coolkitState;
    }
}
exports.default = BaseDeviceOperate;
//# sourceMappingURL=BaseOperate.js.map