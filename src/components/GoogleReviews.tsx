import { ExternalLink, RefreshCw, Star } from "lucide-react";
import { gymConfig, type GoogleReviewsPayload } from "../config/types";
import { safeUrl } from "../utils/links";

interface GoogleReviewsProps {
  data: GoogleReviewsPayload | null;
  loading: boolean;
  onRetry: () => void;
}

function GoogleLogoSvg() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.44a5.5 5.5 0 0 1-2.39 3.61v3h3.87c2.26-2.08 3.57-5.15 3.57-8.64Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.44 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.28v3.1A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.29a7.2 7.2 0 0 1 0-4.58v-3.1H1.28a12 12 0 0 0 0 10.78l4-3.1Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.94 1.19 15.23 0 12 0A12 12 0 0 0 1.28 6.61l4 3.1c.95-2.84 3.6-4.95 6.72-4.95Z"
      />
    </svg>
  );
}

function StarRow({ rating }: { rating: number }) {
  const rounded = Math.round(rating);
  return (
    <div
      className="inline-flex items-center gap-0.5"
      aria-label={`${rating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`w-3.5 h-3.5 ${
            n <= rounded ? "text-[#FBBC05] fill-current" : "text-white/15"
          }`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export function GoogleReviews({ data, loading, onRetry }: GoogleReviewsProps) {
  const profileUrl = safeUrl(
    data?.googleMapsUri || gymConfig.google.profileUrl,
    "#contact"
  );

  return (
    <section
      id="reviews"
      className="py-20 sm:py-28 bg-surface border-t border-white/8"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <GoogleLogoSvg />
              <span className="text-sm font-medium text-[#D2D6DC]">
                Google Business Profile Reviews
              </span>
            </div>
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-[#F5F6F7] uppercase leading-[1.04] tracking-tight text-balance">
              Authentic member feedback directly from Google.
            </h2>
          </div>

          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start lg:self-end inline-flex items-center gap-2 border border-white/15 hover:border-white/35 bg-canvas text-[#F5F6F7] text-xs font-semibold uppercase tracking-wider px-5 py-3 rounded-md transition-colors whitespace-nowrap"
          >
            <span>View All Reviews on Google</span>
            <ExternalLink className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
          </a>
        </div>

        {/* Loading State */}
        {loading && (
          <div
            aria-busy="true"
            aria-label="Loading Google reviews"
            className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5"
          >
            {[0, 1, 2].map((skeleton) => (
              <div
                key={skeleton}
                className="rounded-xl bg-canvas border border-white/8 p-6 space-y-4"
              >
                <div className="h-4 w-32 bg-white/8 rounded" />
                <div className="space-y-2">
                  <div className="h-3 w-full bg-white/6 rounded" />
                  <div className="h-3 w-5/6 bg-white/6 rounded" />
                  <div className="h-3 w-2/3 bg-white/6 rounded" />
                </div>
                <div className="h-3 w-24 bg-white/6 rounded" />
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && data?.status === "error" && (
          <div className="mt-10 rounded-xl bg-canvas border border-white/10 p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="text-base font-semibold text-[#F5F6F7]">
                Unable to load live Google reviews right now
              </p>
              <p className="mt-1.5 text-sm text-[#9DA3AE] max-w-xl">
                {data.message}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onRetry}
                className="inline-flex items-center gap-2 border border-white/15 hover:border-white/35 text-white text-xs font-semibold uppercase tracking-wider px-4 py-2.5 rounded-md cursor-pointer whitespace-nowrap"
              >
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Retry</span>
              </button>
              <a
                href={profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-accent text-xs font-semibold uppercase tracking-wider px-5 py-2.5 rounded-md whitespace-nowrap"
              >
                <span>Open Google Profile</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}

        {/* Honest Unconfigured Demo State — Zero Fake Reviews */}
        {!loading && (!data || data.status === "unconfigured") && (
          <div className="mt-10 rounded-xl bg-canvas border border-white/10 p-7 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold text-accent uppercase tracking-wider">
                  Live API Integration Ready · Demo State
                </p>
                <h3 className="mt-2 font-display font-bold text-3xl text-[#F5F6F7] uppercase tracking-tight">
                  No fabricated reviews are shown here.
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#9DA3AE] leading-relaxed">
                  {data?.message || gymConfig.google.fallbackNote}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-accent font-semibold text-xs uppercase tracking-wider px-6 py-3 rounded-md whitespace-nowrap"
                  >
                    <span>Open Google Business Profile</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-lg bg-surface border border-white/8 p-6 space-y-3 text-xs text-[#B8BEC8]">
                <p className="font-semibold text-[#F5F6F7] text-sm">
                  How live reviews activate per gym client:
                </p>
                <ol className="space-y-2.5 list-decimal list-inside text-[#9DA3AE] leading-relaxed">
                  <li>
                    Set the gym's Google Place ID in{" "}
                    <span className="font-mono text-[#E4E7EC]">
                      gymConfig.google.placeId
                    </span>
                    .
                  </li>
                  <li>
                    Add{" "}
                    <span className="font-mono text-[#E4E7EC]">
                      GOOGLE_PLACES_API_KEY
                    </span>{" "}
                    on the server environment (never exposed to browser code).
                  </li>
                  <li>
                    Verified star rating, review count, and latest customer
                    reviews stream automatically with Google attribution.
                  </li>
                </ol>
              </div>
            </div>
          </div>
        )}

        {/* Live Google Places API (New) Data */}
        {!loading && data?.status === "live" && (
          <div className="mt-10 space-y-8">
            {/* Summary Strip */}
            <div className="rounded-xl bg-canvas border border-white/10 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="flex items-center gap-5">
                <div>
                  <p className="font-display font-bold text-5xl text-[#F5F6F7] tabular-nums leading-none">
                    {typeof data.rating === "number"
                      ? data.rating.toFixed(1)
                      : "—"}
                  </p>
                  <div className="mt-2">
                    {typeof data.rating === "number" && (
                      <StarRow rating={data.rating} />
                    )}
                  </div>
                </div>
                <div className="pl-5 border-l border-white/10">
                  <p className="text-base font-semibold text-[#F5F6F7]">
                    {data.placeName || gymConfig.name}
                  </p>
                  <p className="text-sm text-[#9DA3AE] tabular-nums mt-0.5">
                    Based on {data.userRatingCount ?? 0} Google reviews
                  </p>
                  <p className="text-[11px] text-white/45 mt-1">
                    Powered by Google Places
                  </p>
                </div>
              </div>

              <a
                href={profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-accent font-semibold text-xs uppercase tracking-wider px-5 py-3 rounded-md whitespace-nowrap self-start sm:self-center"
              >
                <span>Write or Read Reviews on Google</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            {/* Individual Review Cards */}
            {data.reviews.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {data.reviews.map((review, idx) => (
                  <article
                    key={`${review.authorName}-${idx}`}
                    className="rounded-xl bg-canvas border border-white/8 p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          {review.authorPhotoUri ? (
                            <img
                              src={review.authorPhotoUri}
                              alt={review.authorName}
                              referrerPolicy="no-referrer"
                              loading="lazy"
                              className="w-9 h-9 rounded-full object-cover border border-white/10 shrink-0"
                            />
                          ) : (
                            <div className="w-9 h-9 rounded-full bg-surface-elevated border border-white/10 flex items-center justify-center text-xs font-semibold text-accent shrink-0">
                              {review.authorName.slice(0, 1).toUpperCase()}
                            </div>
                          )}
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#F5F6F7] truncate">
                              {review.authorName}
                            </p>
                            <p className="text-xs text-[#9DA3AE]">
                              {review.relativePublishTimeDescription}
                            </p>
                          </div>
                        </div>
                        <GoogleLogoSvg />
                      </div>

                      <div className="mt-4">
                        <StarRow rating={review.rating} />
                      </div>

                      <p className="mt-3 text-sm text-[#C8CDD5] leading-relaxed line-clamp-5">
                        {review.text || "Rated on Google Business Profile."}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
