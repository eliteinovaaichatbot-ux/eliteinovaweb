import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import { Button } from "../../components/ui/button";
import logo from "../../assets/eliteinova-logo.png";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/products", label: "Products" },
  { to: "/careers", label: "Careers" },
  { to: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-200 bg-white/95 shadow-md backdrop-blur-md"
          : "border-b border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-6">
        <Link to="/" className="flex shrink-0 items-center gap-3">
          <img
            src={logo}
            alt=""
            aria-hidden="true"
            className="h-12 w-12 object-contain"
          />
          <span className="flex flex-col">
            <span className="font-display text-[15px] font-bold leading-tight text-navy-ink">
              Eliteinova
            </span>
            <span className="text-xs font-semibold leading-tight text-slate-600">
              Tech Pvt Ltd
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-4 md:flex lg:gap-8">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `group relative py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? "text-trust-blue"
                    : "text-slate-700 hover:text-navy-ink"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-0.5 origin-left rounded-full bg-trust-blue transition-transform duration-200 ${
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <Button asChild size="sm" className="ml-auto mr-4 hidden md:inline-flex">
          <Link to="/contact">Get in Touch</Link>
        </Button>

        {/* Mobile toggle */}
        <button
          type="button"
          className="rounded-md p-2 text-navy-ink transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-trust-blue md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile sheet */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -8 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: -8 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            id="mobile-navigation"
            className="overflow-hidden border-t border-slate-200 bg-white/95 backdrop-blur-md md:hidden"
          >
            <nav className="flex flex-col gap-1 px-6 py-4">
              {nav.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `border-l-2 px-3 py-2.5 text-sm font-semibold transition-colors ${
                      isActive
                        ? "border-trust-blue bg-blue-50 text-trust-blue"
                        : "border-transparent text-slate-700 hover:bg-slate-50 hover:text-trust-blue"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}