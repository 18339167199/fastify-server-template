"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = lanStateToIHostStateBy7028And7029And7030;
const lodash_1 = require("lodash");
function lanStateToIHostStateBy7028And7029And7030(lanState, toggleLength) {
    const CUBEState = {};
    const relaySeparations = (0, lodash_1.get)(lanState, 'relaySeparations', null);
    if (relaySeparations) {
        const relaySeparationsArr = relaySeparations.map((item) => {
            return {
                enable: item.enable === 1,
                outlet: item.outlet
            };
        });
        (0, lodash_1.assign)(CUBEState, {
            'toggle-relay-separate': {
                relaySeparations: relaySeparationsArr
            }
        });
    }
    const configure = (0, lodash_1.get)(lanState, 'configure', null);
    const switches = (0, lodash_1.get)(lanState, 'switches');
    const toggleStartup = {};
    if (!switches)
        return CUBEState;
    /**
     * 由于当设备所有通电反应均为关闭时，上报的状态只有一个通道的状态
     * 如: configure: [ { outlet: 2, startup: 'off' } ],
     * 故做此处理
     */
    const toggleStartupMap = new Map();
    if (configure) {
        configure.forEach((item) => {
            toggleStartupMap.set(item.outlet + 1, item.startup);
        });
    }
    switches.forEach((item, index) => {
        if (index < toggleLength)
            toggleStartup[item.outlet + 1] = {
                startup: toggleStartupMap.has(item.outlet + 1) ? toggleStartupMap.get(item.outlet + 1) : 'off'
            };
    });
    (0, lodash_1.assign)(CUBEState, {
        'toggle-startup': toggleStartup
    });
    return CUBEState;
}
//# sourceMappingURL=uiid7028And7029And7030.js.map