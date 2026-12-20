import { Link } from "@/i18n/navigation";
import { SITE_NAME } from "@/lib/site";

/** The logo (public/logo.svg: black paint stroke on white). The header always uses the light palette, so it never needs a second version. */
export function Wordmark() {
  return (
    <Link href="/originals" className="inline-flex min-h-11 items-center">
      {/* A plain <img>: an SVG wrapping a raster image, so next/image gains nothing. */}
      {/* mix-blend-multiply drops the logo's white background on the light header. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.svg" alt={SITE_NAME} className="h-10 w-auto mix-blend-multiply [filter:brightness(1.08)] md:h-12" />
    </Link>
  );
}
