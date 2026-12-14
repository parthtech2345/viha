import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_POSTS } from "@/data/catalog";

const BLOG_IMAGES = [
  "/images/products/ve-90.jpg",
  "/images/products/pp-strap.jpg",
  "/images/products/combo-machine.jpg",
];

export function generateStaticParams() {
  return BLOG_POSTS.slice(0, 3).map((post) => ({ slug: post.slug }));
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const posts = BLOG_POSTS.slice(0, 3);
  const idx = posts.findIndex((p) => p.slug === slug);

  if (idx === -1) {
    notFound();
  }

  const post = posts[idx];
  const imageSrc = BLOG_IMAGES[idx % BLOG_IMAGES.length];

  return (
    <div className="bg-slate-50 pb-20">
      {/* Breadcrumb */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-4xl items-center gap-2 px-4 py-3 text-xs font-semibold text-slate-500 sm:px-6 lg:px-8">
          <Link href="/blogs" className="hover:text-[#0095D9]">
            Blogs
          </Link>
          <span>/</span>
          <span className="truncate text-[#154695]">{post.title}</span>
        </div>
      </div>

      {/* Article */}
      <article className="mx-auto max-w-4xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
          <div className="relative h-72 w-full bg-slate-50 sm:h-96">
            <Image
              src={imageSrc}
              alt={post.title}
              fill
              className="object-contain p-6"
              priority
            />
          </div>

          <div className="p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
              <span className="rounded-md bg-sky-50 px-2.5 py-1 text-[#0095D9]">
                {post.category}
              </span>
              <span className="text-slate-500">{post.date}</span>
              <span className="text-slate-400">• {post.readTime}</span>
            </div>

            <h1 className="mt-4 text-2xl font-extrabold text-[#154695] sm:text-3xl">
              {post.title}
            </h1>

            <p className="mt-4 text-base font-medium leading-relaxed text-slate-600">
              {post.excerpt}
            </p>

            <div className="mt-6 space-y-4 border-t border-slate-100 pt-6 text-base leading-relaxed text-slate-700">
              {post.content.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
              <Link
                href="/blogs"
                className="text-sm font-bold text-[#0095D9] hover:text-[#154695]"
              >
                ← Back to all blogs
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl bg-[#154695] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#0095D9]"
              >
                Request a Quote →
              </Link>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
