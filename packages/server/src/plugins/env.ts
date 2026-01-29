import fp from 'fastify-plugin';
import env, { FastifyEnvOptions } from '@fastify/env';

/**
 * This plugins adds env supports
 *
 * @see https://github.com/fastify/fastify-env
 */
export default fp<FastifyEnvOptions>(async (fastify) => {
    await fastify.register(env, {
        dotenv: {
            quiet: true
        },
        schema: {
            type: 'object'
        }
    });
});
