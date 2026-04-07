import MotionFade from "@/components/MotionFade";
import ScrollFade from "@/components/ScrollFade";
import SectionLabel from "@/components/SectionLabel";
import Link from "next/link";

export const metadata = {
  title: "Community WiFi for MDUs | HaloLink Systems",
  description:
    "Property-wide WiFi for multifamily communities with private resident networks and full coverage.",
};

export default function CommunityWiFi() {
  return (
    <div className="max-w-[1400px] mx-auto px-6 py-24">
      <SectionLabel>Community WiFi</SectionLabel>

      <MotionFade delay={0.1}>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter leading-tight mb-4">
          Residents move in connected.
          <br className="hidden md:block" />
          No modems. No hassle.
        </h1>
      </MotionFade>

      <MotionFade delay={0.15}>
        <p className="text-zinc-500 text-base leading-relaxed max-w-[55ch] mb-20">
          HaloLink designs, installs, and manages property-wide WiFi networks
          for multifamily communities. No individual ISP installs, no resident
          frustration.
        </p>
      </MotionFade>

      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-16">
        <div>
          <ScrollFade delay={0.1}>
            <h2 className="text-xl font-semibold tracking-tight mb-6 text-zinc-100">
              Features
            </h2>
            <div className="space-y-3.5 mb-14">
              {[
                "Coverage for every unit, hallway, and amenity",
                "Private networks per resident (VLAN or PPSK-based)",
                "Vendor-agnostic hardware: Ubiquiti, Ruckus, Cambium, and more",
                "Fully managed infrastructure: install, monitoring, and lifecycle management",
                "Resident onboarding and move-out deactivation integrated into your process",
              ].map((item) => (
                <div key={item} className="flex gap-4">
                  <div className="w-px bg-gradient-to-b from-gold/30 to-transparent shrink-0 mt-1" style={{ minHeight: "1.2rem" }} />
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </ScrollFade>

          {/* HOW IT WORKS MINI */}
          <ScrollFade delay={0.15}>
            <h2 className="text-xl font-semibold tracking-tight mb-6 text-zinc-100">
              How it works
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-white/[0.04] rounded-2xl overflow-hidden">
              {[
                {
                  step: "01",
                  title: "Property Assessment",
                  desc: "We survey your building and scope the infrastructure requirements.",
                },
                {
                  step: "02",
                  title: "Design & Install",
                  desc: "RF-engineered AP placement, cabling, and configuration.",
                },
                {
                  step: "03",
                  title: "Manage & Support",
                  desc: "24/7 monitoring, resident onboarding, and ongoing optimization.",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="bg-bgsurface/40 p-6"
                >
                  <span className="text-gold/30 text-[11px] font-bold tracking-widest block mb-3">
                    {item.step}
                  </span>
                  <h3 className="text-sm font-semibold tracking-tight mb-1.5 text-zinc-200">
                    {item.title}
                  </h3>
                  <p className="text-zinc-500 text-[13px] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </ScrollFade>
        </div>

        <ScrollFade delay={0.2}>
          <aside className="glass-surface rounded-2xl p-8 h-fit">
            <h3 className="text-lg font-semibold tracking-tight mb-5 text-zinc-100">
              Why properties choose HaloLink
            </h3>
            <div className="space-y-4 mb-8">
              {[
                "Fast deployments backed by real engineering",
                "Lower cost than SmartRent and typical bulk ISPs",
                "Flexible billing models and revenue share options",
                "Designs tuned specifically for MDU environments",
              ].map((item) => (
                <div key={item} className="flex gap-4">
                  <div className="w-px bg-gradient-to-b from-gold/30 to-transparent shrink-0 mt-1" style={{ minHeight: "1.2rem" }} />
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-t border-white/[0.04] pt-6 mb-6">
              <p className="text-[13px] text-zinc-600 leading-relaxed">
                We handle the entire lifecycle — from initial survey through
                ongoing management — so your property management team can focus
                on what they do best.
              </p>
            </div>

            <Link href="/contact" className="halo-button inline-block">
              Request a Property Assessment
            </Link>
          </aside>
        </ScrollFade>
      </div>
    </div>
  );
}
