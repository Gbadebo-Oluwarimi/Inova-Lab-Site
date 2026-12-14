"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function FooterWordmark() {
  const wordmarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      const animateWordmark = (useBlur: boolean) => {
        if (!wordmarkRef.current) return;

        gsap.fromTo(
          wordmarkRef.current,
          {
            autoAlpha: 0.18,
            ...(useBlur ? { filter: "blur(6px)" } : {}),
            y: 16,
          },
          {
            autoAlpha: 1,
            ...(useBlur ? { filter: "blur(0px)" } : {}),
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: wordmarkRef.current,
              start: "top 92%",
              end: "top 62%",
              scrub: 0.65,
            },
          },
        );
      };

      media.add("(prefers-reduced-motion: no-preference) and (max-width: 767px)", () => animateWordmark(false));
      media.add("(prefers-reduced-motion: no-preference) and (min-width: 768px)", () => animateWordmark(true));
    }, wordmarkRef);

    return () => {
      context.revert();
      media.revert();
    };
  }, []);

  return (
    <div
      ref={wordmarkRef}
      role="img"
      aria-label="Inova Diagnostics"
      className="flex w-full min-w-0 items-center gap-2.5 sm:gap-5"
    >
      <svg viewBox="0 0 52 52" className="h-8 w-8 shrink-0 sm:h-12 sm:w-12" fill="none" aria-hidden="true">
        <path d="M47.94 18.34c1.32 0 2.39 1.07 2.39 2.39v8.72c0 1.32-1.07 2.39-2.39 2.39H34.34c-1.32 0-2.39 1.07-2.39 2.39v13.65c0 1.32-1.07 2.39-2.39 2.39h-8.77c-1.32 0-2.39-1.07-2.39-2.39V34.23c0-1.32-1.07-2.39-2.39-2.39H2.39C1.07 31.84 0 30.77 0 29.45v-8.72c0-1.32 1.07-2.39 2.39-2.39H16c1.32 0 2.39-1.07 2.39-2.39V2.39C18.39 1.07 19.46 0 20.78 0h8.77c1.32 0 2.39 1.07 2.39 2.39v13.56c0 1.32 1.07 2.39 2.39 2.39z" fill="#536ba2" />
        <circle cx="46" cy="6" r="5" fill="#aebaff" />
      </svg>
      <svg
        viewBox="0 0 1200 140"
        preserveAspectRatio="none"
        className="h-auto min-w-0 flex-1 overflow-visible"
        role="img"
        aria-hidden="true"
      >
        <text
          x="0"
          y="108"
          textLength="1190"
          lengthAdjust="spacingAndGlyphs"
          fill="#101b2a"
          fontFamily="var(--font-gellix), sans-serif"
          fontSize="108"
          fontWeight="600"
          letterSpacing="-5"
        >
          INOVA DIAGNOSTICS
        </text>
      </svg>
    </div>
  );
}
