import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { ScrollProgress } from "../../components/ui/motion/ScrollProgress";
import { pageTransition } from "../../lib/motion-presets";

export function PageShell() {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-soft-gray">
      <ScrollProgress />
      <SiteHeader />
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          variants={pageTransition}
          initial="initial"
          animate="animate"
          exit="exit"
          className="flex-1 pt-16"
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>
      <SiteFooter />
    </div>
  );
}