"use client";
import { useState } from "react";
import { Heading, useLocale, spot } from "@/i18n/preferences";
import { tools, groups, files } from "@/data/toolkit";
function Icon({ i }: { i: number }) {
  return files[i] ? (
    <img src={"/kam-icons/" + files[i] + ".svg"} alt="" />
  ) : (
    <span className="sapo">S</span>
  );
}
export default function Toolkit() {
  const { vi } = useLocale(),
    [pin, set] = useState(-1),
    [hover, over] = useState(-1);
  const active = hover === -1 ? pin : hover;
  function events(i: number) {
    return {
      "aria-pressed": pin === i,
      onClick: () => {
        set(pin === i ? -1 : i);
        over(-1);
      },
      onPointerEnter: (e: React.PointerEvent) => {
        if (e.pointerType === "mouse") over(i);
      },
      onPointerLeave: () => over(-1),
      onFocus: () => over(i),
      onBlur: () => over(-1),
    };
  }
  return (
    <section
      id="skills"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          set(-1);
          over(-1);
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) set(-1);
      }}
    >
      <Heading first="Commercial" last="toolkit." />
      <div className="kit revealed">
        <div className="kit-stage">
          <div
            className={"kit-system running" + (active >= 0 ? " linked" : "")}
          >
            <b className={tools[active] ? "named" : ""}>{tools[active]}</b>
            {[
              [0, 6],
              [6, 4],
            ].map(([start, count]) => (
              <div key={start} className="kit-ring">
                {Array.from({ length: count }, (_, j) => {
                  const i = start + j,
                    a = ((j + 0.25) * 2 * Math.PI) / count;
                  return (
                    <button
                      key={i}
                      {...events(i)}
                      aria-label={tools[i]}
                      className={
                        active === i || groups[active - 10]?.[0].includes(i)
                          ? "lit"
                          : ""
                      }
                      style={{
                        left: (50 + 50 * Math.cos(a)).toFixed(4) + "%",
                        top: (50 + 50 * Math.sin(a)).toFixed(4) + "%",
                      }}
                    >
                      <span>
                        <Icon i={i} />
                      </span>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
        {groups.map(([ids, en, vn], i) => {
          const [title, desc, ...tags] = vi ? vn : en;
          return (
            <button
              key={i}
              {...events(i + 10)}
              onPointerMove={spot}
              className={
                "kit-card" +
                (active === i + 10 || ids.includes(active) ? " lit" : "")
              }
            >
              <strong>{title}</strong>
              <span>{desc}</span>
              <span className="kit-tags">
                {tags.length
                  ? tags.map((s) => <span key={s}>{s}</span>)
                  : ids.map((n) => (
                      <span key={n}>
                        <Icon i={n} />
                        {tools[n]}
                      </span>
                    ))}
              </span>
              {!!tags.length && (
                <span className="kit-related">
                  {ids.map((n) => (
                    <Icon key={n} i={n} />
                  ))}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
