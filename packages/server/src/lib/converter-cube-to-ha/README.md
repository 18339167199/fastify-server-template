# Cube Connector SDK - @cube/converter-cube-to-ha库

SDK作用：将传入的CUBE协议转HA协议，用于设备同步至CUBE平台，向HA平台出站，具体SDK使用见docs/index.html中本库的描述。

## 功能介绍

`@cube/converter-cube-to-ha` 是一个专门用于将 CUBE 物模型协议转换为 Home Assistant (HA) 协议的转换器库。它能够将来自 CUBE 平台的设备信息和状态转换为 HA 平台可以识别的格式，并支持反向控制命令的解析，实现了双向协议转换功能。

该库主要用于 [connector-ha](../../connectors/connector-ha) 连接器中，是整个 CUBE 到 HA 设备桥接流程中的核心组件之一。

## 支持的设备/功能类型

该转换器支持多种设备能力和实体类型：

### 支持的设备能力 (Capabilities)
- 基础能力: toggle, power, brightness, color_rgb, color_temperature
- 传感器类: battery, humidity, temperature, electric_current, electric_power, voltage
- 安防类: contact, motion, smoke, water_leak
- 环境类: illumination, illumination_level
- 控制类: motor_control, percentage, mode
- 信号类: lqi, rssi
- 电量类: power_consumption 及相关切换能力
- 温控类: thermostat, thermostat_target_setpoint
- 扩展类: external, network_led, relay_separate 及相关切换能力
- 按键类: press, multi_press

### 支持的 HA 实体类型
- light (灯光)
- switch (开关)
- cover (窗帘/遮蔽物)
- binary_sensor (二进制传感器)
- sensor (数值传感器)
- fan (风扇)
- event (事件)
- device_trigger (设备触发器)
- climate (气候控制器)

## 安装方法

该库作为 cube-connector SDK 的一部分，通常不需要单独安装。如果需要单独使用，请确保已在项目中正确配置 pnpm workspace：

```bash
pnpm add @cube/converter-cube-to-ha
```

## 使用方法

```typescript
import Converter from '@cube/converter-cube-to-ha';

// 创建转换器实例
const converter = new Converter(deviceInformation);

// 获取实体配置
const entityConfigs = converter.getEntityConfig();

// 解析来自 CUBE 的状态更新
const haResults = converter.parseCubeUpdatedCommand(cubePayload);

// 解析来自 HA 的控制命令
const cubeCommands = converter.parseHaPayload(haPayload);

// 解析设备信息
const availability = converter.parseCubeAvailability({ online: true });
```

## API参考

### `new Converter(information: InformationType)`

构造函数，使用设备信息初始化转换器。

### `parseHaPayload(data: Ha2CubePayloadType): null | undefined | Ha2CubeResultType[]`

解析来自 HA 的控制命令，转换为 CUBE 可识别的命令格式。

### `parseCubeUpdatedCommand(data: Cube2HaPayloadType): null | undefined | Cube2HaResultType[]`

解析来自 CUBE 的设备状态更新，转换为 HA 可识别的状态格式。

### `parseCubeInformation(data: InformationType): null | undefined | Cube2HaResultType[]`

解析设备信息，生成 HA 实体配置。

### `parseCubeAvailability(payload: { online: boolean }): Cube2HaResultType | null | undefined`

处理设备在线状态变更。

### `getEntityConfig(): { topic: string; configPayload: KeyValueType }[]`

获取 HA 实体配置信息。

### `setEntityId(newEntityId: string, oldEntityId: string)`

设置实体 ID 映射关系。

## 开发指南

1. 添加新的设备能力支持：
   - 在 [capabilities](./src/capabilities) 目录下创建新的能力处理文件
   - 在 [capabilities/index.ts](./src/capabilities/index.ts) 中导出新能力

2. 添加新的实体类型支持：
   - 在 [entities](./src/entities) 目录下创建新的实体处理文件
   - 在 [entities/index.ts](./src/entities/index.ts) 中导出新实体类型

3. 更新能力与实体的映射关系：
   - 修改 [utils/constant.ts](./src/utils/constant.ts) 中的常量定义