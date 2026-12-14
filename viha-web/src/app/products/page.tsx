"use client";

import { Suspense, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { PRODUCTS, PRODUCT_CATEGORIES } from "@/data/catalog";

function ProductsContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState("");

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
    <div className="bg-slate-50 pb-20">
      {/* Header Banner */}
      <section className="relative flex min-h-[280px] items-center overflow-hidden bg-[#154695] py-16 text-white sm:min-h-[340px]">
        <Image
          src="/images/products-banner.jpg"
          alt="Viha Enterprises Industrial Packaging Machinery"
          fill
          className="object-cover object-right"
          priority
        />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-extrabold sm:text-5xl">Our Products</h1>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        {/* Filter & Search */}
        <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {PRODUCT_CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setActiveCategory(cat.slug)}
                className={`rounded-lg px-3.5 py-2 text-xs font-bold transition ${
                  activeCategory === cat.slug
                    ? "bg-[#154695] text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-sky-50 hover:text-[#0095D9]"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search model or machine..."
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-800 focus:border-[#0095D9] focus:outline-none lg:w-64"
          />
        </div>

        {/* Product Cards */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#0095D9] hover:shadow-md"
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
