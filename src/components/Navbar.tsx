import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { gymConfig } from "../config/types";

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Facilities", href: "#facilities" },
  { label: "Programs", href: "#programs" },
  { label: "Trainers", href: "#trainers" },
  { label: "Membership", href: "#membership" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

interface NavbarProps {
  onJoinClick: () => void;
}

export function Navbar({ onJoinClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? "bg-[#0C0D0E]/92 backdrop-blur-md border-b border-white/10"
          : "bg-gradient-to-b from-[#0C0D0E]/85 to-transparent"
      }`}
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Mark & Wordmark (single line, no descriptor tags) */}
        <a
          href="#home"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 ring-accent rounded-sm"
        >
          {gymConfig.logo.imageUrl ? (
            <img
              src={gymConfig.logo.imageUrl}
              alt={gymConfig.logo.alt}
              className="h-8 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          ) : (
            <span
              aria-hidden="true"
              className="w-8 h-8 rounded-md bg-accent flex items-center justify-center font-display font-bold text-base tracking-wider shrink-0"
            >
              {gymConfig.logo.monogram}
            </span>
          )}
          <span className="font-display font-bold text-xl tracking-wide text-[#F5F6F7] uppercase whitespace-nowrap">
            {gymConfig.name}
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-6"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 text-[13px] font-medium text-[#C8CDD5] hover:text-white transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[var(--gym-primary)] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA + Responsive Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onJoinClick}
            className="hidden sm:inline-flex items-center justify-center bg-accent font-semibold text-xs tracking-wider uppercase px-5 py-2.5 rounded-md transition-transform duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C0D0E] ring-accent"
          >
            Join Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileOpen}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-white/12 text-[#F5F6F7] hover:border-white/30 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 ring-accent"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Animated Mobile / Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="xl:hidden bg-[#0C0D0E]/98 border-b border-white/10 px-6 pb-6 pt-3"
          >
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-1 max-w-2xl mx-auto">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleLinkClick}
                  className="py-3 text-sm font-medium text-[#D2D6DC] hover:text-accent border-b border-white/6 transition-colors whitespace-nowrap"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="mt-5 max-w-2xl mx-auto flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onJoinClick();
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center bg-accent font-semibold text-xs tracking-wider uppercase px-6 py-3 rounded-md whitespace-nowrap cursor-pointer"
              >
                Join Now
              </button>
              <a
                href="#membership"
                onClick={handleLinkClick}
                className="w-full sm:w-auto inline-flex items-center justify-center border border-white/15 text-white hover:border-white/35 font-medium text-xs tracking-wider uppercase px-6 py-3 rounded-md whitespace-nowrap transition-colors"
              >
                View Plans
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
