import { Check, Code2, Search, Smartphone, Wrench } from "lucide-react";
import { RevealOnScroll } from "../components/ui/motion/RevealOnScroll";
import { StaggerGroup, StaggerItem } from "../components/ui/motion/StaggerGroup";
import aboutTeamImage from "../assets/about-team.jpg";

const services = [
  { icon: Code2, title: "Custom Software" },
  { icon: Smartphone, title: "Web & Mobile Apps" },
  { icon: Search, title: "SEO Ranking" },
  { icon: Wrench, title: "Website Maintenance" },
];

const reasons = [
  {
    title: "Client-Centric",
    description: "Your goals shape our priorities and every solution we deliver.",
  },
  {
    title: "Technical Excellence",
    description: "We apply modern technologies and engineering best practices.",
  },
  {
    title: "Innovation Driven",
    description: "We find thoughtful new ways to solve real business challenges.",
  },
  {
    title: "Reliable Support",
    description: "Our partnership continues with dependable post-launch support.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <section className="overflow-hidden bg-[#123B72] py-16 text-white md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2 lg:gap-16">
          <RevealOnScroll>
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-[#BBD5FF]">
              About Us
            </p>
            <h1 className="max-w-2xl font-display text-4xl font-bold leading-tight md:text-5xl">
              Turning innovative ideas into powerful software solutions.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#E1EAF7] md:text-lg">
              At Eliteinova Tech Pvt Ltd, we turn innovative ideas into
              powerful software solutions that help businesses thrive in the
              digital age.
            </p>
          </RevealOnScroll>

          <RevealOnScroll>
            <img
              src={aboutTeamImage}
              alt="A team collaborating around laptops in a creative workspace"
              className="aspect-[16/10] w-full rounded-2xl object-cover shadow-xl shadow-slate-950/20"
              loading="lazy"
            />
          </RevealOnScroll>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <RevealOnScroll>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-trust-blue">
              What We Do
            </p>
            <h2 className="max-w-3xl font-display text-3xl font-bold leading-tight text-navy-ink md:text-4xl">
              Technology that solves real problems and creates lasting value.
            </h2>
            <p className="mt-5 max-w-3xl leading-relaxed text-slate-600">
              We are driven by one goal: to empower organizations with
              technology that streamlines operations and helps businesses
              thrive. We specialize in building scalable, secure solutions
              tailored to your needs.
            </p>
          </RevealOnScroll>

          <StaggerGroup>
            <div className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
              {services.map(({ icon: Icon, title }) => (
                <StaggerItem key={title}>
                  <div className="flex items-center gap-4 border-t border-slate-200 py-5">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-blue-50 text-trust-blue">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-base font-semibold text-navy-ink">
                      {title}
                    </h3>
                  </div>
                </StaggerItem>
              ))}
            </div>
          </StaggerGroup>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <RevealOnScroll>
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-trust-blue">
                Our Approach
              </p>
              <h2 className="font-display text-3xl font-bold leading-tight text-navy-ink md:text-4xl">
                Partnerships built through every stage.
              </h2>
              <p className="mt-5 leading-relaxed text-slate-600">
                We don’t just build software—we build partnerships. Our team
                works closely with clients through discovery, design,
                development, and support. We follow Agile methodologies to
                ensure flexibility, transparency, and timely delivery.
              </p>
            </RevealOnScroll>

            <div className="grid gap-8 sm:grid-cols-2">
              <RevealOnScroll>
                <div className="border-t-2 border-trust-blue pt-5">
                  <p className="text-sm font-semibold uppercase tracking-widest text-trust-blue">
                    Our Mission
                  </p>
                  <p className="mt-3 leading-relaxed text-slate-600">
                    To harness the power of technology to drive innovation and
                    growth for our clients, while upholding the highest
                    standards of quality, integrity, and collaboration.
                  </p>
                </div>
              </RevealOnScroll>
              <RevealOnScroll>
                <div className="border-t-2 border-trust-blue pt-5">
                  <p className="text-sm font-semibold uppercase tracking-widest text-trust-blue">
                    Our Vision
                  </p>
                  <p className="mt-3 leading-relaxed text-slate-600">
                    To be a trusted global technology partner known for
                    delivering intelligent, future-ready software solutions
                    that make a measurable difference.
                  </p>
                </div>
              </RevealOnScroll>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#123B72] py-16 text-white md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-2 lg:gap-16">
          <div>
            <RevealOnScroll>
              <div className="max-w-md">
                <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#BBD5FF]">
                  Why Choose Us?
                </p>
                <h2 className="font-display text-3xl font-bold leading-tight md:text-4xl">
                  A technology partner invested in your success.
                </h2>
                <div className="mt-6 max-w-lg border-l-2 border-[#BBD5FF] pl-4">
                  <p className="text-sm font-semibold text-[#E1EAF7]">
                    Built around your goals. Trusted through every stage.
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#E1EAF7]">
                    Every engagement begins by understanding your goals and
                    what success means to your business. We keep priorities
                    clear, decisions transparent, and support dependable—from
                    discovery and design through launch and ongoing
                    improvement.
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          </div>

          <div>
            <StaggerGroup>
              <div className="grid gap-4 sm:grid-cols-2">
                {reasons.map((reason, index) => (
                  <StaggerItem key={reason.title}>
                    <article className="group relative h-full min-h-48 overflow-hidden rounded-2xl border border-white/15 bg-white/[0.04] p-6 transition-colors hover:bg-white/[0.08]">
                      <span
                        className="absolute right-5 top-2 font-display text-6xl font-bold text-white/[0.06]"
                        aria-hidden="true"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="relative flex size-10 items-center justify-center rounded-full bg-white/10 text-[#BBD5FF]">
                        <Check size={18} aria-hidden="true" />
                      </span>
                      <div className="relative mt-6">
                        <h3 className="font-display text-lg font-semibold">
                          {reason.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#E1EAF7]">
                          {reason.description}
                        </p>
                      </div>
                    </article>
                  </StaggerItem>
                ))}
              </div>
            </StaggerGroup>
          </div>
        </div>
      </section>
    </div>
  );
}
