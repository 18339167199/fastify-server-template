"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ControlPath = exports.ChannelProtocol = void 0;
/** 通道协议类型 (Channel protocol type) */
var ChannelProtocol;
(function (ChannelProtocol) {
    /** 单通道协议 */
    ChannelProtocol["SINGLE_PROTOCOL"] = "single-protocol";
    /** 单通道使用多通道协议 */
    ChannelProtocol["SINGLE_MULTI_PROTOCOL"] = "single-multi-protocol";
    /** 多通道协议 */
    ChannelProtocol["MULTI_PROTOCOL"] = "multi-protocol";
    /** 不支持通道相关协议 */
    ChannelProtocol["OTHER"] = "other";
})(ChannelProtocol || (exports.ChannelProtocol = ChannelProtocol = {}));
/** 设备局域网控制枚举类型 (Device LAN Control Enumeration Type) */
var ControlPath;
(function (ControlPath) {
    /** 126/165 专用获取设备局域网状态 */
    ControlPath["GET_STATE"] = "getState";
    /** 获取局域网中所有设备的局域网状态 (一般给局域网网关设备用) */
    ControlPath["DEVICES"] = "devices";
    /** 单通道设备控制 */
    ControlPath["SWITCH"] = "switch";
    /** 多通道设备控制 */
    ControlPath["SWITCHES"] = "switches";
    /** 打开关闭灯 */
    ControlPath["LIGHT"] = "light";
    /** 打开关闭风扇，调节风速 */
    ControlPath["FAN"] = "fan";
    /** 控制窗帘位置 */
    ControlPath["LOCATION"] = "location";
    /** 控制窗帘电机 */
    ControlPath["MOTOR_TURN"] = "motorTurn";
    /** 控制 RF 网关通道键值 */
    ControlPath["TRANSMIT"] = "transmit";
    /** -p 子设备控制专用 */
    ControlPath["SUBDEV_CONTROL"] = "subdev/control";
    /** 调整灯的模式及亮度、色温、颜色 */
    ControlPath["DIMMABLE"] = "dimmable";
    /** 设置窗帘开启百分比 */
    ControlPath["SET_CLOSE"] = "setclose";
    /** 监测间隙控制 */
    ControlPath["UI_ACTIVE"] = "uiActive";
    /** 网络指示灯 1 */
    ControlPath["SLED_ONLINE1"] = "sledonline";
    /** 网络指示灯 2 */
    ControlPath["SLED_ONLINE2"] = "sledOnline";
    /** 网络指示灯亮度 */
    ControlPath["SLED_BRIGHT"] = "sledbright";
    /** 单通道通电反应 */
    ControlPath["STARTUP"] = "startup";
    /** 多通道通电反应 */
    ControlPath["STARTUPS"] = "startups";
})(ControlPath || (exports.ControlPath = ControlPath = {}));
//# sourceMappingURL=device.js.map