import { IDevice } from '../../lib/coolkit-device-protocol/lib';
import { ChannelProtocol } from '../../types/coolkit/device';
import { CoolkitDeviceParams } from '../../types/coolkit/deviceParams';
import { Uiid } from '../../types/coolkit/uiid';
import { CUBEState } from '../../types/cube/state';
import { CategoryAndCapabilitiesSnapshot } from '../BaseOperate';
import ZigbeeDeviceOperate from '../zigbee';
/**人体存在传感器 (human presence sensor)*/
export default class Uiid7016 extends ZigbeeDeviceOperate {
    static uiid: Uiid;
    protected _channelProtocolType: ChannelProtocol;
    constructor(device: IDevice);
    protected _coolkitStateToCUBECategoryAndCapabilitiesMiddleware(coolkitState: CoolkitDeviceParams): CategoryAndCapabilitiesSnapshot;
    protected _coolkitStateToCUBEStateMiddleware(coolkitState: CoolkitDeviceParams): CUBEState;
}
//# sourceMappingURL=index.d.ts.map