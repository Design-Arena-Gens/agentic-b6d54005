import Image from "next/image";
import { Star } from "lucide-react";
import { trendingProducts } from "@/lib/data";

export function TrendingProducts() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 md:px-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900">
            Trending now on Trendora
          </h2>
          <p className="mt-2 text-sm text-zinc-500">
            Best-selling picks updated hourly based on customer orders and
            reseller success.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wide text-zinc-600">
          Updated 12 mins ago
        </div>
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {trendingProducts.map((product) => {
          const discount = Math.round(
            ((product.originalPrice - product.price) / product.originalPrice) *
              100,
          );
          return (
            <article
              key={product.id}
              className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-zinc-100 bg-white shadow-[0_16px_48px_rgba(244,114,182,0.12)] transition hover:-translate-y-1 hover:shadow-[0_24px_70px_rgba(236,72,153,0.25)]"
            >
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                />
                {product.badge ? (
                  <span className="absolute left-4 top-4 inline-flex items-center rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-pink-600 shadow">
                    {product.badge}
                  </span>
                ) : null}
                <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-pink-600 px-3 py-1 text-xs font-semibold text-white shadow">
                  -{discount}%
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-4 p-6">
                <div className="space-y-2">
                  <span className="text-xs font-medium uppercase tracking-wide text-pink-600">
                    {product.category}
                  </span>
                  <h3 className="text-lg font-semibold text-zinc-900">
                    {product.name}
                  </h3>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-zinc-900">
                      ₹{product.price}
                    </p>
                    <p className="text-xs text-zinc-500">
                      MRP ₹{product.originalPrice}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-pink-50 px-4 py-2 text-xs text-pink-600">
                    Avg margin ₹{Math.round(product.price * 0.2)}
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs text-zinc-500">
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 font-semibold text-emerald-600">
                    <Star className="h-3.5 w-3.5 fill-emerald-500 text-emerald-500" />
                    {product.rating}
                  </span>
                  <span>{product.orders.toLocaleString()}+ orders</span>
                </div>
                <button className="mt-auto inline-flex items-center justify-center rounded-full bg-gradient-to-r from-pink-600 to-rose-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-pink-200 transition hover:from-pink-700 hover:to-rose-700">
                  Add to collection
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

