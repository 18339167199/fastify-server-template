import process from 'node:process';
import { v4 } from 'uuid';
import secret from './secret';

const ENV_VERSION = process.env.VERSION;
const ENV_MODE = process.env.MODE;
const ENV_HA_IP = process.env.HA_IP;
const ENV_HA_TOKEN = process.env.HA_TOKEN;
const ENV_SUPERVISOR_TOKEN = process.env.SUPERVISOR_TOKEN!;
const ENV_MQTT_BROKER_URL = process.env.MQTT_BROKER_URL!;
const ENV_MQTT_USERNAME = process.env.MQTT_USERNAME!;
const ENV_MQTT_PASSWORD = process.env.MQTT_PASSWORD!;
const ENV_LOG_LEVEL = process.env.LOG_LEVEL;

const DEFAULT_LOG_LEVEL = 'info';
const dev = ENV_MODE == 'dev';
const haSupervisorApiBaseURL = 'http://supervisor';
const haCoreApiBaseURL = dev ? `http://${ENV_HA_IP}:8123/api` : `${haSupervisorApiBaseURL}/core/api`;
const haWebsocketApiURL = `${haCoreApiBaseURL}/websocket`.replace('http', 'ws');

const config = {
    dev,
    version: ENV_VERSION ?? 'beta',
    logLevel: dev ? (ENV_LOG_LEVEL ?? DEFAULT_LOG_LEVEL) : DEFAULT_LOG_LEVEL,
    authKey: 'io1f6p7v4r9k2s8d3t6n0w5b7h2j8q6',
    coolkit: {
        ...secret
    },
    homeassistant: {
        token: dev ? ENV_HA_TOKEN : ENV_SUPERVISOR_TOKEN,
        coreApiBaseURL: haCoreApiBaseURL,
        websocketApiURL: haWebsocketApiURL,
        supervisorApiBaseURL: haSupervisorApiBaseURL,
    },
    mqtt: {
        hostClientId: v4(),
        brokerURL: dev ? `mqtt://${ENV_HA_IP}:1883` : ENV_MQTT_BROKER_URL,
        username: ENV_MQTT_USERNAME,
        password: ENV_MQTT_PASSWORD,
    }
};

export default config;
