"use strict";
// import { cloneDeep, get, set } from "lodash";
// import deviceDataUtil from "../../../../utils/deviceDataUtil";
// import { Device } from "../../../types/coolkit/device";
// import { CUBEState } from "../../../types/cube/state";
// export default async function iHostStateFormatterByCurtain(deviceId: string, eWeLinkDeviceData: Device, CUBEState: CUBEState) {
//     let _eWeLinkDeviceData = eWeLinkDeviceData;
//     const _iHostState = cloneDeep(CUBEState);
//     // 电机校准状态 (Motor calibration status)
//     let motorClb = get(_eWeLinkDeviceData, 'itemData.params.motorClb', null);
//     //如果窗帘在addon停止之后校准了，获取云端数据 (If the curtains are calibrated after addon is stopped, get cloud data)
//     if (motorClb === 'calibration' || motorClb === null) {
//         await getEWeLinkDevice(deviceId);
//     }
//     _eWeLinkDeviceData = deviceDataUtil.getEWeLinkDeviceDataByDeviceId(deviceId);
//     if (!_eWeLinkDeviceData) {
//         return null;
//     }
//     motorClb = get(_eWeLinkDeviceData, 'itemData.params.motorClb', null);
//     motorClb !== null && set(_iHostState, 'motor-clb.motorClb', motorClb);
//     // 进度状态 (progress status)
//     const curPercent = get(_eWeLinkDeviceData, 'itemData.params.curPercent', null);
//     curPercent !== null && curPercent <= 100 && set(_iHostState, 'percentage.percentage', curPercent);
//     return _iHostState;
// }
//# sourceMappingURL=curtain.js.map