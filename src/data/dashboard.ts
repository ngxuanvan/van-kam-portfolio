type Row = Record<
  | "q"
  | "w"
  | "visitors"
  | "orders"
  | "gmv"
  | "clicks"
  | "spend"
  | "sold"
  | "revenue"
  | "impressions",
  number
> &
  Record<"platform" | "product" | "campaign", string>;
export type Metric = keyof ReturnType<typeof total>;
export const platforms = ["Shopee", "TikTok Shop"];
export const products = [
  "Maneki Classic",
  "Lucky Mini",
  "Sakura Gold",
  "Fortune Duo",
];
export const campaigns = ["Discovery", "Retargeting", "Mega Sale"];
export const colors = ["#2563eb", "#0d9488", "#895acb", "#d47422"];
export const metrics: Metric[] = ["gmv", "orders", "cvr", "aov"];
export const ads: Metric[] = ["spend", "revenue", "roas", "ctr"];

// Twelve equal reporting intervals per quarter, including a baseline for Q1 2024.
const data: Row[] = [];
for (let q = -1; q < 8; q++)
  for (let w = 0; w < 12; w++)
    platforms.forEach((platform, s) =>
      products.forEach((product, p) => {
        const wave = Math.sin(w * 1.6 + q + p) + Math.cos(w * 0.8 + s);
        const visitors = Math.round(
          (1300 + q * 90 + w * 24 + wave * 180) *
            (s ? 0.68 : 1) *
            (1 - p * 0.11),
        );
        const orders = Math.round(
          visitors *
            (0.032 + 0.006 * Math.sin(q + s + p * 0.45) + 0.001 * wave),
        );
        const gmv =
          orders * (49000 + p * 17000 + 3000 * Math.cos(q + w * 0.3 + s + p));
        const clicks = Math.round(visitors * (0.14 + 0.04 * Math.sin(w + p)));
        const spend = clicks * (450 + 80 * s + 40 * p + q * 15);
        const sold = Math.round(orders * (0.26 + 0.09 * Math.cos(w + q + p)));
        data.push({
          q,
          w,
          platform,
          product,
          campaign: campaigns[(w + p + s) % 3],
          visitors,
          orders,
          gmv: Math.round(gmv),
          clicks,
          spend,
          sold,
          revenue: Math.round((gmv * sold) / orders),
          impressions: Math.round(clicks * (32 + 6 * Math.sin(w + s + q))),
        });
      }),
    );
function total(rows: Row[]) {
  const sum = (k: Exclude<keyof Row, "platform" | "product" | "campaign">) =>
    rows.reduce((a, r) => a + r[k], 0);
  const orders = sum("orders"),
    gmv = sum("gmv"),
    clicks = sum("clicks"),
    spend = sum("spend"),
    revenue = sum("revenue");
  return {
    orders,
    gmv,
    spend,
    revenue,
    cvr: (100 * orders) / sum("visitors"),
    aov: gmv / orders,
    roas: revenue / spend,
    ctr: (100 * clicks) / sum("impressions"),
    cpc: spend / clicks,
    conversion: (100 * sum("sold")) / clicks,
  };
}
export const fmt = (k: string, v: number) =>
  k === "orders"
    ? Math.round(v).toLocaleString("en-US")
    : k === "roas"
      ? v.toFixed(2) + "×"
      : ["cvr", "ctr", "conversion"].includes(k)
        ? v.toFixed(2) + "%"
        : "₫" +
          (v >= 1e6
            ? (v / 1e6).toFixed(1) + "M"
            : v >= 1000
              ? (v / 1000).toFixed(1) + "K"
              : Math.round(v));
export function delta(k: string, a: number, b: number) {
  const pp = ["cvr", "ctr"].includes(k),
    d = pp ? a - b : 100 * (a / b - 1);
  return (
    (d >= 0 ? "+" : "−") + Math.abs(d).toFixed(pp ? 2 : 1) + (pp ? " pp" : "%")
  );
}

export const period = (n: number) =>
  "Q" + (((n + 4) % 4) + 1) + " " + (2024 + Math.floor(n / 4));
export function report(q: number, filter: string) {
  const rows = (n: number) =>
    data.filter(
      (r) => r.q === n && (filter === "all" || r.platform === filter),
    );
  const now = rows(q),
    past = rows(q - 1),
    a = total(now),
    b = total(past);
  const series = (k: Metric, prior = false) =>
    Array.from(
      { length: 12 },
      (_, i) => total((prior ? past : now).filter((r) => r.w === i))[k],
    );
  const grouped = (names: string[], key: "platform" | "product" | "campaign") =>
    names.map((name) => ({
      name,
      ...total(now.filter((r) => r[key] === name)),
      last: total(past.filter((r) => r[key] === name)),
    }));
  const items = grouped(products, "product").sort((x, y) => y.gmv - x.gmv);
  const adsData = grouped(campaigns, "campaign");
  const best = adsData.reduce((x, y) => (x.roas > y.roas ? x : y));
  const mix = grouped(
    platforms.filter((n) => filter === "all" || filter === n),
    "platform",
  );
  return { a, b, series, items, adsData, best, mix, q };
}
export type Report = ReturnType<typeof report>;
