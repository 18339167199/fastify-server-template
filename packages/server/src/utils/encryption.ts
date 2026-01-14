import CryptoJs from 'crypto-js';
import { isString } from 'lodash-es';

/**
 * hash sha256 encrypt
 * @param {string} key key
 * @param {string} data
 * @returns {string}
 */
export function sha256(key: string, data: string | object) {
    const encryptData = isString(data) ? data : JSON.stringify(data);
    const hash = CryptoJs.HmacSHA256(encryptData, key);
    return CryptoJs.enc.Base64.stringify(hash);
}

/**
 * base64 encrypt
 * @param {string} data
 * @returns {string}
 */
export function base64Encrypt(data: string) {
    return CryptoJs.enc.Base64.stringify(CryptoJs.enc.Utf8.parse(data));
}

/**
 * base64 decrypt
 * @param {string} data
 * @returns {string}
 */
export function base64Decrypt(data: string) {
    return CryptoJs.enc.Base64.parse(data).toString(CryptoJs.enc.Utf8);
}

/**
 * AES encrypt
 */
export class AES {
    #key: string;
    #iv: CryptoJs.lib.WordArray;

    constructor(key: string, iv?: string) {
        this.#key = key;
        this.#iv = iv ? CryptoJs.enc.Utf8.parse(iv) : CryptoJs.lib.WordArray.random(16);
    }

    encrypt(data: string | object) {
        const encryptData = isString(data) ? data : JSON.stringify(data);
        const aesEncrypted = CryptoJs.AES.encrypt(encryptData, this.#key, {
            iv: this.#iv,
            mode: CryptoJs.mode.CBC,
            padding: CryptoJs.pad.Pkcs7
        });
        return aesEncrypted.toString();
    }

    decrypt(data: string, autoParse: false): string;
    decrypt(data: string, autoParse: true): object | null;
    decrypt(data: string, autoParse = false) {
        try {
            const decrypted = CryptoJs.AES.decrypt(data, this.#key, {
                iv: this.#iv,
                mode: CryptoJs.mode.CBC,
                padding: CryptoJs.pad.Pkcs7
            });
            const str = decrypted.toString(CryptoJs.enc.Utf8);
            return autoParse ? JSON.parse(str) : str;
        } catch (err) {
            logger.error(err, '[AES] decrypt error happen');
            return null;
        }
    }
}
