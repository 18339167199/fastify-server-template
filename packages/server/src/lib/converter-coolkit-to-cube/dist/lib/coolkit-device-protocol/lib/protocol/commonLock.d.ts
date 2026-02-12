import { IControlItemParams } from '../ts/interface/IDeviceProtocol';
export declare function commonLock(controlItem: IControlItemParams): {
    lock: number;
};
export declare function commonSpecialLocks(controlItem: IControlItemParams): {
    locks: {
        enabled: number;
        outlets: number[];
    }[];
};
