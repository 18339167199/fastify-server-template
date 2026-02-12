declare const _default: {
    HOMEASSISTANT_TOPIC: string;
    BASE_TOPIC: string;
    DEVICE_CLASS: {
        /**
         * switch对应DEVICE_CLASS
         * @link https://www.home-assistant.io/integrations/switch/#device-class
         */
        SWITCH: {
            OUTLET: string;
            SWITCH: string;
        };
        /**
         * binarySensor对应DEVICE_CLASS
         * @link https://www.home-assistant.io/integrations/binary_sensor/#device-class
         */
        BINARY_SENSOR: {
            BATTERY: string;
            BATTERY_CHARGING: string;
            CARBON_MONOXIDE: string;
            COLD: string;
            CONNECTIVITY: string;
            DOOR: string;
            GARAGE_DOOR: string;
            GAS: string;
            HEAT: string;
            LIGHT: string;
            LOCK: string;
            MOISTURE: string;
            MOTION: string;
            MOVING: string;
            OCCUPANCY: string;
            OPENING: string;
            PLUG: string;
            POWER: string;
            PRESENCE: string;
            PROBLEM: string;
            RUNNING: string;
            SAFETY: string;
            SMOKE: string;
            SOUND: string;
            TAMPER: string;
            UPDATE: string;
            VIBRATION: string;
            WINDOW: string;
        };
        /**
         * Sensor对应DEVICE_CLASS
         * @link https://www.home-assistant.io/integrations/sensor#device-class
         */
        SENSOR: {
            ABSOLUTE_HUMIDITY: string;
            APPARENT_POWER: string;
            AQI: string;
            AREA: string;
            ATMOSPHERIC_PRESSURE: string;
            BATTERY: string;
            BLOOD_GLUCOSE_CONCENTRATION: string;
            CARBON_DIOXIDE: string;
            CARBON_MONOXIDE: string;
            CURRENT: string;
            DATA_RATE: string;
            DATA_SIZE: string;
            DATE: string;
            DISTANCE: string;
            DURATION: string;
            ENERGY: string;
            ENERGY_DISTANCE: string;
            ENERGY_STORAGE: string;
            ENUM: string;
            FREQUENCY: string;
            GAS: string;
            HUMIDITY: string;
            ILLUMINANCE: string;
            IRRADIANCE: string;
            MOISTURE: string;
            MONETARY: string;
            NITROGEN_DIOXIDE: string;
            NITROGEN_MONOXIDE: string;
            NITROUS_OXIDE: string;
            OZONE: string;
            PH: string;
            PM1: string;
            PM25: string;
            PM4: string;
            PM10: string;
            POWER_FACTOR: string;
            POWER: string;
            PRECIPITATION: string;
            PRECIPITATION_INTENSITY: string;
            PRESSURE: string;
            REACTIVE_ENERGY: string;
            REACTIVE_POWER: string;
            SIGNAL_STRENGTH: string;
            SOUND_PRESSURE: string;
            SPEED: string;
            SULPHUR_DIOXIDE: string;
            TEMPERATURE: string;
            TIMESTAMP: string;
            VOLATILE_ORGANIC_COMPOUNDS: string;
            VOLATILE_ORGANIC_COMPOUNDS_PARTS: string;
            VOLTAGE: string;
            VOLUME: string;
            VOLUME_FLOW_RATE: string;
            VOLUME_STORAGE: string;
            WATER: string;
            WEIGHT: string;
            WIND_DIRECTION: string;
            WIND_SPEED: string;
        };
        /**
         * event对应DEVICE_CLASS
         * @link https://www.home-assistant.io/integrations/event#device-class
         */
        EVENT: {
            BUTTON: string;
            DOORBELL: string;
            MOTION: string;
        };
        /**
         * button对应DEVICE_CLASS
         * @link https://www.home-assistant.io/integrations/button/#device-class
         */
        BUTTON: {
            IDENTIFY: string;
            RESTART: string;
            UPDATE: string;
        };
    };
    ENTITY_PLATFORM: {
        LIGHT: string;
        SWITCH: string;
        COVER: string;
        FAN: string;
        BINARY_SENSOR: string;
        SENSOR: string;
        EVENT: string;
        DEVICE_AUTOMATION: string;
        CLIMATE: string;
        BUTTON: string;
        SELECT: string;
    };
    CONTROL_TYPE: {
        UPDATE: string;
        CONFIGURE: string;
    };
    ENTITY_CATEGORY: {
        CONFIG: string;
        DIAGNOSTIC: string;
    };
    CAPABILITY: {
        BACKLIGHT_LED: {
            NAME: string;
            PRIORITY: number;
        };
        BATTERY: {
            NAME: string;
            PRIORITY: number;
        };
        BRIGHTNESS: {
            NAME: string;
            PRIORITY: number;
            SETTINGS: {
                RANGE: string;
                DIMMING_METHOD: string;
                MIN_LEVEL: string;
                MIN_LEVEL_FOR_TEST: string;
                LOAD_TYPE: string;
                TRANSITION_TIME: string;
                EXTERNAL_SWITCH_DIMMING_SPEED: string;
            };
        };
        CALIBRATION: {
            NAME: string;
            PRIORITY: number;
        };
        CHILD_LOCK: {
            NAME: string;
            PRIORITY: number;
        };
        COLOR_RGB: {
            NAME: string;
            PRIORITY: number;
            SETTINGS: {
                MODEL: string;
            };
        };
        COLOR_TEMPERATURE: {
            NAME: string;
            PRIORITY: number;
            SETTINGS: {
                COLOR_TEMPERATURE_MIRED: string;
            };
        };
        CONTACT: {
            NAME: string;
            PRIORITY: number;
        };
        DETECT: {
            NAME: string;
            PRIORITY: number;
            SETTINGS: {
                DETECT_INTERVAL: string;
                DETECT_SENSITIVITY: string;
            };
        };
        ELECTRIC_CURRENT: {
            NAME: string;
            PRIORITY: number;
        };
        ELECTRIC_POWER: {
            NAME: string;
            ALIAS: string;
            PRIORITY: number;
            SETTINGS: {
                UPLOAD_THRESHOLD_NODE: string;
            };
        };
        EXTERNAL: {
            NAME: string;
            PRIORITY: number;
            SETTINGS: {
                SUPPORTED_CAPABILITIES: string;
            };
        };
        FAULT: {
            NAME: string;
            PRIORITY: number;
            codeMap: {
                NO_ERROR: string;
                NEUTRAL_LIVE_CONNECTION_EXCEPTION: string;
                SLOT_FIRMWARE_EXCEPTION: string;
                NEUTRAL_LIVE_AND_SLOT_FIRMWARE_EXCEPTION: string;
                OVERLOAD_PROTECTION_EXCEPTION: string;
                BATT_GAUGE_COMM_EXCEPTION: string;
                OVERHEAT_EXCEPTION: string;
                POWER_COMPONENT_EXCEPTION: string;
            };
        };
        HUMIDITY: {
            NAME: string;
            PRIORITY: number;
            SETTINGS: {
                HUMIDITY_RANGE: string;
                HUMIDITY_CALIBRATION: string;
                REPORT_SETTING: string;
            };
        };
        IDENTIFY: {
            NAME: string;
            PRIORITY: number;
        };
        TOGGLE_IDENTIFY: {
            NAME: string;
            PRIORITY: number;
        };
        ILLUMINATION: {
            NAME: string;
            PRIORITY: number;
            SETTINGS: {
                ILLUMINATION_RANGE: string;
                ILLUMINATION_UNIT: string;
            };
        };
        ILLUMINATION_LEVEL: {
            NAME: string;
            PRIORITY: number;
        };
        INCHING: {
            NAME: string;
            PRIORITY: number;
            SETTINGS: {
                INCHING_ENABLE: string;
                INCHING_SWITCH: string;
                INCHING_DELAY: string;
            };
        };
        IRRIGATION: {
            NAME: string;
            PRIORITY: number;
            COMPONENT: {
                WORK_STATUS: string;
                WORK_MODE: string;
                AUTO_CONTROLLER: string;
            };
            SETTINGS: {
                VOLUME_UNIT: string;
                SUPPORTED_MODES: string;
                VOLUME_RANGE: string;
                TIME_RANGE: string;
                CYCLE_COUNT_RANGE: string;
            };
        };
        LIGHT_MODE: {
            NAME: string;
            PRIORITY: number;
            SETTINGS: {
                RGB_MODE: string;
                CCT_MODE: string;
                BRIGHT_MODE: string;
                COMPUTER_MODE: string;
                READ_MODE: string;
                NIGHT_LIGHT_MODE: string;
                PARTY_MODE: string;
                LEISURE_MODE: string;
                SOFT_MODE: string;
                COLORFUL_MODE: string;
            };
        };
        LQI: {
            NAME: string;
            PRIORITY: number;
        };
        MOTION: {
            NAME: string;
            PRIORITY: number;
            SETTINGS: {
                MOTION_INTERVAL: string;
                MOTION_SENSITIVITY: string;
            };
        };
        MOTOR_CLB: {
            NAME: string;
            PRIORITY: number;
            SETTINGS: {
                ALL_OPEN_TIME_OFFSET: string;
            };
        };
        MOTOR_CONTROL: {
            NAME: string;
            PRIORITY: number;
            ALIAS: string;
        };
        MOTOR_MODE: {
            NAME: string;
            PRIORITY: number;
        };
        MOTOR_REVERSE: {
            NAME: string;
            PRIORITY: number;
        };
        MOTOR_SPEED: {
            NAME: string;
            PRIORITY: number;
            SETTINGS: {
                SPEED_RANGE: string;
            };
        };
        MULTI_PRESS: {
            NAME: string;
            PRIORITY: number;
            COMPONENT: {
                1: string;
                2: string;
                3: string;
                4: string;
                5: string;
                6: string;
            };
            SETTINGS: {
                ACTIONS: string;
            };
        };
        NETWORK_LED: {
            NAME: string;
            PRIORITY: number;
            ALIAS: string;
        };
        OTA: {
            NAME: string;
            PRIORITY: number;
        };
        PERCENTAGE: {
            NAME: string;
            PRIORITY: number;
            SETTINGS: {
                PERCENTAGE_RANGE: string;
            };
        };
        PM25: {
            NAME: string;
            PRIORITY: number;
        };
        POWER: {
            NAME: string;
            PRIORITY: number;
            ALIAS: string;
            SETTINGS: {
                LIGHT_ON_DURATION: string;
                LIGHT_OFF_DURATION: string;
            };
        };
        POWER_CONSUMPTION: {
            NAME: string;
            PRIORITY: number;
            SETTINGS: {
                RESOLUTION: string;
                TIME_ZONE_OFFSET: string;
                UPLOAD_THRESHOLD_NODE: string;
                SUPPORT_REPORT_TYPES: {
                    TODAY: string;
                    YESTERDAY: string;
                    CURRENT_MONTH: string;
                };
            };
        };
        POWER_PERCENTAGE: {
            NAME: string;
            PRIORITY: number;
            COMPONENT: {
                OPEN: string;
                CLOSE: string;
            };
            SETTINGS: {
                POWER_PERCENTAGE_RANGE: string;
            };
        };
        PRESS: {
            NAME: string;
            PRIORITY: number;
            SETTINGS: {
                ACTIONS: string;
            };
        };
        RELAY_SEPARATE: {
            NAME: string;
            PRIORITY: number;
        };
        RSSI: {
            NAME: string;
            PRIORITY: number;
        };
        SCREEN_DIRECTION: {
            NAME: string;
            PRIORITY: number;
        };
        START_UP: {
            NAME: string;
            PRIORITY: number;
            ALIAS: string;
            SETTINGS: {
                ACTIONS: string;
                DELAY_ENABLE: string;
                DELAY: string;
            };
        };
        SUB_DEVICES: {
            NAME: string;
            PRIORITY: number;
        };
        SWITCH_MODE: {
            NAME: string;
            PRIORITY: number;
            SETTINGS: {
                SUPPORTED_MODES: {
                    PULSE: string;
                    DUAL_PULSE: string;
                    TRIPLE_PULSE: string;
                    EDGE: string;
                    FOLLOW: string;
                    DIMMER: string;
                    FLEXIBLE: string;
                    OFF: string;
                };
            };
            COMPONENT: {
                1: string;
                2: string;
                3: string;
                4: string;
            };
        };
        TAMPER_ALERT: {
            NAME: string;
            PRIORITY: number;
            ALIAS: string;
        };
        TEMPERATURE: {
            NAME: string;
            PRIORITY: number;
            ALIAS: string;
            SETTINGS: {
                TEMPERATURE_CALIBRATION: string;
                TEMPERATURE_UNIT: string;
                TEMPERATURE_RANGE: string;
                REPORT_SETTING: string;
            };
        };
        THERMOSTAT: {
            NAME: string;
            PRIORITY: number;
            COMPONENT: {
                ADAPTIVE_RECOVERY_STATUS: string;
                THERMOSTAT_MODE: string;
            };
            SETTINGS: {
                SUPPORTED_MODES: string;
            };
        };
        THERMOSTAT_MODE_DETECT: {
            NAME: string;
            PRIORITY: number;
            COMPONENT: {
                HUMIDITY: string;
                TEMPERATURE: string;
            };
        };
        THERMOSTAT_REMOTE_SOURCE: {
            NAME: string;
            PRIORITY: number;
            COMPONENT: {
                BIND_STATUS: string;
                TEMP: string;
            };
        };
        THERMOSTAT_TARGET_SETPOINT: {
            NAME: string;
            PRIORITY: number;
            COMPONENT: {
                ECO_MODE: string;
                AUTO_MODE: string;
                MANUAL_MODE: string;
                BOOST_MODE: string;
                TIMER_MODE: string;
            };
            SETTINGS: {
                TEMPERATURE_UNIT: string;
                TEMPERATURE_RANGE: string;
                TEMPERATURE_REPORT_PRECISION: string;
                WEEKLY_SCHEDULE: string;
            };
        };
        THRESHOLD_BREAKER: {
            NAME: string;
            PRIORITY: number;
            SETTINGS: {
                SUPPORTED_SETTING: {
                    LOWER_POWER: string;
                    UPPER_POWER: string;
                    LOWER_ELECTRIC_CURRENT: string;
                    UPPER_ELECTRIC_CURRENT: string;
                    LOWER_VOLTAGE: string;
                    UPPER_VOLTAGE: string;
                };
            };
        };
        TOGGLE: {
            NAME: string;
            PRIORITY: number;
            COMPONENT: {
                1: string;
                2: string;
                3: string;
                4: string;
                LIGHT: string;
                FAN: string;
            };
        };
        TOGGLE_ELECTRIC_CURRENT: {
            NAME: string;
            PRIORITY: number;
        };
        TOGGLE_ELECTRIC_POWER: {
            NAME: string;
            SETTINGS: {
                SUPPORT_REPORT_TYPES: {
                    ELECTRIC_POWER: string;
                    REACTIVE_POWER: string;
                    APPARENT_POWER: string;
                };
            };
            PRIORITY: number;
        };
        TOGGLE_EXTERNAL: {
            NAME: string;
            PRIORITY: number;
            COMPONENT: {
                1: string;
                2: string;
                3: string;
                4: string;
            };
            SETTINGS: {
                SUPPORTED_CAPABILITIES: string;
            };
        };
        TOGGLE_INCHING: {
            NAME: string;
            PRIORITY: number;
            SETTINGS: {
                TOGGLE_INCHING_SETTING: {
                    1: string;
                    2: string;
                    3: string;
                    4: string;
                };
            };
        };
        TOGGLE_POWER_CONSUMPTION: {
            NAME: string;
            PRIORITY: number;
            SETTINGS: {
                RESOLUTION: string;
                TIME_ZONE_OFFSET: string;
                SUPPORT_REPORT_TYPES: {
                    TODAY: string;
                    YESTERDAY: string;
                    CURRENT_MONTH: string;
                };
            };
        };
        TOGGLE_RELAY_SEPARATE: {
            NAME: string;
            PRIORITY: number;
            SETTINGS: {
                SUPPORTED_CHANNELS: string;
            };
        };
        TOGGLE_STARTUP: {
            NAME: string;
            PRIORITY: number;
            COMPONENT: {
                1: string;
                2: string;
                3: string;
                4: string;
                LIGHT: {
                    NAME: string;
                    ALIAS: string;
                };
                FAN: {
                    NAME: string;
                    ALIAS: string;
                };
            };
        };
        TOGGLE_VOLTAGE: {
            NAME: string;
            PRIORITY: number;
        };
        TRANSMIT_POWER: {
            NAME: string;
            PRIORITY: number;
        };
        VOC_INDEX: {
            NAME: string;
            PRIORITY: number;
        };
        VOLTAGE: {
            NAME: string;
            PRIORITY: number;
            ALIAS: string;
        };
        WATER_LEAK: {
            NAME: string;
            PRIORITY: number;
        };
        SMOKE: {
            NAME: string;
            PRIORITY: number;
        };
        SMOKE_NUMERIC: {
            NAME: string;
            PRIORITY: number;
        };
        CO: {
            NAME: string;
            PRIORITY: number;
        };
        CO_NUMERIC: {
            NAME: string;
            PRIORITY: number;
        };
        GAS: {
            NAME: string;
            PRIORITY: number;
        };
        GAS_NUMERIC: {
            NAME: string;
            PRIORITY: number;
        };
        WINDOW_DETECTION: {
            NAME: string;
            PRIORITY: number;
        };
        WIRE: {
            NAME: string;
            PRIORITY: number;
        };
        ALARM: {
            NAME: string;
            PRIORITY: number;
        };
        MODE: {
            NAME: string;
            PRIORITY: number;
            COMPONENT: {
                REAL_TIME_MODE: string;
                FAN_MODE: string;
                LIGHT_MODE: string;
            };
            ALIAS: {
                FAN_MODE: string;
                LIGHT_MODE: string;
            };
        };
        CHART: {
            NAME: string;
            PRIORITY: number;
        };
        SYSTEM: {
            NAME: string;
            PRIORITY: number;
        };
    };
    UNIT_OF_MEASUREMENT: {
        TEMPERATURE: {
            CELSIUS: string;
            FAHRENHEIT: string;
        };
        HUMIDITY: {
            PERCENTAGE: string;
        };
        BATTERY: {
            PERCENTAGE: string;
        };
        VOLTAGE: {
            VOLT: string;
        };
        CURRENT: {
            AMPERE: string;
        };
        POWER: {
            WATT: string;
        };
        SIGNAL_STRENGTH: {
            DB_M: string;
        };
        ENERGY: {
            KILO_WATT_HOUR: string;
        };
        ILLUMINANCE: {
            LUX: string;
        };
    };
};
export default _default;
export declare const CapabilityConfig: {
    capability: string;
    alias?: string;
    priority: number;
    name?: string;
    settingsKey?: string;
}[];
export declare const EntityConfig: {
    entity: string;
    deviceClass?: string;
    icon?: string;
}[];
//# sourceMappingURL=constant.d.ts.map