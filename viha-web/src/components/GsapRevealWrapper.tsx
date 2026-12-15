"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function GsapRevealWrapper({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>("section").forEach((section, idx) => {
        gsap.from(section, {
          y: 26,
          opacity: 0,
          duration: 0.65,
          delay: idx === 0 ? 0.05 : 0,
          ease: "power3.out",
          immediateRender: false,
          scrollTrigger:
            idx === 0
              ? undefined
              : {
                  trigger: section,
                  start: "top 88%",
                  once: true,
                },
        });
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
