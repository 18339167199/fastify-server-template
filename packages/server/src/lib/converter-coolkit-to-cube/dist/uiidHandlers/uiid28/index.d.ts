import { IDevice } from '../../lib/coolkit-device-protocol/lib';
import { CoolkitControlCommands, CoolkitDeviceSnapshot, CoolkitToCUBEOptions, CUBEToCoolkitOptions } from '../../types/converter';
import { CoolkitDeviceParams } from '../../types/coolkit/deviceParams';
import { Uiid } from '../../types/coolkit/uiid';
import { CapabilityBody } from '../../types/cube/capability';
import BaseDeviceOperate, { CategoryAndCapabilitiesSnapshot } from '../BaseOperate';
import { CUBEState } from '../../types/cube/state';
/** RF 网关 */
export default class Uiid28 extends BaseDeviceOperate {
    static uiid: Uiid;
    private get remoteDeviceList();
    constructor(device: IDevice);
    private getRemoteDevice;
    private getRemoteDeviceByRfChl;
    /** 子设备是否是按键 */
    private isPress;
    /** 子设备是否是窗帘 */
    private isCurtain;
    /** 子设备是否是报警器 */
    private isAlarm;
    /** 按键是否学习 */
    private isRfChlLearned;
    /** =================================================== CoolKit 设备状态 => CUBE 设备数据 Begin (CoolKit device status => CUBE device data Begin) =================================================== */
    private getRemoteDeviceCategory;
    private getRemoteDeviceCapabilities;
    /** 此方法同步时用，上报时结果为 {} */
    protected _coolkitStateToCUBECategoryAndCapabilitiesMiddleware(coolkitState: CoolkitDeviceParams, options?: CoolkitToCUBEOptions): CategoryAndCapabilitiesSnapshot;
    /** 此设备 coolkitState => CUBEState 主要用于设备状态上报时用，同步时转换结果为 {} */
    protected _coolkitStateToCUBEStateMiddleware(coolkitState: CoolkitDeviceParams, options?: CoolkitToCUBEOptions): CUBEState;
    /**
     * UIID28 生成设备快照方法
     *
     * @param deviceState 设备云端状态
     * @param options 额外参数，生成子设备快照需要传入 remoteDeviceId
     * @returns 设备快照
     *
     * @public
     */
    buildSnapshot(deviceState?: Record<string, unknown>, options?: CoolkitToCUBEOptions): CoolkitDeviceSnapshot;
    /** =================================================== CoolKit 设备状态 => CUBE 设备数据 Over (CoolKit device status => CUBE device data Over) =================================================== */
    /** =================================================== CUBE 设备数据 => Coolkit 设备状态 Begin (CoolKit device status => CUBE device data Begin) =================================================== */
    protected _CUBEStateToCoolkitStateMiddleware(CUBEState: CUBEState, options?: CUBEToCoolkitOptions): CoolkitDeviceParams;
    convertCUBEDataToCoolkitState({ state, capabilities, options }: {
        state?: CUBEState;
        capabilities?: CapabilityBody[];
        options?: CUBEToCoolkitOptions;
    }): CoolkitControlCommands;
}
//# sourceMappingURL=index.d.ts.map