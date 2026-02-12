"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.uiidMap = void 0;
const uiid_10 = require("../types/coolkit/uiid");
// 以下按照命名规则引入各个 uiid 对应的类，需要确保这些文件存在
const uiid1_1 = __importDefault(require("../uiidHandlers/uiid1"));
const uiid2_1 = __importDefault(require("../uiidHandlers/uiid2"));
const uiid3_1 = __importDefault(require("../uiidHandlers/uiid3"));
const uiid4_1 = __importDefault(require("../uiidHandlers/uiid4"));
const uiid6_1 = __importDefault(require("../uiidHandlers/uiid6"));
const uiid7_1 = __importDefault(require("../uiidHandlers/uiid7"));
const uiid8_1 = __importDefault(require("../uiidHandlers/uiid8"));
const uiid9_1 = __importDefault(require("../uiidHandlers/uiid9"));
const uiid14_1 = __importDefault(require("../uiidHandlers/uiid14"));
const uiid28_1 = __importDefault(require("../uiidHandlers/uiid28"));
const uiid32_1 = __importDefault(require("../uiidHandlers/uiid32"));
const uiid77_1 = __importDefault(require("../uiidHandlers/uiid77"));
const uiid133_1 = __importDefault(require("../uiidHandlers/uiid133"));
const uiid138_1 = __importDefault(require("../uiidHandlers/uiid138"));
const uiid160_1 = __importDefault(require("../uiidHandlers/uiid160"));
const uiid190_1 = __importDefault(require("../uiidHandlers/uiid190"));
const uiid161_1 = __importDefault(require("../uiidHandlers/uiid161"));
const uiid162_1 = __importDefault(require("../uiidHandlers/uiid162"));
const uiid44_1 = __importDefault(require("../uiidHandlers/uiid44"));
const uiid182_1 = __importDefault(require("../uiidHandlers/uiid182"));
const uiid103_1 = __importDefault(require("../uiidHandlers/uiid103"));
const uiid104_1 = __importDefault(require("../uiidHandlers/uiid104"));
const uiid139_1 = __importDefault(require("../uiidHandlers/uiid139"));
const uiid141_1 = __importDefault(require("../uiidHandlers/uiid141"));
const uiid140_1 = __importDefault(require("../uiidHandlers/uiid140"));
const uiid135_1 = __importDefault(require("../uiidHandlers/uiid135"));
const uiid136_1 = __importDefault(require("../uiidHandlers/uiid136"));
const uiid209_1 = __importDefault(require("../uiidHandlers/uiid209"));
const uiid210_1 = __importDefault(require("../uiidHandlers/uiid210"));
const uiid211_1 = __importDefault(require("../uiidHandlers/uiid211"));
const uiid212_1 = __importDefault(require("../uiidHandlers/uiid212"));
const uiid191_1 = __importDefault(require("../uiidHandlers/uiid191"));
const uiid181_1 = __importDefault(require("../uiidHandlers/uiid181"));
const uiid126_1 = __importDefault(require("../uiidHandlers/uiid126"));
const uiid15_1 = __importDefault(require("../uiidHandlers/uiid15"));
const uiid34_1 = __importDefault(require("../uiidHandlers/uiid34"));
const uiid107_1 = __importDefault(require("../uiidHandlers/uiid107"));
const uiid165_1 = __importDefault(require("../uiidHandlers/uiid165"));
const uiid1256_1 = __importDefault(require("../uiidHandlers/uiid1256"));
const uiid7004_1 = __importDefault(require("../uiidHandlers/uiid7004"));
const uiid7010_1 = __importDefault(require("../uiidHandlers/uiid7010"));
const uiid2256_1 = __importDefault(require("../uiidHandlers/uiid2256"));
const uiid7011_1 = __importDefault(require("../uiidHandlers/uiid7011"));
const uiid3256_1 = __importDefault(require("../uiidHandlers/uiid3256"));
const uiid7012_1 = __importDefault(require("../uiidHandlers/uiid7012"));
const uiid4256_1 = __importDefault(require("../uiidHandlers/uiid4256"));
const uiid7013_1 = __importDefault(require("../uiidHandlers/uiid7013"));
const uiid1009_1 = __importDefault(require("../uiidHandlers/uiid1009"));
const uiid7005_1 = __importDefault(require("../uiidHandlers/uiid7005"));
const uiid7006_1 = __importDefault(require("../uiidHandlers/uiid7006"));
const uiid7015_1 = __importDefault(require("../uiidHandlers/uiid7015"));
const uiid7016_1 = __importDefault(require("../uiidHandlers/uiid7016"));
const uiid1000_1 = __importDefault(require("../uiidHandlers/uiid1000"));
const uiid7000_1 = __importDefault(require("../uiidHandlers/uiid7000"));
const uiid1770_1 = __importDefault(require("../uiidHandlers/uiid1770"));
const uiid7014_1 = __importDefault(require("../uiidHandlers/uiid7014"));
const uiid2026_1 = __importDefault(require("../uiidHandlers/uiid2026"));
const uiid7002_1 = __importDefault(require("../uiidHandlers/uiid7002"));
const uiid3026_1 = __importDefault(require("../uiidHandlers/uiid3026"));
const uiid7003_1 = __importDefault(require("../uiidHandlers/uiid7003"));
const uiid5026_1 = __importDefault(require("../uiidHandlers/uiid5026"));
const uiid4026_1 = __importDefault(require("../uiidHandlers/uiid4026"));
const uiid7019_1 = __importDefault(require("../uiidHandlers/uiid7019"));
const uiid1257_1 = __importDefault(require("../uiidHandlers/uiid1257"));
const uiid1258_1 = __importDefault(require("../uiidHandlers/uiid1258"));
const uiid7008_1 = __importDefault(require("../uiidHandlers/uiid7008"));
const uiid3258_1 = __importDefault(require("../uiidHandlers/uiid3258"));
const uiid7009_1 = __importDefault(require("../uiidHandlers/uiid7009"));
const uiid1772_1 = __importDefault(require("../uiidHandlers/uiid1772"));
const uiid7017_1 = __importDefault(require("../uiidHandlers/uiid7017"));
const uiid1001_1 = __importDefault(require("../uiidHandlers/uiid1001"));
const uiid1002_1 = __importDefault(require("../uiidHandlers/uiid1002"));
const uiid1003_1 = __importDefault(require("../uiidHandlers/uiid1003"));
const uiid1004_1 = __importDefault(require("../uiidHandlers/uiid1004"));
const uiid1005_1 = __importDefault(require("../uiidHandlers/uiid1005"));
const uiid1006_1 = __importDefault(require("../uiidHandlers/uiid1006"));
const uiid5_1 = __importDefault(require("../uiidHandlers/uiid5"));
const uiid22_1 = __importDefault(require("../uiidHandlers/uiid22"));
const uiid36_1 = __importDefault(require("../uiidHandlers/uiid36"));
const uiid59_1 = __importDefault(require("../uiidHandlers/uiid59"));
const uiid102_1 = __importDefault(require("../uiidHandlers/uiid102"));
const uiid137_1 = __importDefault(require("../uiidHandlers/uiid137"));
const uiid154_1 = __importDefault(require("../uiidHandlers/uiid154"));
const uiid173_1 = __importDefault(require("../uiidHandlers/uiid173"));
const uiid52_1 = __importDefault(require("../uiidHandlers/uiid52"));
const uiid57_1 = __importDefault(require("../uiidHandlers/uiid57"));
const uiid11_1 = __importDefault(require("../uiidHandlers/uiid11"));
const uiid130_1 = __importDefault(require("../uiidHandlers/uiid130"));
const uiid7020_1 = __importDefault(require("../uiidHandlers/uiid7020"));
const uiid7021_1 = __importDefault(require("../uiidHandlers/uiid7021"));
const uiid7022_1 = __importDefault(require("../uiidHandlers/uiid7022"));
const uiid264_1 = __importDefault(require("../uiidHandlers/uiid264"));
const uiid265_1 = __importDefault(require("../uiidHandlers/uiid265"));
const uiid7027_1 = __importDefault(require("../uiidHandlers/uiid7027"));
const uiid7028_1 = __importDefault(require("../uiidHandlers/uiid7028"));
const uiid7029_1 = __importDefault(require("../uiidHandlers/uiid7029"));
const uiid7030_1 = __importDefault(require("../uiidHandlers/uiid7030"));
const uiid7032_1 = __importDefault(require("../uiidHandlers/uiid7032"));
const uiid7033_1 = __importDefault(require("../uiidHandlers/uiid7033"));
const uiid7034_1 = __importDefault(require("../uiidHandlers/uiid7034"));
const uiid258_1 = __importDefault(require("../uiidHandlers/uiid258"));
const uiid78_1 = __importDefault(require("../uiidHandlers/uiid78"));
const uiid112_1 = __importDefault(require("../uiidHandlers/uiid112"));
const uiid113_1 = __importDefault(require("../uiidHandlers/uiid113"));
const uiid114_1 = __importDefault(require("../uiidHandlers/uiid114"));
const uiid266_1 = __importDefault(require("../uiidHandlers/uiid266"));
// 生成映射对象
exports.uiidMap = new Map([
    [uiid_10.Uiid.uiid_1, uiid1_1.default],
    [uiid_10.Uiid.uiid_2, uiid2_1.default],
    [uiid_10.Uiid.uiid_3, uiid3_1.default],
    [uiid_10.Uiid.uiid_4, uiid4_1.default],
    [uiid_10.Uiid.uiid_5, uiid5_1.default],
    [uiid_10.Uiid.uiid_6, uiid6_1.default],
    [uiid_10.Uiid.uiid_7, uiid7_1.default],
    [uiid_10.Uiid.uiid_8, uiid8_1.default],
    [uiid_10.Uiid.uiid_9, uiid9_1.default],
    [uiid_10.Uiid.uiid_11, uiid11_1.default],
    [uiid_10.Uiid.uiid_14, uiid14_1.default],
    [uiid_10.Uiid.uiid_15, uiid15_1.default],
    [uiid_10.Uiid.uiid_22, uiid22_1.default],
    [uiid_10.Uiid.uiid_28, uiid28_1.default],
    [uiid_10.Uiid.uiid_32, uiid32_1.default],
    [uiid_10.Uiid.uiid_34, uiid34_1.default],
    [uiid_10.Uiid.uiid_36, uiid36_1.default],
    [uiid_10.Uiid.uiid_44, uiid44_1.default],
    [uiid_10.Uiid.uiid_52, uiid52_1.default],
    [uiid_10.Uiid.uiid_57, uiid57_1.default],
    [uiid_10.Uiid.uiid_59, uiid59_1.default],
    [uiid_10.Uiid.uiid_77, uiid77_1.default],
    [uiid_10.Uiid.uiid_78, uiid78_1.default],
    [uiid_10.Uiid.uiid_102, uiid102_1.default],
    [uiid_10.Uiid.uiid_103, uiid103_1.default],
    [uiid_10.Uiid.uiid_107, uiid107_1.default],
    [uiid_10.Uiid.uiid_104, uiid104_1.default],
    [uiid_10.Uiid.uiid_112, uiid112_1.default],
    [uiid_10.Uiid.uiid_113, uiid113_1.default],
    [uiid_10.Uiid.uiid_114, uiid114_1.default],
    [uiid_10.Uiid.uiid_126, uiid126_1.default],
    [uiid_10.Uiid.uiid_130, uiid130_1.default],
    [uiid_10.Uiid.uiid_133, uiid133_1.default],
    [uiid_10.Uiid.uiid_135, uiid135_1.default],
    [uiid_10.Uiid.uiid_136, uiid136_1.default],
    [uiid_10.Uiid.uiid_137, uiid137_1.default],
    [uiid_10.Uiid.uiid_138, uiid138_1.default],
    [uiid_10.Uiid.uiid_139, uiid139_1.default],
    [uiid_10.Uiid.uiid_140, uiid140_1.default],
    [uiid_10.Uiid.uiid_141, uiid141_1.default],
    [uiid_10.Uiid.uiid_154, uiid154_1.default],
    [uiid_10.Uiid.uiid_160, uiid160_1.default],
    [uiid_10.Uiid.uiid_161, uiid161_1.default],
    [uiid_10.Uiid.uiid_162, uiid162_1.default],
    [uiid_10.Uiid.uiid_165, uiid165_1.default],
    [uiid_10.Uiid.uiid_173, uiid173_1.default],
    [uiid_10.Uiid.uiid_181, uiid181_1.default],
    [uiid_10.Uiid.uiid_182, uiid182_1.default],
    [uiid_10.Uiid.uiid_190, uiid190_1.default],
    [uiid_10.Uiid.uiid_191, uiid191_1.default],
    [uiid_10.Uiid.uiid_209, uiid209_1.default],
    [uiid_10.Uiid.uiid_210, uiid210_1.default],
    [uiid_10.Uiid.uiid_211, uiid211_1.default],
    [uiid_10.Uiid.uiid_212, uiid212_1.default],
    [uiid_10.Uiid.uiid_258, uiid258_1.default],
    [uiid_10.Uiid.uiid_264, uiid264_1.default],
    [uiid_10.Uiid.uiid_265, uiid265_1.default],
    [uiid_10.Uiid.uiid_266, uiid266_1.default],
    [uiid_10.Uiid.uiid_7000, uiid7000_1.default],
    [uiid_10.Uiid.uiid_7002, uiid7002_1.default],
    [uiid_10.Uiid.uiid_7003, uiid7003_1.default],
    [uiid_10.Uiid.uiid_7004, uiid7004_1.default],
    [uiid_10.Uiid.uiid_7005, uiid7005_1.default],
    [uiid_10.Uiid.uiid_7006, uiid7006_1.default],
    [uiid_10.Uiid.uiid_7008, uiid7008_1.default],
    [uiid_10.Uiid.uiid_7009, uiid7009_1.default],
    [uiid_10.Uiid.uiid_7010, uiid7010_1.default],
    [uiid_10.Uiid.uiid_7011, uiid7011_1.default],
    [uiid_10.Uiid.uiid_7012, uiid7012_1.default],
    [uiid_10.Uiid.uiid_7013, uiid7013_1.default],
    [uiid_10.Uiid.uiid_7014, uiid7014_1.default],
    [uiid_10.Uiid.uiid_7015, uiid7015_1.default],
    [uiid_10.Uiid.uiid_7016, uiid7016_1.default],
    [uiid_10.Uiid.uiid_7017, uiid7017_1.default],
    [uiid_10.Uiid.uiid_7019, uiid7019_1.default],
    [uiid_10.Uiid.uiid_7020, uiid7020_1.default],
    [uiid_10.Uiid.uiid_7021, uiid7021_1.default],
    [uiid_10.Uiid.uiid_7022, uiid7022_1.default],
    [uiid_10.Uiid.uiid_7027, uiid7027_1.default],
    [uiid_10.Uiid.uiid_7028, uiid7028_1.default],
    [uiid_10.Uiid.uiid_7029, uiid7029_1.default],
    [uiid_10.Uiid.uiid_7030, uiid7030_1.default],
    [uiid_10.Uiid.uiid_7032, uiid7032_1.default],
    [uiid_10.Uiid.uiid_7033, uiid7033_1.default],
    [uiid_10.Uiid.uiid_7034, uiid7034_1.default],
    [uiid_10.Uiid.uiid_1000, uiid1000_1.default],
    [uiid_10.Uiid.uiid_1001, uiid1001_1.default],
    [uiid_10.Uiid.uiid_1002, uiid1002_1.default],
    [uiid_10.Uiid.uiid_1003, uiid1003_1.default],
    [uiid_10.Uiid.uiid_1004, uiid1004_1.default],
    [uiid_10.Uiid.uiid_1005, uiid1005_1.default],
    [uiid_10.Uiid.uiid_1006, uiid1006_1.default],
    [uiid_10.Uiid.uiid_1009, uiid1009_1.default],
    [uiid_10.Uiid.uiid_1256, uiid1256_1.default],
    [uiid_10.Uiid.uiid_1257, uiid1257_1.default],
    [uiid_10.Uiid.uiid_1258, uiid1258_1.default],
    [uiid_10.Uiid.uiid_1770, uiid1770_1.default],
    [uiid_10.Uiid.uiid_1772, uiid1772_1.default],
    [uiid_10.Uiid.uiid_2026, uiid2026_1.default],
    [uiid_10.Uiid.uiid_2256, uiid2256_1.default],
    [uiid_10.Uiid.uiid_3026, uiid3026_1.default],
    [uiid_10.Uiid.uiid_3256, uiid3256_1.default],
    [uiid_10.Uiid.uiid_3258, uiid3258_1.default],
    [uiid_10.Uiid.uiid_4026, uiid4026_1.default],
    [uiid_10.Uiid.uiid_4256, uiid4256_1.default],
    [uiid_10.Uiid.uiid_5026, uiid5026_1.default]
]);
//# sourceMappingURL=uiid.js.map