import { gymConfig, type GoogleReviewsPayload } from "../config/types";

interface StatsProps {
  googleData: GoogleReviewsPayload | null;
}

export function Stats({ googleData }: StatsProps) {
  const verifiedStats = gymConfig.stats.filter((item) => item.verified);

  const liveGoogleItems: Array<{
    id: string;
    label: string;
    value: string;
    detail: string;
  }> = [];

  if (googleData?.status === "live") {
    if (typeof googleData.rating === "number") {
      liveGoogleItems.push({
        id: "google-rating",
        label: "Google Rating",
        value: `${googleData.rating.toFixed(1)} / 5`,
        detail: "Live rating from Google Business Profile",
      });
    }
    if (typeof googleData.userRatingCount === "number") {
      liveGoogleItems.push({
        id: "google-reviews",
        label: "Google Reviews",
        value: String(googleData.userRatingCount),
        detail: "Verified public reviews on Google",
      });
    }
  }

  // Also include opening schedule cadence as a verified operational stat
  const operationalItems = [
    ...liveGoogleItems,
    ...verifiedStats.map((s) => ({
      id: s.id,
      label: s.label,
      value: s.value,
      detail: s.detail,
    })),
    {
      id: "hours",
      label: "Weekly Schedule",
      value: "7 Days",
      detail: gymConfig.contact.openingHours[0]?.hours || "Open daily",
    },
  ];

  if (operationalItems.length === 0) return null;

  return (
    <section
      aria-label="Verified studio statistics"
      className="border-y border-white/8 bg-surface"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 ${
            operationalItems.length >= 4
              ? "lg:grid-cols-4"
              : operationalItems.length === 3
                ? "lg:grid-cols-3"
                : "lg:grid-cols-2"
          } divide-y sm:divide-y-0 sm:divide-x divide-white/8`}
        >
          {operationalItems.map((stat) => (
            <div key={stat.id} className="py-8 sm:px-6 lg:px-8 first:sm:pl-0 last:sm:pr-0">
              <p className="text-xs font-medium text-[#9DA3AE] tracking-wide">
                {stat.label}
              </p>
              <p className="mt-2 font-display font-bold text-4xl sm:text-5xl text-[#F5F6F7] tabular-nums tracking-tight">
                {stat.value}
              </p>
              <p className="mt-1.5 text-sm text-[#9DA3AE] leading-snug">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
