import Link from "next/link";

export default function Footer() {
  return (
    <>
      {/* CTA BAND */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gold/[0.03] to-transparent pointer-events-none" />
        <div className="max-w-[1400px] mx-auto px-6 py-20">
          <div className="relative glass-surface rounded-3xl p-10 md:p-14 text-center overflow-hidden">
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 0%, rgba(247, 181, 0, 0.06) 0%, transparent 60%)",
              }}
            />
            <div className="relative z-10">
              <p className="text-gold/60 text-xs font-medium tracking-[0.2em] uppercase mb-4">
                Ready to get started?
              </p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tighter leading-tight mb-4 text-zinc-100">
                Build wireless infrastructure
                <br className="hidden md:block" />
                that performs from day one.
              </h2>
              <p className="text-zinc-500 text-sm leading-relaxed max-w-[50ch] mx-auto mb-8">
                Whether you need a full wireless design, 24/7 monitoring, or
                property-wide WiFi, we engineer it right the first time.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link href="/contact" className="halo-button">
                  Schedule a Free Consultation
                </Link>
                <Link href="/services" className="halo-button-ghost">
                  Explore Services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/[0.04]">
        <div className="max-w-[1400px] mx-auto px-6 pt-14 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-[1.6fr_1fr_1fr_1fr] gap-10 mb-12">
            <div>
              <span className="font-semibold tracking-[0.15em] text-[11px] uppercase text-zinc-300 block mb-4">
                HaloLink Systems
              </span>
              <p className="text-zinc-600 text-sm leading-relaxed max-w-[36ch]">
                Enterprise-grade wireless design, monitoring, and community WiFi
                for multifamily properties and businesses.
              </p>
            </div>

            <div>
              <span className="text-[11px] font-medium text-zinc-500 uppercase tracking-[0.15em] block mb-5">
                Services
              </span>
              <ul className="space-y-3">
                {[
                  { href: "/wireless-design", label: "Wireless Design" },
                  { href: "/monitoring", label: "Monitoring" },
                  { href: "/community-wifi", label: "Community WiFi" },
                  { href: "/services", label: "All Services" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-zinc-600 hover:text-zinc-300 transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <span className="text-[11px] font-medium text-zinc-500 uppercase tracking-[0.15em] block mb-5">
                Company
              </span>
              <ul className="space-y-3">
                {[
                  { href: "/about", label: "About" },
                  { href: "/contact", label: "Contact" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-zinc-600 hover:text-zinc-300 transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <span className="text-[11px] font-medium text-zinc-500 uppercase tracking-[0.15em] block mb-5">
                Contact
              </span>
              <ul className="space-y-3">
                <li className="text-sm text-zinc-600">
                  info@halolinksystems.com
                </li>
                <li className="text-sm text-zinc-600">
                  United States
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/[0.04] pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
            <span className="text-[11px] text-zinc-700 tracking-wide">
              &copy; {new Date().getFullYear()} HaloLink Systems. All rights
              reserved.
            </span>
            <span className="text-[11px] text-zinc-700 tracking-wide">
              Wireless Design &middot; Monitoring &middot; Community WiFi
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
