import Link from "next/link";
import { deckCard, deckPath, type SlideDeck } from "@/lib/slide-decks";
import { Icon } from "../icon";

/** A deck on the home page and under "Read next", built like a Mentoring story: one picture with a frosted, noisy
 *  white foot baked in (the whole first slide on top, never cropped), and the event, title, round ink arrow and
 *  sentence on the foot. The whole card is one link. */
export function DeckCard({ deck }: { deck: SlideDeck }) {
  return (
    <Link className="deck-card" href={deckPath(deck)} data-cursor-text="Read the slides">
      <picture>
        <source
          type="image/avif"
          srcSet={`${deckCard(deck, 320, "avif")} 1x, ${deckCard(deck, 640, "avif")} 2x`}
        />
        <img
          className="deck-img"
          src={deckCard(deck, 320, "webp")}
          srcSet={`${deckCard(deck, 320, "webp")} 1x, ${deckCard(deck, 640, "webp")} 2x`}
          alt=""
          width={320}
          height={336}
          loading="lazy"
          decoding="async"
        />
      </picture>
      <span className="deck-copy">
        <span className="deck-event">{deck.event}</span>
        <h3>{deck.title}</h3>
        <p>{deck.sentence}</p>
        <span className="deck-button" aria-hidden="true">
          <Icon name="arrow-right" />
        </span>
      </span>
    </Link>
  );
}
