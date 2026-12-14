"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  Award,
  BadgeIndianRupee,
  Handshake,
  Target,
  Truck,
  Users,
} from "lucide-react";
import {
  ABOUT_CONTENT,
  CLIENTELE,
  COMPANY_INFO,
  PRODUCT_CATEGORIES,
  WHY_CHOOSE_US,
} from "@/data/catalog";

gsap.registerPlugin(ScrollTrigger);

const WHY_ICONS = [Award, Users, BadgeIndianRupee, Truck, Handshake, Target];

export default function HomePage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(".hero-animate", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
      });

      gsap.utils.toArray<HTMLElement>(".reveal-section").forEach((section) => {
        gsap.fromTo(
          section,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 88%",
              once: true,
            },
          }
        );

        const cards = section.querySelectorAll<HTMLElement>(".reveal-card");
        if (cards.length > 0) {
          gsap.fromTo(
            cards,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              stagger: 0.06,
              ease: "power2.out",
              scrollTrigger: {
                trigger: section,
                start: "top 85%",
                once: true,
              },
            }
          );
        }
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());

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
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="overflow-x-clip">
      {/* Hero Banner */}
      <section className="hero-animate relative w-full overflow-hidden bg-[#154695]">
        <div className="relative min-h-[420px] w-full sm:min-h-[480px] lg:min-h-[540px]">
          <Image
            src="/images/hero-banner.jpg"
            alt="Viha Enterprises Automated Industrial Packaging Banner"
            fill
            className="object-cover object-center"
            priority
          />
          {/* Gradient overlay for readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#154695]/95 via-[#154695]/80 to-[#154695]/30" />

          <div className="relative z-10 mx-auto flex max-w-7xl flex-col justify-center px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#8CC63F]/40 bg-[#8CC63F]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#8CC63F] backdrop-blur-xs">
                <span>12+ Years of Experience</span>
                <span className="text-white/50">•</span>
                <span className="text-sky-200">Est. 2015 · Vapi</span>
              </div>

              <h1 className="mt-5 text-3xl font-black tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
                THE MOTION BEHIND{" "}
                <span className="text-[#8CC63F]">MODERN PACKAGING</span>
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-sky-100 sm:text-lg">
                {COMPANY_INFO.heroDescription}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/products"
                  className="inline-flex items-center justify-center rounded-xl bg-[#8CC63F] px-6 py-3 text-sm font-bold text-[#0f2f66] shadow-md transition hover:bg-[#9ad44d]"
                >
                  Explore Products →
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-xs transition hover:bg-white/20"
                >
                  Request a Quote
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="h-2 w-full bg-[#8CC63F]" />
      </section>

      {/* About Section */}
      <section className="reveal-section mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          {/* Left: Company Exterior Image */}
          <div className="relative h-72 w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm sm:h-88">
            <Image
              src="/images/company-exterior.jpg"
              alt="Viha Enterprises Facility Exterior"
              fill
              className="object-cover"
            />
          </div>

          {/* Right: About Description */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#0095D9]">
              About Viha Enterprises
            </h2>
            <p className="mt-2 text-3xl font-extrabold text-[#154695]">
              Dependable Industrial Packaging Partner
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {ABOUT_CONTENT.paragraphs[0]}
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {ABOUT_CONTENT.qualityAssurance}
            </p>

            {/* Counter Cards */}
            <div className="mt-8 grid grid-cols-3 gap-4">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center shadow-xs">
                <div
                  className="counter-value text-2xl font-black text-[#0095D9] sm:text-3xl"
                  data-target="12"
                >
                  12+
                </div>
                <div className="mt-1 text-xs font-bold text-[#154695]">
                  Years Experience
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center shadow-xs">
                <div
                  className="counter-value text-2xl font-black text-[#0095D9] sm:text-3xl"
                  data-target="19"
                >
                  19+
                </div>
                <div className="mt-1 text-xs font-bold text-[#154695]">
                  Trusted Clients
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center shadow-xs">
                <div
                  className="counter-value text-2xl font-black text-[#8CC63F] sm:text-3xl"
                  data-target="20"
                >
                  20+
                </div>
                <div className="mt-1 text-xs font-bold text-[#154695]">
                  Packaging Models
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="reveal-section bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#0095D9]">
              Why Choose Us
            </h2>
            <p className="mt-2 text-3xl font-extrabold text-[#154695]">
              Built on Quality, Expertise &amp; Trust
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_US.map((item, idx) => {
              const Icon = WHY_ICONS[idx % WHY_ICONS.length];
              return (
                <div
                  key={item.title}
                  className="reveal-card group rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#0095D9] hover:shadow-md"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-[#0095D9] ring-1 ring-sky-100 transition-colors group-hover:bg-[#0095D9] group-hover:text-white">
                    <Icon className="h-6 w-6" strokeWidth={2} />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#154695]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="reveal-section mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#0095D9]">
              Product Catalog
            </h2>
            <p className="mt-2 text-3xl font-extrabold text-[#154695]">
              Packaging Machinery &amp; Strapping Solutions
            </p>
          </div>
          <Link
            href="/products"
            className="text-sm font-bold text-[#0095D9] hover:text-[#154695]"
          >
            View all specifications →
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCT_CATEGORIES.filter((c) => c.slug !== "all")
            .slice(0, 6)
            .map((cat) => (
              <Link
                key={cat.slug}
                href={`/products?category=${cat.slug}`}
                className="reveal-card group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#0095D9] hover:shadow-md"
              >
                <div className="relative h-52 w-full bg-slate-50">
                  <Image
                    src={`/images/categories/${cat.slug}.jpg`}
                    alt={cat.name}
                    fill
                    className="object-contain p-4 transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="border-t border-slate-100 p-4 text-center">
                  <h3 className="text-base font-bold text-[#154695] group-hover:text-[#0095D9]">
                    {cat.name}
                  </h3>
                </div>
              </Link>
            ))}
        </div>
      </section>

      {/* Our Clientele */}
      <section className="reveal-section bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#0095D9]">
              Our Clientele
            </h2>
            <p className="mt-2 text-3xl font-extrabold text-[#154695]">
              Trusted by Leading Industries
            </p>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {CLIENTELE.map((client) => (
              <div
                key={client.name}
                className="reveal-card flex flex-col items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white p-4 text-center shadow-xs transition hover:border-[#0095D9] hover:shadow-sm"
              >
                {client.logo && (
                  <div className="relative h-12 w-full">
                    <Image
                      src={client.logo}
                      alt={client.name}
                      fill
                      className="object-contain"
                    />
                  </div>
                )}
                <span className="text-xs font-bold text-slate-700">
                  {client.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
