"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = deviceStateToIHostStateBySmokeDetector;
const lodash_1 = require("lodash");
const capability_1 = require("../../../types/cube/capability");
const tools_1 = require("../utils/tools");
function deviceStateToIHostStateBySmokeDetector(deviceState) {
    const CUBEState = {};
    const smoke = (0, lodash_1.get)(deviceState, 'smoke', null);
    if (smoke !== null) {
        (0, lodash_1.set)(CUBEState, [capability_1.Capability.SMOKE, capability_1.Capability.SMOKE], smoke === 1);
    }
    const battery = (0, lodash_1.get)(deviceState, 'battery', null);
    if (battery !== null) {
        (0, lodash_1.merge)(CUBEState, {
            battery: {
                battery: (0, tools_1.toIntNumber)(battery)
            }
        });
    }
    return CUBEState;
}
//# sourceMappingURL=smokeDetector.js.map