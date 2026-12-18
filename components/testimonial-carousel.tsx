"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import type { Voice } from "@/lib/testimonials";
import { Plate } from "./glass-plate";
import { useGlassArmed } from "./use-glass-armed";

/** The testimonials as cards that snap to the center of a native scroller (touch, trackpad, wheel and keys all work with
 *  no script), built like the Mentoring stories: the card at the center is the current one, the neighbors are smaller
 *  and fainter, and the dots go to a card. A neighbor can also be clicked. */
export function TestimonialCarousel({
  voices,
  sizes,
  label,
}: {
  voices: Voice[];
  sizes: ("l" | "m" | "s" | "xs")[];
  label: string;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [armed] = useGlassArmed();

  // Distance between two card centers, so the current card follows the scroll position.
  const step = () => {
    const [a, b] = track.current?.querySelectorAll<HTMLElement>(":scope > ul > li") ?? [];
    return a && b ? b.offsetLeft - a.offsetLeft : 0;
  };

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const w = step();
        if (w) setCurrent(Math.min(voices.length - 1, Math.max(0, Math.round(el.scrollLeft / w))));
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", onScroll);
    };
  }, [voices.length]);

  const go = (index: number) => {
    const i = Math.min(voices.length - 1, Math.max(0, index));
    const smooth = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.current?.scrollTo({ left: i * step(), behavior: smooth ? "smooth" : "auto" });
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const to = e.key === "ArrowRight" ? current + 1 : e.key === "ArrowLeft" ? current - 1 : null;
    if (to === null) return;
    e.preventDefault();
    go(to);
  };

  return (
    <div className="voices">
      <div
        ref={track}
        className="voices-track"
        role="region"
        aria-label={label}
        tabIndex={0}
        onKeyDown={onKeyDown}
      >
        <ul>
          {voices.map((voice, i) => (
            <li key={voice.id} onClick={() => (i === current ? undefined : go(i))}>
              <figure className="voice" data-current={i === current} data-size={sizes[i]}>
                <blockquote className="voice-text">
                  {voice.text.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </blockquote>
                <figcaption className="voice-foot">
                  {voice.avatar ? (
                    // eslint-disable-next-line @next/next/no-img-element -- the writer's 80px photo or an organization's mark, shown at 40px
                    <img
                      className="voice-avatar"
                      data-round={voice.avatar.round ? "" : undefined}
                      src={voice.avatar.src}
                      alt=""
                      width={40}
                      height={40}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <span className="voice-avatar voice-initial" aria-hidden="true">
                      {voice.initial}
                    </span>
                  )}
                  <span className="voice-who">
                    <span className="voice-name">{voice.who}</span>
                    <span className="voice-role">{voice.role}</span>
                  </span>
                  {voice.logos.length ? (
                    <span className="voice-logos">
                      {voice.logos.map((logo) => (
                        // eslint-disable-next-line @next/next/no-img-element -- the organization's own logo, self-hosted
                        <img
                          key={logo.name}
                          src={logo.src}
                          alt={logo.name}
                          width={logo.w}
                          height={logo.h}
                          data-h={logo.height}
                          loading="lazy"
                          decoding="async"
                        />
                      ))}
                    </span>
                  ) : null}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>

      <div className="story-dots">
        <Plate armed={armed} />
        {voices.map((voice, i) => (
          <button
            key={voice.id}
            type="button"
            aria-label={`Testimonial ${i + 1} of ${voices.length}`}
            aria-current={i === current}
            onClick={() => go(i)}
          />
        ))}
      </div>
    </div>
  );
}
