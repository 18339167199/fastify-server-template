import { IDevice } from '../../../lib/coolkit-device-protocol/lib';
import { Category } from '../../../types/cube/category';
import { CoolkitDeviceParams } from '../../../types/coolkit/deviceParams';
import { CapabilityBody } from '../../../types/cube/capability';
/** 126 和 165 通过易位联数据和局域网数据获取设备的能力协议配置和设备类别 */
export default function getCategoryAndCapabilitiesBy126And165(deviceState: CoolkitDeviceParams, eWeLinkDeviceData: IDevice, defaultCategoryAndCapabilities: {
    category: Category[];
    capabilities: {
        [key in Category]?: CapabilityBody[];
    };
}): {
    display_category: Category;
    capabilities: CapabilityBody[];
};
//# sourceMappingURL=getCategoryAndCapabilitiesBy126And165.d.ts.map