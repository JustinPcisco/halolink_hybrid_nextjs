import MotionFade from "@/components/MotionFade";
import ScrollFade from "@/components/ScrollFade";
import SectionLabel from "@/components/SectionLabel";
import AnimatedCounter from "@/components/AnimatedCounter";
import Card from "@/components/Card";
import Link from "next/link";

export const metadata = {
  title: "HaloLink Systems — Wireless Design, Monitoring, Community WiFi",
  description:
    "Enterprise-grade wireless design, RF surveys, monitoring-as-a-service, and community WiFi solutions for MDUs and SMBs.",
};

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="min-h-[100dvh] flex items-center relative overflow-hidden">
        <div
          className="absolute top-0 right-0 w-[60%] h-full pointer-events-none hidden lg:block"
          style={{
            background:
              "radial-gradient(ellipse at 80% 40%, rgba(247, 181, 0, 0.04) 0%, transparent 60%)",
          }}
        />

        <div className="max-w-[1400px] mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-16 items-center py-24">
          <div>
            <MotionFade delay={0.05}>
              <div className="flex items-center gap-3 mb-8">
                <span className="h-px w-8 bg-gold/40" />
                <span className="text-gold/60 text-[11px] font-medium tracking-[0.2em] uppercase">
                  Enterprise Wireless
                </span>
              </div>
            </MotionFade>

            <MotionFade delay={0.1}>
              <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-bold tracking-tighter leading-[1.08] mb-6">
                Wireless designed for{" "}
                <span className="text-gold">performance</span>.
                <br />
                Connectivity built for communities.
              </h1>
            </MotionFade>

            <MotionFade delay={0.18}>
              <p className="text-zinc-500 text-base leading-relaxed max-w-[52ch] mb-8">
                Enterprise-grade wireless design, monitoring, and community WiFi
                solutions for apartments, small and mid-size businesses, and
                smart properties.
              </p>
            </MotionFade>

            <MotionFade delay={0.24}>
              <div className="flex flex-wrap gap-3 mb-12">
                <Link href="/contact" className="halo-button">
                  Schedule a Free Consultation
                </Link>
                <Link href="/wireless-design" className="halo-button-ghost">
                  Why Designs Matter
                </Link>
              </div>
            </MotionFade>

            <MotionFade delay={0.3}>
              <div className="flex flex-wrap gap-2">
                {[
                  "Wireless Design & RF Surveys",
                  "24/7 Monitoring",
                  "Community WiFi for MDUs",
                  "Vendor-Agnostic",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.05] text-[11px] text-zinc-600 tracking-wide"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </MotionFade>
          </div>

          {/* STATS PANEL */}
          <div className="hidden lg:flex flex-col gap-4 pl-8">
            <MotionFade delay={0.35}>
              <div className="glass-surface rounded-2xl p-7">
                <div className="flex items-baseline gap-3 mb-1.5">
                  <span className="text-3xl font-bold tracking-tight text-zinc-100">
                    <AnimatedCounter value={99.97} suffix="%" />
                  </span>
                  <span className="text-[11px] text-gold/70 font-medium tracking-wider uppercase">
                    Uptime
                  </span>
                </div>
                <p className="text-[13px] text-zinc-600">
                  Average network uptime across managed properties
                </p>
              </div>
            </MotionFade>
            <div className="grid grid-cols-2 gap-4">
              <MotionFade delay={0.42}>
                <div className="glass-surface rounded-2xl p-7">
                  <span className="text-2xl font-bold tracking-tight text-zinc-100">
                    <AnimatedCounter value={500} suffix="+" />
                  </span>
                  <p className="text-[13px] text-zinc-600 mt-1">APs deployed</p>
                </div>
              </MotionFade>
              <MotionFade delay={0.48}>
                <div className="glass-surface rounded-2xl p-7">
                  <span className="text-2xl font-bold tracking-tight text-zinc-100">
                    24/7
                  </span>
                  <p className="text-[13px] text-zinc-600 mt-1">
                    Proactive monitoring
                  </p>
                </div>
              </MotionFade>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES BENTO */}
      <section className="max-w-[1400px] mx-auto px-6 pb-28">
        <SectionLabel>What We Do</SectionLabel>

        <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr] gap-4">
          <ScrollFade delay={0.05}>
            <Card title="Wireless Design" className="h-full">
              Predictive RF heatmaps, AP placement, channel plans, and cabling
              notes using enterprise tools. Every design is tailored to your
              building materials, floor layout, and capacity requirements.
            </Card>
          </ScrollFade>

          <div className="grid gap-4">
            <ScrollFade delay={0.1}>
              <Card title="24/7 Monitoring">
                Proactive network monitoring, alerting, firmware management, and
                optimization — no in-house engineer required.
              </Card>
            </ScrollFade>
            <ScrollFade delay={0.15}>
              <Card title="Community WiFi">
                Property-wide managed WiFi so residents move in connected, with
                private VLANs or PPSK-based networks.
              </Card>
            </ScrollFade>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 30% 50%, rgba(247, 181, 0, 0.03) 0%, transparent 50%)",
          }}
        />
        <div className="max-w-[1400px] mx-auto px-6 py-28">
          <SectionLabel>How It Works</SectionLabel>

          <ScrollFade delay={0.05}>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tighter leading-tight mb-4 text-zinc-100">
              From survey to signal — three steps.
            </h2>
          </ScrollFade>
          <ScrollFade delay={0.1}>
            <p className="text-zinc-500 text-base leading-relaxed max-w-[50ch] mb-16">
              We keep the process simple so you can focus on your property or
              business while we handle the wireless engineering.
            </p>
          </ScrollFade>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/[0.04] rounded-2xl overflow-hidden">
            {[
              {
                step: "01",
                title: "Assess",
                desc: "We evaluate your site, understand your requirements, and scope the right solution — wireless design, monitoring, or full community WiFi.",
              },
              {
                step: "02",
                title: "Design & Deploy",
                desc: "Our RF engineers create predictive heatmaps, AP placement plans, and cabling documentation, then coordinate deployment with your team.",
              },
              {
                step: "03",
                title: "Monitor & Optimize",
                desc: "Post-launch, we monitor performance 24/7, resolve issues proactively, and tune the network as usage patterns evolve.",
              },
            ].map((item, i) => (
              <ScrollFade key={item.step} delay={0.1 + i * 0.08}>
                <div className="bg-bgsurface/40 p-8 md:p-10 h-full">
                  <span className="text-gold/30 text-sm font-bold tracking-widest block mb-5">
                    {item.step}
                  </span>
                  <h3 className="text-xl font-semibold tracking-tight mb-3 text-zinc-100">
                    {item.title}
                  </h3>
                  <p className="text-zinc-500 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </ScrollFade>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST INDICATORS */}
      <section className="max-w-[1400px] mx-auto px-6 py-28">
        <SectionLabel>Why HaloLink</SectionLabel>

        <ScrollFade delay={0.05}>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter leading-tight mb-16 text-zinc-100">
            Built different. On purpose.
          </h2>
        </ScrollFade>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-12 gap-x-16">
          {[
            {
              title: "Vendor-Agnostic Engineering",
              desc: "We design for Ubiquiti, Ruckus, Cambium, Aruba, Meraki, and more — choosing hardware that fits your environment, not our margin.",
            },
            {
              title: "No Guesswork Designs",
              desc: "Every placement is backed by predictive RF modeling with real wall attenuation data, not rough estimates or default templates.",
            },
            {
              title: "Transparent Pricing",
              desc: "Fixed-scope project pricing or monthly retainers. No surprise invoices, no hidden fees, no ambiguous hour counts.",
            },
            {
              title: "Long-Term Partnership",
              desc: "We stay engaged after deployment. Monthly health reports, ongoing optimization, and direct access to your engineering team.",
            },
          ].map((item, i) => (
            <ScrollFade key={item.title} delay={0.05 + i * 0.06}>
              <div className="flex gap-5">
                <div className="w-px h-full bg-gradient-to-b from-gold/30 via-gold/10 to-transparent shrink-0" />
                <div>
                  <h3 className="text-base font-semibold tracking-tight mb-2 text-zinc-200">
                    {item.title}
                  </h3>
                  <p className="text-zinc-500 text-sm leading-relaxed max-w-[48ch]">
                    {item.desc}
                  </p>
                </div>
              </div>
            </ScrollFade>
          ))}
        </div>
      </section>

      {/* STATS BAR */}
      <section className="border-y border-white/[0.04]">
        <div className="max-w-[1400px] mx-auto px-6 py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 md:divide-x md:divide-white/[0.04]">
            {[
              { value: 500, suffix: "+", label: "Access Points Deployed" },
              { value: 99.97, suffix: "%", label: "Average Network Uptime" },
              { value: 50, suffix: "+", label: "Properties Engineered" },
              { value: 24, suffix: "/7", label: "Monitoring & Support" },
            ].map((stat, i) => (
              <ScrollFade key={stat.label} delay={0.05 + i * 0.06}>
                <div className="md:px-8 first:md:pl-0 last:md:pr-0 text-center md:text-left">
                  <span className="text-2xl md:text-3xl font-bold tracking-tight text-zinc-100">
                    <AnimatedCounter
                      value={stat.value}
                      suffix={stat.suffix}
                    />
                  </span>
                  <p className="text-[13px] text-zinc-600 mt-1">
                    {stat.label}
                  </p>
                </div>
              </ScrollFade>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
