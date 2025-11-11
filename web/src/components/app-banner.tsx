import Image from "next/image";
import { Apple, Play } from "lucide-react";

export function AppBanner() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 md:px-6">
      <div className="grid gap-10 rounded-[32px] border border-zinc-100 bg-gradient-to-br from-white via-pink-50 to-purple-50 p-8 shadow-[0_32px_120px_rgba(244,114,182,0.18)] md:grid-cols-[0.95fr,1.05fr] md:p-12">
        <div className="space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1 text-xs font-semibold uppercase tracking-wide text-pink-600 shadow">
            Trendora App
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900">
            Your entire business, now in your pocket.
          </h2>
          <p className="text-sm text-zinc-600">
            Discover catalogs, set margins, share with customers, and track
            payouts without opening your laptop. Everything you need to scale on
            the go.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="inline-flex items-center gap-3 rounded-full bg-black px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-black/20 transition hover:-translate-y-0.5">
              <Play className="h-5 w-5" />
              Download on Play Store
            </button>
            <button className="inline-flex items-center gap-3 rounded-full border border-black px-5 py-3 text-sm font-semibold text-black shadow-sm transition hover:-translate-y-0.5 hover:bg-black hover:text-white">
              <Apple className="h-5 w-5" />
              Coming soon on iOS
            </button>
          </div>
          <dl className="grid gap-4 sm:grid-cols-3">
            <div>
              <dt className="text-3xl font-bold text-zinc-900">4.7★</dt>
              <dd className="text-xs text-zinc-500">Play Store rating</dd>
            </div>
            <div>
              <dt className="text-3xl font-bold text-zinc-900">2M+</dt>
              <dd className="text-xs text-zinc-500">Trusted downloads</dd>
            </div>
            <div>
              <dt className="text-3xl font-bold text-zinc-900">11</dt>
              <dd className="text-xs text-zinc-500">Regional languages</dd>
            </div>
          </dl>
        </div>
        <div className="relative flex items-end justify-center">
          <div className="absolute -top-8 right-12 h-20 w-20 rounded-full bg-pink-300/40 blur-3xl" />
          <div className="relative h-[420px] w-[220px] overflow-hidden rounded-[42px] border border-white/60 bg-gradient-to-br from-zinc-900 via-zinc-900 to-zinc-800 shadow-[0_40px_120px_rgba(15,23,42,0.3)]">
            <div className="absolute inset-x-6 top-6 h-4 rounded-full bg-zinc-700/80" />
            <div className="absolute inset-x-10 top-12">
              <Image
                src="https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=400&q=80"
                alt="Trendora mobile app"
                width={260}
                height={480}
                className="w-full rounded-[32px]"
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 space-y-3 rounded-t-[38px] bg-white/95 p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wide text-pink-600">
                  Live catalog
                </span>
                <span className="rounded-full bg-pink-100 px-3 py-1 text-[10px] font-semibold text-pink-600">
                  New
                </span>
              </div>
              <p className="text-sm font-semibold text-zinc-900">
                Cotton Kurti Set by Aarna Trends
              </p>
              <div className="flex items-center justify-between text-xs text-zinc-500">
                <span>Margin ₹210</span>
                <span>Share in 1 tap</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

