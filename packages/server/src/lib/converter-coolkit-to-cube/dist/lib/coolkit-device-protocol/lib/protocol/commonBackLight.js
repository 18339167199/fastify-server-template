'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.commonBackLight = commonBackLight;
function commonBackLight(controlItem) {
    const {
        device: { params }
    } = controlItem;
    return {
        backlight: params.backlight === 'on' ? 'off' : 'on'
    };
}
