const DIGITS = "۰۱۲۳۴۵۶۷۸۹";

/** تبدیل ارقام لاتین به فارسی */
export const fa = (v: number | string): string => String(v).replace(/\d/g, (d) => DIGITS[+d]);

/** عدد با جداکنندهٔ هزارگان فارسی */
export const faNum = (n: number): string =>
  fa(Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, "٬"));

/** ثانیه → mm:ss فارسی */
export const mmss = (s: number): string => {
  const m = Math.floor(s / 60);
  const r = s % 60;
  return fa(`${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`);
};

/** ثانیه از نیمه‌شب → hh:mm:ss فارسی */
export const clock = (s: number): string => {
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  return fa(`${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`);
};
