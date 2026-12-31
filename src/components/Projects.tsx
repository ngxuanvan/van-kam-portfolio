"use client";
import { useState, useRef } from "react";
import Image from "next/image";
import { Heading, spot, reset, useLocale, reduced } from "@/i18n/preferences";
import { cases, otherWork } from "@/data/projects";
export default function Projects() {
  const { vi, t } = useLocale(),
    [group, filter] = useState(0),
    [index, select] = useState(0);
  const item = cases[index],
    data = vi ? item.vi : item.en,
    dialog = useRef<HTMLDialogElement>(null);
  const types = vi
    ? [
        "Phân tích dữ liệu",
        "Thương mại điện tử",
        "Ứng dụng web",
        "Phân tích nghiệp vụ",
      ]
    : ["Data analysis", "E-commerce", "Web application", "Business analysis"];
  const thumbs = [
    "/kam-dashboard-thumb.webp",
    "/kam-tetra-thumb.webp",
    "/kam-resip-thumb.webp",
  ];
  return (
    <>
      <section id="work">
        <Heading first="Selected" last="projects." />
        <div
          className="filters"
          role="group"
          aria-label={vi ? "Lọc dự án" : "Project filter"}
        >
          {["All", "E-commerce", "Business analysis", "Data"].map((n, i) => (
            <button
              key={n}
              aria-pressed={group === i}
              onClick={() => filter(i)}
            >
              {t(n)}
            </button>
          ))}
        </div>
        <div className="grid featured">
          {cases.map((c, i) => {
            const [category, desc] = vi ? c.vi : c.en;
            return (
              <article
                key={c.name}
                hidden={!!group && !c.groups.includes(group)}
                className="project"
                onPointerMove={spot}
                onPointerLeave={reset}
              >
                <div className="art">
                  <Image
                    src={c.img}
                    width={800}
                    height={500}
                    sizes="(max-width:720px) 90vw, 540px"
                    alt=""
                  />
                </div>
                <div className="copy">
                  <label>{category}</label>
                  <h3>{c.name}</h3>
                  <p>{desc}</p>
                  <div className="tags">
                    {c.tags.map((tag) => (
                      <i key={tag}>{tag}</i>
                    ))}
                  </div>
                  <button
                    aria-haspopup="dialog"
                    onClick={() => {
                      select(i);
                      const el = dialog.current!;
                      el.showModal();
                      el.scrollTop = 0;
                      if (!reduced())
                        el.animate(
                          [
                            { opacity: 0, scale: ".96" },
                            { opacity: 1, scale: "1" },
                          ],
                          { duration: 250 },
                        );
                    }}
                  >
                    {t("View case study")} →
                  </button>
                </div>
              </article>
            );
          })}
        </div>
        <div className="other">
          <h3>{t("Other projects")}</h3>
          {otherWork.map(([name, img, groups, url], i) => (
            <a
              key={name}
              href={url || img}
              hidden={!!group && !groups.includes(group)}
            >
              <img loading="lazy" src={thumbs[i] || img} alt="" />
              <span>
                {name}
                <span>{types[i]}</span>
              </span>
            </a>
          ))}
        </div>
      </section>
      <dialog
        ref={dialog}
        id="study"
        aria-labelledby="studyTitle"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <button aria-label={t("Close")} onClick={() => dialog.current?.close()}>
          <img src="/kam-icons/x.svg" alt="" />
        </button>
        <div>
          <img loading="lazy" src={item.img} alt="" />
          <article>
            <h2 id="studyTitle">{item.name}</h2>
            {[
              "My role",
              "Business challenge",
              "Proposed approach",
              "KAM perspective",
            ].map((n, i) => (
              <div key={n}>
                <h3>{t(n)}</h3>
                <p>{data[i + 2]}</p>
              </div>
            ))}
          </article>
        </div>
      </dialog>
    </>
  );
}
