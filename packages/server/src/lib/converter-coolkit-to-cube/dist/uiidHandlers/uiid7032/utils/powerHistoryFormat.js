"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.convertPowerHistory = convertPowerHistory;
/** ====== 入口函数（挑一种结构转换） (Entry function (pick a structure conversion))  ======
 * which: "last168Hours" | "last180Days" | "last6Months"
 * cfg: 来自返回体里的 config 对象 (config object from return body)
 */
function convertPowerHistory(cfg, which) {
    if (!cfg || !cfg[which])
        return null;
    const node = cfg[which];
    const endMs = Number(node.end);
    if (!Number.isFinite(endMs))
        return null;
    const values = parseHexSeries(node.kwhs, 5, 100); // 5 位十六进制，×100 精度 (5-digit hexadecimal, ×100 precision)
    if (!values.length)
        return null;
    switch (which) {
        case 'last168Hours': {
            // 7*24 小时，逐小时 (7*24 hours, hour by hour)
            return buildFixedStepIntervals(endMs, values, 3600000, '168Hours');
        }
        case 'last180Days': {
            // 180 天，逐天（自然日）——采用固定 24h 步长的 UTC 日界 (180 days, day by day (calendar day) -UTC date bound with fixed 24h step size)
            return buildFixedStepIntervals(endMs, values, 86400000, '180Days');
        }
        case 'last6Months': {
            // 6 个月，逐月（自然月），边界按 UTC 月初[00:00Z, 次月00:00Z) (6 months, month by month (natural month), the boundary is based on UTC at the beginning of the month [00:00Z, next month 00:00Z))
            return buildMonthlyIntervals(endMs, values, '6Months');
        }
    }
}
/**
 * 解析 5 位十六进制序列（旧在前，新在后）=> 数值数组（单位 kWh）
 * Parse 5-digit hexadecimal sequence (old first, new last) => numerical array (unit kWh)
 */
function parseHexSeries(kwhs, hexWidth = 5, scale = 100) {
    const hex = (kwhs ?? '').trim();
    if (!hex || hex.length % hexWidth !== 0) {
        return [];
    }
    const points = hex.length / hexWidth;
    const arr = new Array(points);
    for (let i = 0; i < points; i++) {
        const off = i * hexWidth;
        const chunk = hex.slice(off, off + hexWidth);
        const parsed = parseInt(chunk, 16);
        if (Number.isNaN(parsed)) {
            continue;
        }
        arr[i] = parsed / scale;
    }
    return arr;
}
// 按固定步长（小时/天）构造区间（UTC） (Construct intervals (UTC) at fixed step lengths (hours/days))
function buildFixedStepIntervals(endMs, values, stepMs, typeLabel) {
    // 根据数据类型采用不同的对齐策略 (Adopt different alignment strategies according to data types)
    let alignedEnd;
    if (typeLabel === '168Hours') {
        // 找到包含当前时间的小时段的开始时间 (Find the start time of the hour segment containing the current time)
        const currentHourStart = Math.floor(endMs / stepMs) * stepMs;
        // 对于小时数据，我们希望最后一个区间是当前小时 (For hourly data, we want the last interval to be the current hour)
        // 例如，如果现在是10:30，最后一个区间应该是10:00-11:00 (For example, if it is now 10:30, the last interval should be 10:00-11:00)
        alignedEnd = currentHourStart + stepMs;
    }
    else {
        alignedEnd = Math.ceil(endMs / stepMs) * stepMs;
    }
    const startMs = alignedEnd - values.length * stepMs;
    const intervals = new Array(values.length);
    for (let i = 0; i < values.length; i++) {
        const s = startMs + i * stepMs;
        const e = s + stepMs;
        intervals[i] = {
            usage: values[i] * 100,
            start: new Date(s).toISOString(),
            end: new Date(e).toISOString()
        };
    }
    return {
        type: typeLabel,
        timeRange: { start: new Date(startMs).toISOString(), end: new Date(alignedEnd).toISOString() },
        electricityIntervals: intervals
    };
}
// UTC 月份加减（锚定到每月 1 日 00:00:00.000Z） (Month addition and subtraction in UTC (anchored to the 1st of each month 00:00:00.000Z))
function monthStartUTC(y, m) {
    return Date.UTC(y, m, 1, 0, 0, 0, 0);
}
function addMonthsUTC(anchorMs, delta) {
    const d = new Date(anchorMs);
    // anchorMs 需已是 1 号 00:00Z (anchored to the 1st 00:00Z)
    return monthStartUTC(d.getUTCFullYear(), d.getUTCMonth() + delta);
}
// 将 6 个“按月数据点”映射到自然月区间 [月初, 次月初) ( Map 6 "monthly data points" to natural month intervals [beginning of the month, beginning of the next month) )
function buildMonthlyIntervals(endMs, values, typeLabel = '6Months') {
    const d = new Date(endMs);
    const thisMonthStart = monthStartUTC(d.getUTCFullYear(), d.getUTCMonth()); // 当月月初 00:00Z (Current month beginning 00:00Z)
    const nextMonthStart = monthStartUTC(d.getUTCFullYear(), d.getUTCMonth() + 1); // 次月月初 00:00Z (Next month beginning 00:00Z)
    // 选择不超前于 endMs 的最近“月初”作为最终结束锚点 (Choose the nearest "beginning of the month" that does not exceed endMs as the final end anchor)
    const endAnchor = endMs >= nextMonthStart ? nextMonthStart : thisMonthStart;
    // 生成 points+1 个“月初”边界（从最早到最晚） (Generate points+1 "beginning of the month" boundaries (from earliest to latest))
    const points = values.length;
    const starts = new Array(points + 1);
    // 最后一个边界是 endAnchor，向前推 points 个月 ( The last boundary is endAnchor, and push back points months )
    for (let i = points; i >= 0; i--) {
        starts[i] = addMonthsUTC(endAnchor, i - points);
    }
    const intervals = new Array(points);
    for (let i = 0; i < points; i++) {
        intervals[i] = {
            usage: values[i] * 100,
            start: new Date(starts[i]).toISOString(),
            end: new Date(starts[i + 1]).toISOString()
        };
    }
    return {
        type: typeLabel,
        timeRange: { start: new Date(starts[0]).toISOString(), end: new Date(starts[points]).toISOString() },
        electricityIntervals: intervals
    };
}
//# sourceMappingURL=powerHistoryFormat.js.map