import MotionFade from "@/components/MotionFade";
import ScrollFade from "@/components/ScrollFade";
import SectionLabel from "@/components/SectionLabel";
import Card from "@/components/Card";
import Link from "next/link";

export const metadata = {
  title: "Services | HaloLink Systems",
  description:
    "Explore wireless site surveys, predictive design, monitoring-as-a-service, and community WiFi solutions.",
};

export default function Services() {
  return (
    <div className="max-w-[1400px] mx-auto px-6 py-24">
      <SectionLabel>Services</SectionLabel>

      <MotionFade delay={0.1}>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter leading-tight mb-4">
          Engineering wireless that works.
        </h1>
      </MotionFade>

      <MotionFade delay={0.15}>
        <p className="text-zinc-500 text-base leading-relaxed max-w-[52ch] mb-16">
          Wireless engineering, RF surveys, monitoring, and MDU WiFi — designed
          for real-world performance, not just pretty diagrams.
        </p>
      </MotionFade>

      {/* ROW 1: ASYMMETRIC — wide left, narrow right */}
      <ScrollFade delay={0.05}>
        <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr] gap-4 mb-4">
          <Card title="Wireless Site Surveys" className="h-full">
            On-site or remote RF surveys to understand exactly how your wireless
            network is performing — coverage, SNR, interference, and capacity.
            We deliver actionable data, not guesswork.
          </Card>
          <Card title="Predictive Wireless Design" className="h-full">
            Floor-by-floor heatmaps, AP layout, channel planning, and PoE /
            switching requirements for new or upgraded networks.
          </Card>
        </div>
      </ScrollFade>

      {/* ROW 2: ASYMMETRIC — narrow left, wide right */}
      <ScrollFade delay={0.1}>
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.5fr] gap-4 mb-4">
          <Card title="Network Monitoring" className="h-full">
            24/7 automated monitoring, alerts, and optimization to keep your
            network stable and predictable.
          </Card>
          <Card title="Community WiFi for MDUs" className="h-full">
            Property-wide WiFi infrastructure with private resident networks and
            vendor-agnostic hardware — Ubiquiti, Ruckus, Cambium, and more. 
            Residents move in connected from day one.
          </Card>
        </div>
      </ScrollFade>

      {/* ROW 3: ZIG-ZAG — wide left again */}
      <ScrollFade delay={0.15}>
        <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr] gap-4 mb-20">
          <Card title="Cabling & Pathways" className="h-full">
            Consultation and design for structured cabling, IDFs, MDFs, and
            fiber backbones — built for growth. We document every run so your
            infrastructure scales without surprises.
          </Card>
          <Card title="Security & VLAN Design" className="h-full">
            Network segmentation, IoT separation, SSID structure, and wireless
            security policies tuned to your property or business.
          </Card>
        </div>
      </ScrollFade>

      {/* ENGAGEMENT CTA */}
      <ScrollFade delay={0.1}>
        <div className="glass-surface rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="text-lg font-semibold tracking-tight text-zinc-100 mb-1">
              Not sure what you need?
            </h3>
            <p className="text-zinc-500 text-sm leading-relaxed max-w-[48ch]">
              Tell us about your property or business and we will recommend the
              right combination of services.
            </p>
          </div>
          <Link href="/contact" className="halo-button shrink-0">
            Request a Quote
          </Link>
        </div>
      </ScrollFade>
    </div>
  );
}
