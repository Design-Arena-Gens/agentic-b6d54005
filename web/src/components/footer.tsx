import Link from "next/link";

const footerLinks = [
  {
    title: "Shop",
    links: [
      { label: "Women Ethnic", href: "#" },
      { label: "Women Western", href: "#" },
      { label: "Men", href: "#" },
      { label: "Kids", href: "#" },
      { label: "Home & Kitchen", href: "#" },
    ],
  },
  {
    title: "Earn",
    links: [
      { label: "Resell on Trendora", href: "#" },
      { label: "Refer & Earn", href: "#" },
      { label: "Creator Program", href: "#" },
      { label: "Supplier Onboarding", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Trendora", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Blogs & Stories", href: "#" },
      { label: "Press", href: "#" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help Center", href: "#support" },
      { label: "Track Order", href: "#" },
      { label: "Return & Refunds", href: "#" },
      { label: "Contact Us", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-6">
        <div className="grid gap-10 md:grid-cols-[1.2fr,2fr]">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-600 via-rose-500 to-orange-400 font-semibold text-white shadow-md">
                T
              </span>
              <div>
                <p className="text-lg font-bold text-zinc-900">Trendora</p>
                <p className="text-xs text-pink-600">
                  Shop · Resell · Earn with confidence
                </p>
              </div>
            </div>
            <p className="max-w-sm text-sm text-zinc-500">
              India&apos;s fastest-growing marketplace for discovering and
              reselling curated products sourced directly from verified
              suppliers.
            </p>
            <div className="flex items-center gap-4 text-xs text-zinc-500">
              <span>
                © {new Date().getFullYear()} Trendora Commerce Pvt. Ltd.
              </span>
              <span>All rights reserved.</span>
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-4">
            {footerLinks.map((section) => (
              <div key={section.title} className="space-y-4">
                <h4 className="text-sm font-semibold uppercase tracking-wide text-zinc-900">
                  {section.title}
                </h4>
                <ul className="space-y-3 text-sm text-zinc-500">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="transition hover:text-pink-600"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200 pt-6 text-xs text-zinc-500">
          <p>Registered GSTN: 27AAJCM9981F1ZK · CIN: U74999MH2018PTC389989</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-pink-600">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-pink-600">
              Terms of Use
            </Link>
            <Link href="#" className="hover:text-pink-600">
              Responsible Disclosure
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

