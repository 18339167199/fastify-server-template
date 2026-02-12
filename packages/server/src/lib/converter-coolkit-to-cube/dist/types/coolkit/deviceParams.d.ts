import { IDeviceParams } from '../../lib/coolkit-device-protocol/lib';
type Switch = 'off' | 'on';
/** 通道阈值设置 */
interface ChannelProtectionOverload {
    /** 表示开启或关闭过载保护: 1 开启，0 关闭 */
    en: number;
    /** 对应值，真实数值*100 */
    val: number;
}
/** 设备状态合集 */
export type CoolkitDeviceParams = Partial<IDeviceParams> & Partial<{
    /** 保护阈值 */
    overload: {
        /** 通道索引值 */
        outlet: number;
        /** 功率下限设置 */
        minAP: ChannelProtectionOverload;
        /** 功率上限设置 */
        maxAP: ChannelProtectionOverload;
        /** 电压下限设置 */
        minV: ChannelProtectionOverload;
        /** 电压上限设置 */
        maxV: ChannelProtectionOverload;
        /** 电流上限设置 */
        maxC: ChannelProtectionOverload;
        /** 电流下限设置 */
        minC: ChannelProtectionOverload;
    }[];
    /** 电机转动方向 */
    motorDir: 'forward' | 'reverse';
    _subDeviceId: string;
}>;
type WorkModeNumeric = 0 | 1 | 2 | 3;
export type WorkModeString = '0' | '1' | '2';
export type WorkMode = WorkModeString | WorkModeNumeric;
export interface IEffective {
    enable: number;
    days: number[];
    allDays: number;
    from: string;
    to: string;
}
export interface IWifiLightBrCt {
    br: number;
    ct: number;
}
export interface IWifiLightRGBScene {
    r: number;
    g: number;
    b: number;
    br: number;
    tf?: number;
    sp?: number;
}
export interface IMatterWirelessSwitch {
    event: number;
    trigTime: string;
    pressesCounted?: number;
}
export type TLightSceneLType = 'normal' | 'white' | 'color' | 'bright' | 'read' | 'computer' | 'nightLight' | 'goodNight' | 'nightLight' | 'party' | 'leisure' | 'soft' | 'colorful' | 'partyRGB' | 'leisureRGB' | 'softRGB' | 'colorfulRGB' | 'lightshipWhite' | 'colorfuls' | 'colorfulGRA' | 'colorfulBRE' | 'RGBSTR' | 'RGBGRA' | 'RGBPUL' | 'RGBBRE' | 'DIYGRA' | 'DIYPUL' | 'DIYBRE' | 'DIYSTR' | 'notSupportScene';
/** 多通道里的通道数据 (Channel data in multi-channel) */
export interface DeviceStateSwitch {
    switch: Switch;
    outlet: number;
}
/** 单通道开关或插座的局域网state数据 (LAN state data for a single channel switch or socket) */
export interface DeviceStateSingleSwitch {
    switch: Switch;
}
/** 通电反应对象 */
export interface DeviceStateConfigure {
    /** 通道号 */
    outlet: number;
    /** 通电反应状态 */
    startup: string;
    /** 启用延时 */
    enableDelay?: number;
    /** 延时执行通电反应 */
    width?: number;
}
export {};
//# sourceMappingURL=deviceParams.d.ts.map