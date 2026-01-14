import os from 'node:os';
import { FastifyPluginAsync } from 'fastify';

const root: FastifyPluginAsync = async (fastify): Promise<void> => {
    fastify.get('/', function () {
        const totalmem = os.totalmem();
        const freemem = os.freemem();
        return {
            uptime: os.uptime(),
            load: os.loadavg(),
            totalmem,
            freemem,
            usedmem: totalmem - freemem,
            platform: os.platform(),
        };
    });
};

export default root;
