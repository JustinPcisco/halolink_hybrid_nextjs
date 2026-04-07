import MotionFade from "@/components/MotionFade";
import ScrollFade from "@/components/ScrollFade";
import SectionLabel from "@/components/SectionLabel";
import Link from "next/link";

export const metadata = {
  title: "24/7 Monitoring-as-a-Service | HaloLink Systems",
  description:
    "Proactive alerts, firmware management, tuning, and optimization for wireless networks.",
};

export default function Monitoring() {
  return (
    <div className="max-w-[1400px] mx-auto px-6 py-24">
      <SectionLabel>Monitoring</SectionLabel>

      <MotionFade delay={0.1}>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter leading-tight mb-4">
          Stop reacting. Start preventing.
        </h1>
      </MotionFade>

      <MotionFade delay={0.15}>
        <p className="text-zinc-500 text-base leading-relaxed max-w-[55ch] mb-20">
          HaloLink monitors your wireless network around the clock, providing
          alerts, performance tuning, and monthly health reports — at a fraction
          of the cost of hiring an in-house IT engineer.
        </p>
      </MotionFade>

      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-16">
        <div>
          <ScrollFade delay={0.1}>
            <h2 className="text-xl font-semibold tracking-tight mb-6 text-zinc-100">
              What&apos;s included
            </h2>
            <div className="space-y-3.5 mb-14">
              {[
                "AP, switch, and gateway uptime monitoring",
                "Automatic outage and performance alerts",
                "Monthly WLAN performance scorecards",
                "Remote troubleshooting and configuration changes",
                "Firmware & security update management",
                "Optional resident or employee helpdesk add-on",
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

          {/* MONITORING TIERS */}
          <ScrollFade delay={0.15}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/[0.04] rounded-2xl overflow-hidden">
              {[
                {
                  tier: "Standard",
                  desc: "Uptime monitoring, alerts, and monthly reports for stable networks.",
                },
                {
                  tier: "Premium",
                  desc: "Everything in Standard plus active optimization, firmware management, and priority support.",
                },
              ].map((item) => (
                <div
                  key={item.tier}
                  className="bg-bgsurface/40 p-6"
                >
                  <span className="text-gold/40 text-[11px] font-medium tracking-[0.15em] uppercase block mb-3">
                    {item.tier}
                  </span>
                  <p className="text-zinc-500 text-sm leading-relaxed">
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
              Benefits
            </h3>
            <div className="space-y-4 mb-8">
              {[
                "Cut IT labor and overhead costs significantly",
                "Improve resident or employee satisfaction",
                "Predict and prevent network issues before outages",
                "Ideal for MDUs, SMBs, retail & hospitality",
              ].map((item) => (
                <div key={item} className="flex gap-4">
                  <div className="w-px bg-gradient-to-b from-gold/30 to-transparent shrink-0 mt-1" style={{ minHeight: "1.2rem" }} />
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            <Link href="/contact" className="halo-button inline-block">
              Start Monitoring
            </Link>
          </aside>
        </ScrollFade>
      </div>
    </div>
  );
}
