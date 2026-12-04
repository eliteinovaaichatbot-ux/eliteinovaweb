import { RevealOnScroll } from "../components/ui/motion/RevealOnScroll";
import { StaggerGroup, StaggerItem } from "../components/ui/motion/StaggerGroup";
import { Code2, Globe, Layers, Smartphone } from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Backend & API Engineering",
    desc: "Python, Django, Flask, Java, and Spring Boot services designed for reliability, observability, and horizontal scale.",
    points: ["REST & GraphQL APIs", "Database design & optimization", "Cloud-native deployment"],
  },
  {
    icon: Globe,
    title: "Web Portals & Platforms",
    desc: "Secure, role-based web portals that digitize complex business workflows without sacrificing usability.",
    points: ["Customer & partner portals", "Workflow automation", "SSO & access control"],
  },
  {
    icon: Smartphone,
    title: "Mobile App Design & Development",
    desc: "Creating user-friendly mobile apps with intuitive design and robust functionality for iOS and Android.",
    points: ["iOS & Android applications", "Intuitive, user-friendly interfaces", "Robust mobile functionality"],
  },
  
  {
    icon: Layers,
    title: "Custom Software Delivery",
    desc: "End-to-end product development — from architecture and UI to deployment and ongoing support.",
    points: ["Product discovery", "Full-stack implementation", "Maintenance & SLAs"],
  },
];

export default function ServicesPage() {
  return (
    <div className="py-24 bg-soft-gray">
      <div className="mx-auto max-w-7xl px-6">
        <RevealOnScroll>
          <p className="text-sm font-semibold text-trust-blue uppercase tracking-widest mb-3">
            Services
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-navy-ink max-w-2xl leading-tight">
            Engineering services built around your roadmap.
          </h1>
        </RevealOnScroll>

        <StaggerGroup>
          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {services.map((s) => (
              <StaggerItem key={s.title}>
                <div className="h-full rounded-2xl border border-slate-300 bg-pure-white p-8">
                  <s.icon size={32} className="text-trust-blue mb-5" />
                  <h2 className="font-display font-semibold text-xl text-navy-ink mb-2">
                    {s.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">
                    {s.desc}
                  </p>
                  <ul className="space-y-2">
                    {s.points.map((p) => (
                      <li
                        key={p}
                        className="text-sm text-slate-600 flex items-center gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-trust-blue shrink-0" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            ))}
          </div>
        </StaggerGroup>
      </div>
    </div>
  );
}