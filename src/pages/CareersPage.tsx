import { RevealOnScroll } from "../components/ui/motion/RevealOnScroll";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";

const roles = [
  {
    title: "Python Backend Developer",
    type: "Full-time · Chennai / Remote",
    desc: "Design and build Django/Flask services, own API contracts, and work closely with product and frontend teams.",
  },
  {
    title: "Java Backend Developer",
    type: "Full-time · Chennai / Hybrid",
    desc: "Build Spring Boot microservices, contribute to system design, and maintain high-throughput integrations.",
  },
  {
    title: "Technical Recruiter",
    type: "Full-time · Chennai",
    desc: "Own the engineering hiring pipeline — sourcing, screening, and coordinating with client teams.",
  },
];

export default function CareersPage() {
  return (
    <div className="py-24 bg-pure-white">
      <div className="mx-auto max-w-4xl px-6">
        <RevealOnScroll>
          <p className="text-sm font-semibold text-trust-blue uppercase tracking-widest mb-3">
            Careers
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-navy-ink leading-tight">
            Build things that matter with people who care.
          </h1>
          <p className="mt-4 text-lg text-slate-600 max-w-xl">
            We are a small, focused team. If you want ownership over real
            outcomes, we would like to hear from you.
          </p>
        </RevealOnScroll>

        <RevealOnScroll>
          <div className="mt-16">
            <Accordion className="space-y-3">
              {roles.map((role) => (
                <AccordionItem
                  key={role.title}
                  value={role.title}
                  className="rounded-xl border border-slate-300 bg-soft-gray/40 px-6"
                >
                  <AccordionTrigger className="text-left font-display font-semibold text-navy-ink hover:no-underline">
                    <div>
                      <span>{role.title}</span>
                      <span className="block text-xs font-normal text-slate-600 mt-1">
                        {role.type}
                      </span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-slate-600 leading-relaxed pb-4">
                    {role.desc}
                    <p className="mt-3 text-trust-blue font-medium">
                      Email your CV to eliteinovatechpvtltd@gmail.com
                    </p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </RevealOnScroll>
      </div>
    </div>
  );
}