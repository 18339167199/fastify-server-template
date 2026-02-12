# converter-coolkit-to-cube

面向 CoolKit 生态设备的数据桥接库，将云端上报的设备状态转换为 Cube/iHost 侧的能力模型，并把 Cube 回写的控制指令还原成 CoolKit 能懂的参数。

## 功能概览

- **统一转换入口**：`CoolkitAndCUBEConverter` 负责单设备的状态互转与快照生成。
- **批量设备管理**：`CoolkitConverterRegistry` 维护 `deviceId → converter` 的映射，便于在网关或服务端场景集中处理。
- **能力扩展友好**：UIID Handler 采用类化结构，只需在 `src/uiidHandlers/` 目录增加新类并挂载到 `uiidMap`。
- **类型安全**：关键结构（CloudItem、CoolkitPayload、CubeControlPayload、CUBEPayload 等）均有显式 TypeScript 类型约束。

## 安装

```bash
pnpm install
pnpm build # 生成 d.ts，供文档和 API Extractor 使用
```

库本身位于 `packages/libs/converter-coolkit-to-cube/`，可作为 monorepo 子包被其他模块引用。

## 快速上手

```ts
import {
  CoolkitConverterRegistry,
  CoolkitAndCUBEConverter,
  CoolkitPayload,
  CubeControlPayload,
  CUBEPayloadInput,
  CUBEPayloadResult,
} from '@project/converter-coolkit-to-cube';
```

### 1. 初始化注册表

```ts
// 可直接传入云端返回的设备列表，构造时会尝试预注册
const registry = new CoolkitConverterRegistry(initialCloudItems);

// 或者稍后按需注册
const converter = registry.register(cloudItem);
```

`cloudItem` 的结构定义在 `src/types/coolkit/cloudDevice.ts`，注册时会：

1. 判断该条目是否为设备（忽略群组等类型）；
2. 基于 `DeviceClass` 生成本地设备对象；
3. 读取 UIID，从 `uiidMap` 中定位 handler，构造 `BaseDeviceOperate` 子类实例。

### 2. 获取单设备转换器

```ts
const deviceConverter = registry.get(deviceId);
if (!deviceConverter) {
  // 设备尚未注册，可补注册或直接跳过
}
```

也可以绕过注册表，直接使用静态工厂：

```ts
const singleConverter = CoolkitAndCUBEConverter.fromCloudItem(cloudItem);
```

### 3. 执行数据转换

#### CoolKit → Cube

```ts
const payload: CoolkitPayload = {
  deviceId,
  payload: {
    params: latestParams, // 来自 CoolKit 云端的 params
  },
};

const updates = deviceConverter.toCubeState(payload);
updates.forEach(({ id, state }) => {
  // 将 state 发布至 Cube/iHost
});
```

- `toCubeState` 会调用 UIID Handler 的 `convertDeviceStateToCubeState`；
- 返回值为 `CubeStateUpdate[]`，大多数场景只有一条，空数组表示当前上报不需要同步。

#### Cube → CoolKit

```ts
const command: CubeControlPayload = {
  deviceId,
  state: cubeDesiredState,
};

const writeCommands = deviceConverter.toCoolkitCommands(command);
writeCommands.forEach(({ deviceid, params }) => {
  // 调用 CoolKit 接口写入 params
});
```

#### 同步快照

```ts
const snapshot = await deviceConverter.buildSnapshot();
const { device, cubeState, categoryAndCapabilities } = snapshot;
```

- `cubeState`：同步场景所需的完整能力状态；
- `categoryAndCapabilities`：设备类型及能力配置，便于在 iHost 侧注册实体。

### 4. 处理未覆盖的 UIID

当 `uiidMap` 中没有对应 UIID 时，`register()` 和 `fromCloudItem()` 会抛出 `UIID xxx not supported`。扩展方式：

1. 在 `src/uiidHandlers/` 下新增 Handler 类，继承 `BaseDeviceOperate`；
2. 实现能力映射、控制转换、`initParams` 等逻辑；
3. 将新类加入 `src/constants/uiid.ts` 的 `uiidMap`。

