import {
  Car,
  Dumbbell,
  Flame,
  HeartPulse,
  ShieldCheck,
  UserCheck,
  Users,
  Weight,
  Wind,
  type LucideIcon,
} from "lucide-react";
import { motion } from "motion/react";
import { gymConfig } from "../config/types";
import { ResilientImage } from "./ResilientImage";

const ICON_MAP: Record<string, LucideIcon> = {
  Dumbbell,
  HeartPulse,
  Weight,
  Flame,
  UserCheck,
  Users,
  ShieldCheck,
  Car,
  Wind,
};

export function Facilities() {
  const confirmedFacilities = gymConfig.facilities.filter((f) => f.confirmed);

  if (confirmedFacilities.length === 0) return null;

  const photoZones = confirmedFacilities.filter((f) => Boolean(f.image));
  const amenityZones = confirmedFacilities.filter((f) => !f.image);

  return (
    <section
      id="facilities"
      className="py-20 sm:py-28 bg-surface border-t border-white/8"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-accent mb-3">
            Studio Facilities
          </p>
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-[#F5F6F7] uppercase leading-[1.04] tracking-tight text-balance">
            Dedicated training zones engineered for daily progression.
          </h2>
          <p className="mt-4 text-base text-[#9DA3AE] leading-relaxed">
            Every area is organized to minimize wait times and keep equipment
            accessible across morning and evening peak hours.
          </p>
        </div>

        {/* Photographic Bento Grid for Primary Zones */}
        {photoZones.length > 0 && (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-5">
            {photoZones.map((facility, idx) => {
              const Icon = ICON_MAP[facility.icon] || Dumbbell;
              const isWide = idx === 0 || idx === 3;

              return (
                <motion.article
                  key={facility.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`group relative rounded-xl overflow-hidden border border-white/10 bg-canvas min-h-[300px] sm:min-h-[340px] flex items-end ${
                    isWide ? "md:col-span-7" : "md:col-span-5"
                  }`}
                >
                  <div className="absolute inset-0 overflow-hidden">
                    <ResilientImage
                      src={facility.image || ""}
                      alt={facility.title}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0C0D0E] via-[#0C0D0E]/60 to-transparent"
                    />
                  </div>

                  <div className="relative z-10 p-6 sm:p-7 w-full">
                    <div className="flex items-center gap-2.5 text-accent mb-2">
                      <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span className="text-xs font-medium tracking-wide text-[#D2D6DC]">
                        Confirmed Zone
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#F5F6F7] uppercase tracking-tight">
                      {facility.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#C8CDD5] leading-relaxed max-w-lg">
                      {facility.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}

        {/* Structural Amenities Strip */}
        {amenityZones.length > 0 && (
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {amenityZones.map((facility, idx) => {
              const Icon = ICON_MAP[facility.icon] || ShieldCheck;
              return (
                <motion.div
                  key={facility.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="rounded-xl bg-canvas border border-white/8 hover:border-white/20 p-5 transition-colors duration-200"
                >
                  <Icon
                    className="w-5 h-5 text-accent mb-4"
                    aria-hidden="true"
                  />
                  <h3 className="text-base font-semibold text-[#F5F6F7]">
                    {facility.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#9DA3AE] leading-relaxed">
                    {facility.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
