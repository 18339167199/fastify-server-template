'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.commonSingleStartup = commonSingleStartup;
exports.commonMultiStartup = commonMultiStartup;
exports.commonSpecialMultiStartup = commonSpecialMultiStartup;
const constant_1 = require('../constant');
function commonSingleStartup(controlItem) {
    const { startup = 'on' } = controlItem;
    return {
        startup
    };
}
function commonMultiStartup(controlItem) {
    const {
        configure = [],
        device: {
            params: { configure: _configure = (0, constant_1.getDefaultStartup)().configure }
        }
    } = controlItem;
    configure.push(..._configure.slice(configure.length));
    return { configure };
}
function commonSpecialMultiStartup(controlItem) {
    const {
        configure = [],
        device: {
            params: { configure: _configure = (0, constant_1.getDefaultStartup)().configure, locks }
        }
    } = controlItem;
    configure.push(..._configure.slice(configure.length));
    let outlets = [];
    locks === null || locks === void 0
        ? void 0
        : locks.forEach((lock) => {
              if (lock.enabled === 1) {
                  outlets = [...outlets, ...lock.outlets];
              }
          });
    return { configure: configure.filter((item) => !outlets.includes(item.outlet)) };
}
