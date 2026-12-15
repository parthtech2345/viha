"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  Award,
  BadgeIndianRupee,
  ChevronDown,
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

const HOME_FAQS = [
  {
    question: "What types of packaging machinery does Viha Enterprises supply?",
    answer:
      "We supply semi-automatic and fully automatic strapping machines, pneumatic and battery-operated strapping tools, carton sealers, stretch wrapping machines, and industrial packaging consumables.",
  },
  {
    question: "Do you provide installation, training, and after-sales service?",
    answer:
      "Yes. Our technical team provides on-site installation, operator training, preventive maintenance, and prompt spare-parts support to keep your packaging line running without downtime.",
  },
  {
    question: "What strapping materials and sizes are compatible with your machines?",
    answer:
      "Our machines and tools support standard PP (polypropylene) and PET (polyester) straps across common industrial widths and thicknesses, tailored to your load weight and application.",
  },
  {
    question: "Can you recommend machinery based on our daily production volume?",
    answer:
      "Absolutely. Share your carton dimensions, daily throughput, and industry requirements, and our team will recommend the most cost-effective and reliable packaging setup.",
  },
  {
    question: "Where do you deliver and how quickly can orders be dispatched?",
    answer:
      "Based in Vapi, Gujarat, we supply across Gujarat and pan-India. Standard machinery models and consumables are stocked for fast dispatch.",
  },
];

