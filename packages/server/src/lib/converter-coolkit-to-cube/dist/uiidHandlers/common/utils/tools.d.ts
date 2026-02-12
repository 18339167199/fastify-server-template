/**
 * @description 将字符串变成整数类型,num代表小数点几位
 * @export
 * @param {(string | number)} value
 * @param {number} [num=0]
 * @returns {number}
 */
export declare function toIntNumber(value: string | number, num?: number): number;
/**
 * @param ts 秒数 或 HH:mm:ss格式的时间字符串
 * @description 秒数与HH:mm:ss格式互相转换, 如：1200 <--> 00:20:00
 */
export declare function formatTimeBySecondOrTime(ts: number | string): string | number;
/**
 * @description 根据摄氏度获取华氏度
 * @export
 * @param {number} Celsius
 * @param {number} [digit=2] 小数位，默认四舍五入两位
 * @returns {number}
 */
export declare function getFahrenheitByCelsius(Celsius: number, digit?: number): number;
//# sourceMappingURL=tools.d.ts.map