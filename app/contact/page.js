import MotionFade from "@/components/MotionFade";
import SectionLabel from "@/components/SectionLabel";

export const metadata = {
  title: "Contact | HaloLink Systems",
  description:
    "Contact HaloLink Systems for wireless design, RF surveys, monitoring, and community WiFi services.",
};

export default function Contact() {
  return (
    <div className="max-w-[1400px] mx-auto px-6 py-24">
      <SectionLabel>Contact</SectionLabel>

      <MotionFade delay={0.1}>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter leading-tight mb-4">
          Start a conversation.
        </h1>
      </MotionFade>

      <MotionFade delay={0.15}>
        <p className="text-zinc-500 text-base leading-relaxed max-w-[52ch] mb-16">
          Tell us about your property or business and we will follow up with a
          tailored recommendation — no commitment required.
        </p>
      </MotionFade>

      <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-14">
        <MotionFade delay={0.2}>
          <form
            action="https://formspree.io/f/xgvgrjne"
            method="POST"
            className="glass-surface rounded-2xl p-8 md:p-10 space-y-6"
          >
            <input
              type="hidden"
              name="_subject"
              value="New HaloLink Website Form"
            />
            <input type="hidden" name="_format" value="plain" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-[11px] font-medium text-zinc-400 tracking-wide uppercase mb-2.5">
                  Name
                </label>
                <input
                  name="name"
                  required
                  className="input-base"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-zinc-400 tracking-wide uppercase mb-2.5">
                  Company / Property
                </label>
                <input
                  name="company"
                  className="input-base"
                  placeholder="Property or business name"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-[11px] font-medium text-zinc-400 tracking-wide uppercase mb-2.5">
                  Email
                </label>
                <input
                  name="email"
                  type="email"
                  required
                  className="input-base"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-zinc-400 tracking-wide uppercase mb-2.5">
                  Phone
                </label>
                <input
                  name="phone"
                  className="input-base"
                  placeholder="(555) 555-5555"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-medium text-zinc-400 tracking-wide uppercase mb-2.5">
                What services are you interested in?
              </label>
              <select
                name="service"
                className="input-base"
              >
                <option>Wireless Design & Surveys</option>
                <option>Monitoring-as-a-Service</option>
                <option>Community WiFi (MDU)</option>
                <option>Consultation / Not sure</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-medium text-zinc-400 tracking-wide uppercase mb-2.5">
                Message
              </label>
              <textarea
                name="message"
                className="input-base min-h-[140px] resize-y"
                placeholder="Tell us about your project..."
              />
            </div>

            <button type="submit" className="halo-button w-full text-center">
              Submit
            </button>
          </form>
        </MotionFade>

        <MotionFade delay={0.28}>
          <aside className="lg:pt-4">
            <h2 className="text-xl font-semibold tracking-tight mb-4 text-zinc-100">
              Contact details
            </h2>
            <p className="text-zinc-500 text-sm leading-relaxed mb-8">
              Prefer email or phone? Reach out directly and we will respond as
              soon as possible.
            </p>
            <div className="space-y-6">
              {[
                {
                  label: "Email",
                  value: "info@halolinksystems.com",
                },
                {
                  label: "Phone",
                  value: "(XXX) XXX-XXXX",
                },
                {
                  label: "Service Area",
                  value:
                    "United States (remote nationwide) + regional onsite availability",
                },
              ].map((item) => (
                <div key={item.label} className="flex gap-4">
                  <div className="w-px bg-gradient-to-b from-gold/30 to-transparent shrink-0 mt-1" style={{ minHeight: "2rem" }} />
                  <div>
                    <span className="text-[11px] font-medium text-zinc-500 tracking-wide uppercase block mb-1">
                      {item.label}
                    </span>
                    <span className="text-sm text-zinc-300">
                      {item.value}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="glass-surface rounded-2xl p-6 mt-10">
              <p className="text-[13px] text-zinc-500 leading-relaxed">
                Typical response time is under 24 hours. For urgent network
                issues, existing monitoring clients can reach us directly
                through the support channel.
              </p>
            </div>
          </aside>
        </MotionFade>
      </div>
    </div>
  );
}
