import { IDevice } from '../lib/coolkit-device-protocol/lib';
import BaseDeviceOperate from '../uiidHandlers/BaseOperate';
export interface UiidHandlerConstructor {
    new (device: IDevice): BaseDeviceOperate;
}
//# sourceMappingURL=uiidHandler.d.ts.map