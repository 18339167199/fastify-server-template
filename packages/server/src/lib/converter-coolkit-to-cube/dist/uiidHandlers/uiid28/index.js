"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const lodash_1 = require("lodash");
const device_1 = require("../../types/coolkit/device");
const uiid_1 = require("../../types/coolkit/uiid");
const capability_1 = require("../../types/cube/capability");
const category_1 = require("../../types/cube/category");
const BaseOperate_1 = __importDefault(require("../BaseOperate"));
const rfUtils_1 = require("./rfUtils");
const tools_1 = require("../common/utils/tools");
/** RF 网关 */
class Uiid28 extends BaseOperate_1.default {
    get remoteDeviceList() {
        return (0, rfUtils_1.getAllRemoteDevicesByRf)(this.device);
    }
    constructor(device) {
        super(device);
    }
    getRemoteDevice(remoteDeviceId) {
        return this.remoteDeviceList.find((item) => item.smartHomeAddonRemoteId === remoteDeviceId);
    }
    getRemoteDeviceByRfChl(rfChl) {
        return this.remoteDeviceList.find((item) => !!item.buttonInfoList.some(({ rfChl: _rfChl }) => _rfChl === rfChl));
    }
    /** 子设备是否是按键 */
    isPress(remoteDevice) {
        const { type } = remoteDevice;
        return [
            rfUtils_1.RemoteDeviceType.SINGLE_CHANNEL_BUTTON,
            rfUtils_1.RemoteDeviceType.DOUBLE_CHANNEL_BUTTON,
            rfUtils_1.RemoteDeviceType.THREE_CHANNEL_BUTTON,
            rfUtils_1.RemoteDeviceType.FOURTH_CHANNEL_BUTTON
        ].includes(type);
    }
    /** 子设备是否是窗帘 */
    isCurtain(remoteDevice) {
        const { type } = remoteDevice;
        return type === rfUtils_1.RemoteDeviceType.CURTAIN;
    }
    /** 子设备是否是报警器 */
    isAlarm(remoteDevice) {
        const { type } = remoteDevice;
        return type === rfUtils_1.RemoteDeviceType.ALARM;
    }
    /** 按键是否学习 */
    isRfChlLearned(remoteDevice, rfChl) {
        return !!remoteDevice.buttonInfoList.find((buttonInfo) => buttonInfo.rfChl === rfChl)?.rfVal;
    }
    /** =================================================== CoolKit 设备状态 => CUBE 设备数据 Begin (CoolKit device status => CUBE device data Begin) =================================================== */
    getRemoteDeviceCategory(remoteDevice) {
        if (this.isPress(remoteDevice)) {
            return category_1.Category.BUTTON;
        }
        else if (this.isCurtain(remoteDevice)) {
            return category_1.Category.CURTAIN;
        }
        else {
            return category_1.Category.SENSOR;
        }
    }
    getRemoteDeviceCapabilities(remoteDevice) {
        const { buttonInfoList } = remoteDevice;
        return buttonInfoList.map((_, index) => ({
            capability: capability_1.Capability.MULTI_PRESS,
            permission: this.isAlarm(remoteDevice) ? capability_1.Permission.UPDATED : capability_1.Permission.UPDATE_UPDATED,
            name: `${index + 1}`,
            settings: {
                actions: {
                    type: 'enum',
                    permission: '01',
                    values: this.isAlarm(remoteDevice) ? ['alarm'] : ['singlePress']
                }
            }
        }));
    }
    /** 此方法同步时用，上报时结果为 {} */
    _coolkitStateToCUBECategoryAndCapabilitiesMiddleware(coolkitState, options) {
        const { remoteDeviceId = '' } = options ?? {};
        const remoteDevice = this.getRemoteDevice(remoteDeviceId);
        // 上报时不返回能力和类别
        if (!remoteDevice)
            return {};
        return {
            category: this.getRemoteDeviceCategory(remoteDevice),
            capabilities: this.getRemoteDeviceCapabilities(remoteDevice)
        };
    }
    /** 此设备 coolkitState => CUBEState 主要用于设备状态上报时用，同步时转换结果为 {} */
    _coolkitStateToCUBEStateMiddleware(coolkitState, options) {
        const { remoteDeviceId } = options ?? {};
        const CUBEState = {};
        // 同步时不需要 state
        if (remoteDeviceId) {
            return CUBEState;
        }
        const rfTrigEntries = Object.entries(coolkitState).filter(([key]) => /^rfTrig\d+$/.test(key));
        const rfChlEntries = Object.entries(coolkitState).filter(([key]) => key === 'rfChl');
        for (const rfTrigEntry of rfTrigEntries) {
            if (!rfTrigEntry)
                continue;
            const [rfTrigStr, _updateTime] = rfTrigEntry;
            const rfChl = rfTrigStr.replace('rfTrig', '');
            const remoteDevice = this.getRemoteDeviceByRfChl(rfChl);
            if (!remoteDevice)
                continue;
            (0, lodash_1.merge)(CUBEState, {
                [remoteDevice.smartHomeAddonRemoteId]: {
                    [capability_1.Capability.MULTI_PRESS]: {
                        [remoteDevice.buttonInfoList.findIndex(({ rfChl: _rfChl }) => _rfChl === rfChl) + 1]: {
                            press: this.isAlarm(remoteDevice) ? 'alarm' : 'singlePress',
                            updateTime: _updateTime
                        }
                    }
                }
            });
        }
        for (const rfChlEntry of rfChlEntries) {
            if (!rfChlEntry)
                continue;
            let [_, rfChl] = rfChlEntry;
            rfChl = `${rfChl}`;
            const remoteDevice = this.getRemoteDeviceByRfChl(rfChl);
            if (!remoteDevice)
                continue;
            (0, lodash_1.merge)(CUBEState, {
                [remoteDevice.smartHomeAddonRemoteId]: {
                    [capability_1.Capability.MULTI_PRESS]: {
                        [remoteDevice.buttonInfoList.findIndex(({ rfChl: _rfChl }) => _rfChl === rfChl) + 1]: {
                            press: this.isAlarm(remoteDevice) ? 'alarm' : 'singlePress',
                            updateTime: new Date().toISOString()
                        }
                    }
                }
            });
        }
        return CUBEState;
    }
    /**
     * UIID28 生成设备快照方法
     *
     * @param deviceState 设备云端状态
     * @param options 额外参数，生成子设备快照需要传入 remoteDeviceId
     * @returns 设备快照
     *
     * @public
     */
    buildSnapshot(deviceState, options) {
        const { remoteDeviceId } = options ?? {};
        if (!remoteDeviceId)
            return super.buildSnapshot(deviceState, options);
        const remoteDevice = this.getRemoteDevice(remoteDeviceId);
        const gatewaySnapshot = super.buildSnapshot(deviceState, options);
        return {
            ...gatewaySnapshot,
            device: {
                ...gatewaySnapshot.device,
                deviceid: remoteDeviceId,
                name: remoteDevice?.name ?? ''
            }
        };
    }
    /** =================================================== CoolKit 设备状态 => CUBE 设备数据 Over (CoolKit device status => CUBE device data Over) =================================================== */
    /** =================================================== CUBE 设备数据 => Coolkit 设备状态 Begin (CoolKit device status => CUBE device data Begin) =================================================== */
    _CUBEStateToCoolkitStateMiddleware(CUBEState, options) {
        const coolkitState = {};
        const { remoteDeviceId = '', isInLan = false } = options ?? {};
        const remoteDevice = this.getRemoteDevice(remoteDeviceId);
        if (!remoteDevice)
            return coolkitState;
        const pressName = Object.keys((0, lodash_1.get)(CUBEState, capability_1.Capability.MULTI_PRESS) ?? {})[0];
        if (!pressName)
            return coolkitState;
        const rfChl = remoteDevice.buttonInfoList[(0, tools_1.toIntNumber)(pressName) - 1].rfChl;
        if (!this.isRfChlLearned(remoteDevice, rfChl))
            return coolkitState;
        (0, lodash_1.assign)(coolkitState, { rfChl: (0, lodash_1.toNumber)(rfChl) });
        if (!isInLan) {
            (0, lodash_1.assign)(coolkitState, {
                cmd: 'transmit'
            });
        }
        return coolkitState;
    }
    convertCUBEDataToCoolkitState({ state, capabilities, options }) {
        const { isInLan = false } = options ?? {};
        if (!isInLan)
            return super.convertCUBEDataToCoolkitState({ state, capabilities, options });
        if (!state)
            return [];
        const coolkitState = this._CUBEStateToCoolkitState(state, options);
        return [
            {
                path: device_1.ControlPath.TRANSMIT,
                state: coolkitState
            }
        ];
    }
}
Uiid28.uiid = uiid_1.Uiid.uiid_28;
exports.default = Uiid28;
//# sourceMappingURL=index.js.map