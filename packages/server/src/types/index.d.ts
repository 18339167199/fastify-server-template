import type { Logger } from 'pino';
import type Application from '../core/application';

declare global {
    const logger: Logger;

    type AnyObject = Record<string, any>;
}

declare module 'fastify' {
    interface FastifyInstance {
        application: Application
    }
}