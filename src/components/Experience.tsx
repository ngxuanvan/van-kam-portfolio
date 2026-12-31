"use client";
import { useState, useRef } from "react";
import { Heading, useLocale, spot, reset } from "@/i18n/preferences";
import { reports } from "@/data/experience";
function Shot({ job, index }: { job: number; index: number }) {
  const { vi } = useLocale();
  const [name, ...metrics] = reports[job][index];
  const color = job ? "#2563eb" : "#de6327";
  const points = Array.from({ length: 22 }, (_, i) => [
    54 + i * 33,
    310 -
      i * 4 +
      Math.sin(i * 2.4 + index + job) * 24 +
      Math.cos(i + index) * 14,
  ]);

  const line = points
    .map(([x, y]) => x.toFixed(1) + "," + y.toFixed(1))
    .join(" ");
  return (
    <div className="shot">
      <svg
        viewBox="0 0 800 420"
        role="img"
        aria-label={name}
        fontFamily="Arial"
        fill="#162239"
        fontSize="19"
      >
        <rect width="800" height="420" fill="white" />
        <rect width="800" height="8" fill={color} />
        <text x="42" y="57" fontSize="26" fontWeight="bold">
          {name}
        </text>
        <text x="752" y="55" textAnchor="end" fill={color}>
          {vi ? "MINH HỌA" : "DEMO DATA"}
        </text>
        {[0, 1, 2].map((i) => (
          <g key={i} transform={"translate(" + (40 + i * 246) + " 80)"}>
            <rect width="226" height="94" rx="9" fill="#f5f7fc" />
            <text x="18" y="32" fill="#586578">
              {metrics[2 * i]}
            </text>
            <text x="18" y="73" fontWeight="bold" fontSize="31">
              {metrics[2 * i + 1]}
            </text>
          </g>
        ))}
        <path
          d="M54 205H747M54 258H747M54 312H747M54 366H747"
          stroke="#e1e7ef"
        />
        {index === 1 ? (
          points.map(([x, y]) => (
            <rect
              key={x}
              x={x}
              y={Math.round(y)}
              width="20"
              height={366 - Math.round(y)}
              rx="3"
              fill={color}
            />
          ))
        ) : (
          <>
            <polygon
              points={"54,366 " + line + " 747,366"}
              fill={color}
              opacity=".09"
            />
            <polyline
              points={line}
              fill="none"
              stroke={color}
              strokeWidth="4"
            />
          </>
        )}
        <text x="54" y="399">
          01
        </text>
        <text x="730" y="399">
          30
        </text>
      </svg>
    </div>
  );
}
type ControlsProps = {
  index: number;
  step: (d: number) => void;
  open?: () => void;
};
function Controls({ index, step, open }: ControlsProps) {
  const { t } = useLocale();
  return (
    <div className="controls">
      {open && (
        <button className="open" aria-haspopup="dialog" onClick={open}>
          {t("View samples ↗")}
        </button>
      )}
      <output>{index + 1} / 3</output>
      {[-1, 1].map((d) => (
        <button
          key={d}
          aria-label={t(d < 0 ? "Previous" : "Next")}
          onClick={() => step(d)}
        >
          <img
            src={"/kam-icons/chevron-" + (d < 0 ? "left" : "right") + ".svg"}
            alt=""
          />
        </button>
      ))}
    </div>
  );
}
function Gallery({ job, index, step, open }: ControlsProps & { job: number }) {
  const { t } = useLocale();
  return (
    <div className="gallery">
      <button
        className="stack"
        aria-haspopup="dialog"
        aria-label={t("View samples ↗")}
        onClick={open}
      >
        {[2, 1, 0].map((i) => (
          <Shot key={i} job={job} index={(i + index) % 3} />
        ))}
        <img src="/kam-icons/expand.svg" alt="" />
      </button>
      <Controls {...{ index, step, open }} />
    </div>
  );
}
export default function Experience() {
  const { t } = useLocale(),
    [job, setJob] = useState(0),
    [indices, set] = useState([0, 0]),
    viewer = useRef<HTMLDialogElement>(null);
  function step(j: number, d: number) {
    set((prev) => prev.map((n, i) => (i === j ? (n + d + 3) % 3 : n)));
  }
  return (
    <>
      <section id="experience">
        <Heading first="Professional" last="experience." />
        <article className="tile" onPointerMove={spot} onPointerLeave={reset}>
          <div className="job">
            <div className="company">
              <img src="/kam-icons/store.svg" alt="" />
              Mèo Thần Tài Gõ Cửa
            </div>
            <h3>{t("E-commerce Intern")}</h3>
            <time>08/2026 – 10/2026</time>
          </div>
          <div className="duties">
            <ul>
              <li>
                {t("Updated product listings on Shopee and TikTok Shop.")}
              </li>
              <li>{t("Tracked incoming stock and inventory in Sapo.")}</li>
              <li>{t("Reviewed sales, platform fees and ad performance.")}</li>
            </ul>
            <div className="tags">
              <i>Shopee</i>
              <i>TikTok Shop</i>
              <i>Sapo</i>
              <i>Excel</i>
            </div>
          </div>
          <Gallery
            job={0}
            index={indices[0]}
            step={(d) => step(0, d)}
            open={() => {
              setJob(0);
              viewer.current?.showModal();
            }}
          />
        </article>
        <article className="tile" onPointerMove={spot} onPointerLeave={reset}>
          <div className="job">
            <div className="company">
              <img src="/kam-icons/chart-no-axes-combined.svg" alt="" />
              Dương Gia Phát Trading
            </div>
            <h3>{t("SEO Specialist")}</h3>
            <time>06/2024 – 10/2024</time>
          </div>
          <div className="duties">
            <ul>
              <li>{t("Researched keywords to identify customer needs.")}</li>
              <li>
                {t("Analyzed queries and clicks in Google Search Console.")}
              </li>
              <li>
                {t("Identified opportunities to improve existing content.")}
              </li>
            </ul>
            <div className="tags">
              <i>Google Search Console</i>
              <i>SEO</i>
              <i>Keyword research</i>
            </div>
          </div>
          <Gallery
            job={1}
            index={indices[1]}
            step={(d) => step(1, d)}
            open={() => {
              setJob(1);
              viewer.current?.showModal();
            }}
          />
        </article>
      </section>
      <dialog
        ref={viewer}
        id="viewer"
        aria-labelledby="viewTitle"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft" || e.key === "ArrowRight")
            step(job, e.key === "ArrowLeft" ? -1 : 1);
        }}
      >
        <div className="row">
          <strong id="viewTitle">
            {job ? "Dương Gia Phát Trading" : "Mèo Thần Tài Gõ Cửa"}
          </strong>
          <button
            aria-label={t("Close")}
            onClick={() => viewer.current?.close()}
          >
            <img src="/kam-icons/x.svg" alt="" />
          </button>
        </div>
        <div className="stage">
          <Shot job={job} index={indices[job]} />
        </div>
        <Controls index={indices[job]} step={(d) => step(job, d)} />
      </dialog>
    </>
  );
}
