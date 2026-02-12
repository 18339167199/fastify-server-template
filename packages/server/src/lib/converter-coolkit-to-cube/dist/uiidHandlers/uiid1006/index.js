"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const uiid_1 = require("../../types/coolkit/uiid");
const capability_1 = require("../../types/cube/capability");
const category_1 = require("../../types/cube/category");
const zigbee_1 = __importDefault(require("../zigbee"));
const coolkitStateToCUBEState_1 = __importDefault(require("../common/coolkitStateToCUBEState"));
/** Zigbee 6 通道场景开关 (Zigbee 3 channel scene switch)*/
class Uiid1006 extends zigbee_1.default {
    constructor(device) {
        super(device);
        this.defaultCategoryAndCapabilities = {
            category: category_1.Category.BUTTON,
            capabilities: [
                {
                    capability: capability_1.Capability.MULTI_PRESS,
                    permission: capability_1.Permission.UPDATED,
                    name: '1',
                    settings: {
                        actions: {
                            type: 'enum',
                            permission: '01',
                            values: ['singlePress', 'doublePress', 'longPress']
                        }
                    }
                },
                {
                    capability: capability_1.Capability.MULTI_PRESS,
                    permission: capability_1.Permission.UPDATED,
                    name: '2',
                    settings: {
                        actions: {
                            type: 'enum',
                            permission: '01',
                            values: ['singlePress', 'doublePress', 'longPress']
                        }
                    }
                },
                {
                    capability: capability_1.Capability.MULTI_PRESS,
                    permission: capability_1.Permission.UPDATED,
                    name: '3',
                    settings: {
                        actions: {
                            type: 'enum',
                            permission: '01',
                            values: ['singlePress', 'doublePress', 'longPress']
                        }
                    }
                },
                {
                    capability: capability_1.Capability.MULTI_PRESS,
                    permission: capability_1.Permission.UPDATED,
                    name: '4',
                    settings: {
                        actions: {
                            type: 'enum',
                            permission: '01',
                            values: ['singlePress', 'doublePress', 'longPress']
                        }
                    }
                },
                {
                    capability: capability_1.Capability.MULTI_PRESS,
                    permission: capability_1.Permission.UPDATED,
                    name: '5',
                    settings: {
                        actions: {
                            type: 'enum',
                            permission: '01',
                            values: ['singlePress', 'doublePress', 'longPress']
                        }
                    }
                },
                {
                    capability: capability_1.Capability.MULTI_PRESS,
                    permission: capability_1.Permission.UPDATED,
                    name: '6',
                    settings: {
                        actions: {
                            type: 'enum',
                            permission: '01',
                            values: ['singlePress', 'doublePress', 'longPress']
                        }
                    }
                }
            ]
        };
    }
    _coolkitStateToCUBEStateMiddleware(coolkitState) {
        return coolkitStateToCUBEState_1.default.multiPress(coolkitState);
    }
}
Uiid1006.uiid = uiid_1.Uiid.uiid_1006;
exports.default = Uiid1006;
//# sourceMappingURL=index.js.map