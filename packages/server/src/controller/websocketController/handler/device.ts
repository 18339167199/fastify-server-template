import type { HandlerParams } from '../';

class DeviceHandler {
    async sync(params: HandlerParams) {
        const { responseOk, responseFailed } = params || {};
        try {
            responseOk();
        } catch {
            responseFailed({ error: 500 });
        }
    }

    logout(params: HandlerParams) {
        const { responseOk } = params || {};
        responseOk();
    }
}


export default DeviceHandler;
