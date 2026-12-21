import { Link } from "@/i18n/navigation";
import { SITE_NAME } from "@/lib/site";

const SIZE = "h-10 w-auto md:h-12";

/**
 * The logo follows the theme: a black paint stroke in the light theme, a white
 * one in the dark theme. Both are transparent cut-outs (public/logo-header-*.webp,
 * keyed from public/logo.svg and public/logo-white.webp), so they sit on any
 * background without a blend mode, which iOS Safari doesn't apply reliably.
 */
export function Wordmark() {
  return (
    <Link href="/originals" className="inline-flex min-h-11 items-center">
      {/* Plain <img>s: next/image gains nothing on these two fixed files. */}
      {/* eslint-disable @next/next/no-img-element */}
      <img
        src="/logo-header-dark.webp"
        alt={SITE_NAME}
        className={`${SIZE} [html[data-theme=light]_&]:hidden`}
      />
      <img
        src="/logo-header-light.webp"
        alt=""
        aria-hidden="true"
        className={`${SIZE} hidden [html[data-theme=light]_&]:block`}
      />
      {/* eslint-enable @next/next/no-img-element */}
    </Link>
  );
}
