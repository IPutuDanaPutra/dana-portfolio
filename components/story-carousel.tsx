"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { type Story } from "@/lib/content";
import { Icon } from "./icon";
import { Plate, StillPlate } from "./glass-plate";
import { StoryFrames } from "./story-frames";

/** The picture of a card; the `copy` is what the glass over its logos bends. */
function Cover({ story, copy }: { story: Story; copy?: boolean }) {
  return (
    <picture>
      <source
        type="image/avif"
        srcSet={`/assets/stories/${story.image}-cover-240.avif 1x, /assets/stories/${story.image}-cover-480.avif 2x`}
      />
      <img
        className="story-img"
        src={`/assets/stories/${story.image}-cover-240.webp`}
        srcSet={`/assets/stories/${story.image}-cover-240.webp 1x, /assets/stories/${story.image}-cover-480.webp 2x`}
        alt={copy ? "" : story.alt}
        width={240}
        height={360}
        loading="lazy"
        decoding="async"
      />
    </picture>
  );
}

/** Cards that snap to the center of a native scroller (touch, trackpad, wheel and keys all work with no
 *  script); the card at the center is the current one and the neighbors are smaller. The dots go to a card. */
export function StoryCarousel({ stories, label }: { stories: Story[]; label: string }) {
  const track = useRef<HTMLDivElement>(null);
  const start = Math.floor(stories.length / 2); // all three cards show at first, the middle one current
  const [current, setCurrent] = useState(start);
  const [playing, setPlaying] = useState<string | null>(null); // the story under the mouse or the keyboard focus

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
            <li key={story.image} id={`story-${story.image}`}>
              <article
                className="story"
                data-current={i === current}
                data-playing={playing === story.image || undefined}
                onPointerEnter={(e) => e.pointerType === "mouse" && setPlaying(story.image)}
                onPointerLeave={() => setPlaying(null)}
                onFocus={(e) => e.target.matches(":focus-visible") && setPlaying(story.image)}
                onBlur={() => setPlaying(null)}
              >
                <Cover story={story} />
                <StoryFrames frames={story.frames} playing={playing === story.image} />
                <div className="story-logos">
                  <Plate behind={<Cover story={story} copy />} />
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
        <StillPlate />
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
