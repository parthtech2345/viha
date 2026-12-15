"use client";

import { Suspense, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ChevronDown, Search, X } from "lucide-react";
import { PRODUCTS, PRODUCT_CATEGORIES } from "@/data/catalog";

gsap.registerPlugin(ScrollTrigger);

const PRODUCT_FAQS = [
  {
    question: "How do I choose between semi-automatic and fully automatic strapping machines?",
    answer:
      "Semi-automatic machines are ideal for moderate daily volumes and varied carton sizes, while fully automatic arch strapping machines are built for high-speed, continuous conveyorized packaging lines.",
  },
  {
    question: "What strap widths and thicknesses do your machines support?",
    answer:
      "Our strapping machines and tools support standard PP and PET straps ranging from 6 mm to 19 mm, depending on the model and load-securing requirement.",
  },
  {
    question: "Do you supply spare parts and consumables for all listed models?",
    answer:
      "Yes. We stock genuine spare parts, heating elements, tension rollers, and PP strapping rolls for all machinery models we supply.",
  },
  {
    question: "Can we request a live demo or technical specification sheet?",
    answer:
      "Yes. Click on any product card to view its specifications, or reach out via our Contact Us page to schedule a demo or request a custom quote.",
  },
];

function ProductsContent() {
  const containerRef = useRef<HTMLDivElement>(null);
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useGSAP(
    () => {
      gsap.from(".products-hero-title", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        ease: "power3.out",
      });

      gsap.utils.toArray<HTMLElement>(".reveal-header").forEach((el) => {
        gsap.from(el, {
          y: 24,
          opacity: 0,
          duration: 0.65,
          ease: "power3.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        });
      });

      gsap.from(".product-grid-card", {
        y: 24,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: "power2.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: ".products-grid",
          start: "top 85%",
          once: true,
        },
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());
    },
    { scope: containerRef }
  );

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((item) => {
      const matchesCat =
        activeCategory === "all" || item.categorySlug === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.model.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const showPPStrap =
    (activeCategory === "all" || activeCategory === "pp-strap") &&
    (!searchQuery.trim() ||
      "pp strap strapping tape".includes(searchQuery.trim().toLowerCase()));

  return (
    <div ref={containerRef} className="overflow-x-clip bg-slate-50 pb-20">
      {/* Header Banner */}
      <section className="relative flex min-h-[280px] items-center overflow-hidden bg-[#154695] py-16 text-white sm:min-h-[340px]">
        <Image
          src="/images/Modern Industrial Packaging Line.png"
          alt="Viha Enterprises Modern Industrial Packaging Line"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#091c3e]/85 via-[#091c3e]/50 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="products-hero-title text-3xl font-extrabold sm:text-5xl">
            Our Products
          </h1>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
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
              Browse our complete range of industrial packaging machines and
              consumables.
            </p>
          </div>
        </div>

        {/* Filter & Search */}
        <div className="flex flex-col gap-4 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm sm:p-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {PRODUCT_CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setActiveCategory(cat.slug)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition-all duration-200 ${
                  activeCategory === cat.slug
                    ? "bg-[#091c3e] text-white shadow-xs"
                    : "bg-slate-100 text-slate-600 hover:bg-[#159FD0]/10 hover:text-[#154695]"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search model or machine..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-9 text-sm text-[#091c3e] placeholder:text-slate-400 transition focus:border-[#159FD0] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#159FD0]/20"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-slate-400 transition hover:bg-slate-200 hover:text-slate-700"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Product Cards */}
        <div className="products-grid mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="product-grid-card group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#0095D9] hover:shadow-md"
            >
              <div className="relative h-56 w-full bg-slate-50">
                <Image
                  src={`/images/products/${product.id}.jpg`}
                  alt={product.model}
                  fill
                  className="object-contain p-4 transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="border-t border-slate-100 p-5 text-center">
                <h2 className="text-base font-bold text-[#154695] group-hover:text-[#0095D9]">
                  {product.model}
                </h2>
              </div>
            </Link>
          ))}

          {showPPStrap && (
            <Link
              href="/products/pp-strap"
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#0095D9] hover:shadow-md"
            >
              <div className="relative h-56 w-full bg-slate-50">
                <Image
                  src="/images/products/pp-strap.jpg"
                  alt="PP Strap / Strapping Tape"
                  fill
                  className="object-contain p-4 transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="border-t border-slate-100 p-5 text-center">
                <h2 className="text-base font-bold text-[#154695] group-hover:text-[#0095D9]">
                  PP STRAP / STRAPPING TAPE
                </h2>
              </div>
            </Link>
          )}
        </div>

        {/* FAQs Section */}
        <section className="mt-20">
          <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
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
                Quick answers on machine selection, strap compatibility, and
                support.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {PRODUCT_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs transition-colors hover:border-[#159FD0]/60"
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
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-slate-500">
          Loading products...
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}
