"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Hero.module.css";

const VIDEO = "/AGENCE/update%20video.mp4";
const POSTER = "/AGENCE/images/opt/hero-poster.webp"; // 1600×900, about 30 KB
const POSTER_MOBILE = "/AGENCE/images/opt/hero-poster-mobile.webp"; // 640×800, about 18 KB

type Props = { pauseLabel: string; playLabel: string };

/**
 * The hero background:
 * - A still cover image (a frame from the video) always shows first. It is all that loads on phones and tablets,
 *   with "reduce motion" on, or with the browser's data saver on, so the 2.6 MB video is never downloaded there.
 * - On a computer, the video loads after the page and plays over the cover once it is ready.
 *   If it fails to load, the cover simply stays.
 * - A pause / play button sits in the corner (moving content that plays by itself must be stoppable: WCAG 2.2.2).
 */
export function HeroVideo({ pauseLabel, playLabel }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [enabled, setEnabled] = useState(false); // video allowed on this screen and setting
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 1025px)");
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;

    const decide = () => {
      const ok = desktop.matches && !reduce.matches && !saveData;
      setEnabled(ok);
      if (!ok) {
        video.pause();
        return;
      }
      if (!video.getAttribute("src")) video.src = VIDEO; // load only now, never on phones
      if (!userPaused.current) video.play().catch(() => {});
    };

    decide();
    reduce.addEventListener("change", decide);
    desktop.addEventListener("change", decide);
    return () => {
      reduce.removeEventListener("change", decide);
      desktop.removeEventListener("change", decide);
    };
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userPaused.current = false;
      video.play().catch(() => {});
    } else {
      userPaused.current = true;
      video.pause();
    }
  };

  return (
    <>
      {/* data-hero-bg: the zoom and parallax of HomeAnimations move the cover and the video together */}
      <div className={styles.bg} data-hero-bg aria-hidden="true">
        <picture>
          <source media="(max-width: 1024px)" srcSet={POSTER_MOBILE} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={POSTER} alt="" className={styles.media} fetchPriority="high" decoding="async" />
        </picture>
        <video
          ref={videoRef}
          className={`${styles.media} ${styles.video} ${playing ? styles.videoOn : ""}`}
          muted
          loop
          playsInline
          preload="none"
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
      </div>

      {enabled && (
        <button
          type="button"
          className={styles.videoToggle}
          onClick={toggle}
          aria-label={playing ? pauseLabel : playLabel}
          title={playing ? pauseLabel : playLabel}
        >
          {playing ? (
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor">
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor">
              <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" />
            </svg>
          )}
        </button>
      )}
    </>
  );
}