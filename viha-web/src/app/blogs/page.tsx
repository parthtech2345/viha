import Image from "next/image";
import Link from "next/link";
import { BLOG_POSTS } from "@/data/catalog";

export const metadata = {
  title: "Blogs | Viha Enterprises",
  description:
    "Industrial packaging insights, strapping machine guides, and PP/PET packaging best practices from Viha Enterprises.",
};

const BLOG_IMAGES = [
  "/images/products/ve-90.jpg",
  "/images/products/pp-strap.jpg",
  "/images/products/combo-machine.jpg",
];

export default function BlogsPage() {
  const posts = BLOG_POSTS.slice(0, 3);

  return (
    <div className="bg-slate-50 pb-20">
      {/* Header Banner */}
      <section className="relative flex min-h-[280px] items-center overflow-hidden bg-[#154695] py-16 text-white sm:min-h-[340px]">
        <Image
          src="/images/blogs-banner.jpg"
          alt="Viha Enterprises Packaging Blogs"
          fill
          className="object-cover object-right"
          priority
        />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-extrabold sm:text-5xl">Our Blogs</h1>
        </div>
      </section>

      {/* Blog Grid - 3 Cards (Image + Title only) */}
      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, idx) => (
            <Link
              key={post.slug}
              href={`/blogs/${post.slug}`}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#0095D9] hover:shadow-md"
            >
              <div className="relative h-56 w-full bg-slate-50">
                <Image
                  src={BLOG_IMAGES[idx % BLOG_IMAGES.length]}
                  alt={post.title}
                  fill
                  className="object-contain p-4 transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="border-t border-slate-100 p-5">
                <h2 className="text-base font-bold text-[#154695] group-hover:text-[#0095D9]">
                  {post.title}
                </h2>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* FAQs */}
      <section className="mx-auto mt-16 max-w-4xl px-4 sm:px-6 lg:px-8">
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
              q: "How do I choose between a semi-automatic and fully automatic strapping machine?",
              a: "Semi-automatic machines like the VE-90 or VE-306 are ideal for medium-volume operations with operator-assisted carton feeding, while fully automatic models like the PW 0860AC or VE-2860AC integrate into high-speed conveyor lines.",
            },
            {
              q: "What is the difference between PP and PET strapping?",
              a: "PP (Polypropylene) strap is lightweight, cost-effective, and great for standard cartons and light-to-medium loads. PET (Polyester) strap offers higher tensile strength for heavy-duty palletizing and industrial loads.",
            },
            {
              q: "When should I use a battery-powered or pneumatic strapping tool?",
              a: "Portable battery tools (like V-2 or JDC/13-16) and pneumatic tools (like HD-AQD-19) are best for oversized packages, pallets, or bundles that cannot be placed on a tabletop strapping machine.",
            },
            {
              q: "What film is recommended for L-sealers and shrink tunnels?",
              a: "POF (Polyolefin) and PVC shrink films are commonly used with our BS-9525 shrink tunnels and automatic L-sealers for clean, tight, tamper-evident packaging.",
            },
            {
              q: "Can I get custom-printed PP strapping rolls?",
              a: "Yes, we offer custom widths (6mm to 18mm), thicknesses, colors, and custom logo/text printing on PP strapping rolls.",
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
  );
}
