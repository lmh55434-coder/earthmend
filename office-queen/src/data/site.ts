import type { MediaItem } from "./products";

/**
 * Brand-level media and copy used on the home page.
 * Drop the campaign film at /public/media/brand/ and set `src` (and `poster`).
 */
export const heroFilm: MediaItem = {
  kind: "video",
  role: "film",
  alt: "Office Queen campaign film",
  // src: "/media/brand/campaign.mp4",
  // webm: "/media/brand/campaign.webm",
  // poster: "/media/brand/campaign.jpg",
};

export const manifesto =
  "We never believed a woman had to choose between being taken seriously and being noticed. Office Queen is tailoring for the woman who wants both, and gets both. Feminine. Precise. Unapologetic. Walk in like the meeting was waiting for you.";

/** `nth` picks a specific photo of that role (0 = first). */
export const workday: { time: string; title: string; line: string; slug: string; role: "model" | "film"; nth?: number }[] = [
  { time: "08:47", title: "The Entrance", line: "The lift doors open. The conversation pauses, just for a beat.", slug: "the-peplum-blazer-top", role: "model" as const },
  { time: "11:00", title: "The Boardroom", line: "Your numbers. Your pitch. Your floor.", slug: "the-draped-pencil-skirt", role: "model" as const, nth: 1 },
  { time: "13:30", title: "The Long Lunch", line: "Where the real decisions are made, between courses.", slug: "the-tailored-linen-peplum-top", role: "model" as const, nth: 1 },
  { time: "18:15", title: "After Hours", line: "Kick off the meeting face. Keep the crown.", slug: "the-draped-pencil-skirt", role: "model" as const, nth: 10 },
];
