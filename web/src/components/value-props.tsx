import { valueProps } from "@/lib/data";

export function ValueProps() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 md:px-6" id="collections">
      <div className="rounded-[32px] border border-pink-100 bg-white/80 p-8 shadow-[0_24px_60px_rgba(245,160,222,0.15)] backdrop-blur">
        <div className="grid gap-6 md:grid-cols-4">
          {valueProps.map((item) => (
            <div
              key={item.title}
              className="group rounded-3xl border border-white/70 bg-white/90 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500/10 to-purple-500/20 text-pink-600">
                <item.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-zinc-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-zinc-500">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

