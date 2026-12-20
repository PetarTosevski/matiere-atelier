import { Link } from "@/i18n/navigation";
import { SITE_NAME } from "@/lib/site";

const SIZE = "h-10 w-auto md:h-12";

/**
 * The logo follows the theme: a black paint stroke on white in the light theme
 * (public/logo.svg), a white one on black in the dark theme (public/logo-white.webp).
 * Both sit on a flat background, so a blend mode drops it: multiply removes the
 * white, screen removes the black.
 */
export function Wordmark() {
  return (
    <Link href="/originals" className="inline-flex min-h-11 items-center">
      {/* Plain <img>s: next/image gains nothing on these two fixed files. */}
      {/* eslint-disable @next/next/no-img-element */}
      <img
        src="/logo-white.webp"
        alt={SITE_NAME}
        className={`${SIZE} mix-blend-screen [html[data-theme=light]_&]:hidden`}
      />
      <img
        src="/logo.svg"
        alt=""
        aria-hidden="true"
        className={`${SIZE} hidden mix-blend-multiply [filter:brightness(1.08)] [html[data-theme=light]_&]:block`}
      />
      {/* eslint-enable @next/next/no-img-element */}
    </Link>
  );
}
