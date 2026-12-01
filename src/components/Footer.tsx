import { useEffect, useState } from "react";
import { ExternalLink, Facebook, Instagram, MapPin, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { gymConfig } from "../config/types";
import { safeUrl } from "../utils/links";

const QUICK_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Facilities", href: "#facilities" },
  { label: "Programs", href: "#programs" },
  { label: "Trainers", href: "#trainers" },
  { label: "Membership", href: "#membership" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  const [legalDoc, setLegalDoc] = useState<"privacy" | "terms" | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLegalDoc(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const year = new Date().getFullYear();

  return (
    <footer className="bg-surface border-t border-white/10 pt-16 pb-10">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a href="#home" className="inline-flex items-center gap-2.5">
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
                  className="w-8 h-8 rounded-md bg-accent flex items-center justify-center font-display font-bold text-base tracking-wider"
                >
                  {gymConfig.logo.monogram}
                </span>
              )}
              <span className="font-display font-bold text-xl tracking-wide text-[#F5F6F7] uppercase">
                {gymConfig.name}
              </span>
            </a>

            <p className="mt-4 text-sm text-[#9DA3AE] leading-relaxed max-w-sm">
              {gymConfig.footer.description}
            </p>

            {/* Social & Google Business Links */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href={safeUrl(gymConfig.social.instagram, "#contact")}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-md bg-canvas border border-white/10 hover:border-accent/60 text-[#D2D6DC] hover:text-accent flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={safeUrl(gymConfig.social.facebook, "#contact")}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-md bg-canvas border border-white/10 hover:border-accent/60 text-[#D2D6DC] hover:text-accent flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={safeUrl(gymConfig.google.profileUrl, "#reviews")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-md bg-canvas border border-white/10 hover:border-accent/60 text-xs font-medium text-[#D2D6DC] hover:text-accent transition-colors whitespace-nowrap"
              >
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Google Profile</span>
                <ExternalLink className="w-3 h-3 opacity-70" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F5F6F7]">
              Navigation
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#9DA3AE] hover:text-accent transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Summary */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F5F6F7]">
              Contact
            </h3>
            <div className="mt-4 space-y-2.5 text-sm text-[#9DA3AE]">
              <p className="leading-relaxed">
                {gymConfig.contact.addressLine1}
                <br />
                {gymConfig.contact.addressLine2}
              </p>
              <p>
                <a
                  href={safeUrl(`tel:${gymConfig.contact.phoneHref}`, "#contact")}
                  className="hover:text-accent transition-colors tabular-nums"
                >
                  {gymConfig.contact.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={safeUrl(`mailto:${gymConfig.contact.email}`, "#contact")}
                  className="hover:text-accent transition-colors break-all"
                >
                  {gymConfig.contact.email}
                </a>
              </p>
            </div>
          </div>

          {/* Hours Summary */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F5F6F7]">
              Hours
            </h3>
            <dl className="mt-4 space-y-2.5 text-xs text-[#9DA3AE]">
              {gymConfig.contact.openingHours.map((item) => (
                <div key={item.days}>
                  <dt className="text-[#D2D6DC] font-medium">{item.days}</dt>
                  <dd className="font-mono tabular-nums mt-0.5">{item.hours}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#9DA3AE]">
          <p>
            © {year} {gymConfig.footer.copyrightHolder}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setLegalDoc("privacy")}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalDoc("terms")}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms & Conditions
            </button>
          </div>
        </div>
      </div>

      {/* Privacy Policy & Terms Modal */}
      <AnimatePresence>
        {legalDoc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setLegalDoc(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="legal-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl max-h-[82vh] overflow-y-auto rounded-xl bg-surface border border-white/12 p-6 sm:p-8"
            >
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/10">
                <h2
                  id="legal-modal-title"
                  className="font-display font-bold text-2xl uppercase text-[#F5F6F7]"
                >
                  {legalDoc === "privacy"
                    ? "Privacy Policy"
                    : "Terms & Conditions"}
                </h2>
                <button
                  type="button"
                  onClick={() => setLegalDoc(null)}
                  aria-label="Close legal notice"
                  className="w-9 h-9 rounded-md bg-canvas border border-white/12 text-white flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {legalDoc === "privacy" ? (
                <div className="mt-5 space-y-4 text-sm text-[#B8BEC8] leading-relaxed">
                  <p>
                    {gymConfig.name} respects your privacy. Contact details
                    submitted through our enquiry form (such as name, phone
                    number, email, and preferred membership plan) are used
                    solely to respond to your membership or trial-visit
                    request.
                  </p>
                  <p>
                    We do not sell or rent visitor contact details to third
                    parties. If you choose to message us via WhatsApp or view
                    reviews on Google, those interactions are governed by
                    WhatsApp and Google privacy policies respectively.
                  </p>
                  <p>
                    To request deletion of an enquiry record, email{" "}
                    <span className="text-[#F5F6F7]">{gymConfig.contact.email}</span>.
                  </p>
                </div>
              ) : (
                <div className="mt-5 space-y-4 text-sm text-[#B8BEC8] leading-relaxed">
                  <p>
                    Membership fees, freeze policies, personal training
                    schedules, and operating hours displayed on this website
                    are subject to confirmation at the {gymConfig.name} front
                    desk at the time of registration.
                  </p>
                  <p>
                    All members are expected to follow studio safety
                    guidelines, re-rack weights after use, wear clean indoor
                    athletic footwear, and consult a qualified physician before
                    beginning a new exercise program if they have medical
                    conditions.
                  </p>
                  <p>
                    Before publishing any member photograph or testimonial,
                    explicit written consent is obtained from the individual.
                  </p>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
