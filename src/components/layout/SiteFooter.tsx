import { Link } from "react-router-dom";
import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import logo from "../../assets/eliteinova-logo.png";
import { products } from "../../data/products";

export function SiteFooter() {
  return (
    <footer className="bg-navy-ink text-white/80">
      <div className="mx-auto grid max-w-7xl gap-x-8 gap-y-10 px-6 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link
            to="/"
            aria-label="EliteInnova Tech home"
            className="mb-5 inline-flex items-center gap-3"
          >
            <img
              src={logo}
              alt="EliteInova Tech Pvt Ltd"
              className="h-20 w-20 object-contain"
            />
            <span className="font-display text-lg font-bold leading-snug text-sky-400">
              EliteInnova
              <br />
              Tech Pvt Ltd
            </span>
          </Link>
          <p className="max-w-sm text-sm leading-relaxed">
            Engineering scalable software and exceptional teams for growing
            enterprises. Built in Chennai, delivered globally.
          </p>
        </div>

        <div>
          <h2 className="mb-4 border-b border-white/25 pb-3 text-sm font-bold uppercase tracking-wide text-white">
            Our Products
          </h2>
          <ul className="space-y-3 text-sm leading-relaxed">
            {products.map((product) => (
              <li key={product.name}>
                <a
                  href={product.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  {product.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 border-b border-white/25 pb-3 text-sm font-bold uppercase tracking-wide text-white">
            Quick Links
          </h2>
          <ul className="space-y-3 text-sm">
            {["About", "Services", "Products", "Careers", "Contact"].map((item) => (
              <li key={item}>
                <Link
                  to={`/${item.toLowerCase()}`}
                  className="transition-colors hover:text-white"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 border-b border-white/25 pb-3 text-sm font-bold uppercase tracking-wide text-white">
            Contact Info
          </h2>
          <ul className="space-y-4 text-sm leading-relaxed">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0 text-sky-400" />
              <span>
                30/1A Devraj Nagar, Shanmugasundaram Street, Saligramam,
                Chennai 600093
              </span>
            </li>
            <li className="flex items-start gap-2">
              <Phone size={16} className="mt-0.5 shrink-0 text-sky-400" />
              <a href="tel:+917397260093" className="transition-colors hover:text-white">
                +91 73972 60093
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Mail size={16} className="mt-0.5 shrink-0 text-sky-400" />
              <a
                href="mailto:info@eliteinovatechpvtltd.com"
                className="break-all transition-colors hover:text-white"
              >
                info@eliteinovatechpvtltd.com
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Clock3 size={16} className="mt-0.5 shrink-0 text-sky-400" />
              <span>10:00 AM – 6:00 PM</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col sm:flex-row justify-between gap-2 text-xs text-white/50">
          <span>
            © {new Date().getFullYear()} EliteInnova Tech Private Limited. All
            rights reserved.
          </span>
          <span>CIN: U63120TN2025PTC187047</span>
        </div>
      </div>
    </footer>
  );
}