import Image from "next/image";
import Link from "next/link";
import { getContent, type Locale } from "@/lib/i18n";

/** The logo image. Use size="lg" in the footer. */
export function Logo({ size = "md", locale = "ar" }: { size?: "md" | "lg"; locale?: Locale }) {
  const { header } = getContent(locale);
  const width = size === "lg" ? 84 : 46;
  return (
    <Link href="#home" className={`brand brand--${size}`} aria-label={header.homeLabel}>
      <Image src="/AGENCE/images/logo.webp" alt={header.brand} width={width} height={Math.round(width * 1.5)} />
    </Link>
  );
}
