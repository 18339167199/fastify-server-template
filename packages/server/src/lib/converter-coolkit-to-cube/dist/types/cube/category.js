"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Category = void 0;
/** 设备类别 (Equipment category) */
var Category;
(function (Category) {
    /** 未支持设备 (Device not supported)*/
    Category["UNKNOWN"] = "UNKNOWN";
    /* 插座 (socket)**/
    Category["PLUG"] = "plug";
    /* 开关 (switch)**/
    Category["SWITCH"] = "switch";
    /** 通用传感器（seeed） (Universal sensor (seeed)) */
    Category["SENSOR"] = "sensor";
    /* 窗帘 (curtain) **/
    Category["CURTAIN"] = "curtain";
    /* 灯 (light) **/
    Category["LIGHT"] = "light";
    /* 水浸 (Flooding) **/
    Category["WATER_LEAK_DETECTOR"] = "waterLeakDetector";
    /* 烟感 (Smoke sensation) **/
    Category["SMOKE_DETECTOR"] = "smokeDetector";
    /* 无线按钮 (wireless button) **/
    Category["BUTTON"] = "button";
    /* 温湿度传感器 (Temperature and humidity sensor)**/
    Category["TEMPERATURE_AND_HUMIDITY_SENSOR"] = "temperatureAndHumiditySensor";
    /* 温度传感器 (Temperature Sensor) **/
    Category["TEMPERATURE_SENSOR"] = "temperatureSensor";
    /* 湿度传感器 (Humidity Sensor)**/
    Category["HUMIDITY_SENSOR"] = "humiditySensor";
    /** 门磁 (Door magnet)*/
    Category["CONTACT_SENSOR"] = "contactSensor";
    /* 人体传感器 (human body sensor) **/
    Category["MOTION_SENSOR"] = "motionSensor";
    /* 摄像头 (Camera)**/
    Category["CAMERA"] = "camera";
    /** 风扇灯 (fan light)*/
    Category["FAN_LIGHT"] = "fanLight";
    /** 灯带 (light strip) */
    Category["LIGHT_STRIP"] = "lightStrip";
    /** 温控阀 (thermostatic valve) */
    Category["THERMOSTAT"] = "thermostat";
    /** 智能水阀 (smart water valve) */
    Category["SMART_WATER_VALVE"] = "smartWaterValve";
    /** 空气质量传感器 (air quality sensor) */
    Category["AIR_QUALITY_SENSOR"] = "airQualitySensor";
})(Category || (exports.Category = Category = {}));
//# sourceMappingURL=category.js.map