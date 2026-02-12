export declare enum Capability {
    /** 电源通断状态 (Power on and off status)*/
    POWER = "power",
    /** 表示无线信号强度 (Indicates wireless signal strength)*/
    RSSI = "rssi",
    /** 固件升级 (Firmware upgrade)*/
    OTA = "ota",
    /** 当前检测 (Current detection)*/
    DETECT = "detect",
    /** 电池剩余电量 (Battery remaining power)*/
    BATTERY = "battery",
    /** 开关能力 (switching ability)*/
    TOGGLE = "toggle",
    /** (窗帘)某种程度的百分比 (Curtains to some extent percentage)*/
    PERCENTAGE = "percentage",
    /** (窗帘)电机开合状态 (Curtain motor opening and closing status)*/
    MOTOR_CONTROL = "motor-control",
    /** (窗帘)电机正反转设置  ( Curtain Motor forward and reverse settings)*/
    MOTOR_REVERSE = "motor-reverse",
    /** 窗帘校准行程 (Curtain calibration stroke) */
    MOTOR_CLB = "motor-clb",
    /** 温度  (temperature)*/
    TEMPERATURE = "temperature",
    /** 相对湿度 (Relative humidity)*/
    HUMIDITY = "humidity",
    /** 按键 (button)*/
    PRESS = "press",
    /** 颜色 (color)*/
    COLOR_RGB = "color-rgb",
    /** 色温 (color temperature)*/
    COLOR_TEMPERATURE = "color-temperature",
    /** 亮度 (brightness)*/
    BRIGHTNESS = "brightness",
    /** 摄像头视频流能力 (Camera video streaming capabilities)*/
    CAMERA_STREAM = "camera-stream",
    /** 通电反应 (energization reaction)*/
    STARTUP = "startup",
    /** 功能配置 (Function configuration)*/
    CONFIGURATION = "configuration",
    /** 水分 (moisture)*/
    MOISTURE = "moisture",
    /** 气压 (air pressure)*/
    BAROMETRIC_PRESSURE = "barometric-pressure",
    /** 风速 (wind speed)*/
    WIND_SPEED = "wind-speed",
    /** 风向 (wind direction)*/
    WIND_DIRECTION = "wind-direction",
    /** 降水量 (precipitation)*/
    RAINFALL = "rainfall",
    /** 光照度 (light illuminance)*/
    ILLUMINATION = "illumination",
    /** 紫外线指数 (UV index)*/
    ULTRAVIOLET_INDEX = "ultraviolet-index",
    /** 二氧化碳 (carbon dioxide)*/
    CO2 = "co2",
    /** 电导率 (Conductivity)*/
    ELECTRICAL_CONDUCTIVITY = "electrical-conductivity",
    /** 系统 (system)*/
    SYSTEM = "system",
    /** 电量统计 (Power statistics)*/
    POWER_CONSUMPTION = "power-consumption",
    /** 电压 (Voltage)*/
    VOLTAGE = "voltage",
    /** 功率 (power)*/
    ELECTRIC_POWER = "electric-power",
    /** 电流 (current)*/
    ELECTRIC_CURRENT = "electric-current",
    /** 多通道按键 (Multi-channel buttons)*/
    MULTI_PRESS = "multi-press",
    /** 风扇灯模式 (Fan light mode)*/
    MODE = "mode",
    /** 温度模式感应  (Temperature pattern sensing)*/
    THERMOSTAT_MODE_DETECT = "thermostat-mode-detect",
    /** 表示设备端主动上报识别结果 or 已激活 (Indicates that the device actively reports the recognition results or has been activated.) */
    IDENTIFY = "identify",
    /** 明亮度等级，String类型，必选。可选参数，"brighter"（较亮）、"darker"（较暗）
     * (Brightness level, string type, required. Optional parameters, "brighter" (brighter), "darker" (darker))
     * */
    ILLUMINATION_LEVEL = "illumination-level",
    /**
     * 状态检测保持
     * Status detection keeps
     * */
    DETECT_HOLD = "detect-hold",
    /** 拆除告警， clear: 未被拆除，detected：被拆除 (Demolition alarm, clear: not demolished, detected: demolished) */
    TAMPER_ALERT = "tamper-alert",
    /** 温控阀设置目标数值能力 (Thermostatic valve setting target value capability) */
    THERMOSTAT_TARGET_SETPOINT = "thermostat-target-setpoint",
    /** 温控阀能力 (Thermostatic valve capability) */
    THERMOSTAT = "thermostat",
    /** 子组件电压检测 (sub component voltage detection) */
    TOGGLE_VOLTAGE = "toggle-voltage",
    /** 子组件电流检测 (sub component current sensing)*/
    TOGGLE_ELECTRIC_CURRENT = "toggle-electric-current",
    /** 子组件功率检测 (sub component power detection)*/
    TOGGLE_ELECTRIC_POWER = "toggle-electric-power",
    /** 子组件电量统计 (sub component power statistics)*/
    TOGGLE_POWER_CONSUMPTION = "toggle-power-consumption",
    /** 子组件识别/激活(Sub component identification/activation) */
    TOGGLE_IDENTIFY = "toggle-identify",
    /** 烟雾检测 */
    SMOKE = "smoke",
    /** 门磁开合检测 */
    CONTACT = "contact",
    /** 人体移动监测 */
    MOTION = "motion",
    /** 水浸检测 */
    WATER_LEAK = "water-leak",
    /**
     * 通道继电器分离  "enable": false, // 表示继电器分离模式是否开启。必选，Boolean类型。true 表示开启，false 表示关闭。
     * Channel relay separation "enable": false, // Indicates whether the relay separation mode is enabled. Required, Boolean type. true indicates enabled, false indicates disabled.
     */
    TOGGLE_RELAY_SEPARATE = "toggle-relay-separate",
    /** 通道上电保持(Channel power-on retention) */
    TOGGLE_STARTUP = "toggle-startup",
    /** 灌溉 */
    IRRIGATION = "irrigation",
    /** 故障 */
    FAULT = "fault",
    /** 链路质量 */
    LQI = "lqi",
    /** 点动 */
    INCHING = "inching",
    /**
     * 网络指示灯
     * "powerState": "on", // 字段 powerState 表示网络指示灯状态，必选。String 类型，on 表示打开，off 表示关闭
     */
    NETWORK_LED = "network-led",
    /** 阈值 */
    THRESHOLD_BREAKER = "threshold-breaker",
    /** 开关模式 */
    SWITCH_MODE = "switch-mode",
    /** 背光指示灯 */
    BACKLIGHT_LED = "backlight-led",
    /** 电机运行模式 */
    MOTOR_MODE = "motor-mode",
    /** 外接属于设备外接各种其他设备。并且外接仅支持上报 "externalState": "press" */
    TOGGLE_EXTERNAL = "toggle-external",
    /** PM2.5 */
    PM25 = "pm25",
    /** PM10 */
    PM10 = "pm10",
    /** 告警 (Alarm) */
    ALARM = "alarm",
    /** 通用指示灯 (General indicator light) */
    INDICATOR_LED = "indicator-led"
}
export declare enum Permission {
    READ = "read",
    READ_WRITE = "readWrite",
    WRITE = "write",
    /** 设备不可控制不可上报不可配置不可查询 */
    NONE = "0000",
    /** 设备可控制 */
    UPDATE = "1000",
    /** 设备可上报 */
    UPDATED = "0100",
    /** 设备可配置 */
    CONFIGURE = "0010",
    /** 设备可查询 */
    QUERY = "0001",
    /** 设备可控制可上报 */
    UPDATE_UPDATED = "1100",
    /** 设备可控制可配置 */
    UPDATE_CONFIGURE = "1010",
    /** 设备可控制可查询 */
    UPDATE_QUERY = "1001",
    /** 设备可上报可配置 */
    UPDATED_CONFIGURE = "0110",
    /** 设备可上报可查询 */
    UPDATED_QUERY = "0101",
    /** 设备可配置可查询 */
    CONFIGURE_QUERY = "0011",
    /** 设备可控制可上报可配置 */
    UPDATE_UPDATED_CONFIGURE = "1110",
    /** 设备可控制可上报可查询 */
    UPDATE_UPDATED_QUERY = "1101",
    /** 设备可控制可配置可查询 */
    UPDATE_CONFIGURE_QUERY = "1011",
    /** 设备可上报可配置可查询 */
    UPDATED_CONFIGURE_QUERY = "0111",
    /** 设备可控制可上报可配置可查询 */
    UPDATE_UPDATED_CONFIGURE_QUERY = "1111"
}
export interface CapabilityBody {
    capability: string;
    permission: Permission;
    name?: string;
    configuration?: {
        actions?: string[];
        [key: string]: any;
    };
    settings?: {
        actions?: {
            type: string;
            permission: string;
            values: string[];
        };
        [key: string]: any;
    };
}
/** 温控阀工作模式 (TRV working mode) */
export declare enum TrvWorkMode {
    /** 手动模式 (manual mode) */
    MANUAL = "MANUAL",
    /** 关闭-防霜冻模式 (eco mode) */
    ECO = "ECO",
    /** 自动模式 (auto mode) */
    AUTO = "AUTO"
}
/** 温控阀状态 (TRV work state) */
export declare enum TrvWorkState {
    /** 保温中 (inactive) */
    INACTIVE = "INACTIVE",
    /** 加热中 (heating) */
    HEATING = "HEATING"
}
/** 告警状态（Alarm state） */
export declare enum AlarmThreshold {
    /** 正常 (excellent) */
    EXCELLENT = "excellent",
    /** 良好 (good) */
    GOOD = "good",
    /** 较差 (fair) */
    UNHEALTHY = "unhealthy"
}
//# sourceMappingURL=capability.d.ts.map