import { Award, Briefcase, Dumbbell } from "lucide-react";
import { motion } from "motion/react";
import { gymConfig } from "../config/types";
import { ResilientImage } from "./ResilientImage";

export function Trainers() {
  if (gymConfig.trainers.length === 0) return null;

  const hasPlaceholders = gymConfig.trainers.some((t) => t.isPlaceholder);

  return (
    <section
      id="trainers"
      className="py-20 sm:py-28 bg-surface border-t border-white/8"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-accent mb-3">
              Coaching Team
            </p>
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-[#F5F6F7] uppercase leading-[1.04] tracking-tight text-balance">
              Experienced floor coaches focused on safe technique.
            </h2>
          </div>

          {hasPlaceholders && (
            <p className="text-xs text-[#9DA3AE] max-w-md leading-relaxed">
              Template preview: Coach names, photos, experience, and verified
              certifications are placeholders ready to be populated in{" "}
              <span className="font-mono text-[#D2D6DC]">gymConfig.js</span>{" "}
              without inventing credentials.
            </p>
          )}
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {gymConfig.trainers.map((trainer, idx) => (
            <motion.article
              key={trainer.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="rounded-xl overflow-hidden bg-canvas border border-white/8 flex flex-col"
            >
              {/* Trainer Portrait or Clean Studio Monogram Frame */}
              <div className="relative aspect-[4/4] bg-[#141618] border-b border-white/8 overflow-hidden">
                {trainer.photo ? (
                  <ResilientImage
                    src={trainer.photo}
                    alt={`${trainer.name} — ${trainer.designation}`}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#191C20] via-[#121416] to-[#0C0D0E] p-8 text-center">
                    <div className="w-20 h-20 rounded-full border border-white/12 bg-white/[0.03] flex items-center justify-center font-display font-bold text-3xl text-accent tracking-wider">
                      {trainer.initials}
                    </div>
                    <p className="mt-4 text-xs text-[#9DA3AE]">
                      Trainer Portrait Slot
                    </p>
                    <p className="mt-1 text-[11px] font-mono text-white/35">
                      Add photo path in gymConfig.js
                    </p>
                  </div>
                )}
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-accent">
                    {trainer.designation}
                    {trainer.isPlaceholder && (
                      <span className="text-[#9DA3AE] font-normal">
                        {" "}
                        · Template Slot
                      </span>
                    )}
                  </p>
                  <h3 className="mt-1.5 font-display font-bold text-2xl text-[#F5F6F7] uppercase tracking-tight">
                    {trainer.name}
                  </h3>
                  <p className="mt-3 text-sm text-[#9DA3AE] leading-relaxed">
                    {trainer.bio}
                  </p>
                </div>

                <dl className="mt-6 pt-5 border-t border-white/8 space-y-2.5 text-xs">
                  <div className="flex items-start gap-2.5">
                    <Dumbbell
                      className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="inline text-[#9DA3AE]">Specialization: </dt>
                      <dd className="inline text-[#E4E7EC]">
                        {trainer.specialization}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Briefcase
                      className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="inline text-[#9DA3AE]">Experience: </dt>
                      <dd className="inline text-[#E4E7EC]">
                        {trainer.experience}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Award
                      className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="inline text-[#9DA3AE]">Certifications: </dt>
                      <dd className="inline text-[#E4E7EC]">
                        {trainer.certifications}
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
