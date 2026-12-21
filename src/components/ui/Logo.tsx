import Image from "next/image";
import Link from "next/link";
import { getContent, type Locale } from "@/lib/i18n";

type Props = {
  size?: "md" | "lg";
  locale?: Locale;
  tone?: "color" | "white";
};

/** The logo image. Use size="lg" in the footer. */
export function Logo({ size = "md", locale = "ar", tone = "color" }: Props) {
  const { header } = getContent(locale);
  const width = size === "lg" ? 84 : 46;
  const height = tone === "white"
    ? locale === "en"
      ? Math.round(width * 1073 / 817)
      : Math.round(width * 1200 / 788)
    : locale === "en"
      ? Math.round(width * 1073 / 817)
      : Math.round(width * 1.5);
  const src = tone === "white"
    ? locale === "en"
      ? "/AGENCE/images/logo-en-white.png"
      : "/AGENCE/agence-logo-ar-white.png"
    : locale === "en"
      ? "/AGENCE/images/logo-en.png"
      : "/AGENCE/images/logo.webp";
  return (
    <Link href="#home" className={`brand brand--${size}`} aria-label={header.homeLabel}>
      <Image src={src} alt={header.brand} width={width} height={height} />
    </Link>
  );
}
