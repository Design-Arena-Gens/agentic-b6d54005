import Image from "next/image";
import { categories } from "@/lib/data";

export function CategoryGrid() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 md:px-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900">
            Shop by category
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-zinc-500">
            Discover collections curated for every festival, mood, and moment.
          </p>
        </div>
        <button className="inline-flex items-center gap-2 self-start rounded-full border border-pink-200 bg-white px-4 py-2 text-sm font-semibold text-pink-600 shadow-sm transition hover:border-pink-400 hover:text-pink-700">
          View all 900+ categories
        </button>
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <div
            key={category.name}
            className="group relative overflow-hidden rounded-[28px] border border-zinc-100 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.06)] transition hover:-translate-y-1 hover:shadow-[0_24px_80px_rgba(244,114,182,0.25)]"
          >
            <div
              className={`absolute inset-0 bg-gradient-to-br opacity-0 transition group-hover:opacity-60 ${category.accent}`}
            />
            <div className="relative flex flex-col gap-6 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-zinc-900">
                    {category.name}
                  </h3>
                  <p className="text-sm text-zinc-600">{category.subtitle}</p>
                </div>
                <span className="rounded-full border border-white/70 bg-white/90 px-3 py-1 text-xs font-semibold text-pink-500 shadow group-hover:bg-white">
                  Trending
                </span>
              </div>
              <div className="relative h-40 w-full overflow-hidden rounded-3xl">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