## 关键类型速查

| 类型/接口 | 说明 |
| --------- | ---- |
| `CloudItem` | 云端返回的设备/群组原始结构 |
| `CoolkitPayload` / `CoolkitPayloadRequired` | CoolKit 上报载荷（可选/必选 `params`） |
| `CubeControlPayload` | Cube 侧控制指令 |
| `CUBEPayloadInput` / `CUBEPayloadResult` | Cube 响应载荷（入参必选 / 返回可选 `state`） |
| `CoolkitAndCUBEConverter` | 单设备转换器，责任包含状态互转、快照生成 |
| `CoolkitConverterRegistry` | 多设备转换器注册表 |
| `CategoryAndCapabilitiesSnapshot` | Handler 生成的能力快照 |

详细类型定义可在 `src/types` 目录查阅，或通过下文的文档生成工具查看。

## 文档生成（TSDoc → API Extractor → TypeDoc）

1. **补充注释**：确保公开导出的类、函数、类型带有 TSDoc 注释（`/** ... */`）。
2. **编译输出**：执行 `pnpm build`，生成 `.d.ts` 文件（通常落在 `dist/`）。
3. **API Extractor**：在包根目录运行：
   ```bash
   pnpm exec api-extractor run --local --config packages/libs/converter-coolkit-to-cube/api-extractor.json
   ```
   该命令会生成 `etc/converter-coolkit-to-cube.api.json`，同时检查导出是否符合规范。
4. **TypeDoc**：仓库根目录执行脚本：
   ```bash
   node scripts/generate-docs.mjs
   ```
   根据 `scripts/generate-docs.mjs` 中配置的 targets 生成 HTML 文档，输出位于 `docs/libs/converter-coolkit-to-cube/typedoc/`。根目录 `docs/index.html` 会自动更新。

## 调试脚本

仓库自带 `tests/debug-converter.ts`，用于快速验证单台设备在 CoolKit 与 Cube 之间的互转流程：

1. 准备数据  
   - `tests/data/thingList.json`：CoolKit 云端返回的 `CloudItem[]`，脚本会根据 `selector` 中的 `path/value` 自动选中目标设备并提取 `params`。  
   - `tests/data/cubeThingList.json`：Cube 侧设备数组，默认同样按 `selector` 查找设备，并获取其中的 `state`、`capabilities`。  
   - 如需临时覆盖，可在 `CONFIG.coolkit.paramsFile`、`CONFIG.cube.stateFile`、`CONFIG.cube.capabilitiesFile` 中指定额外 JSON。

2. 运行脚本  
   ```bash
   pnpm --filter @cube/converter-coolkit-to-cube debug
   ```
   按提示选择执行模式（CoolKit → Cube、Cube → CoolKit 或两者都跑），脚本会输出设备快照以及对应的转换结果。

3. 切换设备  
   - 直接替换 fixtures 文件里的数据，或在 `CONFIG.coolkit.selector`/`CONFIG.cube.selector` 中修改匹配字段即可。  
   - 若希望完全使用自定义 payload，可新建 JSON 文件并在 `CONFIG` 中指向它们。

## 开发与测试

- 类型检查/编译：`pnpm build`
- 单元测试：`pnpm test`（若已配置）
- 代码风格：遵循项目统一的 ESLint/Prettier 规范；提交前请运行对应校验（若有）。

## 目录提示

```
packages/libs/converter-coolkit-to-cube/
├─ src/
│  ├─ constants/         # UIID 映射、常量定义
│  ├─ types/             # 类型定义（CloudItem、Device、Converter 等）
│  ├─ uiidHandlers/      # 各 UIID 的处理逻辑、公共基类
│  └─ utils/             # 初始化、定时器等辅助函数
├─ dist/                 # 编译产物（build 后生成）
├─ etc/                  # API Extractor 输出
└─ README.md
```

如需进一步扩展功能或能力映射，建议先通读 `BaseDeviceOperate`，再结合现有 UIID Handler 的实现方式逐步完善。
