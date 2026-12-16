"use client";

import { Suspense, useRef, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ChevronDown, Globe, Mail, MapPin, Phone } from "lucide-react";
import { COMPANY_INFO, PRODUCT_CATEGORIES, PRODUCTS } from "@/data/catalog";

gsap.registerPlugin(ScrollTrigger);

function ContactForm() {
  const searchParams = useSearchParams();
  const initialProduct = searchParams.get("product") || "";
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [product, setProduct] = useState(initialProduct);
  const [category, setCategory] = useState(() => {
    if (!initialProduct) return "";
    const matched = PRODUCTS.find(
      (p) => p.model.toLowerCase() === initialProduct.toLowerCase()
    );
    return matched ? matched.categorySlug : "";
  });
  const [message, setMessage] = useState("");

  const categories = PRODUCT_CATEGORIES.filter((c) => c.slug !== "all");
  const filteredProducts = category
    ? PRODUCTS.filter((p) => p.categorySlug === category)
    : PRODUCTS;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, company, phone, email, product, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to send inquiry.");
        return;
      }
      setSubmitted(true);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      id="contact-form"
      className="scroll-mt-24 flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <h2 className="text-xl font-extrabold text-[#154695]">
        Send an Inquiry
      </h2>
      <p className="mt-1 text-sm text-slate-600">
        Tell us about your packaging requirements and our team will respond
        promptly.
      </p>

      {submitted ? (
        <div className="mt-6 rounded-xl border border-[#8CC63F] bg-lime-50 p-6 text-sm text-slate-800">
          <p className="font-bold text-[#154695]">
            Thank you for contacting Viha Enterprises!
          </p>
          <p className="mt-1">
            We have received your inquiry{product ? ` for ${product}` : ""}. Our
            team will reach out to you shortly, or you can call us directly at{" "}
            <span className="font-semibold">{COMPANY_INFO.phones[0]}</span>.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="mt-4 rounded-lg bg-[#0095D9] px-4 py-2 text-xs font-bold text-white hover:bg-[#154695]"
          >
            Send Another Inquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold text-slate-700">
                Your Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0095D9] focus:outline-none"
                placeholder="Full name"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700">
                Company Name
              </label>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0095D9] focus:outline-none"
                placeholder="Company"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold text-slate-700">
                Phone Number *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0095D9] focus:outline-none"
                placeholder="+91 ..."
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0095D9] focus:outline-none"
                placeholder="you@company.com"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold text-slate-700">
                Product Category
              </label>
              <div className="relative mt-1">
                <select
                  value={category}
                  onChange={(e) => {
                    const nextCat = e.target.value;
                    setCategory(nextCat);
                    setProduct(nextCat === "pp-strap" ? "PP Strap / Strapping Tape" : "");
                  }}
                  className="w-full appearance-none rounded-lg border border-slate-300 bg-white py-2.5 pl-3.5 pr-9 text-sm text-slate-700 transition focus:border-[#0095D9] focus:outline-none"
                >
                  <option value="">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat.slug} value={cat.slug}>
                      {cat.name}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700">
                Product / Machine of Interest
              </label>
              <div className="relative mt-1">
                <select
                  value={product}
                  onChange={(e) => setProduct(e.target.value)}
                  className="w-full appearance-none rounded-lg border border-slate-300 bg-white py-2.5 pl-3.5 pr-9 text-sm text-slate-700 transition focus:border-[#0095D9] focus:outline-none"
                >
                  <option value="">Select a product...</option>
                  {category === "pp-strap" && (
                    <option value="PP Strap / Strapping Tape">
                      PP Strap / Strapping Tape
                    </option>
                  )}
                  {filteredProducts.map((item) => (
                    <option key={item.id} value={item.model}>
                      {item.model}
                    </option>
                  ))}
                  <option value="Other / Custom Requirement">
                    Other / Custom Requirement
                  </option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700">
              Message / Requirements *
            </label>
            <textarea
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0095D9] focus:outline-none"
              placeholder="Share carton dimensions, daily volume, or strap specifications..."
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-[#0095D9] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#154695] sm:w-auto"
          >
            Submit Inquiry
          </button>
        </form>
      )}
    </div>
  );
}

