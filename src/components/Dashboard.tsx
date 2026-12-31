"use client";
import { useState } from "react";
import { useInView } from "motion/react";
import { useRef } from "react";
import dynamic from "next/dynamic";
import { Heading } from "@/i18n/preferences";
const Report = dynamic(() => import("./Report"), {
  loading: () => <div id="loading" aria-busy="true" />,
});
export default function Dashboard() {
  const ref = useRef<HTMLElement>(null);
  const visible = useInView(ref, { once: true, margin: "500px" });
  const [mounted, set] = useState(false);
  return (
    <section ref={ref} id="dashboard" onFocusCapture={() => set(true)}>
      <Heading first="Commercial" last="dashboard." />
      {visible || mounted ? <Report /> : <div id="loading" tabIndex={0} />}
    </section>
  );
}
