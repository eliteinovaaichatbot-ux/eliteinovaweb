import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { RevealOnScroll } from "../components/ui/motion/RevealOnScroll";
import { StaggerGroup, StaggerItem } from "../components/ui/motion/StaggerGroup";
import { Button } from "../components/ui/button";
import { products } from "../data/products";

export default function ProductsPage() {
  return (
    <div className="bg-pure-white">
      <section className="border-b border-slate-200 bg-soft-gray py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <RevealOnScroll>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-trust-blue">
              Our Products
            </p>
            <h1 className="max-w-3xl font-display text-4xl font-bold leading-tight text-navy-ink md:text-5xl">
              Purpose-built products for real-life decisions.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
              Discover the platforms from EliteInnova designed to simplify
              meaningful connections and confident property choices.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <StaggerGroup>
          <div className="mx-auto max-w-7xl space-y-12 px-6">
            {products.map((product, index) => (
              <StaggerItem key={product.name}>
                <article className="grid overflow-hidden rounded-3xl border border-slate-200 bg-pure-white shadow-sm lg:grid-cols-[1.05fr_0.95fr]">
                  <div
                    className={`min-h-[280px] overflow-hidden lg:min-h-[520px] ${
                      index % 2 === 1 ? "lg:order-2" : ""
                    }`}
                  >
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                      loading={index === 0 ? "eager" : "lazy"}
                    />
                  </div>

                  <div
                    className={`flex flex-col justify-center p-7 sm:p-10 lg:p-12 ${
                      index % 2 === 1 ? "lg:order-1" : ""
                    }`}
                  >
                    <p className="text-xs font-semibold uppercase tracking-widest text-trust-blue">
                      {product.category}
                    </p>
                    <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-navy-ink md:text-4xl">
                      {product.name}
                    </h2>
                    <p className="mt-4 text-lg font-medium text-slate-800">
                      {product.tagline}
                    </p>
                    <p className="mt-4 leading-relaxed text-slate-600">
                      {product.description}
                    </p>

                    <ul className="mt-6 space-y-3">
                      {product.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-3 text-sm leading-relaxed text-slate-700"
                        >
                          <CheckCircle2
                            size={18}
                            className="mt-0.5 shrink-0 text-trust-blue"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-6 border-l-2 border-trust-blue pl-4 text-sm leading-relaxed text-slate-600">
                      <span className="font-semibold text-navy-ink">For:</span>{" "}
                      {product.audience}
                    </p>

                    <Button asChild size="lg" className="mt-8 w-fit">
                      <a
                        href={product.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {product.action}
                        <ArrowUpRight size={18} aria-hidden="true" />
                      </a>
                    </Button>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </div>
        </StaggerGroup>
      </section>
    </div>
  );
}
