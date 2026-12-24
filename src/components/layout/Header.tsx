"use client";

/**
 * The header. It's a "client component" ("use client") because it needs the browser:
 * - it changes background when the page scrolls
 * - it opens and closes the mobile menu
 * - it highlights the link for the section in view
 */

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { getContent, type Locale } from "@/lib/i18n";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { ACCOUNTS_OPEN } from "@/lib/launch";
import styles from "./Header.module.css";

/**
 * The language page's address, without a slash at the end: /AGENCE/en
 * It opens on GitHub Pages whether the page was built as en.html or as en/index.html,
 * both when clicked and when the page is reloaded.
 */
const withBase = (href: string) => `/AGENCE${href === "/" ? "/" : href.replace(/\/$/, "")}`;

export function Header({ locale = "ar" }: { locale?: Locale }) {
  const { navLinks, routes, header: t } = getContent(locale);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // 1) Header background on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 2) Close the menu:
  //    - Esc: closes it and puts the keyboard focus back on the menu button
  //    - a click outside it
  //    - Tab past the last item (the focus leaves the header), so the menu never stays open over the page
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const onClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onFocus = (e: FocusEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    document.addEventListener("focusin", onFocus);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
      document.removeEventListener("focusin", onFocus);
    };
  }, [open]);

  // 3) Highlight the link for the section in view
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector<HTMLElement>(l.href))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive("#" + e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [navLinks]);

  const close = () => setOpen(false);

  return (
    <header ref={headerRef} className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.bar} data-header>
        <Logo locale={locale} tone="white" />

        {/* The menu button comes before the menu in the page order, so on mobile Tab moves from the button
            straight to the first menu link (on desktop the button is hidden) */}
        <button
          ref={toggleRef}
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="main-nav"
          aria-label={open ? t.closeMenu : t.openMenu}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav id="main-nav" className={`${styles.nav} ${open ? styles.open : ""}`} aria-label={t.navLabel}>
          <ul className={styles.links}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={close}
                  className={active === link.href ? styles.active : undefined}
                  aria-current={active === link.href ? "true" : undefined}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className={styles.actions}>
            {/* Switch language: a normal link (full page load) because each language has its own page direction */}
            <a
              href={withBase(t.switchLanguage.href)}
              className={styles.lang}
              hrefLang={t.switchLanguage.lang}
              lang={t.switchLanguage.lang}
              aria-label={t.switchLanguage.label}
              title={t.switchLanguage.label}
            >
              <Icon name="globe" />
              {/* In the bar: a short code (EN / ع). In the mobile menu: the full name */}
              <span className={styles.langShort} aria-hidden>
                {t.switchLanguage.short}
              </span>
              <span className={styles.langFull} aria-hidden>
                {t.switchLanguage.label}
              </span>
            </a>
            {/* Before launch: "Register your interest" takes you to the form in the hero */}
            {!ACCOUNTS_OPEN && (
              <a href={routes.interest} className={`btn btn--accent btn--sm ${styles.interest}`} onClick={close}>
                {t.interest}
              </a>
            )}
            {/* Log in and create account: hidden until accounts open (ACCOUNTS_OPEN in src/lib/launch.ts) */}
            {ACCOUNTS_OPEN && (
              <>
                <Link href={routes.login} className={styles.login} onClick={close}>
                  <Icon name="user" />
                  {/* On medium screens only the icon shows, and the text stays for screen readers */}
                  <span className={styles.loginText}>{t.login}</span>
                </Link>
                <Button href={routes.register} variant="outline-light" size="sm" className={styles.create}>
                  {t.registerClient}
                </Button>
              </>
            )}
          </div>
        </nav>

      </div>
    </header>
  );
}