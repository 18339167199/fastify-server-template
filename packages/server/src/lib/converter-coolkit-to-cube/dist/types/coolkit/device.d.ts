/** 通道协议类型 (Channel protocol type) */
export declare enum ChannelProtocol {
    /** 单通道协议 */
    SINGLE_PROTOCOL = "single-protocol",
    /** 单通道使用多通道协议 */
    SINGLE_MULTI_PROTOCOL = "single-multi-protocol",
    /** 多通道协议 */
    MULTI_PROTOCOL = "multi-protocol",
    /** 不支持通道相关协议 */
    OTHER = "other"
}
/** 设备局域网控制枚举类型 (Device LAN Control Enumeration Type) */
export declare enum ControlPath {
    /** 126/165 专用获取设备局域网状态 */
    GET_STATE = "getState",
    /** 获取局域网中所有设备的局域网状态 (一般给局域网网关设备用) */
    DEVICES = "devices",
    /** 单通道设备控制 */
    SWITCH = "switch",
    /** 多通道设备控制 */
    SWITCHES = "switches",
    /** 打开关闭灯 */
    LIGHT = "light",
    /** 打开关闭风扇，调节风速 */
    FAN = "fan",
    /** 控制窗帘位置 */
    LOCATION = "location",
    /** 控制窗帘电机 */
    MOTOR_TURN = "motorTurn",
    /** 控制 RF 网关通道键值 */
    TRANSMIT = "transmit",
    /** -p 子设备控制专用 */
    SUBDEV_CONTROL = "subdev/control",
    /** 调整灯的模式及亮度、色温、颜色 */
    DIMMABLE = "dimmable",
    /** 设置窗帘开启百分比 */
    SET_CLOSE = "setclose",
    /** 监测间隙控制 */
    UI_ACTIVE = "uiActive",
    /** 网络指示灯 1 */
    SLED_ONLINE1 = "sledonline",
    /** 网络指示灯 2 */
    SLED_ONLINE2 = "sledOnline",
    /** 网络指示灯亮度 */
    SLED_BRIGHT = "sledbright",
    /** 单通道通电反应 */
    STARTUP = "startup",
    /** 多通道通电反应 */
    STARTUPS = "startups"
}
//# sourceMappingURL=device.d.ts.map