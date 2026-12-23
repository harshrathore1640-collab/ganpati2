import { googleReviewsUrl } from "@/data/site";

export type Review = { id: string; author: string; authorUrl?: string; rating: number; text: string; date: string };
export type ReviewData = { rating?: number; count?: number; url: string; reviews: Review[] };

type PlacesReview = {
  name?: string;
  rating?: number;
  text?: { text?: string };
  originalText?: { text?: string };
  publishTime?: string;
  authorAttribution?: { displayName?: string; uri?: string };
};

/**
 * Reads genuine reviews from the Google Places API (New).
 * Needs GOOGLE_PLACES_API_KEY and GOOGLE_PLACE_ID. Without them, or if Google
 * returns a different business, no reviews are shown; nothing is ever invented.
 */
export async function getReviews(): Promise<ReviewData> {
  const empty: ReviewData = { url: googleReviewsUrl, reviews: [] };
  const key = process.env.GOOGLE_PLACES_API_KEY;
  const place = process.env.GOOGLE_PLACE_ID;
  if (!key || !place) return empty;
  try {
    const res = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(place)}?languageCode=en`, {
      headers: { "X-Goog-Api-Key": key, "X-Goog-FieldMask": "displayName,rating,userRatingCount,reviews,googleMapsUri" },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) {
      console.error(`Google reviews: request failed with status ${res.status}`);
      return empty;
    }
    const data = (await res.json()) as { displayName?: { text?: string }; rating?: number; userRatingCount?: number; googleMapsUri?: string; reviews?: PlacesReview[] };
    if (!/ganpati/i.test(data.displayName?.text ?? "")) {
      console.error(`Google reviews: place ID points to "${data.displayName?.text}", not Ganpati Sandstone`);
      return empty;
    }
    return {
      rating: data.rating,
      count: data.userRatingCount,
      url: process.env.GOOGLE_REVIEWS_URL ?? data.googleMapsUri ?? googleReviewsUrl,
      reviews: (data.reviews ?? [])
        .map((r, i) => ({
          id: r.name ?? String(i),
          author: r.authorAttribution?.displayName ?? "",
          authorUrl: r.authorAttribution?.uri,
          rating: r.rating ?? 0,
          text: r.originalText?.text ?? r.text?.text ?? "",
          date: r.publishTime ? new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" }).format(new Date(r.publishTime)) : "",
        }))
        .filter((r) => r.author && r.rating > 0),
    };
  } catch (e) {
    console.error("Google reviews: unavailable", e instanceof Error ? e.message : e);
    return empty;
  }
}
