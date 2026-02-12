"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RemoteDeviceType = void 0;
exports.getAllRemoteDevicesByRf = getAllRemoteDevicesByRf;
const lodash_1 = require("lodash");
/** Rf 网关子设备类型 */
var RemoteDeviceType;
(function (RemoteDeviceType) {
    /** 单通道按键 */
    RemoteDeviceType["SINGLE_CHANNEL_BUTTON"] = "1";
    /** 双通道按键 */
    RemoteDeviceType["DOUBLE_CHANNEL_BUTTON"] = "2";
    /** 三通道按键 */
    RemoteDeviceType["THREE_CHANNEL_BUTTON"] = "3";
    /** 四通道按键 */
    RemoteDeviceType["FOURTH_CHANNEL_BUTTON"] = "4";
    /** 窗帘 */
    RemoteDeviceType["CURTAIN"] = "5";
    /** 报警器 */
    RemoteDeviceType["ALARM"] = "6";
})(RemoteDeviceType || (exports.RemoteDeviceType = RemoteDeviceType = {}));
/** 获取 Rf 网关下的子设备 */
function getAllRemoteDevicesByRf(device) {
    /** 按键列表 */
    const rfList = (0, lodash_1.get)(device, ['params', 'rfList'], []);
    /** 子设备列表 */
    const subDevices = (0, lodash_1.get)(device, ['tags', 'zyx_info'], []);
    const remoteDeviceList = [];
    subDevices.forEach((item) => {
        if (!item.buttonName)
            return;
        const buttonInfoList = [];
        item.buttonName.forEach((button) => {
            const buttonInfo = {};
            buttonInfo['rfChl'] = `${Object.keys(button)[0]}`;
            buttonInfo['name'] = Object.values(button)[0];
            buttonInfo['rfVal'] = rfList.find((rItem) => Number(rItem.rfChl) === Number(Object.keys(button)[0]))?.rfVal ?? '';
            buttonInfoList.push(buttonInfo);
        });
        remoteDeviceList.push({
            name: item.name,
            type: item.remote_type,
            buttonInfoList,
            smartHomeAddonRemoteId: item.smartHomeAddonRemoteId
        });
    });
    return remoteDeviceList;
}
//# sourceMappingURL=rfUtils.js.map