'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.DeviceClass = void 0;
const _1 = require('.');
class DeviceClass {
    constructor(device) {
        const { index, itemType, itemData } = device;
        const {
            apikey,
            brandLogo,
            brandName,
            deviceid,
            devicekey,
            deviceFeature,
            devGroups = [],
            extra: { uiid, mac, model, reportProduct },
            family: { familyid, roomid },
            isSupportGroup,
            isSupportChannelSplit,
            isShareUserVip,
            name,
            online,
            productModel,
            showBrand,
            tags,
            devConfig = {},
            settings,
            params,
            denyFeatures = [],
            shareTo,
            sharedBy,
            etype,
            disabledOperationAction,
            precision,
            showOnHomepage,
            tmValid,
            trigger,
            operations
        } = itemData;
        const { staMac } = params !== null && params !== void 0 ? params : {};
        this.index = index;
        this.itemType = itemType;
        this.apikey = apikey;
        this.brandLogo = brandLogo;
        this.brandName = brandName;
        this.deviceid = deviceid;
        this.devicekey = devicekey;
        this.deviceFeature = deviceFeature;
        this.devGroups = devGroups;
        this.familyid = familyid;
        this.roomid = roomid;
        this.isSupportGroup = isSupportGroup;
        this.isSupportChannelSplit = isSupportChannelSplit;
        this.isShareUserVip = isShareUserVip;
        this.mac = staMac || mac;
        this.model = model;
        this.reportProduct = reportProduct !== null && reportProduct !== void 0 ? reportProduct : '';
        this.name = name;
        this.online = online;
        this.params = (0, _1.initUiidParams)(device);
        this.oldParams = (0, _1.initUiidParams)(device);
        this.productModel = productModel !== null && productModel !== void 0 ? productModel : '';
        this.showBrand = showBrand;
        this.uiid = uiid;
        this.tags = tags;
        this.settings = settings;
        this.denyFeatures = denyFeatures;
        this.devConfig = devConfig;
        this.shareTo = shareTo;
        this.sharedBy = sharedBy;
        this.etype = etype;
        this.disabledOperationAction = disabledOperationAction;
        this.precision = precision;
        this.showOnHomepage = showOnHomepage !== null && showOnHomepage !== void 0 ? showOnHomepage : true;
        this.tmValid = tmValid;
        this.trigger = trigger;
        this.operations = operations;
    }
}
exports.DeviceClass = DeviceClass;
