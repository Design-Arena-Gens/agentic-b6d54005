import Link from "next/link";
import {
  BadgePercent,
  Headphones,
  Menu,
  Search,
  ShoppingBag,
} from "lucide-react";
import { categories } from "@/lib/data";

const primaryNav = [
  "Women Ethnic",
  "Women Western",
  "Men",
  "Kids",
  "Home & Kitchen",
  "Beauty & Health",
  "Jewellery & Accessories",
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-100 bg-white/90 backdrop-blur-lg shadow-[0_4px_12px_rgba(233,233,233,0.6)]">
      <div className="mx-auto flex max-w-6xl items-center gap-6 px-4 py-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-600 via-rose-500 to-orange-400 font-semibold text-white shadow-md">
            T
          </span>
          <div className="flex flex-col">
            <span className="text-lg font-bold tracking-tight text-zinc-900">
              Trendora
            </span>
            <span className="text-xs text-pink-600">Shop · Resell · Earn</span>
          </div>
        </Link>
        <div className="hidden flex-1 items-center gap-2 rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 shadow-inner focus-within:border-pink-500 md:flex">
          <Search className="h-4 w-4 text-zinc-400" />
          <input
            type="search"
            placeholder="Search for sarees, kurtis, jewellery, home decor…"
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-zinc-400"
          />
          <button className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-medium text-pink-600 shadow-sm">
            <BadgePercent className="h-3.5 w-3.5" />
            Offers
          </button>
        </div>
        <nav className="ml-auto hidden items-center gap-6 md:flex">
          <Link
            href="#"
            className="text-sm font-medium text-zinc-700 hover:text-pink-600"
          >
            Download App
          </Link>
          <Link
            href="#suppliers"
            className="text-sm font-medium text-zinc-700 hover:text-pink-600"
          >
            Become a Supplier
          </Link>
          <Link
            href="#support"
            className="text-sm font-medium text-zinc-700 hover:text-pink-600"
          >
            Help Center
          </Link>
          <button className="inline-flex items-center gap-2 rounded-full bg-pink-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-pink-200 hover:bg-pink-700">
            <ShoppingBag className="h-4 w-4" />
            Cart
          </button>
        </nav>
        <button className="ml-auto inline-flex items-center justify-center rounded-full border border-zinc-200 p-2 md:hidden">
          <Menu className="h-5 w-5 text-zinc-600" />
        </button>
      </div>
      <div className="hidden border-t border-zinc-100 bg-white md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-2 text-xs text-zinc-600">
          <div className="flex items-center gap-6">
            {primaryNav.map((item) => (
              <Link
                key={item}
                href="#collections"
                className="font-medium text-zinc-600 transition hover:text-pink-600"
              >
                {item}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-2" id="support">
            <Headphones className="h-4 w-4 text-pink-600" />
            <span className="font-medium text-zinc-800">
              24x7 Support · +91-85275-XXXX
            </span>
          </div>
        </div>
        <div className="mx-auto hidden max-w-6xl gap-2 overflow-hidden px-6 pb-4 pt-1 lg:grid lg:grid-cols-6">
          {categories.slice(0, 6).map((category) => (
            <div
              key={category.name}
              className="group relative overflow-hidden rounded-2xl border border-zinc-100 bg-gradient-to-br from-white to-zinc-50 p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="text-xs font-semibold uppercase text-pink-600">
                Trending
              </span>
              <p className="mt-1 text-sm font-semibold text-zinc-900">
                {category.name}
              </p>
              <p className="text-xs text-zinc-500">{category.subtitle}</p>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}
