import { useState } from "react";
import { ChevronDown, MessageCircle, MessageSquareText } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { gymConfig } from "../config/types";
import { buildWhatsAppUrl } from "../utils/links";

interface FAQProps {
  onOpenChatbot: () => void;
}

export function FAQ({ onOpenChatbot }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (gymConfig.faqs.length === 0) return null;

  return (
    <section
      id="faq"
      className="py-20 sm:py-28 bg-surface border-t border-white/8"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Sticky Header */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <p className="text-sm font-medium text-accent mb-3">
              Common Questions
            </p>
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-[#F5F6F7] uppercase leading-[1.04] tracking-tight text-balance">
              Everything you should know before your first visit.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#9DA3AE] leading-relaxed">
              Have a specific question about plans, timings, or personal
              training? Ask our Plan Assistant or message the desk directly.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onOpenChatbot}
                className="inline-flex items-center gap-2 bg-accent font-semibold text-xs uppercase tracking-wider px-5 py-3 rounded-md cursor-pointer whitespace-nowrap"
              >
                <MessageSquareText className="w-4 h-4" aria-hidden="true" />
                <span>Ask Plan Assistant</span>
              </button>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/15 hover:border-white/35 text-white font-medium text-xs uppercase tracking-wider px-5 py-3 rounded-md whitespace-nowrap transition-colors"
              >
                <MessageCircle
                  className="w-4 h-4 text-accent"
                  aria-hidden="true"
                />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </div>

          {/* Right Accordion */}
          <div className="lg:col-span-7 divide-y divide-white/10 border-y border-white/10">
            {gymConfig.faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full py-5 text-left flex items-center justify-between gap-4 group cursor-pointer focus-visible:outline-none focus-visible:text-accent"
                  >
                    <span className="text-base font-medium text-[#F5F6F7] group-hover:text-accent transition-colors">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#9DA3AE] shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-accent" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 text-sm sm:text-base text-[#9DA3AE] leading-relaxed pr-8">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
