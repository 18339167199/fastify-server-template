import type { FastifyPluginAsync } from 'fastify';
import type { WebSocket } from '@fastify/websocket';

const send = (socket: WebSocket, msg: object) => {
    socket.send(JSON.stringify(msg));
};

const ws: FastifyPluginAsync = async (fastify): Promise<void> => {
    fastify.get<{
        Querystring: {
            id: string
        }
    }>('/', { websocket: true }, async function (socket, request) {
        const id = request.query.id;
        if (!id) {
            send(socket, { error: 400, msg: 'The query parameter id is required.' });
            return setTimeout(() => socket.close());
        }
        if (fastify.application.websocketController.hasSocketId(id)) {
            send(socket, { error: 400, msg: 'The socket ID already exists.' });
            return setTimeout(() => socket.close());
        }
        fastify.application.websocketController.handleSocketConnect(id, socket);
    });
};

export default ws;
