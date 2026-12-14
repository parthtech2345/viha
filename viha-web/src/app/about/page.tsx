import Image from "next/image";
import { ABOUT_CONTENT, CLIENTELE, COMPANY_INFO, WHY_CHOOSE_US } from "@/data/catalog";

export const metadata = {
  title: "About Us | Viha Enterprises",
  description:
    "Established in 2015, Viha Enterprises is a Vapi-based supplier of industrial packaging machinery, materials, and solutions.",
};

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="relative flex min-h-[300px] items-center overflow-hidden bg-[#154695] py-20 text-white sm:min-h-[380px] sm:py-24 lg:min-h-[440px]">
        <Image
          src="/images/about-banner.jpg"
          alt="Viha Enterprises Industrial Packaging Facility"
          fill
          className="object-cover object-right"
          priority
        />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-extrabold sm:text-5xl">About Us</h1>
        </div>
      </section>

      {/* About Section (from Home Page) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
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
                <div className="text-2xl font-black text-[#0095D9] sm:text-3xl">
                  12+
                </div>
                <div className="mt-1 text-xs font-bold text-[#154695]">
                  Years Experience
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center shadow-xs">
                <div className="text-2xl font-black text-[#0095D9] sm:text-3xl">
                  19+
                </div>
                <div className="mt-1 text-xs font-bold text-[#154695]">
                  Trusted Clients
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center shadow-xs">
                <div className="text-2xl font-black text-[#8CC63F] sm:text-3xl">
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

      {/* Vision & Mission */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#0095D9]">
            Our Direction
          </h2>
          <p className="mt-2 text-3xl font-extrabold text-[#154695]">
            Vision &amp; Mission
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs">
            <h2 className="text-xl font-extrabold text-slate-900">OUR VISION</h2>
            <div className="mt-2 h-1 w-14 bg-[#8CC63F]" />
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-slate-600">
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#8CC63F]" />
                <span>
                  To be a preferred partner in industrial packaging.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#8CC63F]" />
                <span>
                  Recognized for quality, reliability, and innovative solutions.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#8CC63F]" />
                <span>
                  Contributing to the growth and efficiency of industries.
                </span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs">
            <h2 className="text-xl font-extrabold text-slate-900">OUR MISSION</h2>
            <div className="mt-2 h-1 w-14 bg-[#8CC63F]" />
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-slate-600">
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#8CC63F]" />
                <span>
                  Deliver dependable and cost-effective packaging solutions
                  through technical expertise.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#8CC63F]" />
                <span>
                  Ensure consistent quality, timely service, and transparent
                  business practices.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#8CC63F]" />
                <span>
                  Build lasting, long-term customer relationships.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Quality Assurance */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0095D9]">
            Our Commitment
          </p>
          <h2 className="mt-1 text-2xl font-extrabold text-[#154695]">
            Quality Assurance
          </h2>
          <div className="mt-2 h-1 w-14 bg-[#8CC63F]" />
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            {ABOUT_CONTENT.qualityAssurance}
          </p>
        </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
            ].map((qa) => (
              <div
                key={qa.title}
                className="rounded-xl border border-[#8CC63F]/40 bg-[#8CC63F]/10 p-5"
              >
                <div className="h-1.5 w-10 rounded-full bg-[#8CC63F]" />
                <h3 className="mt-3 text-sm font-bold text-[#154695]">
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
      <section className="bg-slate-50 py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0095D9]">
              Got Questions?
            </p>
            <h2 className="mt-1 text-3xl font-extrabold text-[#154695]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-8 space-y-4">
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
        </div>
      </section>
    </div>
  );
}
