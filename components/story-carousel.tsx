"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { type Story } from "@/lib/content";
import { refreshGlass } from "./glass/redraw";
import { useGlassArmed } from "./use-glass-armed";

// The dots sit in Liquid Glass (WebGL), loaded on the first sign of a visitor; until then, and without
// WebGL2, the same pill is plain CSS glass. The dots are not inside it, so swapping never drops focus.
const Glass = dynamic(() => import("./glass/glass").then((m) => m.Glass), {
  ssr: false,
  loading: () => <div className="story-plate glass-css" aria-hidden="true" />,
});

/** The glass under the logos and under the dots: a plate that fills its parent. It is a sibling of the
 *  content, not its parent, so swapping CSS glass for the WebGL one never remounts the content. */
function Plate({ armed }: { armed: boolean }) {
  return armed ? (
    <Glass className="story-plate" look="clear" aria-hidden="true" />
  ) : (
    <div className="story-plate glass-css" aria-hidden="true" />
  );
}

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
  useLayoutEffect(() => {
    const el = track.current;
    if (!el) return;
    el.dataset.ready = "";
    el.scrollLeft = start * step();
  }, [start]);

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
  // painted again and the glass over the logos shows what is now behind it.
  useEffect(() => {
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
    <div className="stories">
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
            <li key={story.image}>
              <article className="story" data-current={i === current}>
                <picture>
                  <source
                    type="image/avif"
                    srcSet={`/assets/stories/${story.image}-240.avif 1x, /assets/stories/${story.image}-480.avif 2x`}
                  />
                  <img
                    className="story-img"
                    src={`/assets/stories/${story.image}-240.webp`}
                    srcSet={`/assets/stories/${story.image}-240.webp 1x, /assets/stories/${story.image}-480.webp 2x`}
                    alt={story.alt}
                    width={240}
                    height={332}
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
                <div className="story-frost" aria-hidden="true">
                  {Array.from({ length: 6 }, (_, n) => (
                    <i key={n} />
                  ))}
                </div>
                <div className="story-copy">
                  <h3>{story.title}</h3>
                  <p>{story.text}</p>
                </div>
                {story.href ? (
                  <Link
                    className="story-link"
                    href={story.href}
                    aria-label={`${story.title}: read the story`}
                    data-cursor-text="Read the story"
                  />
                ) : null}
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
