"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AlarmThreshold = exports.TrvWorkState = exports.TrvWorkMode = exports.Permission = exports.Capability = void 0;
var Capability;
(function (Capability) {
    /** 电源通断状态 (Power on and off status)*/
    Capability["POWER"] = "power";
    /** 表示无线信号强度 (Indicates wireless signal strength)*/
    Capability["RSSI"] = "rssi";
    /** 固件升级 (Firmware upgrade)*/
    Capability["OTA"] = "ota";
    /** 当前检测 (Current detection)*/
    Capability["DETECT"] = "detect";
    /** 电池剩余电量 (Battery remaining power)*/
    Capability["BATTERY"] = "battery";
    /** 开关能力 (switching ability)*/
    Capability["TOGGLE"] = "toggle";
    /** (窗帘)某种程度的百分比 (Curtains to some extent percentage)*/
    Capability["PERCENTAGE"] = "percentage";
    /** (窗帘)电机开合状态 (Curtain motor opening and closing status)*/
    Capability["MOTOR_CONTROL"] = "motor-control";
    /** (窗帘)电机正反转设置  ( Curtain Motor forward and reverse settings)*/
    Capability["MOTOR_REVERSE"] = "motor-reverse";
    /** 窗帘校准行程 (Curtain calibration stroke) */
    Capability["MOTOR_CLB"] = "motor-clb";
    /** 温度  (temperature)*/
    Capability["TEMPERATURE"] = "temperature";
    /** 相对湿度 (Relative humidity)*/
    Capability["HUMIDITY"] = "humidity";
    /** 按键 (button)*/
    Capability["PRESS"] = "press";
    /** 颜色 (color)*/
    Capability["COLOR_RGB"] = "color-rgb";
    /** 色温 (color temperature)*/
    Capability["COLOR_TEMPERATURE"] = "color-temperature";
    /** 亮度 (brightness)*/
    Capability["BRIGHTNESS"] = "brightness";
    /** 摄像头视频流能力 (Camera video streaming capabilities)*/
    Capability["CAMERA_STREAM"] = "camera-stream";
    /** 通电反应 (energization reaction)*/
    Capability["STARTUP"] = "startup";
    /** 功能配置 (Function configuration)*/
    Capability["CONFIGURATION"] = "configuration";
    /** 水分 (moisture)*/
    Capability["MOISTURE"] = "moisture";
    /** 气压 (air pressure)*/
    Capability["BAROMETRIC_PRESSURE"] = "barometric-pressure";
    /** 风速 (wind speed)*/
    Capability["WIND_SPEED"] = "wind-speed";
    /** 风向 (wind direction)*/
    Capability["WIND_DIRECTION"] = "wind-direction";
    /** 降水量 (precipitation)*/
    Capability["RAINFALL"] = "rainfall";
    /** 光照度 (light illuminance)*/
    Capability["ILLUMINATION"] = "illumination";
    /** 紫外线指数 (UV index)*/
    Capability["ULTRAVIOLET_INDEX"] = "ultraviolet-index";
    /** 二氧化碳 (carbon dioxide)*/
    Capability["CO2"] = "co2";
    /** 电导率 (Conductivity)*/
    Capability["ELECTRICAL_CONDUCTIVITY"] = "electrical-conductivity";
    /** 系统 (system)*/
    Capability["SYSTEM"] = "system";
    /** 电量统计 (Power statistics)*/
    Capability["POWER_CONSUMPTION"] = "power-consumption";
    /** 电压 (Voltage)*/
    Capability["VOLTAGE"] = "voltage";
    /** 功率 (power)*/
    Capability["ELECTRIC_POWER"] = "electric-power";
    /** 电流 (current)*/
    Capability["ELECTRIC_CURRENT"] = "electric-current";
    /** 多通道按键 (Multi-channel buttons)*/
    Capability["MULTI_PRESS"] = "multi-press";
    /** 风扇灯模式 (Fan light mode)*/
    Capability["MODE"] = "mode";
    /** 温度模式感应  (Temperature pattern sensing)*/
    Capability["THERMOSTAT_MODE_DETECT"] = "thermostat-mode-detect";
    /** 表示设备端主动上报识别结果 or 已激活 (Indicates that the device actively reports the recognition results or has been activated.) */
    Capability["IDENTIFY"] = "identify";
    /** 明亮度等级，String类型，必选。可选参数，"brighter"（较亮）、"darker"（较暗）
     * (Brightness level, string type, required. Optional parameters, "brighter" (brighter), "darker" (darker))
     * */
    Capability["ILLUMINATION_LEVEL"] = "illumination-level";
    /**
     * 状态检测保持
     * Status detection keeps
     * */
    Capability["DETECT_HOLD"] = "detect-hold";
    /** 拆除告警， clear: 未被拆除，detected：被拆除 (Demolition alarm, clear: not demolished, detected: demolished) */
    Capability["TAMPER_ALERT"] = "tamper-alert";
    /** 温控阀设置目标数值能力 (Thermostatic valve setting target value capability) */
    Capability["THERMOSTAT_TARGET_SETPOINT"] = "thermostat-target-setpoint";
    /** 温控阀能力 (Thermostatic valve capability) */
    Capability["THERMOSTAT"] = "thermostat";
    /** 子组件电压检测 (sub component voltage detection) */
    Capability["TOGGLE_VOLTAGE"] = "toggle-voltage";
    /** 子组件电流检测 (sub component current sensing)*/
    Capability["TOGGLE_ELECTRIC_CURRENT"] = "toggle-electric-current";
    /** 子组件功率检测 (sub component power detection)*/
    Capability["TOGGLE_ELECTRIC_POWER"] = "toggle-electric-power";
    /** 子组件电量统计 (sub component power statistics)*/
    Capability["TOGGLE_POWER_CONSUMPTION"] = "toggle-power-consumption";
    /** 子组件识别/激活(Sub component identification/activation) */
    Capability["TOGGLE_IDENTIFY"] = "toggle-identify";
    // 传感器细分出来的新增能力
    /** 烟雾检测 */
    Capability["SMOKE"] = "smoke";
    /** 门磁开合检测 */
    Capability["CONTACT"] = "contact";
    /** 人体移动监测 */
    Capability["MOTION"] = "motion";
    /** 水浸检测 */
    Capability["WATER_LEAK"] = "water-leak";
    /**
     * 通道继电器分离  "enable": false, // 表示继电器分离模式是否开启。必选，Boolean类型。true 表示开启，false 表示关闭。
     * Channel relay separation "enable": false, // Indicates whether the relay separation mode is enabled. Required, Boolean type. true indicates enabled, false indicates disabled.
     */
    Capability["TOGGLE_RELAY_SEPARATE"] = "toggle-relay-separate";
    /** 通道上电保持(Channel power-on retention) */
    Capability["TOGGLE_STARTUP"] = "toggle-startup";
    /** 灌溉 */
    Capability["IRRIGATION"] = "irrigation";
    /** 故障 */
    Capability["FAULT"] = "fault";
    /** 链路质量 */
    Capability["LQI"] = "lqi";
    /** 点动 */
    Capability["INCHING"] = "inching";
    /**
     * 网络指示灯
     * "powerState": "on", // 字段 powerState 表示网络指示灯状态，必选。String 类型，on 表示打开，off 表示关闭
     */
    Capability["NETWORK_LED"] = "network-led";
    /** 阈值 */
    Capability["THRESHOLD_BREAKER"] = "threshold-breaker";
    /** 开关模式 */
    Capability["SWITCH_MODE"] = "switch-mode";
    /** 背光指示灯 */
    Capability["BACKLIGHT_LED"] = "backlight-led";
    /** 电机运行模式 */
    Capability["MOTOR_MODE"] = "motor-mode";
    /** 外接属于设备外接各种其他设备。并且外接仅支持上报 "externalState": "press" */
    Capability["TOGGLE_EXTERNAL"] = "toggle-external";
    /** PM2.5 */
    Capability["PM25"] = "pm25";
    /** PM10 */
    Capability["PM10"] = "pm10";
    /** 告警 (Alarm) */
    Capability["ALARM"] = "alarm";
    /** 通用指示灯 (General indicator light) */
    Capability["INDICATOR_LED"] = "indicator-led";
})(Capability || (exports.Capability = Capability = {}));
var Permission;
(function (Permission) {
    Permission["READ"] = "read";
    Permission["READ_WRITE"] = "readWrite";
    Permission["WRITE"] = "write";
    /** 设备不可控制不可上报不可配置不可查询 */
    Permission["NONE"] = "0000";
    /** 设备可控制 */
    Permission["UPDATE"] = "1000";
    /** 设备可上报 */
    Permission["UPDATED"] = "0100";
    /** 设备可配置 */
    Permission["CONFIGURE"] = "0010";
    /** 设备可查询 */
    Permission["QUERY"] = "0001";
    /** 设备可控制可上报 */
    Permission["UPDATE_UPDATED"] = "1100";
    /** 设备可控制可配置 */
    Permission["UPDATE_CONFIGURE"] = "1010";
    /** 设备可控制可查询 */
    Permission["UPDATE_QUERY"] = "1001";
    /** 设备可上报可配置 */
    Permission["UPDATED_CONFIGURE"] = "0110";
    /** 设备可上报可查询 */
    Permission["UPDATED_QUERY"] = "0101";
    /** 设备可配置可查询 */
    Permission["CONFIGURE_QUERY"] = "0011";
    /** 设备可控制可上报可配置 */
    Permission["UPDATE_UPDATED_CONFIGURE"] = "1110";
    /** 设备可控制可上报可查询 */
    Permission["UPDATE_UPDATED_QUERY"] = "1101";
    /** 设备可控制可配置可查询 */
    Permission["UPDATE_CONFIGURE_QUERY"] = "1011";
    /** 设备可上报可配置可查询 */
    Permission["UPDATED_CONFIGURE_QUERY"] = "0111";
    /** 设备可控制可上报可配置可查询 */
    Permission["UPDATE_UPDATED_CONFIGURE_QUERY"] = "1111";
})(Permission || (exports.Permission = Permission = {}));
/** 温控阀工作模式 (TRV working mode) */
var TrvWorkMode;
(function (TrvWorkMode) {
    /** 手动模式 (manual mode) */
    TrvWorkMode["MANUAL"] = "MANUAL";
    /** 关闭-防霜冻模式 (eco mode) */
    TrvWorkMode["ECO"] = "ECO";
    /** 自动模式 (auto mode) */
    TrvWorkMode["AUTO"] = "AUTO";
})(TrvWorkMode || (exports.TrvWorkMode = TrvWorkMode = {}));
/** 温控阀状态 (TRV work state) */
var TrvWorkState;
(function (TrvWorkState) {
    /** 保温中 (inactive) */
    TrvWorkState["INACTIVE"] = "INACTIVE";
    /** 加热中 (heating) */
    TrvWorkState["HEATING"] = "HEATING";
})(TrvWorkState || (exports.TrvWorkState = TrvWorkState = {}));
/** 告警状态（Alarm state） */
var AlarmThreshold;
(function (AlarmThreshold) {
    /** 正常 (excellent) */
    AlarmThreshold["EXCELLENT"] = "excellent";
    /** 良好 (good) */
    AlarmThreshold["GOOD"] = "good";
    /** 较差 (fair) */
    AlarmThreshold["UNHEALTHY"] = "unhealthy";
})(AlarmThreshold || (exports.AlarmThreshold = AlarmThreshold = {}));
//# sourceMappingURL=capability.js.map