import Image from "next/image";
import { Sparkles } from "lucide-react";
import { testimonials } from "@/lib/data";

export function Testimonials() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-pink-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-pink-600">
            Stories from our community
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-900">
            Built for dreamers, creators, and go-getters.
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-zinc-500">
            Hear from the resellers, creators, and suppliers who grow their
            business with Trendora every single day.
          </p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-white px-4 py-2 text-sm font-semibold text-pink-600 transition hover:border-pink-400 hover:text-pink-700">
          Share your story
        </button>
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {testimonials.map((testimonial) => (
          <div
            key={testimonial.name}
            className="flex h-full flex-col rounded-[28px] border border-zinc-100 bg-white p-6 shadow-[0_20px_60px_rgba(244,114,182,0.15)] transition hover:-translate-y-1 hover:shadow-[0_32px_80px_rgba(8,47,73,0.08)]"
          >
            <div className="flex items-center gap-4">
              <div className="relative h-12 w-12 overflow-hidden rounded-full border border-pink-100">
                <Image
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-sm font-semibold text-zinc-900">
                  {testimonial.name}
                </p>
                <p className="text-xs text-zinc-500">{testimonial.role}</p>
              </div>
            </div>
            <p className="mt-6 text-sm text-zinc-600">{testimonial.message}</p>
            <div className="mt-auto flex items-center justify-between pt-6 text-xs text-pink-500">
              <span>Verified success</span>
              <span>⭐️⭐️⭐️⭐️⭐️</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

