import MotionFade from "@/components/MotionFade";
import ScrollFade from "@/components/ScrollFade";
import SectionLabel from "@/components/SectionLabel";
import AnimatedCounter from "@/components/AnimatedCounter";

export const metadata = {
  title: "About Us | HaloLink Systems",
  description:
    "Learn about HaloLink's mission to deliver reliable wireless connectivity engineered for MDUs and businesses.",
};

export default function About() {
  return (
    <div className="max-w-[1400px] mx-auto px-6 py-24">
      <SectionLabel>About</SectionLabel>

      <MotionFade delay={0.1}>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter leading-tight mb-4">
          Wireless connectivity,
          <br className="hidden md:block" />
          engineered with intent.
        </h1>
      </MotionFade>

      <MotionFade delay={0.15}>
        <p className="text-zinc-500 text-base leading-relaxed max-w-[55ch] mb-20">
          HaloLink&apos;s mission is to deliver reliable, high-performance
          wireless connectivity engineered specifically for multifamily
          communities and modern businesses.
        </p>
      </MotionFade>

      {/* METRICS ROW */}
      <ScrollFade delay={0.1}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/[0.04] rounded-2xl overflow-hidden mb-20">
          {[
            { value: 500, suffix: "+", label: "APs Deployed" },
            { value: 99.97, suffix: "%", label: "Avg. Uptime" },
            { value: 50, suffix: "+", label: "Properties" },
            { value: 24, suffix: "/7", label: "Support" },
          ].map((stat) => (
            <div key={stat.label} className="bg-bgsurface/40 p-6 md:p-8 text-center">
              <span className="text-2xl md:text-3xl font-bold tracking-tight text-zinc-100 block mb-1">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </span>
              <span className="text-[11px] text-zinc-600 tracking-wide uppercase">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </ScrollFade>

      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-16">
        <ScrollFade delay={0.1}>
          <div>
            <h2 className="text-xl font-semibold tracking-tight mb-6 text-zinc-100">
              Who we are
            </h2>
            <div className="space-y-4 mb-14">
              {[
                "Wireless design specialists and RF engineers",
                "Vendor-neutral network professionals",
                "Focused on MDUs, SMBs, and property-wide WiFi",
              ].map((item) => (
                <div key={item} className="flex gap-4">
                  <div className="w-px bg-gradient-to-b from-gold/30 to-transparent shrink-0 mt-1" style={{ minHeight: "1.2rem" }} />
                  <p className="text-zinc-400 text-sm leading-relaxed">{item}</p>
                </div>
              ))}
            </div>

            <h2 className="text-xl font-semibold tracking-tight mb-6 text-zinc-100">
              What we stand for
            </h2>
            <div className="space-y-4">
              {[
                "Transparency in design, pricing, and performance",
                "Engineering excellence over shortcuts and guesswork",
                "Long-term reliability and support",
                "Modern connectivity that just works",
              ].map((item) => (
                <div key={item} className="flex gap-4">
                  <div className="w-px bg-gradient-to-b from-gold/30 to-transparent shrink-0 mt-1" style={{ minHeight: "1.2rem" }} />
                  <p className="text-zinc-400 text-sm leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </ScrollFade>

        <ScrollFade delay={0.18}>
          <aside className="glass-surface rounded-2xl p-8 h-fit">
            <h3 className="text-lg font-semibold tracking-tight mb-4 text-zinc-100">
              Why we&apos;re different
            </h3>
            <p className="text-zinc-500 text-sm leading-relaxed mb-6">
              We combine professional wireless design, ongoing monitoring, and
              community WiFi infrastructure into a single, streamlined offering
              — so your team doesn&apos;t need a full-time network engineer on
              staff.
            </p>
            <div className="border-t border-white/[0.04] pt-5 space-y-4">
              {[
                { label: "Vendor-Agnostic", desc: "Hardware that fits your environment" },
                { label: "Full Lifecycle", desc: "Design through ongoing management" },
                { label: "Fixed Pricing", desc: "No surprise invoices or hidden fees" },
              ].map((item) => (
                <div key={item.label}>
                  <span className="text-sm font-medium text-zinc-200 block mb-0.5">
                    {item.label}
                  </span>
                  <span className="text-[13px] text-zinc-600">{item.desc}</span>
                </div>
              ))}
            </div>
          </aside>
        </ScrollFade>
      </div>
    </div>
  );
}
