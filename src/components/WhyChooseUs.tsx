import {
  Award,
  CalendarCheck,
  Compass,
  ShieldCheck,
  Sparkles,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { motion } from "motion/react";
import { gymConfig } from "../config/types";

const ICON_MAP: Record<string, LucideIcon> = {
  Award,
  Wrench,
  Compass,
  Users,
  CalendarCheck,
  Sparkles,
  ShieldCheck,
};

export function WhyChooseUs() {
  if (gymConfig.whyChooseUs.length === 0) return null;

  return (
    <section className="py-20 sm:py-28 bg-surface border-t border-white/8">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-accent mb-3">
            Why {gymConfig.name}
          </p>
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-[#F5F6F7] uppercase leading-[1.04] tracking-tight text-balance">
            Built around training standards that keep you consistent.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/8">
          {gymConfig.whyChooseUs.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || ShieldCheck;
            return (
              <motion.div
                key={item.index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.4,
                  delay: (idx % 3) * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="p-7 sm:p-8 border-r border-b border-white/8 bg-canvas/55 hover:bg-canvas transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#9DA3AE] tabular-nums">
                    {item.index}.
                  </span>
                  <Icon className="w-4 h-4 text-accent" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-[#F5F6F7]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#9DA3AE] leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
