import { ArrowRight, Check, MessageCircle, MessageSquareText } from "lucide-react";
import { motion } from "motion/react";
import { gymConfig } from "../config/types";
import { buildWhatsAppUrl } from "../utils/links";

interface MembershipProps {
  onSelectPlan: (planName: string) => void;
  onOpenChatbotWithPrompt: (prompt: string) => void;
}

export function Membership({
  onSelectPlan,
  onOpenChatbotWithPrompt,
}: MembershipProps) {
  const { membership } = gymConfig;

  if (membership.plans.length === 0) return null;

  return (
    <section
      id="membership"
      className="py-20 sm:py-28 bg-canvas border-t border-white/8"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-accent mb-3">
              Membership Plans
            </p>
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-[#F5F6F7] uppercase leading-[1.04] tracking-tight text-balance">
              Straightforward plans tailored to your training horizon.
            </h2>
            <p className="mt-4 text-base text-[#9DA3AE] leading-relaxed">
              {membership.trialPolicy}
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              onOpenChatbotWithPrompt(
                "Can you compare all membership plans and help me pick the right one?"
              )
            }
            className="self-start lg:self-end inline-flex items-center gap-2 border border-white/15 hover:border-accent/60 bg-surface text-[#F5F6F7] text-xs font-semibold uppercase tracking-wider px-5 py-3 rounded-md transition-colors cursor-pointer whitespace-nowrap"
          >
            <MessageSquareText className="w-4 h-4 text-accent" aria-hidden="true" />
            <span>Ask Plan Assistant</span>
          </button>
        </div>

        {/* Transparent Demo Pricing Notice */}
        {membership.isDemoPricing && (
          <div className="mt-8 rounded-lg bg-surface border border-white/10 px-5 py-3.5 text-xs sm:text-sm text-[#B8BEC8]">
            <span className="font-semibold text-accent">Demo Placeholder Rates: </span>
            {membership.pricingDisclaimer}
          </div>
        )}

        {/* Pricing Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {membership.plans.map((plan, idx) => (
            <motion.article
              key={plan.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`rounded-xl p-7 sm:p-8 flex flex-col justify-between transition-colors ${
                plan.recommended
                  ? "bg-surface-elevated border border-accent/70"
                  : "bg-surface border border-white/8 hover:border-white/20"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs font-medium text-[#9DA3AE]">
                    {plan.duration}
                    {plan.recommended && (
                      <span className="text-accent font-semibold">
                        {" "}
                        · Recommended Plan
                      </span>
                    )}
                  </p>
                </div>

                <h3 className="mt-2 font-display font-bold text-3xl text-[#F5F6F7] uppercase tracking-tight">
                  {plan.name}
                </h3>

                <div className="mt-5 pb-6 border-b border-white/10">
                  <p className="font-display font-bold text-4xl sm:text-5xl text-[#F5F6F7] tabular-nums tracking-tight">
                    {plan.price}
                  </p>
                  <p className="mt-1.5 text-xs text-[#9DA3AE]">
                    {plan.billingNote}
                  </p>
                  <p className="mt-1 text-[11px] text-white/45">
                    {plan.numericHint}
                  </p>
                </div>

                <p className="mt-5 text-xs text-[#C8CDD5]">
                  <span className="text-[#9DA3AE]">Best for: </span>
                  {plan.bestFor}
                </p>

                <div className="mt-6">
                  <p className="text-xs font-semibold text-[#F5F6F7] tracking-wide mb-3">
                    Included Access
                  </p>
                  <ul className="space-y-2.5">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-[#D2D6DC]"
                      >
                        <Check
                          className="w-4 h-4 text-accent shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {plan.benefits.length > 0 && (
                  <div className="mt-6 pt-5 border-t border-white/8">
                    <p className="text-xs font-semibold text-[#F5F6F7] tracking-wide mb-2.5">
                      Member Benefits
                    </p>
                    <ul className="space-y-2">
                      {plan.benefits.map((benefit) => (
                        <li
                          key={benefit}
                          className="text-xs text-[#9DA3AE] leading-relaxed"
                        >
                          — {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="mt-8 pt-6 border-t border-white/8 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => onSelectPlan(plan.name)}
                  className={`w-full inline-flex items-center justify-center gap-2 font-semibold text-xs uppercase tracking-wider px-5 py-3.5 rounded-md transition-all cursor-pointer whitespace-nowrap ${
                    plan.recommended
                      ? "bg-accent"
                      : "bg-white/[0.06] hover:bg-white/[0.12] text-[#F5F6F7] border border-white/10"
                  }`}
                >
                  <span>Enquire for {plan.duration}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>

                <a
                  href={buildWhatsAppUrl(
                    `Hi! I'm interested in the ${plan.name} (${plan.duration}) at ${gymConfig.name}. Could you share the latest fee and joining process?`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 text-xs font-medium text-[#B8BEC8] hover:text-accent py-2 transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Confirm Fee on WhatsApp</span>
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        <p className="mt-8 text-xs sm:text-sm text-[#9DA3AE] text-center max-w-2xl mx-auto">
          {membership.personalTrainingAddonNote}
        </p>
      </div>
    </section>
  );
}
