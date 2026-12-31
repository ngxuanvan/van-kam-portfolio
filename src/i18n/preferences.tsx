"use client";
import { createContext, useContext, useState, useEffect } from "react";
import { vietnamese } from "./vi";
const Context = createContext({
  vi: false,
  dark: false,
  t: (s: string) => s,
  toggleLang: () => {},
  toggleDark: () => {},
});
export const useLocale = () => useContext(Context);
export function Preferences({ children }: { children: React.ReactNode }) {
  const [vi, setVi] = useState(false),
    [dark, setDark] = useState(false);
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setVi(localStorage.lang === "vi");
      setDark(localStorage.theme === "dark");
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  useEffect(() => {
    document.documentElement.lang = vi ? "vi" : "en";
    document.body.classList.toggle("dark", dark);
  }, [vi, dark]);
  useEffect(() => {
    const elements = document.querySelectorAll(
      ".portrait,.kit-system,.path,.city,.status,#role",
    );
    const observer = new IntersectionObserver((entries) =>
      entries.forEach((e) =>
        e.target.classList.toggle("paused", !e.isIntersecting),
      ),
    );
    elements.forEach((e) => observer.observe(e));
    const reveal = new IntersectionObserver((entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("seen");
          if (e.target.matches("h2") && !reduced())
            e.target.animate(
              [
                { opacity: 0.45, translate: "0 10px" },
                { opacity: 1, translate: "0 0" },
              ],
              { duration: 340 },
            );
          reveal.unobserve(e.target);
        }
      }),
    );
    document
      .querySelectorAll(".path,.school,.grade,.bio,h2")
      .forEach((el) => reveal.observe(el));
    return () => {
      observer.disconnect();
      reveal.disconnect();
    };
  }, []);
  return (
    <Context.Provider
      value={{
        vi,
        dark,
        t: (s) => (vi ? (vietnamese[s] ?? s) : s),
        toggleLang() {
          localStorage.lang = vi ? "en" : "vi";
          setVi(!vi);
        },
        toggleDark() {
          localStorage.theme = dark ? "light" : "dark";
          setDark(!dark);
        },
      }}
    >
      {children}
    </Context.Provider>
  );
}
export const reduced = () =>
  matchMedia("(prefers-reduced-motion:reduce)").matches;
export function spot(e: React.PointerEvent<HTMLElement>) {
  if (reduced()) return;
  const el = e.currentTarget,
    r = el.getBoundingClientRect();
  for (const [key, ratio, size] of [
    ["x", (e.clientX - r.left) / r.width, r.width],
    ["y", (e.clientY - r.top) / r.height, r.height],
  ] as const) {
    for (const prefix of ["", "c"])
      el.style.setProperty("--" + prefix + key, ratio * size + "px");
    el.style.setProperty("--d" + key, (ratio - 0.5) * 9 + "px");
  }
}
export function reset(e: React.PointerEvent<HTMLElement>) {
  for (const k of ["x", "y", "dx", "dy"])
    e.currentTarget.style.removeProperty("--" + k);
}
export function Heading({ first, last }: { first: string; last: string }) {
  const { t } = useLocale();
  return (
    <h2>
      {t(first)} <em>{t(last)}</em>
    </h2>
  );
}
