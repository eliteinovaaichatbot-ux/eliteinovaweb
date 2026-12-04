import { Link } from "react-router-dom";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Code2,
  Globe,
  Layers,
  Mail,
  MessageCircle,
  Palette,
  Phone,
  Search,
  Smartphone,
} from "lucide-react";
import { SplitText } from "../components/ui/motion/SplitText";
import { RevealOnScroll } from "../components/ui/motion/RevealOnScroll";
import { StaggerGroup, StaggerItem } from "../components/ui/motion/StaggerGroup";
import { Button } from "../components/ui/button";
import bannerImage from "../assets/banner1.jpg";
import aboutTeamImage from "../assets/about-team.jpg";
import developmentImage from "../assets/web-mobile-development.jpg";
import angularIcon from "../assets/icon-png/angular.png";
import figmaIcon from "../assets/icon-png/figma.png";
import firebaseIcon from "../assets/icon-png/firebase.png";
import gcpIcon from "../assets/icon-png/gcp.png";
import gitIcon from "../assets/icon-png/git.png";
import javaIcon from "../assets/icon-png/java.png";
import javascriptIcon from "../assets/icon-png/js.png";
import azureIcon from "../assets/icon-png/microsoft_azure.png";
import mysqlIcon from "../assets/icon-png/Mysql.png";
import nodejsIcon from "../assets/icon-png/nodejs.png";
import phpIcon from "../assets/icon-png/php.png";
import pythonIcon from "../assets/icon-png/python.png";
import reactIcon from "../assets/icon-png/reactjs.png";
import shopifyIcon from "../assets/icon-png/Shopify.png";
import wordpressIcon from "../assets/icon-png/wordpress.png";
import { products } from "../data/products";
import { useRef } from "react";

const services = [
  {
    icon: Code2,
    title: "Backend Engineering",
    desc: "Python, Django, Flask, Java, and Spring Boot APIs built for scale.",
  },
  {
    icon: Globe,
    title: "Web Portals & Platforms",
    desc: "Secure, high-performance web portals tailored to your operations.",
  },
  {
    icon: Smartphone,
    title: "Mobile App Design & Development",
    desc: "Creating user-friendly mobile apps with intuitive design and robust functionality for iOS and Android.",
  },
  {
    icon: Layers,
    title: "Custom Software",
    desc: "End-to-end product delivery from architecture to deployment.",
  },
];

const processSteps = [
  { step: "01", title: "Discover", desc: "We map your goals, constraints, and success criteria." },
  { step: "02", title: "Architect", desc: "System design, stack selection, and delivery roadmap." },
  { step: "03", title: "Build", desc: "Iterative development with continuous feedback loops." },
  { step: "04", title: "Scale", desc: "Deployment, monitoring, and long-term optimization." },
];

const heroHighlights = [
  { icon: Smartphone, label: "Web & Mobile Apps" },
  { icon: Palette, label: "UI/UX Design" },
  { icon: Building2, label: "Enterprise Solutions" },
  { icon: Search, label: "SEO & Maintenance" },
];

const technologyLogos = [
  { name: "Node.js", icon: nodejsIcon },
  { name: "WordPress", icon: wordpressIcon },
  { name: "React", icon: reactIcon },
  { name: "Shopify", icon: shopifyIcon },
  { name: "Python", icon: pythonIcon },
  { name: "PHP", icon: phpIcon },
  { name: "MySQL", icon: mysqlIcon },
  { name: "Java", icon: javaIcon },
  { name: "JavaScript", icon: javascriptIcon },
  { name: "Angular", icon: angularIcon },
  { name: "Microsoft Azure", icon: azureIcon },
  { name: "Firebase", icon: firebaseIcon },
  { name: "Figma", icon: figmaIcon },
  { name: "Git", icon: gitIcon },
  { name: "Google Cloud Platform", icon: gcpIcon },
];

