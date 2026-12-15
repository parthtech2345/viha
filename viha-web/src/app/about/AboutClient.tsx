"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ABOUT_CONTENT } from "@/data/catalog";

gsap.registerPlugin(ScrollTrigger);

export default function AboutClient() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Hero heading entrance
      gsap.from(".about-hero-title", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        ease: "power3.out",
      });

      // About section image + staggered text
      gsap.from(".about-image", {
        x: -36,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: ".about-section",
          start: "top 88%",
          once: true,
        },
      });

      gsap.from(".about-stagger", {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: ".about-section",
          start: "top 88%",
          once: true,
        },
      });

      // Counter numbers count-up
      gsap.utils.toArray<HTMLElement>(".counter-value").forEach((el) => {
        const target = Number(el.dataset.target || 0);
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(obj.val)}+`;
          },
        });
      });

      // Generic reveal sections & staggered cards
      gsap.utils.toArray<HTMLElement>(".reveal-section").forEach((section) => {
        gsap.from(section.querySelectorAll(".reveal-header"), {
          y: 28,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: section,
            start: "top 88%",
            once: true,
          },
        });

        const cards = section.querySelectorAll<HTMLElement>(".reveal-card");
        if (cards.length > 0) {
          gsap.from(cards, {
            y: 26,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: "power2.out",
            immediateRender: false,
            scrollTrigger: {
              trigger: section,
              start: "top 85%",
              once: true,
            },
          });
        }
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="overflow-x-clip bg-white">
      {/* Page Header */}
      <section className="relative flex min-h-[300px] items-center overflow-hidden bg-[#154695] py-20 text-white sm:min-h-[380px] sm:py-24 lg:min-h-[440px]">
        <Image
          src="/images/Collaborative Engineers on the Factory Floor.png"
          alt="Viha Enterprises Engineers on the Factory Floor"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#091c3e]/85 via-[#091c3e]/50 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="about-hero-title text-3xl font-extrabold sm:text-5xl">
            About Us
          </h1>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Left: Company Exterior Image */}
          <div className="about-image relative">
            <div className="relative h-72 w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 shadow-lg sm:h-[400px]">
              <Image
                src="/images/company-exterior.jpg"
                alt="Viha Enterprises Facility Exterior"
                fill
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#091c3e]/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-xl border border-white/15 bg-[#091c3e]/80 px-4 py-3 text-white backdrop-blur-md">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-[#159FD0]">
                    Manufacturing &amp; Supply Hub
                  </p>
                  <p className="text-sm font-semibold text-white">
                    Vapi, Gujarat · Est. 2015
                  </p>
                </div>
                <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#A6CE39] ring-4 ring-[#A6CE39]/25" />
              </div>
            </div>
          </div>

          {/* Right: About Description */}
          <div>
            <div className="about-stagger flex items-center gap-3">
              <span className="h-0.5 w-8 bg-[#159FD0]" />
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#159FD0]">
                About Viha Enterprises
              </h2>
            </div>

            <p className="about-stagger mt-3 text-3xl font-extrabold tracking-tight text-[#091c3e] sm:text-4xl">
              Dependable Industrial{" "}
              <span className="text-[#154695]">Packaging Partner</span>
            </p>

            <p className="about-stagger mt-5 text-base leading-relaxed text-slate-600">
              {ABOUT_CONTENT.paragraphs[0]}
            </p>
            <p className="about-stagger mt-3 text-base leading-relaxed text-slate-600">
              {ABOUT_CONTENT.qualityAssurance}
            </p>

            {/* Counter Cards */}
            <div className="about-stagger mt-8 grid grid-cols-3 gap-4">
              <div className="rounded-xl border border-slate-200/90 border-t-2 border-t-[#159FD0] bg-white p-4 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <div
                  className="counter-value text-2xl font-black text-[#159FD0] sm:text-3xl"
                  data-target="12"
                >
                  12+
                </div>
                <div className="mt-1 text-xs font-bold text-[#091c3e]">
                  Years Experience
                </div>
              </div>
              <div className="rounded-xl border border-slate-200/90 border-t-2 border-t-[#154695] bg-white p-4 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <div
                  className="counter-value text-2xl font-black text-[#154695] sm:text-3xl"
                  data-target="19"
                >
                  19+
                </div>
                <div className="mt-1 text-xs font-bold text-[#091c3e]">
                  Trusted Clients
                </div>
              </div>
              <div className="rounded-xl border border-slate-200/90 border-t-2 border-t-[#A6CE39] bg-white p-4 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <div
                  className="counter-value text-2xl font-black text-[#8CC63F] sm:text-3xl"
                  data-target="20"
                >
                  20+
                </div>
                <div className="mt-1 text-xs font-bold text-[#091c3e]">
                  Packaging Models
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="reveal-section mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="reveal-header mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <h2 className="inline-flex items-center gap-2 rounded-full border border-[#159FD0]/30 bg-[#159FD0]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.15em] text-[#154695]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#A6CE39]" />
              Our Direction
            </h2>
            <p className="mt-3 text-3xl font-extrabold tracking-tight text-[#091c3e] sm:text-4xl">
              Vision &amp; <span className="text-[#154695]">Mission</span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="h-8 w-0.5 shrink-0 bg-[#159FD0]" />
            <p className="text-sm text-slate-600 sm:text-base">
              Guided by quality, reliability, and customer-first innovation.
            </p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="reveal-card rounded-2xl border border-slate-200/90 border-t-2 border-t-[#A6CE39] bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-extrabold tracking-tight text-[#091c3e]">
                Our <span className="text-[#154695]">Vision</span>
              </h3>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#A6CE39]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#091c3e]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#A6CE39]" />
                Future Focus
              </span>
            </div>
            <ul className="mt-6 space-y-1.5 text-sm leading-relaxed text-slate-600">
              <li className="flex items-start gap-3 rounded-lg px-3 py-2 -mx-3 transition-colors duration-200 hover:bg-slate-50 hover:text-[#091c3e]">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#A6CE39]" />
                <span>To be a preferred partner in industrial packaging.</span>
              </li>
              <li className="flex items-start gap-3 rounded-lg px-3 py-2 -mx-3 transition-colors duration-200 hover:bg-slate-50 hover:text-[#091c3e]">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#A6CE39]" />
                <span>
                  Recognized for quality, reliability, and innovative solutions.
                </span>
              </li>
              <li className="flex items-start gap-3 rounded-lg px-3 py-2 -mx-3 transition-colors duration-200 hover:bg-slate-50 hover:text-[#091c3e]">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#A6CE39]" />
                <span>
                  Contributing to the growth and efficiency of industries.
                </span>
              </li>
              <li className="flex items-start gap-3 rounded-lg px-3 py-2 -mx-3 transition-colors duration-200 hover:bg-slate-50 hover:text-[#091c3e]">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#A6CE39]" />
                <span>
                  Setting benchmarks in automated strapping and end-of-line
                  packaging systems.
                </span>
              </li>
              <li className="flex items-start gap-3 rounded-lg px-3 py-2 -mx-3 transition-colors duration-200 hover:bg-slate-50 hover:text-[#091c3e]">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#A6CE39]" />
                <span>
                  Expanding our footprint across India with responsive local
                  engineering support.
                </span>
              </li>
            </ul>
          </div>

          <div className="reveal-card rounded-2xl border border-slate-200/90 border-t-2 border-t-[#159FD0] bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-extrabold tracking-tight text-[#091c3e]">
                Our <span className="text-[#154695]">Mission</span>
              </h3>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#159FD0]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#154695]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#159FD0]" />
                Core Purpose
              </span>
            </div>
            <ul className="mt-6 space-y-1.5 text-sm leading-relaxed text-slate-600">
              <li className="flex items-start gap-3 rounded-lg px-3 py-2 -mx-3 transition-colors duration-200 hover:bg-slate-50 hover:text-[#091c3e]">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#159FD0]" />
                <span>
                  Deliver dependable and cost-effective packaging solutions
                  through technical expertise.
                </span>
              </li>
              <li className="flex items-start gap-3 rounded-lg px-3 py-2 -mx-3 transition-colors duration-200 hover:bg-slate-50 hover:text-[#091c3e]">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#159FD0]" />
                <span>
                  Ensure consistent quality, timely service, and transparent
                  business practices.
                </span>
              </li>
              <li className="flex items-start gap-3 rounded-lg px-3 py-2 -mx-3 transition-colors duration-200 hover:bg-slate-50 hover:text-[#091c3e]">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#159FD0]" />
                <span>Build lasting, long-term customer relationships.</span>
              </li>
              <li className="flex items-start gap-3 rounded-lg px-3 py-2 -mx-3 transition-colors duration-200 hover:bg-slate-50 hover:text-[#091c3e]">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#159FD0]" />
                <span>
                  Provide prompt after-sales maintenance, operator training, and
                  genuine spare parts.
                </span>
              </li>
              <li className="flex items-start gap-3 rounded-lg px-3 py-2 -mx-3 transition-colors duration-200 hover:bg-slate-50 hover:text-[#091c3e]">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#159FD0]" />
                <span>
                  Continuously upgrade our machinery lineup to meet modern
                  production demands.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Quality Assurance */}
      <section className="reveal-section mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="reveal-header mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <h2 className="inline-flex items-center gap-2 rounded-full border border-[#159FD0]/30 bg-[#159FD0]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.15em] text-[#154695]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#A6CE39]" />
              Our Commitment
            </h2>
            <p className="mt-3 text-3xl font-extrabold tracking-tight text-[#091c3e] sm:text-4xl">
              Quality <span className="text-[#154695]">Assurance</span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="h-8 w-0.5 shrink-0 bg-[#159FD0]" />
            <p className="text-sm text-slate-600 sm:text-base">
              Rigorous inspection and testing before every industrial dispatch.
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "Stringent Quality Checks",
              desc: "Every machine and strapping material undergoes thorough inspection before dispatch.",
            },
            {
              title: "Reliable Performance",
              desc: "Engineered for consistent output in demanding industrial environments.",
            },
            {
              title: "Operational Efficiency",
              desc: "Designed to streamline packaging lines and minimize production downtime.",
            },
            {
              title: "Ease of Maintenance",
              desc: "Built for straightforward operation, servicing, and long-term durability.",
            },
          ].map((qa, idx) => (
            <div
              key={qa.title}
              className="reveal-card group rounded-2xl border border-slate-200/90 border-t-2 border-t-[#A6CE39] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#159FD0]/60 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#159FD0]/10 text-xs font-extrabold text-[#154695] transition-colors group-hover:bg-[#159FD0] group-hover:text-white">
                  0{idx + 1}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#A6CE39]" />
              </div>
              <h3 className="mt-4 text-base font-bold text-[#091c3e] transition-colors group-hover:text-[#154695]">
                {qa.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {qa.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section className="reveal-section bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="reveal-header mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h2 className="inline-flex items-center gap-2 rounded-full border border-[#159FD0]/30 bg-[#159FD0]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.15em] text-[#154695]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#A6CE39]" />
                Got Questions?
              </h2>
              <p className="mt-3 text-3xl font-extrabold tracking-tight text-[#091c3e] sm:text-4xl">
                Frequently Asked{" "}
                <span className="text-[#154695]">Questions</span>
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="h-8 w-0.5 shrink-0 bg-[#159FD0]" />
              <p className="text-sm text-slate-600 sm:text-base">
                Quick answers on machinery, consumables, and service support.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "What types of packaging machinery does Viha Enterprises supply?",
                a: "We supply semi-automatic and fully automatic PP box strapping machines, pneumatic and battery-powered strapping tools, carton sealing & tapping machines, continuous band sealers, shrink tunnels, L-sealers, and PP strapping rolls.",
              },
              {
                q: "Where is Viha Enterprises located and do you supply across India?",
                a: "We are based in GIDC, Vapi (Gujarat) and supply industrial packaging machinery and consumables to businesses across India with dependable delivery.",
              },
              {
                q: "Can PP strapping rolls be customized in width, thickness, and color?",
                a: "Yes, our PP straps are available in widths from 6 mm to 18 mm, various thicknesses, and standard colors (transparent, white, yellow, red, blue, green) with custom printing options.",
              },
              {
                q: "Do your machines come with quality checks and technical support?",
                a: "Yes. Every machine undergoes stringent quality checks before dispatch, and our skilled team of engineers provides technical guidance for installation, operation, and maintenance.",
              },
              {
                q: "How can I request a quote or product specification?",
                a: "You can reach us via the Contact Us page, email us at vihapack14@gmail.com, or call +91 99740 15469 / +91 93270 59590 for pricing and machine recommendations.",
              },
            ].map((faq) => (
              <details
                key={faq.q}
                className="reveal-card group rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-colors hover:border-[#159FD0]/60"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between text-base font-bold text-[#154695]">
                  <span>{faq.q}</span>
                  <span className="ml-4 text-xl font-bold text-[#0095D9] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
