import { useEffect, useState } from "react";
import { ArrowUpRight, Check, MessageCircle, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { gymConfig, type GymProgram } from "../config/types";
import { buildWhatsAppUrl } from "../utils/links";
import { ResilientImage } from "./ResilientImage";

interface ProgramsProps {
  onEnquireProgram: (programName: string) => void;
}

export function Programs({ onEnquireProgram }: ProgramsProps) {
  const [selectedProgram, setSelectedProgram] = useState<GymProgram | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProgram(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  if (gymConfig.programs.length === 0) return null;

  return (
    <section id="programs" className="py-20 sm:py-28 bg-canvas border-t border-white/8">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-accent mb-3">
              Training Programs
            </p>
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-[#F5F6F7] uppercase leading-[1.04] tracking-tight text-balance">
              Structured coaching tracks for every starting point.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#9DA3AE] max-w-md">
            Select any program to review training structure, onboarding focus,
            and enquiry options.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {gymConfig.programs.map((program, idx) => (
            <motion.article
              key={program.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.4,
                delay: (idx % 4) * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group rounded-xl overflow-hidden bg-surface border border-white/8 hover:border-white/20 transition-colors flex flex-col"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#1B1E21]">
                <ResilientImage
                  src={program.image}
                  alt={program.name}
                  className={`w-full h-full object-cover ${program.imagePosition || "object-center"} transition-transform duration-500 ease-out group-hover:scale-105`}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#141618] via-transparent to-transparent"
                />
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-[#9DA3AE]">
                    <span>{program.level}</span>
                    <span className="mx-1.5 text-white/25" aria-hidden="true">
                      ·
                    </span>
                    <span>{program.format}</span>
                  </p>
                  <h3 className="mt-2 font-display font-bold text-2xl text-[#F5F6F7] uppercase tracking-tight leading-tight">
                    {program.name}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#9DA3AE] leading-relaxed">
                    {program.shortDescription}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-white/8">
                  <button
                    type="button"
                    onClick={() => setSelectedProgram(program)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent hover:text-white transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:underline"
                  >
                    <span>Learn More</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Program Details Modal */}
      <AnimatePresence>
        {selectedProgram && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedProgram(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="program-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-xl bg-surface border border-white/12 overflow-hidden"
            >
              <div className="relative h-52 bg-[#1B1E21]">
                <ResilientImage
                  src={selectedProgram.image}
                  alt={selectedProgram.name}
                  className={`w-full h-full object-cover ${selectedProgram.imagePosition || "object-center"}`}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#141618] via-[#141618]/40 to-transparent"
                />
                <button
                  type="button"
                  onClick={() => setSelectedProgram(null)}
                  aria-label="Close program details"
                  className="absolute top-4 right-4 w-9 h-9 rounded-md bg-[#0C0D0E]/80 border border-white/15 text-white flex items-center justify-center hover:border-white/35 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 sm:p-7">
                <p className="text-xs text-accent font-medium">
                  {selectedProgram.level}
                  <span className="mx-2 text-white/25" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[#9DA3AE]">{selectedProgram.format}</span>
                </p>
                <h3
                  id="program-modal-title"
                  className="mt-2 font-display font-bold text-3xl text-[#F5F6F7] uppercase tracking-tight"
                >
                  {selectedProgram.name}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#C8CDD5] leading-relaxed">
                  {selectedProgram.details}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {selectedProgram.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#D2D6DC]"
                    >
                      <Check
                        className="w-4 h-4 text-accent shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const name = selectedProgram.name;
                      setSelectedProgram(null);
                      onEnquireProgram(name);
                    }}
                    className="bg-accent font-semibold text-xs uppercase tracking-wider px-5 py-3 rounded-md cursor-pointer whitespace-nowrap"
                  >
                    Enquire for Program
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      `Hi! I'd like details about the ${selectedProgram.name} program at ${gymConfig.name}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-white/15 hover:border-white/35 text-white font-medium text-xs uppercase tracking-wider px-5 py-3 rounded-md whitespace-nowrap transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                    <span>Ask on WhatsApp</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
