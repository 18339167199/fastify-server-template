import { TSwitchParams } from './ICoolkitDevice';
import { IDeviceParams } from './IDeviceParams';
export interface IDevice {
    index: number;
    itemType: number;
    apikey: string;
    brandLogo: string;
    brandName: string;
    denyFeatures?: Array<any>;
    devConfig?: any;
    devGroups?: Array<{
        groupId: string;
        type: number;
    }>;
    deviceFeature?: any;
    deviceid: string;
    devicekey: string;
    familyid: string;
    roomid?: string;
    isSupportChannelSplit?: boolean;
    isSupportGroup?: boolean;
    isSupportedOnMP?: boolean;
    isShareUserVip?: boolean;
    mac: string;
    model: string;
    reportProduct: string;
    name: string;
    online: boolean;
    params: Partial<IDeviceParams>;
    oldParams: Partial<IDeviceParams>;
    productModel: string;
    settings?: any;
    sharedBy?: IShareBy;
    shareTo?: Array<IShareTo>;
    showBrand: boolean;
    tags: any;
    uiid: number;
    wxModelId?: string;
    etype?: string;
    disabledOperationAction?: string;
    precision?: number;
    showOnHomepage: boolean;
    tmValid?: number;
    trigger?: string;
    operations?: {
        deviceid: string;
        startAction: TSwitchParams;
        stopAction: TSwitchParams;
    }[];
    matterInfoData?: {
        matterQRCode: string;
        matterManualCode: string;
    };
}
export interface IShareBy {
    apikey: string;
    authority?: {
        updateTimers?: boolean;
    };
    phoneNumber?: string;
    email?: string;
    nickname?: string;
    comment?: string;
    permit: number;
    shareTime: number;
    expiredAt?: number;
}
export interface IShareTo extends IShareBy {
    platform: string;
    extraInfo?: {
        nickname: string;
        avatar: string;
    };
}
