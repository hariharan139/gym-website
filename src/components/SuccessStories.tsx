import { Camera, ShieldAlert } from "lucide-react";
import { motion } from "motion/react";
import { gymConfig } from "../config/types";

export function SuccessStories() {
  const { successStories } = gymConfig;

  if (!successStories || successStories.stories.length === 0) return null;

  return (
    <section className="py-20 sm:py-28 bg-canvas border-t border-white/8">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-accent mb-3">
              Member Progress & Stories
            </p>
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-[#F5F6F7] uppercase leading-[1.04] tracking-tight text-balance">
              Real consistency, documented with member consent.
            </h2>
          </div>

          {successStories.isDemoMode && (
            <div className="flex items-start gap-2.5 max-w-md text-xs text-[#9DA3AE] leading-relaxed">
              <ShieldAlert
                className="w-4 h-4 text-accent shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p>{successStories.disclaimer}</p>
            </div>
          )}
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {successStories.stories.map((story, idx) => (
            <motion.article
              key={story.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="rounded-xl overflow-hidden bg-surface border border-white/8 flex flex-col justify-between"
            >
              <div>
                {/* Before / After Comparison Frame */}
                <div className="grid grid-cols-2 divide-x divide-white/10 border-b border-white/8 bg-[#101214]">
                  <div className="aspect-[4/4] p-4 flex flex-col items-center justify-center text-center">
                    <Camera
                      className="w-5 h-5 text-white/25 mb-2"
                      aria-hidden="true"
                    />
                    <span className="text-xs font-semibold text-[#D2D6DC]">
                      Before Photo
                    </span>
                    <span className="mt-1 text-[11px] text-[#9DA3AE]">
                      Authorized slot
                    </span>
                  </div>
                  <div className="aspect-[4/4] p-4 flex flex-col items-center justify-center text-center bg-white/[0.015]">
                    <Camera
                      className="w-5 h-5 text-accent/70 mb-2"
                      aria-hidden="true"
                    />
                    <span className="text-xs font-semibold text-[#F5F6F7]">
                      After Photo
                    </span>
                    <span className="mt-1 text-[11px] text-[#9DA3AE]">
                      Authorized slot
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-xs text-[#9DA3AE]">
                    {story.programTag}
                    {story.isPlaceholder && (
                      <span className="text-accent"> · Demo Template</span>
                    )}
                  </p>
                  <h3 className="mt-1.5 text-lg font-semibold text-[#F5F6F7]">
                    {story.memberName}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#D2D6DC]">
                    {story.achievement}
                  </p>
                  <p className="mt-4 text-sm text-[#9DA3AE] leading-relaxed">
                    "{story.testimonial}"
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
