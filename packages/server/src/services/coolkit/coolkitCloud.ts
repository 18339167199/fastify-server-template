import _ from 'lodash-es';
import { REG_EXP } from '../../constant';
import CoolkitApi from '../../lib/coolkit-api';
import type { DeviceListItemD } from '../../lib/coolkit-api/dist/api/device';
import type { CoolkitRegion } from '../../types';

export interface EWeLinkUserInfo {
    countryCode?: string
    phoneNumber?: string
    email?: string
    apikey: string
    nickname?: string
    wxServiceId?: string
    wxAppId?: string
    wxId?: string
    wxOpenId?: string
    yanKanYunInfo?: unknown
    accountLevel: number
    levelExpiredAt?: number
    denyRecharge?: boolean
    accountConsult?: boolean
    ipCountry?: string
}

export interface CoolkitApiInfo {
    at: string
    rt: string
    region: CoolkitRegion
    account: string
    countryCode: string
    user: EWeLinkUserInfo
    atExpiredAt: number
}

interface CoolkitCloudParams {
    appId: string
    appSecret: string
}

type InitParams = Parameters<typeof CoolkitApi.init>[0];

const genLog = (log: string) => `[CoolkitApi] ${log}`;

class CoolkitCloud {
    private appId: string;
    private appSecret: string;
    private CoolkitApi = CoolkitApi;
    private coolkitApiInfo: null | CoolkitApiInfo = null;

    constructor(params: CoolkitCloudParams) {
        this.appId = params.appId;
        this.appSecret = params.appSecret;
        this.init();
    }

    init(params?: Partial<InitParams>) {
        this.CoolkitApi.init({
            appId: this.appId,
            appSecret: this.appSecret,
            timeout: 30000,
            debug: false,
            at: this.coolkitApiInfo?.at,
            rt: this.coolkitApiInfo?.rt,
            countryCode: this.coolkitApiInfo?.countryCode,
            region: this.coolkitApiInfo?.region || 'us',
            ...params
        });
    }
    atExpire() {
        const { atExpiredAt } = this.coolkitApiInfo || {};
        return _.isNumber(atExpiredAt) ? Date.now() < atExpiredAt : true;
    }
    logged() {
        return !!(this.coolkitApiInfo?.at) && !this.atExpire();
    }
    setCoolkitApiInfo(info: CoolkitApiInfo) {
        this.coolkitApiInfo = _.cloneDeep(info);
    }
    getCoolkitApiInfo() {
        return _.cloneDeep(this.coolkitApiInfo);
    }
    async login(params: { account: string, password: string, countryCode: string }) {
        const { account, password, countryCode } = params || {};
        const accountType = REG_EXP.EMAIL.test(account) ? { email: account } : { phoneNumber: `${countryCode}${account}` };
        const { error, data, msg } = await this.CoolkitApi.user.login({ ...accountType, password, countryCode });
        logger.info(genLog(`login error: ${error}; msg: ${msg}`));
        if (error === 0 && data) {
            this.setCoolkitApiInfo({
                at: data.at,
                rt: data.rt,
                region: data.region,
                account: accountType.email ?? accountType.phoneNumber,
                countryCode,
                user: data.user,
                atExpiredAt: Date.now()
            });
            this.init();
        }
        return { error, msg };
    }
    async logout() {
        try {
            await this.CoolkitApi.user.logout();
        } finally {
            this.coolkitApiInfo = null;
            return true;
        }
    }
    async refreshAt() {
        if (!this.coolkitApiInfo?.rt) {
            return {
                error: -1,
                msg: 'rt not found'
            };
        }
        const { error, data, msg } = await this.CoolkitApi.user.refresh();
        if (error === 0 && data) {
            this.coolkitApiInfo.at = data.at;
            this.coolkitApiInfo.rt = data.rt;
            this.coolkitApiInfo.atExpiredAt = Date.now();
        }
        return { error, msg };
    }
    async getFamilyList() {
        return this.CoolkitApi.family.getFamilyList({});
    }
    async getDeviceList() {
        const familyListResp = await this.getFamilyList();
        if (familyListResp.error !== 0 || !familyListResp.data) {
            return {
                error: familyListResp.error,
                msg: familyListResp.msg,
            };
        }
        const familyIdList = familyListResp.data.familyList.map(fam => fam.id);
        const taskList = await Promise.all(familyIdList.map(id => this.CoolkitApi.device.getThingList({ familyid: id })));
        const success = taskList.every(resp => resp.error === 0);
        if (!success) {
            const failedTask = taskList.find(task => task.error !== 0);
            return {
                error: failedTask?.error,
                msg: failedTask?.msg,
            };
        }
        return {
            error: 0,
            msg: 'success',
            data: _.flatMap(
                taskList.map(
                    task => task.data.thingList.filter(d => [1, 2, 5].includes(d.itemType))
                )
            ) as Array<DeviceListItemD>
        };
    }
    async getQrCode() {
        return await this.CoolkitApi.user.getQrCode({ type: 'login' });
    }
    async getQrCodeStatus(code: string) {
        return await this.CoolkitApi.user.getQrCodeStatus({ code });
    }
    async getUserProfile() {
        return await this.CoolkitApi.user.getProfile();
    }
    async updateDeviceTag(deviceid: string, tags: AnyObject) {
        return await this.CoolkitApi.device.updateDeviceTag({ deviceid, tags });
    }
}

export default CoolkitCloud;
