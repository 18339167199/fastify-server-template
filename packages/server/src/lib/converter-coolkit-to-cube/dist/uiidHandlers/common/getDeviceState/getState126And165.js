"use strict";
// import deviceDataUtil from '../../../../utils/deviceDataUtil';
// import updateLanDeviceData from '../../../public/updateLanDeviceData';
// import mdns from '../../../../utils/mdns';
// /** uiid126 获取设备状态 (Get device status) */
// export default async function getState126And165(deviceId: string) {
//     try {
//         const eWeLinkDeviceData = deviceDataUtil.getEWeLinkDeviceDataByDeviceId(deviceId);
//         if (!eWeLinkDeviceData) {
//             throw new Error('no eWeLinkDeviceData');
//         }
//         const { devicekey, apikey } = eWeLinkDeviceData.itemData;
//         const stateRes = await updateLanDeviceData.getState(deviceId, devicekey, apikey);
//         if (!stateRes || !stateRes.iv || !stateRes.data) {
//             throw new Error();
//         }
//         const deviceState = mdns.decryptionData({ iv: mdns.decryptionBase64(stateRes.iv), key: devicekey, data: stateRes.data });
//         logger.info('126 or 165 deviceState--------------------------------', deviceState);
//         return deviceState;
//     } catch (error: any) {
//         logger.error('get 126 state  code error-----------------------------', deviceId, error);
//         return null;
//     }
// }
//# sourceMappingURL=getState126And165.js.map