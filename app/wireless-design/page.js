import MotionFade from "@/components/MotionFade";
import ScrollFade from "@/components/ScrollFade";
import SectionLabel from "@/components/SectionLabel";
import CoverageHeatmap from "@/components/CoverageHeatmap";
import Link from "next/link";

export const metadata = {
  title: "Wireless Design & RF Surveys | HaloLink Systems",
  description:
    "Professional RF surveys, predictive heatmaps, AP placement, and wireless network engineering.",
};

export default function WirelessDesign() {
  return (
    <div className="relative w-full">
      <CoverageHeatmap className="absolute top-0 left-1/2 -translate-x-1/2 opacity-20 mix-blend-screen z-0 pointer-events-none" />

      <div className="relative z-10">
        <div className="max-w-[1400px] mx-auto px-6 pt-12 pb-24">
          <SectionLabel>Wireless Design</SectionLabel>

          <MotionFade delay={0.1}>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter leading-tight mb-4">
              RF engineering that delivers
              <br className="hidden md:block" />
              coverage, capacity, and reliability.
            </h1>
          </MotionFade>

          <MotionFade delay={0.15}>
            <p className="text-zinc-500 text-base leading-relaxed max-w-[55ch] mb-20">
              Your WiFi is only as good as its design. HaloLink uses
              enterprise-grade tools to engineer networks built for reliability,
              coverage, and capacity.
            </p>
          </MotionFade>

          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-16">
            <div>
              <ScrollFade delay={0.1}>
                <div className="mb-14">
                  <h2 className="text-xl font-semibold tracking-tight mb-6 text-zinc-100">
                    On-Site Wireless Surveys
                  </h2>
                  <div className="space-y-3.5">
                    {[
                      "Active & passive RF measurements",
                      "AP-on-a-stick validation in critical areas",
                      "Wall attenuation and building material analysis",
                      "Spectrum interference and noise floor detection",
                      "Deliverable: PDF survey report with heatmaps and recommendations",
                    ].map((item) => (
                      <div key={item} className="flex gap-4">
                        <div className="w-px bg-gradient-to-b from-gold/30 to-transparent shrink-0 mt-1" style={{ minHeight: "1.2rem" }} />
                        <p className="text-zinc-400 text-sm leading-relaxed">
                          {item}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollFade>

              <ScrollFade delay={0.15}>
                <div>
                  <h2 className="text-xl font-semibold tracking-tight mb-6 text-zinc-100">
                    Predictive Wireless Design
                  </h2>
                  <div className="space-y-3.5">
                    {[
                      "Coverage and SNR heatmaps per floor",
                      "AP placement with mounting and cabling notes",
                      "Channel, power, and band plans (2.4 / 5 / 6 GHz)",
                      "Multi-floor propagation and stairwell/shaft modeling",
                      "Bill of Materials (vendor-agnostic or specific to your stack)",
                    ].map((item) => (
                      <div key={item} className="flex gap-4">
                        <div className="w-px bg-gradient-to-b from-gold/30 to-transparent shrink-0 mt-1" style={{ minHeight: "1.2rem" }} />
                        <p className="text-zinc-400 text-sm leading-relaxed">
                          {item}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollFade>
            </div>

            <ScrollFade delay={0.2}>
              <aside className="glass-surface rounded-2xl p-8 h-fit space-y-8">
                <div>
                  <h3 className="text-lg font-semibold tracking-tight mb-3 text-zinc-100">
                    Why it matters
                  </h3>
                  <p className="text-zinc-500 text-sm leading-relaxed">
                    A professional design means fewer complaints, stronger
                    performance, and a network that can support residents, IoT
                    devices, and business-critical workloads.
                  </p>
                </div>

                <div className="border-t border-white/[0.04] pt-6">
                  <h3 className="text-lg font-semibold tracking-tight mb-4 text-zinc-100">
                    Ideal for
                  </h3>
                  <div className="space-y-3">
                    {[
                      "MDU apartments & condos",
                      "Small & mid-size businesses",
                      "Hotels & hospitality",
                      "Senior living & student housing",
                      "Schools, campuses & warehouses",
                    ].map((item) => (
                      <div key={item} className="flex gap-3">
                        <div className="w-1 h-1 rounded-full bg-gold/40 mt-2 shrink-0" />
                        <span className="text-zinc-400 text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link href="/contact" className="halo-button inline-block">
                  Book a Survey
                </Link>
              </aside>
            </ScrollFade>
          </div>
        </div>
      </div>
    </div>
  );
}
