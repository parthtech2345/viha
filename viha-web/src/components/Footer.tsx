import Image from "next/image";
import Link from "next/link";
import { COMPANY_INFO, PRODUCT_CATEGORIES } from "@/data/catalog";

const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    href: "#",
    svg: (
      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "#",
    svg: (
      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "#",
    svg: (
      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "#",
    svg: (
      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M10 15l5.19-3L10 9v6m11.56-7.83c.13.47.22 1.1.28 1.9.07.8.1 1.49.1 2.09L22 12c0 2.19-.16 3.8-.44 4.83-.25.9-.83 1.48-1.73 1.73-.47.13-1.33.22-2.65.28-1.3.07-2.49.1-3.59.1L12 19c-4.19 0-6.8-.16-7.83-.44-.9-.25-1.48-.83-1.73-1.73-.13-.47-.22-1.1-.28-1.9-.07-.8-.1-1.49-.1-2.09L2 12c0-2.19.16-3.8.44-4.83.25-.9.83-1.48 1.73-1.73.47-.13 1.33-.22 2.65-.28 1.3-.07 2.49-.1 3.59-.1L12 5c4.19 0 6.8.16 7.83.44.9.25 1.48.83 1.73 1.73z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="border-t-4 border-[#8CC63F] bg-[#263F52] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="inline-flex items-center">
              <Image
                src="/images/Asset 1 (1).svg"
                alt="Viha Enterprises"
                width={240}
                height={72}
                className="h-16 w-auto object-contain sm:h-20"
              />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-sky-100">
              {COMPANY_INFO.heroDescription}
            </p>
            <div className="mt-5 flex items-center gap-3">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-sky-100 transition hover:border-[#A6CE39] hover:bg-[#A6CE39] hover:text-[#091c3e]"
                >
                  {item.svg}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:justify-self-center">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#8CC63F]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-sky-100">
              <li>
                <Link href="/" className="hover:text-white hover:underline">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white hover:underline">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-white hover:underline">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/blogs" className="hover:text-white hover:underline">
                  Blogs
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white hover:underline">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#8CC63F]">
              Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-sky-100">
              {PRODUCT_CATEGORIES.filter((cat) => cat.slug !== "all")
                .slice(0, 5)
                .map((cat) => (
                  <li key={cat.slug}>
                    <Link
                      href={`/products?category=${cat.slug}`}
                      className="hover:text-white hover:underline"
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#8CC63F]">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-sky-100">
              <li>
                <span className="font-semibold text-white">Phone:</span>{" "}
                <a
                  href={`tel:${COMPANY_INFO.phones[0].replace(/\s+/g, "")}`}
                  className="hover:text-white hover:underline"
                >
                  {COMPANY_INFO.phones[0]}
                </a>
              </li>
              <li>
                <span className="font-semibold text-white">Email:</span>{" "}
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-white hover:underline"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li>
                <span className="font-semibold text-white">Location:</span>{" "}
                GIDC, Vapi, Gujarat
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/15 pt-6 text-center text-xs text-sky-200 sm:flex-row">
          <span>
            © 2026 {COMPANY_INFO.name}. All rights reserved.
          </span>
          <span>
            Designed and developed by{" "}
            <a
              href="https://rndtechnosoft.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white transition hover:text-[#A6CE39] hover:underline"
            >
              Rnd Technosoft
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
