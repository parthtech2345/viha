import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PP_STRAP_INFO, PRODUCTS } from "@/data/catalog";
import GsapRevealWrapper from "@/components/GsapRevealWrapper";

export function generateStaticParams() {
  return [...PRODUCTS.map((product) => ({ id: product.id })), { id: "pp-strap" }];
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  if (id === "pp-strap") {
    return (
      <GsapRevealWrapper className="overflow-x-clip bg-slate-50 pb-20">
        {/* Breadcrumb */}
        <div className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-3 text-xs font-semibold text-slate-500 sm:px-6 lg:px-8">
            <Link href="/products" className="hover:text-[#0095D9]">
              Products
            </Link>
            <span>/</span>
            <span className="truncate text-[#154695]">
              PP Strap / Strapping Tape
            </span>
          </div>
        </div>

        {/* Main Overview */}
        <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
          <div className="grid gap-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10 lg:grid-cols-2 lg:items-center">
            <div className="relative h-72 w-full overflow-hidden rounded-xl border border-slate-100 bg-slate-50 sm:h-96">
              <Image
                src="/images/products/pp-strap.jpg"
                alt="PP Strap / Strapping Tape"
                fill
                className="object-contain p-6"
                priority
              />
            </div>

            <div>
              <span className="inline-block rounded-md bg-sky-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0095D9]">
                Strapping Consumables
              </span>
              <h1 className="mt-3 text-2xl font-extrabold text-[#154695] sm:text-3xl">
                PP STRAP / STRAPPING TAPE
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {PP_STRAP_INFO.description}
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs">
                  <div className="font-bold text-[#154695]">Available Width</div>
                  <div className="mt-1 text-slate-600">
                    {PP_STRAP_INFO.availableWidths}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs">
                  <div className="font-bold text-[#154695]">Standard Colors</div>
                  <div className="mt-1 text-slate-600">
                    {PP_STRAP_INFO.standardColors}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs">
                  <div className="font-bold text-[#154695]">
                    Printing Facility
                  </div>
                  <div className="mt-1 text-slate-600">
                    {PP_STRAP_INFO.printingFacility}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs">
                  <div className="font-bold text-[#154695]">Customization</div>
                  <div className="mt-1 text-slate-600">
                    {PP_STRAP_INFO.customization}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-xl bg-[#154695] px-6 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-[#0095D9]"
                >
                  Request a Quote →
                </Link>
                <a
                  href="/VE_Catlogue_D1%20(1).pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-700 transition hover:border-[#0095D9] hover:text-[#0095D9]"
                >
                  Download Catalogue (PDF)
                </a>
              </div>
            </div>
          </div>

          {/* Full PP Strap Specification Table */}
          <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
            <h2 className="text-xl font-extrabold text-[#154695]">
              PP Strap Specifications
            </h2>
            <div className="mt-2 h-1 w-14 bg-[#8CC63F]" />

            <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-[#154695] text-white">
                  <tr>
                    <th className="px-4 py-3 font-bold">Item Code</th>
                    <th className="px-4 py-3 font-bold">
                      Width (+0.0/-0.5mm)
                    </th>
                    <th className="px-4 py-3 font-bold">
                      Thickness (+0.0/-0.4mm)
                    </th>
                    <th className="px-4 py-3 font-bold">
                      Avg. Weight / Roll (+/-50gms)
                    </th>
                    <th className="px-4 py-3 font-bold">
                      Avg. Length / Roll (+/-5% Mtrs)
                    </th>
                    <th className="px-4 py-3 font-bold">
                      Avg. Break Load (Kgs)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {PP_STRAP_INFO.rows.map((row, idx) => (
                    <tr
                      key={row.itemCode}
                      className={idx % 2 === 0 ? "bg-slate-50" : "bg-white"}
                    >
                      <td className="px-4 py-2.5 font-bold text-[#154695]">
                        {row.itemCode}
                      </td>
                      <td className="px-4 py-2.5 text-slate-700">{row.width}</td>
                      <td className="px-4 py-2.5 text-slate-700">
                        {row.thickness}
                      </td>
                      <td className="px-4 py-2.5 text-slate-700">
                        {row.avgWeight}
                      </td>
                      <td className="px-4 py-2.5 text-slate-700">
                        {row.avgLength}
                      </td>
                      <td className="px-4 py-2.5 font-semibold text-slate-900">
                        {row.avgBreakLoad}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </GsapRevealWrapper>
    );
  }

  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  const related = PRODUCTS.filter(
    (p) => p.categorySlug === product.categorySlug && p.id !== product.id
  ).slice(0, 3);

  return (
    <GsapRevealWrapper className="overflow-x-clip bg-slate-50 pb-20">
      {/* Breadcrumb */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-3 text-xs font-semibold text-slate-500 sm:px-6 lg:px-8">
          <Link href="/products" className="hover:text-[#0095D9]">
            Products
          </Link>
          <span>/</span>
          <Link
            href={`/products?category=${product.categorySlug}`}
            className="hover:text-[#0095D9]"
          >
            {product.category}
          </Link>
          <span>/</span>
          <span className="truncate text-[#154695]">{product.model}</span>
        </div>
      </div>

      {/* Main Product Overview */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10 lg:grid-cols-2 lg:items-center">
          {/* Product Image */}
          <div className="relative h-72 w-full overflow-hidden rounded-xl border border-slate-100 bg-slate-50 sm:h-96">
            <Image
              src={`/images/products/${product.id}.jpg`}
              alt={product.model}
              fill
              className="object-contain p-6"
              priority
            />
          </div>

          {/* Product Info */}
          <div>
            <span className="inline-block rounded-md bg-sky-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0095D9]">
              {product.category}
            </span>
            <h1 className="mt-3 text-2xl font-extrabold text-[#154695] sm:text-3xl">
              {product.model}
            </h1>
            {product.subtitle && (
              <p className="mt-1 text-sm font-semibold text-slate-500">
                {product.subtitle}
              </p>
            )}

            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {product.description}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-500">
              Engineered for continuous industrial operation, this model
              delivers consistent packaging quality, low maintenance, and
              dependable performance across demanding production lines.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl bg-[#154695] px-6 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-[#0095D9]"
              >
                Request a Quote →
              </Link>
              <a
                href="/VE_Catlogue_D1%20(1).pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-700 transition hover:border-[#0095D9] hover:text-[#0095D9]"
              >
                Download Catalogue (PDF)
              </a>
            </div>
          </div>
        </div>

        {/* Technical Specifications */}
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
          <h2 className="text-xl font-extrabold text-[#154695]">
            Technical Specifications
          </h2>
          <div className="mt-2 h-1 w-14 bg-[#8CC63F]" />

          <div className="mt-6 overflow-hidden rounded-xl border border-slate-200">
            <table className="w-full text-left text-sm">
              <tbody>
                {product.specs.map((spec, idx) => (
                  <tr
                    key={spec.label}
                    className={idx % 2 === 0 ? "bg-slate-50" : "bg-white"}
                  >
                    <th className="w-2/5 px-4 py-3 font-semibold text-slate-700">
                      {spec.label}
                    </th>
                    <td className="px-4 py-3 text-slate-600">{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {product.secondarySpecs && product.secondarySpecs.length > 0 && (
            <div className="mt-8">
              <h3 className="text-lg font-extrabold text-[#154695]">
                {product.secondarySpecsTitle || "Additional Specifications"}
              </h3>
              <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
                <table className="w-full text-left text-sm">
                  <tbody>
                    {product.secondarySpecs.map((spec, idx) => (
                      <tr
                        key={spec.label}
                        className={idx % 2 === 0 ? "bg-slate-50" : "bg-white"}
                      >
                        <th className="w-2/5 px-4 py-3 font-semibold text-slate-700">
                          {spec.label}
                        </th>
                        <td className="px-4 py-3 text-slate-600">
                          {spec.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-12">
            <h2 className="text-xl font-extrabold text-[#154695]">
              Related {product.category} Models
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/products/${item.id}`}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:-translate-y-1 hover:border-[#0095D9] hover:shadow-md"
                >
                  <div className="relative h-44 w-full rounded-xl bg-slate-50">
                    <Image
                      src={`/images/products/${item.id}.jpg`}
                      alt={item.model}
                      fill
                      className="object-contain p-3 transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-4 text-sm font-bold text-[#154695] group-hover:text-[#0095D9]">
                    {item.model}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-500">
                    {item.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </GsapRevealWrapper>
  );
}
