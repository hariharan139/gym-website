import { Check } from "lucide-react";
import { motion } from "motion/react";
import { gymConfig } from "../config/types";
import { ResilientImage } from "./ResilientImage";

export function About() {
  const { about } = gymConfig;

  return (
    <section id="about" className="py-20 sm:py-28 bg-canvas">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Visual Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col gap-5"
          >
            <div className="relative flex-1 min-h-[300px] sm:min-h-[360px] rounded-xl overflow-hidden border border-white/10">
              <ResilientImage
                src={about.images.primary}
                alt={about.images.primaryAlt}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-stretch">
              <div className="sm:col-span-5 rounded-xl overflow-hidden border border-white/10 aspect-[4/3] sm:aspect-auto sm:min-h-[190px]">
                <ResilientImage
                  src={about.images.secondary}
                  alt={about.images.secondaryAlt}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Owner Note Panel */}
              <div className="sm:col-span-7 rounded-xl bg-surface border border-white/8 p-6 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-accent mb-2">
                    Founder Note
                    {about.owner.isDemoPlaceholder && (
                      <span className="text-[#9DA3AE] font-normal">
                        {" "}
                        · Template placeholder
                      </span>
                    )}
                  </p>
                  <p className="text-sm text-[#D2D6DC] leading-relaxed">
                    "{about.owner.quote}"
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-white/8">
                  <p className="text-sm font-semibold text-[#F5F6F7]">
                    {about.owner.name}
                  </p>
                  <p className="text-xs text-[#9DA3AE]">{about.owner.role}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="text-sm font-medium text-accent mb-3">
              About {gymConfig.name}
            </p>
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-[#F5F6F7] uppercase leading-[1.04] tracking-tight text-balance">
              {about.heading}
            </h2>

            <p className="mt-6 text-base text-[#D2D6DC] leading-relaxed">
              {about.intro}
            </p>

            <p className="mt-4 text-sm sm:text-base text-[#9DA3AE] leading-relaxed">
              {about.story}
            </p>

            <div className="mt-8 pt-8 border-t border-white/10">
              <h3 className="text-base font-semibold text-[#F5F6F7]">
                Mission & Training Philosophy
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-[#9DA3AE] leading-relaxed">
                {about.mission}
              </p>

              <ul className="mt-6 space-y-3">
                {about.approach.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm text-[#D2D6DC]"
                  >
                    <Check
                      className="w-4 h-4 text-accent shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
