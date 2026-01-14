import _ from 'lodash-es';
import config from '../../../config';
import { sha256 } from '../../../utils/encryption';

import type { HandlerParams } from '../';

class User {
    connectionAuth(params: HandlerParams<{ xSignature: string, xNonce: string, xTimestamp: string }>) {
        const { socket, request, responseOk, responseFailed } = params || {};
        const { xSignature, xNonce, xTimestamp } = request.data || {};
        const content = `${config.authKey}_${xTimestamp}_${xNonce}`;
        if (!xSignature || xNonce || xTimestamp) {
            return responseFailed({
                error: 400,
                msg: '\'xSignature\', \'xNonce\', \'xTimestamp\' is required!'
            });
        }
        const _sha256 = sha256(config.authKey, content);
        if (_sha256 === xSignature) {
            _.set(socket, 'auth', true);
            clearTimeout(_.get(socket, 'authTimeout'));
            responseOk();

        }
        return responseFailed({ error: 400 });
    }

    login(params: HandlerParams) {
        const { responseOk } = params || {};
        responseOk({
            data: {
                userInfo: {
                    username: 'lee',
                    at: '123'
                }
            }
        });
    }

    logout(params: HandlerParams) {
        const { responseOk } = params || {};
        responseOk();
    }
}

export default User;
