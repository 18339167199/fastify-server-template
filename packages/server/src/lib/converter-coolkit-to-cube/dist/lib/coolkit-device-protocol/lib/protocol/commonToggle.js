'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.commonSingleToggle = commonSingleToggle;
exports.commonMultiToggle = commonMultiToggle;
exports.commonSpecialMultiToggle = commonSpecialMultiToggle;
const constant_1 = require('../constant');
function commonSingleToggle(controlItem) {
    const {
        device: { params },
        switch: state
    } = controlItem;
    if (state) {
        return { switch: state };
    }
    return params.switch === 'on' ? { switch: 'off' } : { switch: 'on' };
}
function commonMultiToggle(controlItem, len = 4) {
    var _a;
    const {
        device: { params },
        outlet,
        switch: state = 'off'
    } = controlItem;
    if (outlet === 'all') {
        return (0, constant_1.getDefaultSwitches)(len, state);
    }
    const switches = params.switches;
    const lock = (_a = params.lock) !== null && _a !== void 0 ? _a : 0;
    return {
        switches: !lock
            ? switches.map((item) => {
                  if (item.outlet === outlet) {
                      item.switch = state;
                  }
                  return item;
              })
            : (0, constant_1.getDefaultSwitches)(len, 'off').switches.map((item) => {
                  if (item.outlet === outlet) {
                      item.switch = state;
                  }
                  return item;
              })
    };
}
function commonSpecialMultiToggle(controlItem) {
    var _a;
    const {
        device: { params },
        outlet,
        switch: state = 'off'
    } = controlItem;
    if (outlet === 'all') {
        return (0, constant_1.getDefaultSwitches)(4, state);
    }
    const switches = params.switches;
    if (outlet === undefined) return { switches };
    const locks = (_a = params.locks) !== null && _a !== void 0 ? _a : [];
    let enabledList = [];
    locks.forEach((lock) => {
        if (lock.enabled === 1 && lock.outlets.includes(outlet)) {
            enabledList = [...lock.outlets];
        }
    });
    if (enabledList.length === 0) {
        return {
            switches: switches.map((item) => {
                if (item.outlet === outlet) {
                    item.switch = state;
                }
                return item;
            })
        };
    }
    console.log('已启用互锁通道', enabledList);
    let _switches = switches.map((channel) => {
        if (channel.outlet === outlet) {
            channel.switch = state;
        } else if (enabledList.includes(outlet) && enabledList.includes(channel.outlet)) {
            channel.switch = 'off';
        }
        return channel;
    });
    console.log('_switches', _switches);
    return {
        switches: _switches
    };
}