export default function ContactPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(".contact-hero-title", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        ease: "power3.out",
      });

      gsap.from(".contact-grid > div", {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: ".contact-grid",
          start: "top 88%",
          once: true,
        },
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

      requestAnimationFrame(() => ScrollTrigger.refresh());
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="overflow-x-clip bg-slate-50 pb-20">
      {/* Header Banner */}
      <section className="relative flex min-h-[280px] items-center overflow-hidden bg-[#154695] py-14 text-white sm:min-h-[340px]">
        <Image
          src="/images/Smart Factory Teamwork Banner.png"
          alt="Contact Viha Enterprises"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#091c3e]/85 via-[#091c3e]/50 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="contact-hero-title text-3xl font-extrabold sm:text-5xl">
            Contact Us
          </h1>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <h2 className="inline-flex items-center gap-2 rounded-full border border-[#159FD0]/30 bg-[#159FD0]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.15em] text-[#154695]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#A6CE39]" />
              Get In Touch
            </h2>
            <p className="mt-3 text-3xl font-extrabold tracking-tight text-[#091c3e] sm:text-4xl">
              Contact <span className="text-[#154695]">Our Team</span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="h-8 w-0.5 shrink-0 bg-[#159FD0]" />
            <p className="text-sm text-slate-600 sm:text-base">
              Reach out for machinery quotes, specifications, or service support.
            </p>
          </div>
        </div>

        <div className="contact-grid grid gap-8 lg:grid-cols-5 lg:items-stretch">
          {/* Contact Details */}
          <div className="lg:col-span-2">
            <div className="flex h-full flex-col gap-6 rounded-2xl bg-[#263F52] p-6 text-white shadow-md sm:p-8">
              <div className="flex w-full items-center justify-center">
                <Image
                  src="/images/Asset 1 (1).svg"
                  alt="Viha Enterprises"
                  width={280}
                  height={84}
                  className="h-20 w-auto object-contain sm:h-24"
                />
              </div>
              <div className="mt-2 flex flex-1 flex-col justify-between gap-3 text-sm text-sky-100">
                <div className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-white/5 p-3.5 transition hover:border-[#159FD0]/50 hover:bg-white/10">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#A6CE39]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-sky-300">
                      Phone
                    </div>
                    <div className="mt-1 space-y-0.5 font-semibold text-white">
                      {COMPANY_INFO.phones.map((ph) => (
                        <div key={ph}>
                          <a
                            href={`tel:${ph.replace(/\s+/g, "")}`}
                            className="hover:text-[#A6CE39] hover:underline"
                          >
                            {ph}
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-white/5 p-3.5 transition hover:border-[#159FD0]/50 hover:bg-white/10">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#A6CE39]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-sky-300">
                      Email
                    </div>
                    <div className="mt-1 font-semibold text-white">
                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="hover:text-[#A6CE39] hover:underline"
                      >
                        {COMPANY_INFO.email}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-white/5 p-3.5 transition hover:border-[#159FD0]/50 hover:bg-white/10">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#A6CE39]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-sky-300">
                      Address
                    </div>
                    <div className="mt-1 leading-relaxed text-white">
                      {COMPANY_INFO.address}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <Suspense
              fallback={
                <div className="rounded-2xl border border-slate-200 bg-white p-8 text-sm text-slate-500">
                  Loading form...
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </div>
        </div>

        {/* Google Map Section */}
        <section className="mt-12 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
          <div className="flex flex-col justify-between gap-6 border-b border-slate-100 px-6 py-6 sm:px-8 lg:flex-row lg:items-end">
            <div>
              <h2 className="inline-flex items-center gap-2 rounded-full border border-[#159FD0]/30 bg-[#159FD0]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.15em] text-[#154695]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#A6CE39]" />
                Visit Our Facility
              </h2>
              <p className="mt-3 text-2xl font-extrabold tracking-tight text-[#091c3e] sm:text-3xl">
                Find Us on{" "}
                <span className="text-[#154695]">Google Maps</span>
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="h-8 w-0.5 shrink-0 bg-[#159FD0]" />
              <p className="text-sm text-slate-600">{COMPANY_INFO.address}</p>
            </div>
          </div>
          <div className="h-[360px] w-full sm:h-[420px]">
            <iframe
              title="Viha Enterprises Location Map"
              src="https://maps.google.com/maps?q=Infinity+Industrial+Park+GIDC+Vapi+Gujarat+396195&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </section>

        {/* FAQs Section */}
        <section className="mx-auto mt-16 max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h2 className="inline-flex items-center gap-2 rounded-full border border-[#159FD0]/30 bg-[#159FD0]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.15em] text-[#154695]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#A6CE39]" />
                Quick Answers
              </h2>
              <p className="mt-3 text-3xl font-extrabold tracking-tight text-[#091c3e] sm:text-4xl">
                Frequently Asked{" "}
                <span className="text-[#154695]">Questions</span>
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="h-8 w-0.5 shrink-0 bg-[#159FD0]" />
              <p className="text-sm text-slate-600 sm:text-base">
                Quick answers on quotes, facility visits, and delivery support.
              </p>
            </div>
          </div>

          <div className="mt-8 space-y-4">
            {[
              {
                q: "How quickly will I receive a quote after submitting an inquiry?",
                a: "Our sales and engineering team typically responds within 24 business hours with pricing, specifications, and delivery timelines.",
              },
              {
                q: "Can I visit your Vapi facility for a machine demonstration?",
                a: "Yes, you are welcome to visit our facility at Gala No. B-19, Infinity Industrial Park, GIDC, Vapi. Please call ahead to schedule a convenient time.",
              },
              {
                q: "Do you provide pan-India delivery and installation support?",
                a: "Yes, we supply industrial packaging machinery and PP/PET strapping consumables across India, backed by technical guidance for setup and operation.",
              },
              {
                q: "What details should I share when requesting a machine quote?",
                a: "Sharing your carton/package dimensions, daily strapping volume, and preferred strap width (e.g., 9mm, 12mm, 15mm, or 19mm) helps us recommend the ideal model.",
              },
              {
                q: "Are spare parts and maintenance support available?",
                a: "Yes, we stock essential spare parts and provide ongoing maintenance support to keep your packaging lines running smoothly.",
              },
            ].map((faq) => (
              <details
                key={faq.q}
                className="group rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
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
        </section>
      </div>
    </div>
  );
}
