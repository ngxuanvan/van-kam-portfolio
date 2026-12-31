"use client";
import Image from "next/image";
import { useEffect, useState, useRef } from "react";
import { useLocale, spot, reset, reduced } from "@/i18n/preferences";
import { profile } from "@/data/meta";
export function Navigation() {
  const { vi, dark, t, toggleDark, toggleLang } = useLocale();
  const [menu, setMenu] = useState(false),
    [more, setMore] = useState(false);
  const header = useRef<HTMLElement>(null);
  function close() {
    setMore(false);
    setMenu(false);
  }
  function escape(e: React.KeyboardEvent) {
    if (e.key === "Escape") {
      if (more) {
        setMore(false);
        document.querySelector<HTMLButtonElement>("#more button")?.focus();
      } else {
        close();
        document.getElementById("menu")?.focus();
      }
    }
  }
  useEffect(() => {
    const root = header.current!;
    const links = Array.from(
      root.querySelectorAll<HTMLAnchorElement>('nav a[href^="#"]'),
    );
    const marker = root.querySelector("nav i") as HTMLElement;
    function update() {
      const length = document.documentElement.scrollHeight - innerHeight;
      const active =
        scrollY >= length - 2
          ? links.at(-1)!
          : links
              .filter(
                (a) =>
                  document.querySelector(a.hash)!.getBoundingClientRect().top <
                  130,
              )
              .pop() || links[0];
      links.forEach((a) => {
        if (a === active) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
      const target = (active.closest("#more") || active) as HTMLElement;
      root
        .querySelector("#more button")!
        .classList.toggle("selected", active !== target);
      marker.style.width = target.offsetWidth + "px";
      marker.style.transform = "translateX(" + target.offsetLeft + "px)";
      document.getElementById("readProgress")!.style.transform =
        "scaleX(" + scrollY / (length || 1) + ")";
      document.getElementById("floatTop")!.hidden =
        scrollY < innerHeight || scrollY > length - 240;
    }
    function outside(e: PointerEvent) {
      if (!root.contains(e.target as Node)) close();
    }
    const observer = new ResizeObserver(update);
    observer.observe(root.querySelector("nav")!);
    observer.observe(document.body);
    addEventListener("scroll", update);
    document.addEventListener("pointerdown", outside);
    update();
    return () => {
      observer.disconnect();
      removeEventListener("scroll", update);
      document.removeEventListener("pointerdown", outside);
    };
  }, [vi, menu, more]);
  return (
    <>
      <header
        ref={header}
        onKeyDown={escape}
        onBlur={(e) => {
          if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
            close();
        }}
      >
        <a href="#top" className="van-logo" aria-label="Văn">
          <img src="/kam-icons/van.svg" width="48" height="38" alt="" />
        </a>
        <nav
          id="nav"
          className={menu ? "open" : ""}
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) close();
          }}
        >
          <i></i>
          <a href="#top">{t("Home")}</a>
          <a href="#about">{t("About")}</a>
          <a href="#experience">{t("Experience")}</a>
          <a href="#work">{t("Projects")}</a>
          <a href="#dashboard">Dashboard</a>
          <div id="more">
            <button
              aria-controls="extra"
              aria-expanded={more}
              onClick={() => setMore(!more)}
            >
              {t("More")}
            </button>
            <div id="extra" hidden={!more}>
              <a href="#skills">{t("Toolkit")}</a>
              <a href="#cert">{t("Certificates")}</a>
              <a href="https://www.nxvan.com/">{t("BA Portfolio ↗")}</a>
            </div>
          </div>
          <a href="#contact">{t("Contact")}</a>
        </nav>
        <div id="readProgress"></div>
        <div className="actions">
          <button
            id="lang"
            onClick={toggleLang}
            title={vi ? "English" : "Tiếng Việt"}
          >
            {vi ? "EN" : "VI"}
          </button>
          <button
            id="theme"
            aria-label={t("Dark mode")}
            aria-pressed={dark}
            onClick={toggleDark}
          >
            <img
              src={dark ? "/kam-icons/sun.svg" : "/kam-icons/moon.svg"}
              alt=""
            />
          </button>
          <a className="btn" download href={profile.cv}>
            <span>{t("Download")} </span>CV{" "}
            <img src="/kam-icons/download.svg" alt="" />
          </a>
          <button
            id="menu"
            aria-label="Menu"
            aria-controls="nav"
            aria-expanded={menu}
            onClick={() => {
              setMenu(!menu);
              setMore(false);
            }}
          >
            <img
              src={menu ? "/kam-icons/x.svg" : "/kam-icons/menu.svg"}
              alt=""
            />
          </button>
        </div>
      </header>
      <a id="floatTop" href="#top" aria-label={t("Back to top")} hidden>
        <img src="/kam-icons/arrow-up.svg" alt="" />
      </a>
    </>
  );
}
function Role() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const roles = [
      "KEY ACCOUNT MANAGEMENT",
      "E-COMMERCE OPERATIONS",
      "SELLER GROWTH",
      "COMMERCIAL ANALYSIS",
    ];
    const el = ref.current!;
    if (reduced()) return;
    let index = 0,
      timer: number;
    function decrypt() {
      clearInterval(timer);
      const title = roles[index];
      let n = 0;
      timer = window.setInterval(() => {
        el.textContent =
          title.slice(0, n) +
          title
            .slice(n)
            .replace(/[A-Z]/g, () =>
              String.fromCharCode(65 + Math.random() * 26),
            );
        if (n++ === title.length) clearInterval(timer);
      }, 32);
    }
    decrypt();
    el.onmouseenter = decrypt;
    const cycle = setInterval(() => {
      if (document.hidden || el.getBoundingClientRect().bottom < 0) return;
      index = (index + 1) % roles.length;
      decrypt();
    }, 4800);
    return () => {
      clearInterval(timer);
      clearInterval(cycle);
      el.onmouseenter = null;
    };
  }, []);
  return <span ref={ref}>KEY ACCOUNT MANAGEMENT</span>;
}
function Orbits() {
  return [
    ["Shopee", "Tiktok", "Kivo"],
    ["Microsoftexcel", "Powerbi", "Mysql"],
  ].map((group, j) => (
    <div key={j} className={j ? "track inner" : "track"}>
      {group.map((name, i) => {
        const a = (i / 3 + 0.06 + j * 0.15) * 2 * Math.PI;
        return (
          <b
            key={name}
            title={name}
            style={{
              left: (50 + 50 * Math.cos(a)).toFixed(4) + "%",
              top: (50 + 50 * Math.sin(a)).toFixed(4) + "%",
            }}
          >
            <span>
              {name === "Kivo" ? (
                name
              ) : (
                <img alt={name} src={"/kam-icons/" + name + ".svg"} />
              )}
            </span>
          </b>
        );
      })}
    </div>
  ));
}
export function Hero() {
  const { t } = useLocale();
  return (
    <section className="grid hero">
      <div className="intro">
        <span className="status">{t("Open to work")}</span>
        <h1>
          <span>{t("Hi, I’m")}</span>
          <br />
          <em>Xuân Văn.</em>
        </h1>
        <div id="role" aria-hidden="true">
          <Role />
        </div>
        <p>
          {t(
            "I use marketplace data and hands-on experience managing listings and inventory to identify growth opportunities for sellers.",
          )}
        </p>
        <div className="ctas">
          <a className="btn" href="#work">
            {t("Explore my work ↗")}
          </a>
          <a className="btn secondary" download href={profile.cv}>
            {t("Download CV ↓")}
          </a>
        </div>
      </div>
      <div className="portrait" onPointerMove={spot} onPointerLeave={reset}>
        <div className="orbit-lines"></div>
        <div className="portrait-original">
          <Image
            src="/portrait.webp"
            width={800}
            height={800}
            priority
            sizes="350px"
            alt="Xuân Văn"
          />
        </div>
        <Orbits />
      </div>
      <div className="social">
        <a title="LinkedIn" href={profile.linkedin}>
          <img src="/kam-icons/Linkedin.svg" alt="LinkedIn" />
        </a>
        <a title="Email" href="#contact">
          <img src="/kam-icons/mail.svg" alt="Email" />
        </a>
        <a title="GitHub" href="https://github.com/ngxuanvan">
          <img src="/kam-icons/Github.svg" alt="GitHub" />
        </a>
        <span>{t("Ho Chi Minh City · GMT+7")}</span>
      </div>
    </section>
  );
}
function Clock() {
  const [time, set] = useState("--:--:--");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Ho_Chi_Minh",
      timeStyle: "medium",
    });
    const interval = setInterval(() => set(fmt.format(new Date())), 1000);
    return () => clearInterval(interval);
  }, []);
  return <time>{time}</time>;
}
function Grade({ goal }: { goal: number }) {
  const ref = useRef<HTMLOutputElement>(null);
  useEffect(() => {
    if (reduced()) return;
    const el = ref.current!;
    let frame: number;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      function count(now: number) {
        const p = Math.min(1, Math.max(0, (now - start) / 1200));
        el.textContent = (goal * (1 - (1 - p) ** 3)).toFixed(1);
        if (p < 1) frame = requestAnimationFrame(count);
      }
      frame = requestAnimationFrame(count);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [goal]);
  return (
    <output ref={ref} aria-live="off">
      {goal}
    </output>
  );
}
export function About() {
  const { t } = useLocale();
  return (
    <>
      <div className="band" id="about">
        <section className="grid">
          <div className="bio tile" onPointerMove={spot} onPointerLeave={reset}>
            <small>{t("About me")}</small>
            <h2>
              {t("From analysis")} <em>{t("to growth.")}</em>
            </h2>
            <p>
              {t(
                "I started in e-commerce, studied how people search through SEO, and learned to map business processes. Working on Shopee and TikTok Shop brought those skills together.",
              )}
            </p>
            <p>
              {t(
                "Now I’m pursuing Key Account Management to help sellers turn performance data into practical decisions about products and campaigns.",
              )}
            </p>
            <div className="tags">
              <i>{t("E-commerce")}</i>
              <i>{t("Commercial analysis")}</i>
              <i>{t("Seller growth")}</i>
            </div>
          </div>
          <div className="row">
            <span
              className="grade tile"
              onPointerMove={spot}
              onPointerLeave={reset}
            >
              <img src="/logo-ueh.png" alt="UEH" />
              <b>
                <Grade goal={3.7} /> / 4.0
              </b>
              {t("University GPA")}
            </span>
            <span
              className="grade tile"
              onPointerMove={spot}
              onPointerLeave={reset}
            >
              <img src="/FPT_Polytechnic.png" alt="FPT Polytechnic" />
              <b>
                <Grade goal={8.2} /> / 10
              </b>
              {t("College GPA")}
            </span>
            <a
              className="city"
              href="https://www.openstreetmap.org/#map=12/10.776/106.701"
              target="_blank"
              rel="noopener"
            >
              <svg
                viewBox="0 0 300 180"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
              >
                <defs>
                  <pattern
                    id="streets"
                    width="61"
                    height="42"
                    patternUnits="userSpaceOnUse"
                    patternTransform="rotate(-34)"
                  >
                    <path
                      d="M0 0H61V42H0Z M22 0V42M0 19H61"
                      stroke="#fff"
                      strokeWidth="3"
                      fill="none"
                    />
                  </pattern>
                </defs>
                <rect width="300" height="180" fill="#dfebf6" />
                <rect width="300" height="180" fill="url(#streets)" />
                <path
                  d="M110 -20L168 82 47 180M5 68L168 82 258 180M70 0L256 150"
                  stroke="white"
                  strokeWidth="6"
                  fill="none"
                />
                <path
                  d="M310 44C240 72 286 -25 229 -3S254 62 211 93 116 138 190 200"
                  stroke="#a5cefa"
                  strokeWidth="19"
                  fill="none"
                />
              </svg>
              <i aria-hidden="true"></i>
              <div>{t("Based in")}</div>
              <strong>{t("Ho Chi Minh City")}</strong>
              {t("Vietnam")}
              <div>
                <Clock /> GMT+7
              </div>
            </a>
          </div>
        </section>
      </div>
      <section className="grid" id="background">
        <div className="tile" onPointerMove={spot} onPointerLeave={reset}>
          <small>
            {t("Education")}
            <img src="/kam-icons/graduation-cap.svg" alt="" />
          </small>
          <article className="school">
            <img src="/logo-ueh.png" alt="UEH" />
            <div>
              <strong>{t("University of Economics Ho Chi Minh City")}</strong>
              <p>{t("Bachelor of E-commerce")}</p>
              <time>{t("2024 – 2026 (expected)")}</time>
              <div className="tags">
                <i>Marketing</i>
                <i>{t("Business analysis")}</i>
              </div>
            </div>
          </article>
          <article className="school">
            <img src="/FPT_Polytechnic.png" alt="FPT" />
            <div>
              <strong>FPT Polytechnic</strong>
              <p>{t("Associate Degree in E-commerce")}</p>
              <time>2021 – 2024</time>
              <div className="tags">
                <i>SEO</i>
                <i>{t("Market research")}</i>
              </div>
            </div>
          </article>
        </div>
        <div className="tile" onPointerMove={spot} onPointerLeave={reset}>
          <small>
            {t("My journey")}
            <img src="/kam-icons/route.svg" alt="" />
          </small>
          <ol className="path">
            <li>
              <time>2023</time>
              <strong>{t("E-commerce foundations")}</strong>
              <p>{t("Built my first online store.")}</p>
            </li>
            <li>
              <time>2024</time>
              <strong>{t("SEO & market research")}</strong>
              <p>{t("Studied customer intent through search data.")}</p>
            </li>
            <li>
              <time>2025</time>
              <strong>{t("Business analysis")}</strong>
              <p>{t("Mapped user journeys and business requirements.")}</p>
            </li>
            <li>
              <time>2026</time>
              <strong>{t("Direction: Key Account Management")}</strong>
              <p>
                {t("Building on marketplace operations to help sellers grow.")}
              </p>
            </li>
          </ol>
        </div>
      </section>
    </>
  );
}
export function Contact() {
  const { t } = useLocale();
  const [copied, set] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      set(true);
      setTimeout(() => set(false), 1800);
    } catch {
      window.prompt(t("Copy email"), profile.email);
    }
  }
  function draft(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    location.href =
      "mailto:" +
      profile.email +
      "?subject=Portfolio&body=" +
      encodeURIComponent(
        [...new FormData(e.currentTarget).values()].join("\n"),
      );
  }
  return (
    <section id="contact">
      <h2>
        {t("Let’s")} <em>{t("connect.")}</em>
      </h2>
      <div className="reach">
        <div id="reachCard" onPointerDown={spot} onPointerMove={spot}>
          <span className="available">{t("Available for work")}</span>
          <h3>{t("Have an opportunity in mind?")}</h3>
          <p>
            {t("I'm open to roles in e-commerce and key account management.")}
          </p>
          <div className="reach-links">
            <div>
              <a id="reachMail" href={"mailto:" + profile.email}>
                <img src="/kam-icons/mail.svg" alt="" />
                {profile.email}
              </a>
              <button
                id="copyMail"
                title={t("Copy email")}
                aria-label={t("Copy email")}
                onClick={copy}
              >
                <img
                  src={copied ? "/kam-icons/check.svg" : "/kam-icons/copy.svg"}
                  alt=""
                />
              </button>
              <output id="copyNote">{copied ? t("Email copied") : ""}</output>
            </div>
            <a href={profile.linkedin}>
              <img src="/kam-icons/Linkedin.svg" alt="" />
              LinkedIn
              <img src="/kam-icons/arrow-up-right.svg" alt="" />
            </a>
            <a download href={profile.cv}>
              <img src="/kam-icons/download.svg" alt="" />
              {t("Download CV")}
              <img src="/kam-icons/arrow-up-right.svg" alt="" />
            </a>
          </div>
        </div>
        <form onSubmit={draft}>
          <label>
            {t("Your name")}
            <input required name="sender" autoComplete="name" />
          </label>
          <label>
            {t("Email address")}
            <input required name="email" type="email" autoComplete="email" />
          </label>
          <label>
            {t("Message")}
            <textarea required name="message"></textarea>
          </label>
          <div
            id="magnet"
            onPointerMove={spot}
            onPointerDown={spot}
            onPointerLeave={reset}
            onPointerUp={reset}
          >
            <button>
              {t("Open email draft")}
              <img src="/kam-icons/arrow-up-right.svg" alt="" />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
export function Footer() {
  const { t } = useLocale(),
    signature = useRef<SVGSVGElement>(null);
  function shine(e: React.PointerEvent<SVGSVGElement>) {
    if (reduced()) return;
    const el = e.currentTarget,
      r = el.getBoundingClientRect();
    el.classList.add("active");
    el.querySelector("#shine")!.setAttribute(
      "gradientTransform",
      "translate(" +
        (1000 * (e.clientX - r.left)) / r.width +
        " " +
        (160 * (e.clientY - r.top)) / r.height +
        ")",
    );
  }
  useEffect(() => {
    if (reduced() || !matchMedia("(hover:none)").matches) return;
    const el = signature.current!;
    let frame: number;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      el.classList.add("active");
      function scan(time: number) {
        const p = (time - start) / 1800;
        el.querySelector("#shine")!.setAttribute(
          "gradientTransform",
          "translate(" + p * 1000 + " 80)",
        );
        if (p < 1) frame = requestAnimationFrame(scan);
        else el.classList.remove("active");
      }
      frame = requestAnimationFrame(scan);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <footer id="end">
      <div className="end-row">
        <div className="local">
          <img src="/kam-icons/clock.svg" alt="" />
          <span>{t("Ho Chi Minh City")}</span>
          <Clock />
        </div>
        <div className="end-links">
          <a href="#top">{t("Home")}</a>
          <a href="#about">{t("About")}</a>
          <a href="#experience">{t("Experience")}</a>
          <a href="#work">{t("Projects")}</a>
        </div>
        <a
          id="toTop"
          href="#top"
          title={t("Back to top")}
          aria-label={t("Back to top")}
        >
          <img src="/kam-icons/arrow-up.svg" alt="" />
        </a>
      </div>
      <svg
        id="signature"
        ref={signature}
        onPointerMove={shine}
        onPointerDown={shine}
        onPointerLeave={(e) => e.currentTarget.classList.remove("active")}
        viewBox="0 0 1000 160"
        role="img"
        aria-label="NX VAN."
      >
        <defs>
          <radialGradient
            id="shine"
            gradientUnits="userSpaceOnUse"
            cx="0"
            cy="0"
            r="235"
            gradientTransform="translate(500 80)"
          >
            <stop stopColor="currentColor" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </radialGradient>
        </defs>
        <text
          id="outline"
          x="3"
          y="148"
          textLength="994"
          lengthAdjust="spacingAndGlyphs"
        >
          NX VAN.
        </text>
        <use href="#outline" fill="url(#shine)" stroke="none" />
      </svg>
      <div className="end-row">
        <span>© 2026 Nguyen Xuan Van</span>
        <div className="end-links">
          <a href={profile.linkedin}>LinkedIn</a>
          <a href={"mailto:" + profile.email}>Email</a>
          <a download href={profile.cv}>
            CV
          </a>
        </div>
      </div>
    </footer>
  );
}
