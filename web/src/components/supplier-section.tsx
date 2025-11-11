import { ArrowRight } from "lucide-react";
import { assurancePoints, supplierHighlights } from "@/lib/data";

export function SupplierSection() {
  return (
    <section
      id="suppliers"
      className="relative mx-auto max-w-6xl overflow-hidden rounded-[32px] border border-purple-100 bg-gradient-to-br from-purple-600 via-fuchsia-600 to-rose-600 px-4 py-16 text-white shadow-[0_40px_120px_rgba(126,34,206,0.35)] md:px-10"
    >
      <div className="absolute -left-12 top-12 h-48 w-48 rounded-full bg-white/20 blur-3xl" />
      <div className="absolute -right-16 bottom-16 h-64 w-64 rounded-full bg-rose-400/30 blur-3xl" />
      <div className="relative grid gap-12 md:grid-cols-[1.1fr,0.9fr]">
        <div className="space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1 text-xs font-semibold uppercase tracking-wide">
            Sell on Trendora
          </span>
          <h2 className="text-3xl font-bold md:text-4xl">
            Supercharge your catalog reach with powerful tools built for
            suppliers.
          </h2>
          <p className="max-w-xl text-sm text-white/80">
            Onboard in minutes, upload unlimited products, and access real-time
            insights to scale across India without worrying about marketing or
            logistics.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {supplierHighlights.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl bg-white/10 p-5 backdrop-blur transition hover:bg-white/15"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/20 text-white">
                  <item.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-white/75">{item.description}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-4">
            <button className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-purple-700 shadow-lg shadow-purple-300/40 transition hover:-translate-y-0.5">
              Start selling now
              <ArrowRight className="h-4 w-4" />
            </button>
            <button className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
              Talk to onboarding expert
            </button>
          </div>
        </div>
        <div className="space-y-4 rounded-[28px] bg-white/10 p-6 backdrop-blur">
          <h3 className="text-lg font-semibold">Why customers love Trendora</h3>
          <div className="grid gap-4">
            {assurancePoints.map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-4 rounded-3xl border border-white/20 bg-white/5 p-4"
              >
                <span className="mt-1 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/15 text-white">
                  <item.icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold">{item.title}</p>
                  <p className="text-xs text-white/75">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="rounded-3xl border border-white/20 bg-white/10 p-5 text-sm text-white/80">
            <p className="font-semibold">Payouts every 2 days</p>
            <p className="mt-2">
              Fast remittances with zero hidden charges. Track everything inside
              the supplier dashboard.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

