import Image from "next/image";
import Link from "next/link";
import { COMPANY_INFO } from "@/data/catalog";

export default function Footer() {
  return (
    <footer className="border-t-4 border-[#8CC63F] bg-[#154695] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="inline-block rounded-xl bg-white p-3">
              <Image
                src="/images/logo.png"
                alt="Viha Enterprises"
                width={150}
                height={48}
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-sky-100">
              {COMPANY_INFO.heroDescription}
            </p>
          </div>

          {/* Quick Links */}
          <div>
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

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#8CC63F]">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-sky-100">
              <li>
                <span className="font-semibold text-white">Phone:</span>{" "}
                {COMPANY_INFO.phones.join(" | ")}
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
                <span className="font-semibold text-white">Website:</span>{" "}
                {COMPANY_INFO.website}
              </li>
              <li>
                <span className="font-semibold text-white">Address:</span>{" "}
                {COMPANY_INFO.address}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/15 pt-6 text-center text-xs text-sky-200">
          © 2026 {COMPANY_INFO.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
