"use client";
import "chart.js/auto";
import { Line, Bar, Doughnut } from "react-chartjs-2";
import { useState, useRef, useMemo, useEffect } from "react";
import { useLocale, reduced } from "@/i18n/preferences";
import {
  report,
  platforms,
  metrics,
  ads,
  fmt,
  delta,
  colors,
  period,
  campaigns,
  type Metric,
} from "@/data/dashboard";
function Counter({ metric, value }: { metric: Metric; value: number }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (reduced()) return;
    let id: number;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      function step(now: number) {
        const p = Math.min(1, Math.max(0, (now - start) / 500));
        el.textContent = fmt(metric, value * (1 - (1 - p) ** 3));
        if (p < 1) id = requestAnimationFrame(step);
      }
      id = requestAnimationFrame(step);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(id);
    };
  }, [metric, value]);
  return <b ref={ref}>{fmt(metric, value)}</b>;
}
export default function Report() {
  const { t, vi, dark } = useLocale();
  const [tab, setTab] = useState(0),
    [metric, setMetric] = useState<Metric>("gmv"),
    [platform, filter] = useState("all"),
    [q, quarter] = useState(5),
    [full, setFull] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null),
    expand = useRef<HTMLButtonElement>(null);
  const { a, b, series, items, adsData, best, mix } = useMemo(
    () => report(q, platform),
    [q, platform],
  );
  const labels = {
    gmv: "GMV",
    orders: t("Orders"),
    cvr: "CVR",
    aov: "AOV",
    spend: t("Ad spend"),
    revenue: t("Ad revenue"),
    roas: "ROAS",
    ctr: "CTR",
    cpc: "CPC",
    conversion: "Ad CVR",
  };
  const keys = tab === 2 ? ads : metrics;
  const color = dark ? "#b8c3d5" : "#526075";
  const options = {
    maintainAspectRatio: false,
    color,
    animation: { duration: reduced() ? 0 : 550 },
    plugins: {
      legend: { position: "bottom" as const, labels: { boxWidth: 12, color } },
    },
    scales: {
      x: { ticks: { color }, grid: { display: false } },
      y: {
        beginAtZero: true,
        ticks: {
          color,
          callback: (v: string | number) => fmt(tab === 2 ? "gmv" : metric, +v),
        },
        grid: { color: "#899bb424" },
      },
    },
  };
  const inks = mix.map((r) => (r.name === "Shopee" ? "#f47b46" : "#15a99b"));
  const action =
    a.aov < b.aov
      ? (vi ? "Thử bán theo bộ với " : "Test a bundle with ") +
        items[0].name +
        (vi ? ". Theo dõi AOV và biên lợi nhuận." : ". Monitor AOV and margin.")
      : (vi ? "Kiểm tra lượng hàng dự trữ của " : "Check stock coverage for ") +
        items[0].name +
        (vi ? " trước khi tăng lượt truy cập." : " before increasing traffic.");
  function toggle() {
    if (full) dialog.current?.close();
    else {
      dialog.current?.showModal();
      dialog.current!.scrollTop = 0;
      setFull(true);
    }
  }
  const panel = (
    <div id="bi" data-view={tab}>
      <div className="bi-head">
        <strong id="demo">{t("Simulated data")}</strong>
        <select
          id="platform"
          value={platform}
          aria-label={t("Platform")}
          onChange={(e) => filter(e.target.value)}
        >
          <option value="all">{t("All platforms")}</option>
          {platforms.map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
        <select
          id="period"
          value={q % 4}
          aria-label={t("Quarter")}
          onChange={(e) => quarter(q - (q % 4) + Number(e.target.value))}
        >
          {[0, 1, 2, 3].map((n) => (
            <option key={n} value={n}>
              Q{n + 1}
            </option>
          ))}
        </select>
        <select
          id="year"
          value={2024 + Math.floor(q / 4)}
          aria-label={t("Year")}
          onChange={(e) => quarter((+e.target.value - 2024) * 4 + (q % 4))}
        >
          <option>2024</option>
          <option>2025</option>
        </select>
        <button
          ref={expand}
          id="expand"
          title={t(full ? "Close" : "Full screen")}
          onClick={toggle}
        >
          <img
            src={full ? "/kam-icons/x.svg" : "/kam-icons/expand.svg"}
            alt={t(full ? "Close" : "Full screen")}
          />
        </button>
      </div>
      <div id="views">
        {["Overview", "Products", "Campaigns", "Insights"].map((n, i) => (
          <button key={n} aria-pressed={i === tab} onClick={() => setTab(i)}>
            {t(n)}
          </button>
        ))}
      </div>
      <div id="report">
        <div className="comparison">
          {period(q)} vs {period(q - 1)} · VND
        </div>
        <div className="bi-kpis">
          {keys.map((k, i) => {
            const values = series(k),
              lo = Math.min(...values),
              range = Math.max(...values) - lo || 1;
            return (
              <div
                className="kpi"
                key={k}
                title={
                  [
                    "Σ GMV",
                    "Σ " + labels.orders,
                    "Orders / Visitors",
                    "GMV / Orders",
                    "Σ " + labels.spend,
                    "Σ " + labels.revenue,
                    "Revenue / Spend",
                    "Clicks / Impressions",
                  ][metrics.concat(ads).indexOf(k)]
                }
              >
                {labels[k]}
                <Counter metric={k} value={a[k]} />
                <span className={a[k] < b[k] ? "fall" : ""}>
                  {delta(k, a[k], b[k])}
                </span>
                <svg
                  viewBox="0 0 220 36"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <polyline
                    pathLength="1"
                    stroke={colors[i]}
                    strokeWidth="2"
                    fill="none"
                    points={values
                      .map((v, j) => [j * 20, 33 - (30 * (v - lo)) / range])
                      .join(" ")}
                  />
                </svg>
              </div>
            );
          })}
        </div>
        {tab === 0 && (
          <div className="bi-charts">
            <div>
              <div className="bi-heading">
                {t("Performance")}
                <select
                  id="metric"
                  value={metric}
                  aria-label={t("Metric")}
                  onChange={(e) => setMetric(e.target.value as Metric)}
                >
                  {metrics.map((k) => (
                    <option key={k} value={k}>
                      {labels[k]}
                    </option>
                  ))}
                </select>
              </div>
              <div className="plot">
                <Line
                  id="trend"
                  aria-label={labels[metric]}
                  options={{
                    ...options,
                    interaction: { mode: "index", intersect: false },
                    plugins: {
                      ...options.plugins,
                      tooltip: {
                        callbacks: {
                          label: (c) =>
                            c.dataset.label + ": " + fmt(metric, Number(c.raw)),
                        },
                      },
                    },
                  }}
                  data={{
                    labels: Array.from({ length: 12 }, (_, j) => "P" + (j + 1)),
                    datasets: [0, 1].map((i) => ({
                      label: period(q - i),
                      data: series(metric, !!i),
                      borderColor: i ? "#97aeca" : colors[0],
                      borderDash: i ? [5, 5] : [],
                      tension: 0.3,
                      pointRadius: 2,
                      pointHoverRadius: 6,
                      borderWidth: 2,
                      fill: !i,
                      backgroundColor: "#2563eb15",
                    })),
                  }}
                />
              </div>
            </div>
            <div>
              <div className="bi-heading">GMV · {t("Platform mix")}</div>
              <div className="pie">
                <Doughnut
                  id="mix"
                  aria-label={t("Platform mix")}
                  options={{
                    animation: options.animation,
                    maintainAspectRatio: false,
                    cutout: "77%",
                    layout: { padding: 5 },
                    plugins: {
                      legend: { display: false },
                      tooltip: {
                        callbacks: { label: (c) => fmt("gmv", c.parsed) },
                      },
                    },
                  }}
                  data={{
                    labels: mix.map((r) => r.name),
                    datasets: [
                      {
                        data: mix.map((r) => r.gmv),
                        backgroundColor: inks,
                        borderWidth: 0,
                        hoverOffset: 6,
                      },
                    ],
                  }}
                />
                <b>{fmt("gmv", a.gmv)}</b>
              </div>
              <div id="shares">
                {mix.map((r, i) => (
                  <div key={r.name}>
                    <i style={{ background: inks[i] }} />
                    {r.name}
                    <b>{((100 * r.gmv) / a.gmv).toFixed(1)}%</b>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        {tab === 1 && (
          <>
            <h3>{t("Product performance")}</h3>
            <div className="bi-table">
              {items.map((r) => (
                <div key={r.name}>
                  <strong>{r.name}</strong>
                  <span>
                    GMV <b>{fmt("gmv", r.gmv)}</b>
                  </span>
                  <span>
                    {labels.orders} <b>{r.orders}</b>
                  </span>
                  <span>
                    QoQ <b>{delta("gmv", r.gmv, r.last.gmv)}</b>
                  </span>
                  <progress max={a.gmv} value={r.gmv} aria-label={r.name} />
                </div>
              ))}
            </div>
          </>
        )}
        {tab === 2 ? (
          <>
            <h3>{t("Ad revenue vs spend")}</h3>
            <div className="plot">
              <Bar
                id="bars"
                options={options}
                data={{
                  labels: campaigns,
                  datasets: (["revenue", "spend"] as const).map((k, i) => ({
                    label: labels[k],
                    data: adsData.map((r) => r[k]),
                    backgroundColor: colors[i],
                    borderRadius: 5,
                  })),
                }}
              />
            </div>
            <div className="bi-table">
              {adsData.map((r) => (
                <div key={r.name}>
                  <strong>{r.name}</strong>
                  {(["roas", "cpc", "conversion"] as const).map((k) => (
                    <span key={k}>
                      {labels[k]} <b>{fmt(k, r[k])}</b>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="bi-notes">
            <div>
              <strong>{t("Key findings")}</strong>
              <p>
                GMV {delta("gmv", a.gmv, b.gmv)} · {labels.orders}{" "}
                {delta("orders", a.orders, b.orders)} · AOV{" "}
                {delta("aov", a.aov, b.aov)}
              </p>
            </div>
            <div>
              <strong>{t("Recommended action")}</strong>
              <p>{action}</p>
            </div>
          </div>
        )}
        {tab === 3 && (
          <>
            <h3>{t("Account action plan")}</h3>
            <ol>
              <li>
                {items[0].name} · {((100 * items[0].gmv) / a.gmv).toFixed(1)}%
                GMV.{" "}
                {vi
                  ? "Rà soát tồn kho và thời gian nhập hàng."
                  : "Review stock and replenishment lead time."}
              </li>
              <li>
                CVR {delta("cvr", a.cvr, b.cvr)}.{" "}
                {a.cvr < b.cvr
                  ? vi
                    ? "Rà soát trang sản phẩm trước khi tăng quảng cáo."
                    : "Audit product pages before buying traffic."
                  : vi
                    ? "Kiểm tra tỷ lệ chuyển đổi khi tăng lượt truy cập."
                    : "Test whether conversion holds as traffic grows."}
              </li>
              <li>
                {best.name} · ROAS {fmt("roas", best.roas)}.{" "}
                {vi
                  ? "Kiểm tra biên lợi nhuận trước khi tăng ngân sách cho chiến dịch ROAS cao nhất."
                  : "Check margin before scaling the highest-return campaign."}
              </li>
            </ol>
          </>
        )}
      </div>
      <button id="fullReport" onClick={toggle}>
        {t("View full report")}
      </button>
    </div>
  );
  useEffect(() => {
    if (full) expand.current?.focus();
  }, [full]);
  return (
    <>
      {!full && panel}
      <dialog
        ref={dialog}
        id="fullBi"
        aria-label={t("dashboard.")}
        onClose={() => {
          setFull(false);
          requestAnimationFrame(() =>
            expand.current?.focus({ preventScroll: true }),
          );
        }}
      >
        {full && panel}
      </dialog>
    </>
  );
}
