import axios, { type AxiosInstance } from 'axios';
import config from '../../config';

export interface Addon {
    name: string
    slug: string
    description: string
    advanced: string
    stage: string
    version: string
}

export interface AddonDetail {
    name: string
    slug: string
    hostname: string
    dns: string[]
    description: string
    long_description: string
    /**
     * "started": indicates that the add-on is running.
     * "stopped": indicates that the add-on is stopped.
     * */
    state: string
}

class SupervisorApi {
    private _axios: AxiosInstance;

    constructor() {
        const { token, supervisorApiBaseURL } = config.homeassistant;
        this._axios = axios.create({
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            baseURL: supervisorApiBaseURL,
            timeout: 10000
        });
    }

    getAddonList() {
        return this._axios.get<Array<Addon>>('/addons');
    }
    getAddonDetail(slug: string) {
        return this._axios.get<AddonDetail>(`/addons/${slug}/info`);
    }
    postStopAddon(slug: string) {
        return this._axios.post<{ result: boolean }>(`/addons/${slug}/stop`);
    }
}

export default SupervisorApi;
