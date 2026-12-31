"use client";
import { useState, useRef } from "react";
import { Heading, useLocale, reduced } from "@/i18n/preferences";
import { data } from "@/data/certificates";
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut, X } from "lucide-react";
function Face({ i }: { i: number }) {
  const { vi } = useLocale(),
    item = data[i];
  return item.image ? (
    <img className="cert-real" src={item.image} alt={item.title} />
  ) : (
    <span
      className="cert-sheet"
      style={{ "--accent": item.color } as React.CSSProperties}
    >
      <span className="cert-edge" />
      <span className="cert-brand">in</span>
      <span className="cert-sample">{vi ? "MINH HỌA" : "SAMPLE"}</span>
      <span className="cert-type">Certificate of Completion</span>
      <span className="cert-name">{item.title}</span>
      <span className="cert-rule" />
      <span className="cert-author">LinkedIn Learning</span>
      <span className="cert-medal">
        <img src="/kam-icons/award.svg" alt="" />
      </span>
    </span>
  );
}
export default function Certificates() {
  const { t } = useLocale(),
    [current, set] = useState(0),
    [dot, mark] = useState(0),
    [zoom, scale] = useState(1);
  const dialog = useRef<HTMLDialogElement>(null),
    list = useRef<HTMLDivElement>(null),
    frame = useRef<HTMLDivElement>(null),
    touch = useRef<React.Touch | null>(null);
  function resize(value: number) {
    scale(value);
    requestAnimationFrame(() => {
      const el = frame.current;
      if (el)
        el.scrollTo(
          (el.scrollWidth - el.clientWidth) / 2,
          (el.scrollHeight - el.clientHeight) / 2,
        );
    });
  }
  function show(i: number, origin?: HTMLElement) {
    set((i + data.length) % data.length);
    resize(1);
    const el = frame.current!;
    if (origin) dialog.current?.showModal();
    if (reduced()) return;
    const r = el.getBoundingClientRect(),
      a = origin?.getBoundingClientRect();
    el.animate(
      [
        {
          opacity: 0.3,
          translate: a
            ? a.left - r.left + "px " + (a.top - r.top) + "px"
            : "18px",
          scale: a ? a.width / r.width : 1,
        },
        { opacity: 1, scale: 1, translate: "0px" },
      ],
      { duration: 300, easing: "ease-out" },
    );
  }
  const buttons = [ChevronLeft, ZoomOut, ZoomIn, ChevronRight, X];
  const actions = [
    () => show(current - 1),
    () => resize(zoom - 0.5),
    () => resize(zoom + 0.5),
    () => show(current + 1),
    () => dialog.current?.close(),
  ];
  return (
    <>
      <section id="cert">
        <Heading first="Professional" last="certifications." />
        <div
          id="credentials"
          ref={list}
          onScroll={(e) => {
            const el = e.currentTarget;
            mark(Math.round(el.scrollLeft / (el.children[0].clientWidth + 18)));
          }}
        >
          {data.map((d, i) => (
            <button
              key={i}
              aria-haspopup="dialog"
              onClick={(e) =>
                show(
                  i,
                  e.currentTarget.querySelector(".cert-tilt") as HTMLElement,
                )
              }
              onPointerMove={(e) => {
                if (reduced() || e.pointerType !== "mouse") return;
                const el =
                    e.currentTarget.querySelector<HTMLElement>(".cert-tilt")!,
                  r = el.parentElement!.getBoundingClientRect();
                el.style.transform =
                  "rotateX(" +
                  -10 * (Math.min(1, (e.clientY - r.top) / r.height) - 0.5) +
                  "deg) rotateY(" +
                  12 * ((e.clientX - r.left) / r.width - 0.5) +
                  "deg) scale(1.03)";
              }}
              onPointerLeave={(e) =>
                e.currentTarget
                  .querySelector(".cert-tilt")
                  ?.removeAttribute("style")
              }
            >
              <span
                className="cert-art"
                style={{ "--accent": d.color } as React.CSSProperties}
              >
                <span className="cert-tilt">
                  <Face i={i} />
                </span>
              </span>
              <span className="cert-info">
                <span className="cert-source">
                  <img src="/kam-icons/Linkedin.svg" alt="" />
                  LinkedIn Learning
                </span>
                <b>{d.title}</b>
                <span className="cert-tags">
                  {d.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </span>
                <span className="cert-open">
                  {t("View certificate")}
                  <img src="/kam-icons/expand.svg" alt="" />
                </span>
              </span>
            </button>
          ))}
        </div>
        <div id="certDots">
          {data.map((d, i) => (
            <button
              key={i}
              aria-current={i === dot}
              aria-label={d.title}
              onClick={() =>
                list.current?.scrollTo({
                  left: i * (list.current.children[0].clientWidth + 18),
                  behavior: reduced() ? "instant" : "smooth",
                })
              }
            />
          ))}
        </div>
      </section>
      <dialog
        ref={dialog}
        id="certificate"
        aria-labelledby="certTitle"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
        onKeyDown={(e) => {
          if (
            e.key.startsWith("Arrow") &&
            ["ArrowLeft", "ArrowRight"].includes(e.key)
          ) {
            e.preventDefault();
            show(current + (e.key === "ArrowLeft" ? -1 : 1));
          }
        }}
      >
        <div
          ref={frame}
          id="certFrame"
          className={zoom === 1 ? "swipe" : ""}
          onTouchStart={(e) => {
            touch.current = e.touches.length === 1 ? e.touches[0] : null;
          }}
          onTouchEnd={(e) => {
            const a = touch.current,
              b = e.changedTouches[0];
            if (!a || zoom !== 1) return;
            const dx = b.clientX - a.clientX;
            if (Math.abs(dx) > Math.max(45, Math.abs(b.clientY - a.clientY)))
              show(current + (dx < 0 ? 1 : -1));
          }}
        >
          <div id="certPage" style={{ width: zoom * 100 + "%" }}>
            <Face i={current} />
          </div>
        </div>
        <div id="certTitle" aria-live="polite">
          {current + 1} / {data.length} · {data[current].title}
        </div>
        <div id="certTools">
          {buttons.map((Icon, i) => (
            <button
              key={i}
              disabled={(i === 1 && zoom === 1) || (i === 2 && zoom === 3)}
              title={t(["Previous", "Zoom out", "Zoom in", "Next", "Close"][i])}
              onClick={actions[i]}
            >
              <Icon style={{ width: 20, margin: 0, color: "#101828" }} />
            </button>
          ))}
        </div>
      </dialog>
    </>
  );
}
