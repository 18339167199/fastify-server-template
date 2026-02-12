"use strict";
// import _ from "lodash";
// import { IHostStateInterface } from "../../../../ts/interface/IHostState";
// import deviceDataUtil from "../../../../utils/deviceDataUtil";
// import { IDeviceStateFiveColorLamp } from "../../../../ts/interface/IDeviceState";
// import curtain from './curtain'
// export function fiveColorLightFormatter(CUBEState: IHostStateInterface, deviceState: any, deviceId: string) {
//     const _iHostState = _.cloneDeep(CUBEState);
//     const eWeLinkDeviceData = deviceDataUtil.getEWeLinkDeviceDataByDeviceId(deviceId);
//     const colorMode: IDeviceStateFiveColorLamp['colorMode'] | null = _.get(eWeLinkDeviceData, ['itemData', 'params', 'colorMode'], null);
//     const rgbBrightness = _.get(deviceState, 'rgbBrightness', null) ?? _.get(eWeLinkDeviceData, ['itemData', 'params', 'rgbBrightness'], null);
//     const cctBrightness = _.get(eWeLinkDeviceData, ['itemData', 'params', 'cctBrightness'], null);
//     if ('cct' === colorMode && cctBrightness) {
//         _.set(_iHostState, 'brightness.brightness', cctBrightness);
//     }
//     if ('rgb' === colorMode && rgbBrightness) {
//         _.set(_iHostState, 'brightness.brightness', rgbBrightness);
//     }
//     return _iHostState;
// }
// export default {
//     curtain
// }
//# sourceMappingURL=index.js.map