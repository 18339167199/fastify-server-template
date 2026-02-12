"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Uiid = void 0;
/**
 * 映射到云端设备的UIID
 * (Map to the uiid of the cloud device)
 */
var Uiid;
(function (Uiid) {
    /** 单通道插座 (single channel socket)*/
    Uiid[Uiid["uiid_1"] = 1] = "uiid_1";
    /** 双通道插座 (Dual channel socket)*/
    Uiid[Uiid["uiid_2"] = 2] = "uiid_2";
    /** 三通道插座 (Three channel socket) */
    Uiid[Uiid["uiid_3"] = 3] = "uiid_3";
    /** 四通道插座 (Four channel socket)*/
    Uiid[Uiid["uiid_4"] = 4] = "uiid_4";
    /** 单通道开关 (single channel switch)*/
    Uiid[Uiid["uiid_6"] = 6] = "uiid_6";
    /** 双通道开关 (Dual channel switch)*/
    Uiid[Uiid["uiid_7"] = 7] = "uiid_7";
    /** 三通道开关 (Three channel switch)*/
    Uiid[Uiid["uiid_8"] = 8] = "uiid_8";
    /** 四通道开关 (Four channel switch)*/
    Uiid[Uiid["uiid_9"] = 9] = "uiid_9";
    /** 单通道开关 (single channel switch)*/
    Uiid[Uiid["uiid_14"] = 14] = "uiid_14";
    /** UIID：32-功率检测插座过载告警 (32-Power detection socket overload alarm)*/
    Uiid[Uiid["uiid_32"] = 32] = "uiid_32";
    /** 单通道插座-多通道版 (Single channel socket Multi-channel version )*/
    Uiid[Uiid["uiid_77"] = 77] = "uiid_77";
    /** 单通道插座-多通道版(Single channel socket Multi-channel version ) */
    Uiid[Uiid["uiid_78"] = 78] = "uiid_78";
    /** 单通道(多通道协议) */
    Uiid[Uiid["uiid_112"] = 112] = "uiid_112";
    /** 双通道(多通道协议) */
    Uiid[Uiid["uiid_113"] = 113] = "uiid_113";
    /** 三通道(多通道协议) */
    Uiid[Uiid["uiid_114"] = 114] = "uiid_114";
    /** UIID：133 - HMI墙面开关(Hmi wall switch) */
    Uiid[Uiid["uiid_133"] = 133] = "uiid_133";
    /** 单通道开关 (single channel switch) */
    Uiid[Uiid["uiid_138"] = 138] = "uiid_138";
    /** 单通道开关 (single channel switch)*/
    Uiid[Uiid["uiid_160"] = 160] = "uiid_160";
    /** POWS3-显示屏版本 (Display version)*/
    Uiid[Uiid["uiid_190"] = 190] = "uiid_190";
    /** 双通道开关 -- 轻智能  (Dual channel switch --light intelligence)*/
    Uiid[Uiid["uiid_161"] = 161] = "uiid_161";
    /** 三通道开关 -- 轻智能  (Three-channel switch --light intelligence)*/
    Uiid[Uiid["uiid_162"] = 162] = "uiid_162";
    /** 单路调光灯 (Single channel dimming light)*/
    Uiid[Uiid["uiid_44"] = 44] = "uiid_44";
    /** 功率检测插座过载告警 -- 多通道协议 (Power detection socket overload alarm --multi-channel protocol)*/
    Uiid[Uiid["uiid_182"] = 182] = "uiid_182";
    /** 双色冷暖灯 (双色冷暖灯)*/
    Uiid[Uiid["uiid_103"] = 103] = "uiid_103";
    /** UIID：104 - RGB五色灯_支持随调和场景 ( RGB five-color lights support adjusting scenes)*/
    Uiid[Uiid["uiid_104"] = 104] = "uiid_104";
    /** 双通道开关  (Dual channel switch)*/
    Uiid[Uiid["uiid_139"] = 139] = "uiid_139";
    /** GSM 单通道插座  (GSM single channel socket)*/
    Uiid[Uiid["uiid_107"] = 107] = "uiid_107";
    /** 四通道开关 (Four channel switch)*/
    Uiid[Uiid["uiid_141"] = 141] = "uiid_141";
    /** 三通道开关 (Three channel switch)*/
    Uiid[Uiid["uiid_140"] = 140] = "uiid_140";
    /** 双色冷暖灯_支持2.4G轻智能 (Dual-color heating and cooling lamp supports 2.4g light intelligence)*/
    Uiid[Uiid["uiid_135"] = 135] = "uiid_135";
    /** RGB五色灯_支持2.4G轻智能 (RGB five-color lamp supports 2.4g light intelligence)*/
    Uiid[Uiid["uiid_136"] = 136] = "uiid_136";
    /** 单通道触摸开关 (Single channel touch switch)*/
    Uiid[Uiid["uiid_209"] = 209] = "uiid_209";
    /** 双通道触摸开关 (Dual channel touch switch)*/
    Uiid[Uiid["uiid_210"] = 210] = "uiid_210";
    /** 三通道触摸开关 (Three channel touch switch)*/
    Uiid[Uiid["uiid_211"] = 211] = "uiid_211";
    /** 四通道触摸开关 (Four channel touch switch)*/
    Uiid[Uiid["uiid_212"] = 212] = "uiid_212";
    /** 单通道插座  (single channel socket)*/
    Uiid[Uiid["uiid_191"] = 191] = "uiid_191";
    /** 恒温恒湿改装件 (Constant temperature and humidity modification parts)*/
    Uiid[Uiid["uiid_181"] = 181] = "uiid_181";
    /** 多功能双通道电量检测开关 (Multifunctional dual-channel power detection switch)*/
    Uiid[Uiid["uiid_126"] = 126] = "uiid_126";
    /** 恒温恒湿改装件 (Constant temperature and humidity modification parts)*/
    Uiid[Uiid["uiid_15"] = 15] = "uiid_15";
    /** iFan03智能风扇灯 (I fan03 smart fan light)*/
    Uiid[Uiid["uiid_34"] = 34] = "uiid_34";
    /** dual r3 lite 多功能双通道开关_支持电机模式 (Multifunctional dual-channel switch supports motor mode)*/
    Uiid[Uiid["uiid_165"] = 165] = "uiid_165";
    /** RFBridge */
    Uiid[Uiid["uiid_28"] = 28] = "uiid_28";
    /** 窗帘开关改装件 */
    Uiid[Uiid["uiid_258"] = 258] = "uiid_258";
    /** zigbee-p 网关,以下都是zigbee设备 (zigbee-p gateway, the following are zigbee devices)*/
    Uiid[Uiid["uiid_168"] = 168] = "uiid_168";
    /** 单通道开关 (single channel switch)*/
    Uiid[Uiid["uiid_1256"] = 1256] = "uiid_1256";
    /** 单通道开关 (single channel switch)*/
    Uiid[Uiid["uiid_7004"] = 7004] = "uiid_7004";
    /** 单通道开关 (single channel switch)*/
    Uiid[Uiid["uiid_7010"] = 7010] = "uiid_7010";
    /** 双通道开关 (Dual channel switch)*/
    Uiid[Uiid["uiid_2256"] = 2256] = "uiid_2256";
    /** 双通道开关 (Dual channel switch) */
    Uiid[Uiid["uiid_7011"] = 7011] = "uiid_7011";
    /** 三通道开关 (Three channel switch)*/
    Uiid[Uiid["uiid_3256"] = 3256] = "uiid_3256";
    /** 三通道开关 (Three channel switch) */
    Uiid[Uiid["uiid_7012"] = 7012] = "uiid_7012";
    /** 四通道开关 (Four channel switch)*/
    Uiid[Uiid["uiid_4256"] = 4256] = "uiid_4256";
    /** 四通道开关 (Four channel switch)*/
    Uiid[Uiid["uiid_7013"] = 7013] = "uiid_7013";
    /** 单通道插座 (single channel socket)*/
    Uiid[Uiid["uiid_1009"] = 1009] = "uiid_1009";
    /** 单通道插座 (single channel socket)*/
    Uiid[Uiid["uiid_7005"] = 7005] = "uiid_7005";
    /** 窗帘 (curtain)*/
    Uiid[Uiid["uiid_7006"] = 7006] = "uiid_7006";
    /** 窗帘 (curtain)*/
    Uiid[Uiid["uiid_7015"] = 7015] = "uiid_7015";
    /** 人体存在传感器 (human presence sensor)*/
    Uiid[Uiid["uiid_7016"] = 7016] = "uiid_7016";
    /** 无线按键 (wireless button)*/
    Uiid[Uiid["uiid_1000"] = 1000] = "uiid_1000";
    /** 无线按键 (wireless button)*/
    Uiid[Uiid["uiid_7000"] = 7000] = "uiid_7000";
    /** 温湿度传感器 (Temperature and humidity sensor)*/
    Uiid[Uiid["uiid_1770"] = 1770] = "uiid_1770";
    /** 温湿度传感器 (Temperature and humidity sensor)*/
    Uiid[Uiid["uiid_7014"] = 7014] = "uiid_7014";
    /** 运动传感器 (motion sensor)*/
    Uiid[Uiid["uiid_2026"] = 2026] = "uiid_2026";
    /** 运动传感器 (motion sensor) */
    Uiid[Uiid["uiid_7002"] = 7002] = "uiid_7002";
    /** 门磁 (Door magnet)*/
    Uiid[Uiid["uiid_3026"] = 3026] = "uiid_3026";
    /** 门磁 (Door magnet)*/
    Uiid[Uiid["uiid_7003"] = 7003] = "uiid_7003";
    /** 烟感 (smoke sensor) */
    Uiid[Uiid["uiid_5026"] = 5026] = "uiid_5026";
    /** 水浸 (water immersion sensor) */
    Uiid[Uiid["uiid_4026"] = 4026] = "uiid_4026";
    /** 水浸 (water immersion sensor) */
    Uiid[Uiid["uiid_7019"] = 7019] = "uiid_7019";
    /** 单色灯 (Monochrome lamp) */
    Uiid[Uiid["uiid_1257"] = 1257] = "uiid_1257";
    /** 双色灯 (bicolor lamp) */
    Uiid[Uiid["uiid_1258"] = 1258] = "uiid_1258";
    /** 双色灯 (bicolor lamp) */
    Uiid[Uiid["uiid_7008"] = 7008] = "uiid_7008";
    /** 五色灯 (five color lamp) */
    Uiid[Uiid["uiid_3258"] = 3258] = "uiid_3258";
    /** 五色灯 (five color lamp) */
    Uiid[Uiid["uiid_7009"] = 7009] = "uiid_7009";
    /** 温控阀 (thermostat) */
    Uiid[Uiid["uiid_1772"] = 1772] = "uiid_1772";
    /** 温控阀 (thermostat) */
    Uiid[Uiid["uiid_7017"] = 7017] = "uiid_7017";
    /**  Zigbee 1 通道场景开关 */
    Uiid[Uiid["uiid_1001"] = 1001] = "uiid_1001";
    /**  Zigbee 2 通道场景开关 */
    Uiid[Uiid["uiid_1002"] = 1002] = "uiid_1002";
    /**  Zigbee 3 通道场景开关 */
    Uiid[Uiid["uiid_1003"] = 1003] = "uiid_1003";
    /**  Zigbee 4 通道场景开关 */
    Uiid[Uiid["uiid_1004"] = 1004] = "uiid_1004";
    /**  Zigbee 5 通道场景开关 */
    Uiid[Uiid["uiid_1005"] = 1005] = "uiid_1005";
    /**  Zigbee 6 通道场景开关 */
    Uiid[Uiid["uiid_1006"] = 1006] = "uiid_1006";
    /** 功率检测单通道插座 (Power detection single channel socket) */
    Uiid[Uiid["uiid_5"] = 5] = "uiid_5";
    /** RGB五色球泡灯 (RGB five-color bulb) */
    Uiid[Uiid["uiid_22"] = 22] = "uiid_22";
    /** 单路调光开关(single dimmer switch) */
    Uiid[Uiid["uiid_36"] = 36] = "uiid_36";
    /** 律动灯带(Rhythm light strip) */
    Uiid[Uiid["uiid_59"] = 59] = "uiid_59";
    /** WiFi门磁(Wi fi gate) */
    Uiid[Uiid["uiid_102"] = 102] = "uiid_102";
    /** 律动灯带-蓝牙版(rhythm Light strip Bluetooth version) */
    Uiid[Uiid["uiid_137"] = 137] = "uiid_137";
    /** 新版WIFI门磁（New version of wifi door sensor） */
    Uiid[Uiid["uiid_154"] = 154] = "uiid_154";
    /** 幻彩灯带-Sonoff */
    Uiid[Uiid["uiid_173"] = 173] = "uiid_173";
    /** 调光调色温吸顶灯 */
    Uiid[Uiid["uiid_52"] = 52] = "uiid_52";
    /** 单色球泡灯 */
    Uiid[Uiid["uiid_57"] = 57] = "uiid_57";
    /** 电动窗帘 */
    Uiid[Uiid["uiid_11"] = 11] = "uiid_11";
    /** 堆叠式电表 */
    Uiid[Uiid["uiid_128"] = 128] = "uiid_128";
    /** 堆叠式电表四通道开关子设备 */
    Uiid[Uiid["uiid_130"] = 130] = "uiid_130";
    /** Zigbee电量统计插座-单通道协议 (Zigbee power statistics socket - single channel protocol) */
    Uiid[Uiid["uiid_7020"] = 7020] = "uiid_7020";
    /** Zigbee电量统计插座-双通道协议 (Zigbee power statistics socket - dual channel protocol) */
    Uiid[Uiid["uiid_7021"] = 7021] = "uiid_7021";
    /** Zigbee电量统计插座-三通道协议 (Zigbee power statistics socket - three channel protocol) */
    Uiid[Uiid["uiid_7022"] = 7022] = "uiid_7022";
    /** Zigbee-U Matter网关 */
    Uiid[Uiid["uiid_243"] = 243] = "uiid_243";
    /** nsPanelPro 网关 */
    Uiid[Uiid["uiid_195"] = 195] = "uiid_195";
    /** nsPanelPro 网关 */
    Uiid[Uiid["uiid_228"] = 228] = "uiid_228";
    /** UIID 264 虚拟开关 (UIID 264 virtual switch)*/
    Uiid[Uiid["uiid_264"] = 264] = "uiid_264";
    /** UIID 265 虚拟无线按键 (UIID 265 virtual wireless button) */
    Uiid[Uiid["uiid_265"] = 265] = "uiid_265";
    /** 单通道水阀 */
    Uiid[Uiid["uiid_7027"] = 7027] = "uiid_7027";
    /** 单零火Zigbee墙面开关一通道 */
    Uiid[Uiid["uiid_7028"] = 7028] = "uiid_7028";
    /** 单零火Zigbee墙面开关二通道 */
    Uiid[Uiid["uiid_7029"] = 7029] = "uiid_7029";
    /** 单零火Zigbee墙面开关三通道 */
    Uiid[Uiid["uiid_7030"] = 7030] = "uiid_7030";
    /** Zigbee 单通道电量统计插座 S60ZB */
    Uiid[Uiid["uiid_7032"] = 7032] = "uiid_7032";
    /** SNZB 防水 温度/温湿度传感器 */
    Uiid[Uiid["uiid_7033"] = 7033] = "uiid_7033";
    /** Zigbee 窗帘 DIY 改装件 */
    Uiid[Uiid["uiid_7034"] = 7034] = "uiid_7034";
    /** 空气质量传感器 */
    Uiid[Uiid["uiid_266"] = 266] = "uiid_266";
})(Uiid || (exports.Uiid = Uiid = {}));
//# sourceMappingURL=uiid.js.map