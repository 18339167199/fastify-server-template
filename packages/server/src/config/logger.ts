import pino from 'pino';
import config from '.';

const logger = pino({
    level: config.logLevel,
    timestamp: pino.stdTimeFunctions.isoTime,
    formatters: {
        level: (label: string) => {
            return { level: label.toUpperCase() };
        }
    },
    transport: {
        target: 'pino-pretty',
        options: {
            colorize: true,
            translateTime: 'SYS:HH:MM:ss.l',
            ignore: 'pid,hostname',
            singleLine: true,
            messageFormat: `[${config.version}] {msg}`,
        },
    }
});

// @ts-ignore
global.logger = logger;

export default logger;
