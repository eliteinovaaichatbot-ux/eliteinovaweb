import { useState } from "react";
import { motion } from "motion/react";
import { Mail, MapPin, Check } from "lucide-react";
import { RevealOnScroll } from "../components/ui/motion/RevealOnScroll";
import { Button } from "../components/ui/button";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="py-24 bg-soft-gray">
      <div className="mx-auto max-w-6xl px-6 grid gap-16 lg:grid-cols-2">
        {/* Left — info */}
        <div>
          <RevealOnScroll>
            <p className="text-sm font-semibold text-trust-blue uppercase tracking-widest mb-3">
              Contact
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-navy-ink leading-tight">
              Let us talk about what you are building.
            </h1>
            <p className="mt-4 text-lg text-slate-600">
              We respond to every serious inquiry within one business day.
            </p>
          </RevealOnScroll>

          <RevealOnScroll>
            <ul className="mt-10 space-y-6">
              <li className="flex items-start gap-3">
                <Mail className="text-trust-blue mt-0.5 shrink-0" size={20} />
                <div>
                  <p className="text-sm font-semibold text-navy-ink">Email</p>
                  <p className="text-sm text-slate-600">
                    eliteinovatechpvtltd@gmail.com
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="text-trust-blue mt-0.5 shrink-0" size={20} />
                <div>
                  <p className="text-sm font-semibold text-navy-ink">Office</p>
                  <p className="text-sm text-slate-600">
                    30/1A Devraj Nagar, Shanmugasundaram Street, Saligramam,
                    Chennai 600093
                  </p>
                </div>
              </li>
            </ul>
          </RevealOnScroll>
        </div>

        {/* Right — form */}
        <RevealOnScroll>
          <div className="rounded-2xl border border-slate-300 bg-pure-white p-8">
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-16 text-center"
              >
                <div className="w-12 h-12 rounded-full bg-trust-blue/10 flex items-center justify-center mb-4">
                  <Check className="text-trust-blue" size={24} />
                </div>
                <h3 className="font-display font-semibold text-lg text-navy-ink">
                  Message received.
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  We will get back to you within one business day.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {[
                  { label: "Name", type: "text", placeholder: "Your name" },
                  { label: "Email", type: "email", placeholder: "you@company.com" },
                  { label: "Company", type: "text", placeholder: "Company name" },
                ].map((f) => (
                  <div key={f.label}>
                    <label className="block text-sm font-medium text-navy-ink mb-1.5">
                      {f.label}
                    </label>
                    <input
                      type={f.type}
                      required
                      placeholder={f.placeholder}
                      className="w-full rounded-lg border border-slate-300 bg-soft-gray/50 px-4 py-2.5 text-sm text-navy-ink outline-none transition focus:border-trust-blue focus:ring-2 focus:ring-trust-blue/20"
                    />
                  </div>
                ))}
                <div>
                  <label className="block text-sm font-medium text-navy-ink mb-1.5">
                    Project details
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="What are you looking to build?"
                    className="w-full rounded-lg border border-slate-300 bg-soft-gray/50 px-4 py-2.5 text-sm text-navy-ink outline-none transition focus:border-trust-blue focus:ring-2 focus:ring-trust-blue/20 resize-none"
                  />
                </div>
                <Button type="submit" className="w-full" size="lg">
                  Send Message
                </Button>
              </form>
            )}
          </div>
        </RevealOnScroll>
      </div>
    </div>
  );
}