export default function HomePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useGSAP(
    () => {
      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
      heroTl
        .from(".hero-eyebrow", {
          opacity: 0,
          y: 10,
          duration: 0.45,
        })
        .from(
          ".hero-word",
          {
            opacity: 0,
            y: 24,
            duration: 0.5,
            stagger: 0.08,
          },
          "-=0.2"
        )
        .from(
          ".hero-desc",
          {
            opacity: 0,
            y: 20,
            duration: 0.55,
          },
          "-=0.2"
        )
        .from(
          ".hero-btn",
          {
            opacity: 0,
            y: 16,
            duration: 0.45,
            stagger: 0.12,
          },
          "-=0.25"
        )
        .from(
          ".hero-trust",
          {
            opacity: 0,
            duration: 0.5,
          },
          "-=0.15"
        );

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

      gsap.from(".about-image", {
        x: -36,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-section",
          start: "top 82%",
          once: true,
        },
      });

      gsap.from(".about-stagger", {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-section",
          start: "top 82%",
          once: true,
        },
      });

      gsap.from(".why-header-left", {
        x: -28,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".why-section",
          start: "top 85%",
          once: true,
        },
      });

      gsap.from(".why-header-right", {
        x: 28,
        opacity: 0,
        duration: 0.7,
        delay: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".why-section",
          start: "top 85%",
          once: true,
        },
      });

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
      <section className="relative w-full overflow-hidden bg-[#091c3e]">
        <div className="relative flex flex-col lg:min-h-[580px] lg:flex-row lg:items-center">
          {/* Background / Machinery Image: stacked on mobile so text never overlaps machinery, full-bleed on desktop */}
          <div className="relative h-64 w-full sm:h-80 lg:absolute lg:inset-0 lg:h-full">
            <Image
              src="/images/Modern Blue Packaging Factory.png"
              alt="Viha Enterprises Industrial Packaging Machinery"
              fill
              className="object-cover object-right"
              priority
            />
            {/* Subtle left-side gradient on desktop for text contrast; keeps right-side machinery clear */}
            <div className="hidden lg:block lg:absolute lg:inset-0 lg:bg-gradient-to-r lg:from-[#091c3e]/95 lg:via-[#091c3e]/70 lg:to-transparent" />
          </div>

          {/* Left-side Content */}
          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-24">
            <div className="w-full lg:w-[45%]">
              <p className="hero-eyebrow text-xs font-bold uppercase tracking-[0.2em] text-[#159FD0]">
                INDUSTRIAL PACKAGING SOLUTIONS
              </p>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[3.25rem] lg:leading-[1.12]">
                <span className="hero-word inline-block">The</span>{" "}
                <span className="hero-word inline-block">Motion</span>{" "}
                <span className="hero-word inline-block">Behind</span>{" "}
                <span className="hero-word inline-block text-[#A6CE39]">
                  Modern
                </span>{" "}
                <span className="hero-word inline-block text-[#A6CE39]">
                  Packaging.
                </span>
              </h1>

              <p className="hero-desc mt-5 max-w-lg text-base leading-relaxed text-slate-200 sm:text-lg">
                Delivering reliable packaging machinery and solutions for modern
                industrial requirements.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/products"
                  className="hero-btn inline-flex items-center justify-center rounded-lg bg-[#A6CE39] px-6 py-3.5 text-sm font-bold text-[#091c3e] shadow-md transition hover:bg-[#b5db4b]"
                >
                  Explore Products →
                </Link>
                <Link
                  href="/contact"
                  className="hero-btn inline-flex items-center justify-center rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-xs transition hover:bg-white/20"
                >
                  Contact Us
                </Link>
              </div>

              <p className="hero-trust mt-6 text-xs font-medium tracking-wide text-slate-300/90 sm:text-sm">
                Quality <span className="mx-1.5 text-[#159FD0]">|</span>{" "}
                Reliability <span className="mx-1.5 text-[#159FD0]">|</span>{" "}
                Customer Commitment
              </p>
            </div>
          </div>
        </div>
        <div className="h-2 w-full bg-[#8CC63F]" />
      </section>

      {/* About Section */}
      <section className="about-section reveal-section mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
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
              <div className="reveal-card rounded-xl border border-slate-200/90 border-t-2 border-t-[#159FD0] bg-white p-4 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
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
              <div className="reveal-card rounded-xl border border-slate-200/90 border-t-2 border-t-[#154695] bg-white p-4 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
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
              <div className="reveal-card rounded-xl border border-slate-200/90 border-t-2 border-t-[#A6CE39] bg-white p-4 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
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

      {/* Why Choose Us */}
      <section className="why-section reveal-section bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="why-header-left">
              <h2 className="inline-flex items-center gap-2 rounded-full border border-[#159FD0]/30 bg-[#159FD0]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.15em] text-[#154695]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#A6CE39]" />
                Why Choose Us
              </h2>
              <p className="mt-3 text-3xl font-extrabold tracking-tight text-[#091c3e] sm:text-4xl">
                Built on Quality,{" "}
                <span className="text-[#154695]">Expertise &amp; Trust</span>
              </p>
            </div>

            <div className="why-header-right flex items-center gap-3 lg:justify-end">
              <span className="h-8 w-0.5 shrink-0 bg-[#159FD0]" />
              <p className="text-sm text-slate-600 sm:text-base">
                Engineered for industrial performance with responsive local support.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
      <section className="reveal-section mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <h2 className="inline-flex items-center gap-2 rounded-full border border-[#159FD0]/30 bg-[#159FD0]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.15em] text-[#154695]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#A6CE39]" />
              Product Catalog
            </h2>
            <p className="mt-3 text-3xl font-extrabold tracking-tight text-[#091c3e] sm:text-4xl">
              Packaging &amp;{" "}
              <span className="text-[#154695]">Strapping Machinery</span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="h-8 w-0.5 shrink-0 bg-[#159FD0]" />
            <p className="text-sm text-slate-600 sm:text-base">
              Built for speed, durability, and consistent industrial output.
            </p>
          </div>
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
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h2 className="inline-flex items-center gap-2 rounded-full border border-[#159FD0]/30 bg-[#159FD0]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.15em] text-[#154695]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#A6CE39]" />
                Our Clients
              </h2>
              <p className="mt-3 text-3xl font-extrabold tracking-tight text-[#091c3e] sm:text-4xl">
                Trusted by{" "}
                <span className="text-[#154695]">Leading Industries</span>
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="h-8 w-0.5 shrink-0 bg-[#159FD0]" />
              <p className="text-sm text-slate-600 sm:text-base">
                Partnering with top manufacturers across diverse industrial sectors.
              </p>
            </div>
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

      {/* FAQs Section */}
      <section className="reveal-section mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <h2 className="inline-flex items-center gap-2 rounded-full border border-[#159FD0]/30 bg-[#159FD0]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.15em] text-[#154695]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#A6CE39]" />
              FAQs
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

        <div className="mt-10 space-y-3">
          {HOME_FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.question}
                className="reveal-card overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs transition-colors hover:border-[#159FD0]/60"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                >
                  <span className="text-base font-bold text-[#091c3e]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#159FD0] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-slate-100 px-6 py-4 text-sm leading-relaxed text-slate-600">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="reveal-section mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 border-l-4 border-l-[#159FD0] bg-slate-50 px-6 py-8 shadow-xs sm:px-10 sm:py-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#159FD0]/30 bg-[#159FD0]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.15em] text-[#154695]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#A6CE39]" />
                Get In Touch
              </span>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#091c3e] sm:text-3xl">
                Ready to Upgrade Your{" "}
                <span className="text-[#154695]">Packaging Line?</span>
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                Talk to our team for tailored machinery recommendations and fast
                quotes.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-lg bg-[#154695] px-5 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-[#159FD0]"
              >
                Request a Quote →
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-[#091c3e] transition hover:border-[#159FD0] hover:text-[#154695]"
              >
                Explore Products
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
