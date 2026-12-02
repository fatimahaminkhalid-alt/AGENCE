import Image from "next/image";
import Link from "next/link";
import { getContent, type Locale } from "@/lib/i18n";

/** The logo image. Use size="lg" in the footer. */
export function Logo({ size = "md", locale = "ar" }: { size?: "md" | "lg"; locale?: Locale }) {
  const { header } = getContent(locale);
  const width = size === "lg" ? 84 : 46;
  const height = locale === "en" ? width : Math.round(width * 1.5);
  const src = locale === "en" ? "/AGENCE/images/logo%20en%20.jpeg" : "/AGENCE/images/logo.webp";
  return (
    <Link href="#home" className={`brand brand--${size}`} aria-label={header.homeLabel}>
      <Image src={src} alt={header.brand} width={width} height={height} />
    </Link>
  );
}
