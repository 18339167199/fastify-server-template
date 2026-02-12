'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.UIID30009_PROTOCOL = void 0;
const protocol_1 = require('../protocol');
exports.UIID30009_PROTOCOL = {
    uiid: 30009,
    initParams(device) {
        const { minLevel = 1, maxLevel = 254, currentLevel, switch: s = 'off' } = device.itemData.params;
        return {
            minLevel,
            maxLevel,
            currentLevel,
            switch: s
        };
    },
    controlItem: {
        toggle: protocol_1.commonSingleToggle,
        setBrightness: (controlItem) => {
            const {
                device: { params },
                brightness = 1
            } = controlItem;
            const { minLevel = 0, maxLevel = 254 } = params;
            let currentLevel = parseInt((brightness / 100) * (maxLevel - minLevel) + '') + minLevel;
            currentLevel < minLevel && (currentLevel = minLevel);
            return {
                currentLevel,
                minLevel,
                maxLevel
            };
        }
    }
};
