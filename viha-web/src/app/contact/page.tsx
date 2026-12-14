"use client";

import { Suspense, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { COMPANY_INFO } from "@/data/catalog";
import VihaLogoMark from "@/components/VihaLogoMark";

function ContactForm() {
  const searchParams = useSearchParams();
  const initialProduct = searchParams.get("product") || "";
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [product, setProduct] = useState(initialProduct);
  const [message, setMessage] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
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

          <div>
            <label className="block text-xs font-bold text-slate-700">
              Product / Machine of Interest
            </label>
            <input
              type="text"
              value={product}
              onChange={(e) => setProduct(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0095D9] focus:outline-none"
              placeholder="e.g., VE-90, PW 0860AC, PP Strap"
            />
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
  return (
    <div className="bg-slate-50 pb-20">
      {/* Header Banner */}
      <section className="relative flex min-h-[280px] items-center overflow-hidden bg-[#154695] py-16 text-white sm:min-h-[340px]">
        <Image
          src="/images/contact-banner.jpg"
          alt="Contact Viha Enterprises"
          fill
          className="object-cover object-right"
          priority
        />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-extrabold sm:text-5xl">Contact Us</h1>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-5 lg:items-stretch">
          {/* Contact Details */}
          <div className="lg:col-span-2">
            <div className="flex h-full flex-col gap-6 rounded-2xl bg-[#154695] p-6 text-white shadow-md sm:p-8">
              <div className="inline-flex w-fit items-center rounded-xl bg-white px-5 py-3 shadow-xs">
                <VihaLogoMark className="h-14 w-auto" />
              </div>
              <h2 className="text-lg font-extrabold text-[#8CC63F]">
                {COMPANY_INFO.name}
              </h2>
              <div className="mt-6 space-y-5 text-sm text-sky-100">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-sky-300">
                    Phone
                  </div>
                  <div className="mt-1 space-y-1 font-semibold text-white">
                    {COMPANY_INFO.phones.map((ph) => (
                      <div key={ph}>
                        <a href={`tel:${ph.replace(/\s+/g, "")}`} className="hover:underline">
                          {ph}
                        </a>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-sky-300">
                    Email
                  </div>
                  <div className="mt-1 font-semibold text-white">
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="hover:underline"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-sky-300">
                    Website
                  </div>
                  <div className="mt-1 font-semibold text-white">
                    {COMPANY_INFO.website}
                  </div>
                </div>

                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-sky-300">
                    Address
                  </div>
                  <div className="mt-1 leading-relaxed text-white">
                    {COMPANY_INFO.address}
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
          <div className="border-b border-slate-100 px-6 py-5 sm:px-8">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0095D9]">
              Visit Our Facility
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-[#154695]">
              Find Us on Google Maps
            </h2>
            <p className="mt-1 text-sm text-slate-600">{COMPANY_INFO.address}</p>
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
        <section className="mx-auto mt-14 max-w-4xl">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0095D9]">
              Quick Answers
            </p>
            <h2 className="mt-1 text-3xl font-extrabold text-[#154695]">
              Frequently Asked Questions
            </h2>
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
