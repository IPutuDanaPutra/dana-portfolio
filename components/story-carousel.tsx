"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { type Story } from "@/lib/content";
import { Icon } from "./icon";
import { Plate } from "./glass-plate";
import { paperSlide } from "./hover-sound";
import { refreshGlass } from "./glass/redraw";
import { useGlassArmed } from "./use-glass-armed";

/** Cards that snap to the center of a native scroller (touch, trackpad, wheel and keys all work with no
 *  script); the card at the center is the current one and the neighbors are smaller. The dots go to a card. */
export function StoryCarousel({ stories, label }: { stories: Story[]; label: string }) {
  const track = useRef<HTMLDivElement>(null);
  const start = Math.floor(stories.length / 2); // all three cards show at first, the middle one current
  const [current, setCurrent] = useState(start);
  const [armed] = useGlassArmed();

  // Distance between two card centers, so the current card follows the scroll position.
  const step = () => {
    const [a, b] = track.current?.querySelectorAll<HTMLElement>(":scope > ul > li") ?? [];
    return a && b ? b.offsetLeft - a.offsetLeft : 0;
  };

  // Opens on the middle card. Until then the CSS shifts the list by one card, so the server's HTML
  // looks the same.
  // A link such as /#story-<image> (the case study's "more stories") opens it on that card instead.
  useLayoutEffect(() => {
    const el = track.current;
    if (!el) return;
    const hash = decodeURIComponent(location.hash.slice(1));
    const wanted = stories.findIndex((s) => `story-${s.image}` === hash);
    const index = wanted >= 0 ? wanted : start;
    el.dataset.ready = "";
    el.scrollLeft = index * step();
    setCurrent(index);
  }, [start, stories]);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const w = step();
        if (w) setCurrent(Math.min(stories.length - 1, Math.max(0, Math.round(el.scrollLeft / w))));
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", onScroll);
    };
  }, [stories.length]);

  // The glass reads a picture of the page, so once a card has settled (scrolled, scaled) the picture is
  // painted again and the glass over the logos shows what is now behind it. Not on mount: nothing has moved
  // yet, and the repaint (about 60 ms) would land in the visitor's first scroll.
  const mounted = useRef(false);
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    const timer = setTimeout(() => refreshGlass(track.current), 650);
    return () => clearTimeout(timer);
  }, [current]);

  const go = (index: number) => {
    const i = Math.min(stories.length - 1, Math.max(0, index));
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
    <div
      className="stories"
      onPointerEnter={(e) => {
        // a sheet of paper slides when the mouse comes onto the cards (silent until the visitor has clicked)
        if (e.pointerType === "mouse") paperSlide();
      }}
    >
      <div
        ref={track}
        className="stories-track"
        role="region"
        aria-label={label}
        tabIndex={0}
        onKeyDown={onKeyDown}
      >
        <ul>
          {stories.map((story, i) => (
            <li key={story.image} id={`story-${story.image}`}>
              <article className="story" data-current={i === current}>
                <picture>
                  <source
                    type="image/avif"
                    srcSet={`/assets/stories/${story.image}-cover-240.avif 1x, /assets/stories/${story.image}-cover-480.avif 2x`}
                  />
                  <img
                    className="story-img"
                    src={`/assets/stories/${story.image}-cover-240.webp`}
                    srcSet={`/assets/stories/${story.image}-cover-240.webp 1x, /assets/stories/${story.image}-cover-480.webp 2x`}
                    alt={story.alt}
                    width={240}
                    height={360}
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
                <div className="story-logos">
                  <Plate armed={armed} />
                  <ul aria-label="Organizations">
                    {story.logos.map((logo) => (
                      <li key={logo.name}>
                        {logo.src ? (
                          // eslint-disable-next-line @next/next/no-img-element -- static SVG/WebP
                          <img
                            src={logo.src}
                            alt={logo.name}
                            width={logo.width}
                            height={logo.height}
                            loading="lazy"
                            decoding="async"
                          />
                        ) : (
                          <span className="story-logo-text">{logo.name}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="story-copy">
                  <h3>{story.title}</h3>
                  <p>{story.text}</p>
                  {story.href ? (
                    <Link
                      className="story-button"
                      href={story.href}
                      aria-label={`See details: ${story.title}`}
                      data-cursor-text="See story"
                    >
                      <Icon name="arrow-right" />
                    </Link>
                  ) : null}
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>

      <div className="story-dots">
        <Plate armed={armed} />
        {stories.map((story, i) => (
          <button
            key={story.image}
            type="button"
            aria-label={`Story ${i + 1} of ${stories.length}`}
            aria-current={i === current}
            onClick={() => go(i)}
          />
        ))}
      </div>
    </div>
  );
}
