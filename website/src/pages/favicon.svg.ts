import { Tv } from "lucide-static";

// The Lucide "tv" mark; a favicon has no currentColor, so the stroke gets the logo blue.
export const GET = () =>
  new Response(Tv.replace('stroke="currentColor"', 'stroke="#3b82f6"'), { headers: { "Content-Type": "image/svg+xml" } });
