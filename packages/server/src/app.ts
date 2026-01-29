import { join } from 'node:path';
import AutoLoad, { AutoloadPluginOptions } from '@fastify/autoload';
import { FastifyPluginAsync, FastifyServerOptions } from 'fastify';
import logger from './config/logger';
import Application from './core/application';

export interface AppOptions extends FastifyServerOptions, Partial<AutoloadPluginOptions> {}
// Pass --options via CLI arguments in command to enable these options.
const options: AppOptions = {
    logger: false,
    loggerInstance: logger,
    pluginTimeout: 0
};

const app: FastifyPluginAsync<AppOptions> = async (fastify, opts): Promise<void> => {
    // Place here your custom code!
    const application = new Application();
    await application.load();
    fastify.decorate('application', application);

    // Do not touch the following lines

    // This loads all plugins defined in plugins
    // those should be support plugins that are reused
    // through your application

    void fastify.register(AutoLoad, {
        dir: join(__dirname, 'plugins'),
        options: opts
    });

    // This loads all plugins defined in routes
    // define your routes in one of these

    void fastify.register(AutoLoad, {
        dir: join(__dirname, 'routes'),
        options: opts
    });
};

export default app;

export { app, options };
