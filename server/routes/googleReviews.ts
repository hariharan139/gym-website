import { Router } from "express";
import { gymConfig } from "../../src/config/gymConfig.js";

const router = Router();

interface CachedReviews {
  expiresAt: number;
  payload: unknown;
}

let cache: CachedReviews | null = null;
const CACHE_TTL_MS = 10 * 60 * 1000;

const PLACE_ID_REGEX = /^[A-Za-z0-9_-]{10,120}$/;

function isValidPlaceId(placeId: unknown): placeId is string {
  if (typeof placeId !== "string") return false;
  const trimmed = placeId.trim();
  if (!trimmed || trimmed === "YOUR_GOOGLE_PLACE_ID") return false;
  return PLACE_ID_REGEX.test(trimmed);
}

router.get("/", async (_req, res) => {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY?.trim();
  const placeId = gymConfig.google?.placeId;

  if (!apiKey || !isValidPlaceId(placeId)) {
    return res.json({
      status: "unconfigured",
      rating: null,
      userRatingCount: null,
      googleMapsUri: gymConfig.google?.profileUrl || "",
      reviews: [],
      message:
        gymConfig.google?.fallbackNote ||
        "Configure GOOGLE_PLACES_API_KEY on the server and a valid Google Place ID in gymConfig.js to load live Google reviews.",
    });
  }

  if (cache && Date.now() < cache.expiresAt) {
    return res.json(cache.payload);
  }

  try {
    const endpoint = `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId.trim())}`;
    const response = await fetch(endpoint, {
      method: "GET",
      headers: {
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask":
          "displayName,rating,userRatingCount,reviews,googleMapsUri",
      },
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      return res.status(502).json({
        status: "error",
        rating: null,
        userRatingCount: null,
        googleMapsUri: gymConfig.google?.profileUrl || "",
        reviews: [],
        message:
          "Unable to fetch live reviews from Google Places API right now. Please view reviews directly on Google.",
      });
    }

    const data = (await response.json()) as {
      displayName?: { text?: string };
      rating?: number;
      userRatingCount?: number;
      googleMapsUri?: string;
      reviews?: Array<{
        authorAttribution?: {
          displayName?: string;
          photoUri?: string;
          uri?: string;
        };
        rating?: number;
        text?: { text?: string };
        originalText?: { text?: string };
        relativePublishTimeDescription?: string;
      }>;
    };

    const reviews = Array.isArray(data.reviews)
      ? data.reviews.slice(0, 6).map((rev) => ({
          authorName: rev.authorAttribution?.displayName || "Google User",
          authorPhotoUri: rev.authorAttribution?.photoUri || null,
          authorUri: rev.authorAttribution?.uri || null,
          rating: typeof rev.rating === "number" ? rev.rating : 0,
          text: rev.text?.text || rev.originalText?.text || "",
          relativePublishTimeDescription:
            rev.relativePublishTimeDescription || "",
        }))
      : [];

    const payload = {
      status: "live",
      placeName: data.displayName?.text || gymConfig.name,
      rating: typeof data.rating === "number" ? data.rating : null,
      userRatingCount:
        typeof data.userRatingCount === "number" ? data.userRatingCount : null,
      googleMapsUri: data.googleMapsUri || gymConfig.google?.profileUrl || "",
      reviews,
    };

    cache = {
      expiresAt: Date.now() + CACHE_TTL_MS,
      payload,
    };

    return res.json(payload);
  } catch {
    return res.status(502).json({
      status: "error",
      rating: null,
      userRatingCount: null,
      googleMapsUri: gymConfig.google?.profileUrl || "",
      reviews: [],
      message:
        "Could not reach Google Places API. You can still open the gym's Google Business Profile directly.",
    });
  }
});

export default router;
