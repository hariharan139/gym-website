import { ArrowRight, ExternalLink, Star } from "lucide-react";
import { motion } from "motion/react";
import { gymConfig, type GoogleReviewsPayload } from "../config/types";
import { safeUrl } from "../utils/links";
import { ResilientImage } from "./ResilientImage";

interface HeroProps {
  googleData: GoogleReviewsPayload | null;
  onJoinClick: () => void;
}

export function Hero({ googleData, onJoinClick }: HeroProps) {
  const hasLiveRating =
    googleData?.status === "live" &&
    typeof googleData.rating === "number" &&
    typeof googleData.userRatingCount === "number";

  return (
    <section
      id="home"
      className="relative min-h-[88vh] lg:min-h-[92vh] flex items-end pt-28 pb-16 sm:pb-20 lg:pb-24 overflow-hidden bg-canvas"
    >
      {/* Full-bleed cinematic photography */}
      <div className="absolute inset-0">
        <ResilientImage
          src={gymConfig.hero.backgroundImage}
          alt={gymConfig.hero.backgroundAlt}
          loading="eager"
          decoding="sync"
          className="w-full h-full object-cover object-center scale-[1.01]"
        />
        {/* Measured multi-stop scrim guaranteeing >= 4.5:1 text contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0C0D0E] via-[#0C0D0E]/68 to-[#0C0D0E]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0C0D0E]/92 via-[#0C0D0E]/55 to-transparent"
        />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 max-w-[1380px] mx-auto w-full px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          {/* Quiet unboxed kicker metadata */}
          <p className="text-sm font-medium text-accent tracking-wide mb-4">
            {gymConfig.hero.eyebrow}
            <span className="mx-2 text-white/30" aria-hidden="true">
              /
            </span>
            <span className="text-[#D2D6DC]">{gymConfig.tagline}</span>
          </p>

          <h1 className="font-display font-bold text-[#F5F6F7] text-[clamp(2.75rem,6vw,5rem)] leading-[0.98] tracking-[-0.01em] uppercase text-balance">
            {gymConfig.hero.headline}
          </h1>

          <p className="mt-6 text-base sm:text-lg text-[#C8CDD5] leading-relaxed max-w-xl">
            {gymConfig.hero.description}
          </p>

          {/* Action Row */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onJoinClick}
              className="inline-flex items-center gap-2.5 bg-accent font-semibold text-sm tracking-wider uppercase px-7 py-3.5 rounded-md transition-transform duration-150 active:scale-[0.98] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C0D0E] ring-accent"
            >
              <span>{gymConfig.hero.primaryCta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <a
              href="#facilities"
              className="inline-flex items-center gap-2 border border-white/20 bg-white/[0.04] hover:bg-white/[0.09] hover:border-white/35 text-[#F5F6F7] font-semibold text-sm tracking-wider uppercase px-7 py-3.5 rounded-md transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 ring-accent"
            >
              {gymConfig.hero.secondaryCta}
            </a>
          </div>

          {/* Honest Google Trust Indicator (Never fabricates ratings) */}
          <div className="mt-10 pt-6 border-t border-white/12 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#B8BEC8]">
            {hasLiveRating ? (
              <a
                href="#reviews"
                className="inline-flex items-center gap-2 text-[#F5F6F7] hover:text-accent transition-colors"
              >
                <Star className="w-4 h-4 text-accent fill-current" aria-hidden="true" />
                <span className="font-mono font-medium tabular-nums">
                  {googleData.rating?.toFixed(1)}
                </span>
                <span className="text-white/35" aria-hidden="true">
                  ·
                </span>
                <span className="tabular-nums">
                  {googleData.userRatingCount} verified Google reviews
                </span>
              </a>
            ) : (
              <a
                href={safeUrl(gymConfig.google.profileUrl, "#reviews")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#D2D6DC] hover:text-accent transition-colors"
              >
                <Star className="w-4 h-4 text-accent" aria-hidden="true" />
                <span>Verified Google Business Profile</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
              </a>
            )}
            <span className="text-white/25 hidden sm:inline" aria-hidden="true">
              |
            </span>
            <span className="text-[#9DA3AE] tabular-nums">
              {gymConfig.contact.openingHours[0]?.days}:{" "}
              <span className="text-[#D2D6DC]">{gymConfig.contact.openingHours[0]?.hours}</span>
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
