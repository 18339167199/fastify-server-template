import { CoolkitDeviceParams } from '../../../types/coolkit/deviceParams';
import { CUBEState } from '../../../types/cube/state';
import { TLightSceneLType } from '../../../lib/coolkit-device-protocol/lib';
/** wifi 灯情景模式对应的云端协议*/
export declare const modeDefaultCoolkitStateMap: Partial<Record<TLightSceneLType, Record<string, number>>>;
export default function iHostStateToDeviceStateLight({ CUBEState, lanState, isInLan, coolkitState, ct }: {
    coolkitState?: CoolkitDeviceParams;
    CUBEState: CUBEState;
    lanState?: CoolkitDeviceParams;
    isInLan?: boolean;
    ct?: number;
}): CoolkitDeviceParams;
//# sourceMappingURL=light.d.ts.map