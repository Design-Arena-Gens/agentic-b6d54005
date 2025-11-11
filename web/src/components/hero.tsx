import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { appPerks, primaryCtaButtons } from "@/lib/data";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-rose-50 via-purple-50 to-sky-50">
      <div className="absolute inset-0 -z-10">
        <div className="absolute -left-24 top-16 h-64 w-64 rounded-full bg-pink-200/50 blur-3xl" />
        <div className="absolute right-0 top-24 h-64 w-64 rounded-full bg-fuchsia-200/40 blur-3xl" />
      </div>
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 py-16 md:grid-cols-[1.1fr,0.9fr] md:px-6 lg:py-20">
        <div className="space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/60 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-pink-600 shadow-sm ring-1 ring-inset ring-white/40">
            Trusted by 7 Crore+ resellers & shoppers
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 sm:text-5xl">
            Discover, Resell &amp; Earn with curated catalogs every day.
          </h1>
          <p className="max-w-xl text-lg text-zinc-600">
            Trendora brings you fresh collections from verified suppliers,
            lightning-fast logistics, and tools to grow your business from
            wherever you are.
          </p>
          <div className="flex flex-wrap gap-4">
            {primaryCtaButtons.map((cta) => (
              <Link
                key={cta.label}
                href={cta.href}
                className="inline-flex items-center gap-2 rounded-full bg-pink-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-pink-200 transition hover:bg-pink-700"
              >
                {cta.label}
                <ArrowRight className="h-4 w-4" />
              </Link>
            ))}
            <button className="group inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-semibold text-zinc-900 shadow-lg shadow-zinc-100 transition hover:-translate-y-0.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-pink-100 text-pink-600 transition group-hover:scale-105">
                <Play className="h-4 w-4" />
              </span>
              Watch 60s demo
            </button>
          </div>
          <dl className="grid gap-6 sm:grid-cols-3">
            {appPerks.map((perk) => (
              <div
                key={perk.title}
                className="rounded-2xl border border-white/70 bg-white/80 p-4 shadow-sm backdrop-blur"
              >
                <dt className="text-sm font-semibold text-zinc-900">
                  {perk.title}
                </dt>
                <dd className="mt-2 text-sm text-zinc-500">
                  {perk.description}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative rounded-[32px] bg-white p-6 shadow-2xl shadow-pink-100 ring-1 ring-pink-100">
          <div className="absolute -right-10 top-10 hidden h-24 w-24 rounded-full bg-gradient-to-br from-fuchsia-500/20 to-pink-500/20 blur-3xl md:block" />
          <div className="rounded-[28px] bg-gradient-to-br from-pink-500 via-rose-500 to-purple-500 p-1">
            <div className="rounded-[26px] bg-white">
              <Image
                src="https://images.unsplash.com/photo-1592878904946-b3cd8ae243d3?auto=format&fit=crop&w=700&q=80"
                alt="Women shopping online"
                width={640}
                height={720}
                className="h-full w-full rounded-[26px] object-cover"
                priority
              />
            </div>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-pink-100/70 bg-white/90 p-4 text-sm">
              <p className="text-zinc-500">Today&apos;s highlights</p>
              <p className="mt-2 text-2xl font-bold text-zinc-900">
                3,240 new catalogs
              </p>
              <p className="text-xs text-pink-600">+18% vs last week</p>
            </div>
            <div className="rounded-2xl border border-pink-100/70 bg-gradient-to-br from-pink-500 to-rose-500 p-4 text-white">
              <p className="text-sm font-semibold">Average reseller margin</p>
              <p className="mt-2 text-2xl font-bold">₹247/order</p>
              <p className="text-xs text-pink-100">
                Auto-set with smart pricing
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

