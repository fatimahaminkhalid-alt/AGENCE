import Link from "next/link";
import { getContent, type Locale } from "@/lib/i18n";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { responsiveImage } from "@/lib/images";
import styles from "./Audiences.module.css";

export function Audiences({ locale = "ar" }: { locale?: Locale }) {
  const { audiences, locale: l } = getContent(locale);
  return (
    <section className="section">
      <div className={`container ${styles.grid}`}>
        {audiences.map((item) => (
          <article key={item.title} className={styles.feature}>
            {/* A light WebP version; sizes tells the browser the image's width on each screen so it downloads only the size it needs */}
            {/* data-clip: the image is revealed like a curtain as you scroll (HomeAnimations) */}
            <div className={styles.media} data-clip>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                {...responsiveImage(item.image.src)}
                alt={item.image.alt}
                sizes="(max-width: 680px) 100vw, 50vw"
                loading="lazy"
                decoding="async"
                className={styles.img}
              />
            </div>
            <div className={styles.body} data-stagger>
              <Eyebrow>{item.eyebrow}</Eyebrow>
              <h3 className={`title-md ${styles.title}`}>{item.title}</h3>
              <p className={styles.text}>{item.text}</p>
              <Link href={item.link.href} className="text-link">
                {item.link.label}
                <Icon name={l.arrowDiagonal} />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}