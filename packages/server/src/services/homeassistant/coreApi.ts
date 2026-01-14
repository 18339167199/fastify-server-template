import axios, { type AxiosInstance } from 'axios';
import config from '../../config';

class CoreApi {
    private _axios: AxiosInstance;

    constructor() {
        const { token, coreApiBaseURL } = config.homeassistant;
        this._axios = axios.create({
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            baseURL: coreApiBaseURL,
            timeout: 10000
        });
    }

    getEntityState() {
        return this._axios.get('/states');
    }
}

export default CoreApi;
