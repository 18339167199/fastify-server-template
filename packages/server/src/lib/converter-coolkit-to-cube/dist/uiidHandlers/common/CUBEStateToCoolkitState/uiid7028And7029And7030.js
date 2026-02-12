"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = iHostStateToLanStateBy7028And7029And7030;
const lodash_1 = require("lodash");
const capability_1 = require("../../../types/cube/capability");
function iHostStateToLanStateBy7028And7029And7030(CUBEState) {
    const lanState = {};
    const relaySeparations = (0, lodash_1.get)(CUBEState, [capability_1.Capability.TOGGLE_RELAY_SEPARATE, 'relaySeparations'], null);
    if (relaySeparations) {
        const relaySeparationsArr = relaySeparations.map((item) => {
            return {
                enable: item.enable ? 1 : 0,
                outlet: item.outlet
            };
        });
        (0, lodash_1.assign)(lanState, {
            relaySeparations: relaySeparationsArr
        });
    }
    const toggleStartup = (0, lodash_1.get)(CUBEState, capability_1.Capability.TOGGLE_STARTUP, null);
    if (!toggleStartup)
        return lanState;
    const configure = Object.entries(toggleStartup).map(([key, value]) => ({
        outlet: Number(key) - 1,
        startup: value.startup
    }));
    (0, lodash_1.assign)(lanState, {
        configure
    });
    return lanState;
}
//# sourceMappingURL=uiid7028And7029And7030.js.map