export default function HomePage() {
  const heroRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const orbY = useTransform(scrollYProgress, [0, 1], [0, -120]);

  return (
    <>
      {/* ── HERO ── */}
      <section
        ref={heroRef}
        className="relative overflow-hidden bg-pure-white"
      >
        <img
          src={bannerImage}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-[30%_center] md:object-center"
        />
        <motion.div
          style={{ y: orbY }}
          className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-trust-blue/10 blur-[120px] pointer-events-none"
        />
        <motion.div
          style={{ y: orbY }}
          className="absolute -bottom-40 -left-40 w-[400px] h-[400px] rounded-full bg-slate-300/40 blur-[100px] pointer-events-none"
        />

        <div className="relative mx-auto max-w-7xl px-6 py-28 md:py-40">
          <SplitText
            text="Build Better Software. Grow with Confidence."
            className="font-display text-4xl md:text-5xl font-bold text-navy-ink max-w-xl leading-[1.1]"
          />

          <RevealOnScroll>
            <p className="mt-6 max-w-lg text-lg text-slate-600 leading-relaxed">
              EliteInnova creates custom software, web platforms, and mobile
              apps that simplify operations and help businesses scale.
            </p>
          </RevealOnScroll>

          <RevealOnScroll>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button asChild size="lg">
                <Link to="/contact">
                  Discuss Your Project <ArrowRight className="ml-2" size={18} />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/services">Explore Services</Link>
              </Button>
            </div>
          </RevealOnScroll>

          <RevealOnScroll>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href="mailto:info@eliteinovatechpvtltd.com"
                className="inline-flex min-w-0 items-center gap-2 text-sm font-medium text-navy-ink transition-colors hover:text-trust-blue focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-trust-blue"
              >
                <Mail
                  size={18}
                  className="shrink-0 text-trust-blue"
                  aria-hidden="true"
                />
                <span className="break-all">
                  info@eliteinovatechpvtltd.com
                </span>
              </a>

              <a
                href="tel:+917397260093"
                className="inline-flex items-center gap-2 text-sm font-medium text-navy-ink transition-colors hover:text-trust-blue focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-trust-blue"
              >
                <Phone
                  size={18}
                  className="shrink-0 text-trust-blue"
                  aria-hidden="true"
                />
                <span>+91 73972 60093</span>
              </a>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section className="bg-[#123B72] py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2 lg:gap-16">
          <RevealOnScroll>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#BBD5FF]">
              GET TO KNOW US
            </p>
            <h2 className="max-w-xl font-display text-3xl font-bold leading-tight text-white md:text-4xl">
              Turning Innovative Ideas Into Powerful Software Solutions.
            </h2>
            <p className="mt-5 max-w-xl leading-relaxed text-[#E1EAF7]">
              At Eliteinova Tech Pvt Ltd, we turn innovative ideas into powerful
              software solutions that help businesses thrive in the digital
              age. We are driven by a single goal: to empower organizations
              with technology that solves real-world problems, streamlines
              operations, and creates lasting value.
            </p>
            <Button
              asChild
              size="lg"
              className="mt-8 bg-white px-5 text-[#123B72] hover:bg-slate-100"
            >
              <a
                href="https://www.eliteinovatechpvtltd.com/html/about.html"
                target="_blank"
                rel="noopener noreferrer"
              >
                Discover Our Story
                <ArrowRight className="ml-2" size={18} />
              </a>
            </Button>
          </RevealOnScroll>

          <RevealOnScroll>
            <div className="overflow-hidden rounded-2xl shadow-xl shadow-slate-950/20">
              <img
                src={aboutTeamImage}
                alt="Software development team collaborating around laptops"
                loading="lazy"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* ── WEB & MOBILE DEVELOPMENT ── */}
      <section className="overflow-hidden bg-pure-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:gap-10 md:py-24 lg:gap-16 lg:py-28">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-trust-blue">
              Web &amp; Mobile App Development
            </p>
            <SplitText
              text="We Build Customized Web & Mobile Applications for Your Business."
              className="max-w-2xl font-display text-4xl font-bold leading-[1.1] text-navy-ink sm:text-5xl lg:text-[3.5rem]"
            />

            <RevealOnScroll>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                We turn your ideas into digital success with innovative UI/UX
                design, scalable development, and seamless functionality. From
                enterprise solutions to SEO optimization and ongoing
                maintenance, we help businesses transform ideas into impactful,
                scalable digital products.
              </p>
            </RevealOnScroll>

            <RevealOnScroll>
              <Button asChild size="lg" className="mt-8 px-5">
                <Link to="/contact">
                  Book a Free Consultation
                  <ArrowRight className="ml-2" size={18} />
                </Link>
              </Button>
            </RevealOnScroll>

            <div className="mt-9 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-slate-200 pt-6">
              {heroHighlights.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2.5">
                  <Icon
                    size={18}
                    className="shrink-0 text-trust-blue"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-medium leading-snug text-slate-700 sm:text-sm">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <RevealOnScroll>
            <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-xl shadow-slate-900/10">
              <img
                src={developmentImage}
                alt="Laptop displaying a code editor at a software developer's workspace"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* ── TRUST BAR ── */}
      <section className="bg-soft-gray border-y border-slate-300 py-5 overflow-hidden">
        <div className="flex whitespace-nowrap animate-[marquee_30s_linear_infinite]">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex shrink-0 items-center gap-16 px-8">
              {["Backend Engineering", "Web Portals", "Custom Software", "API Development"].map(
                (item) => (
                  <span
                    key={item}
                    className="text-sm font-medium tracking-wide uppercase text-slate-600"
                  >
                    {item}
                  </span>
                )
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="py-24 bg-[#123B72]">
        <div className="mx-auto max-w-7xl px-6">
          <RevealOnScroll>
            <p className="text-sm font-semibold text-[#BBD5FF] uppercase tracking-widest mb-3">
              What we do
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white max-w-xl">
              Capabilities that compound your advantage.
            </h2>
          </RevealOnScroll>

          <StaggerGroup>
            <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {services.map((s) => (
                <StaggerItem key={s.title}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    className="group h-full rounded-2xl border border-slate-300 bg-pure-white p-6 transition-colors hover:border-trust-blue/40 hover:bg-soft-gray"
                  >
                    <s.icon
                      size={28}
                      className="text-[#2456B5] mb-4 transition-transform group-hover:rotate-6"
                    />
                    <h3 className="font-display font-semibold text-lg text-[#14233B] mb-2">
                      {s.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {s.desc}
                    </p>
                  </motion.div>
                </StaggerItem>
              ))}
            </div>
          </StaggerGroup>
        </div>
      </section>

      {/* ── PRODUCTS ── */}
      <section className="bg-pure-white py-10 md:py-12">
        <div className="mx-auto max-w-7xl px-6">
          <RevealOnScroll>
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-trust-blue">
              Our products
            </p>
            <h2 className="max-w-2xl font-display text-3xl font-bold text-navy-ink md:text-4xl">
              Digital platforms for life’s important moments.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 md:text-base">
              Discover EliteInnova products built to help people find meaningful
              connections and the right place to call home.
            </p>
          </RevealOnScroll>

          <StaggerGroup>
            <div className="mt-6 grid gap-5 lg:grid-cols-2">
              {products.map((product) => (
                <StaggerItem key={product.name}>
                  <article className="group grid h-full overflow-hidden rounded-2xl border border-slate-200 bg-white transition-shadow duration-300 hover:shadow-lg hover:shadow-slate-900/10 sm:grid-cols-[0.78fr_1.22fr]">
                    <motion.div
                      initial={
                        shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }
                      }
                      whileInView={
                        shouldReduceMotion
                          ? undefined
                          : { opacity: 1, scale: 1 }
                      }
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      className="relative min-h-[180px] overflow-hidden sm:min-h-0"
                    >
                      <motion.img
                        src={product.image}
                        alt={product.imageAlt}
                        loading="lazy"
                        decoding="async"
                        whileHover={
                          shouldReduceMotion ? undefined : { scale: 1.04 }
                        }
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    </motion.div>
                    <div className="p-4 md:p-5">
                      <p className="text-xs font-semibold uppercase tracking-widest text-trust-blue">
                        {product.category}
                      </p>
                      <h3 className="mt-2 font-display text-xl font-semibold leading-tight text-navy-ink md:text-2xl">
                        {product.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {product.summary}
                      </p>
                      <a
                        href={product.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link mt-4 inline-flex items-center gap-2 border-b border-trust-blue/40 pb-1 text-sm font-semibold text-trust-blue transition-colors hover:border-trust-blue"
                      >
                        {product.action}
                        <ArrowUpRight
                          size={16}
                          className="transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </article>
                </StaggerItem>
              ))}
            </div>
          </StaggerGroup>
          <div className="mt-4 flex justify-center">
            <Button asChild variant="outline" size="lg">
              <Link to="/products">
                Explore all products <ArrowRight className="ml-2" size={18} />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="bg-[#123B72] py-24">
        <div className="mx-auto max-w-7xl px-6">
          <RevealOnScroll>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#BBD5FF]">
              How we work
            </p>
            <h2 className="font-display text-3xl font-bold text-white md:text-4xl">
              A delivery process built for clarity.
            </h2>
          </RevealOnScroll>

          <StaggerGroup>
            <div className="mt-14 grid gap-8 md:grid-cols-4">
              {processSteps.map((s) => (
                <StaggerItem key={s.step}>
                  <div className="relative">
                    <span className="font-display text-5xl font-bold text-white/20">
                      {s.step}
                    </span>
                    <h3 className="mb-1 mt-2 font-display text-lg font-semibold text-white">
                      {s.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#E1EAF7]">
                      {s.desc}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </div>
          </StaggerGroup>

          <div className="mt-16 border-t border-white/20 pt-10">
            <RevealOnScroll>
              <h3
                id="home-technology-heading"
                className="mb-7 text-center text-xs font-semibold uppercase tracking-[0.2em] text-[#BBD5FF]"
              >
                Technologies we work with
              </h3>
            </RevealOnScroll>
            <div className="technology-marquee py-3">
              <div className="technology-marquee-track">
                {[false, true].map((isDuplicate) => (
                  <ul
                    key={String(isDuplicate)}
                    aria-label={isDuplicate ? undefined : "Technology logos"}
                    aria-hidden={isDuplicate}
                    className="technology-marquee-group"
                  >
                    {technologyLogos.map(({ name, icon }, index) => (
                      <li
                        key={name}
                        className="technology-wave flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-white p-2 shadow-sm sm:h-[76px] sm:w-[76px]"
                        style={{ animationDelay: `${index * 0.16}s` }}
                      >
                        <img
                          src={icon}
                          alt=""
                          aria-hidden="true"
                          className="h-10 w-10 object-contain"
                        />
                        <span className="sr-only">{name}</span>
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="relative overflow-hidden bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <RevealOnScroll>
            <p className="text-center text-sm font-semibold text-trust-blue">
              Trusted by businesses for reliable business solutions
            </p>
            <h2 className="mx-auto mt-4 max-w-4xl font-display text-4xl font-bold leading-tight text-navy-ink md:text-5xl">
              Web &amp; Mobile App Design Development Expert
            </h2>
            <motion.div
              whileHover={shouldReduceMotion ? undefined : { y: -5, scale: 1.06 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
              transition={{ type: "spring", stiffness: 420, damping: 16 }}
              className="mt-8 inline-block"
            >
              <Button
                asChild
                size="lg"
                variant="outline"
                className="group h-12 rounded-full border-2 border-trust-blue bg-white px-7 text-navy-ink shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-trust-blue hover:text-white hover:shadow-xl hover:shadow-trust-blue/30 focus-visible:bg-trust-blue focus-visible:text-white motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <Link to="/contact">
                  <span className="flex size-6 items-center justify-center rounded-full bg-[#25D366] text-white transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110">
                    <MessageCircle size={15} aria-hidden="true" />
                  </span>
                  Book an appointment now
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </Button>
            </motion.div>
          </RevealOnScroll>
        </div>
      </section>
    </>
  );
}