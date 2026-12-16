import Link from "next/link";
import { deckCover, deckPath, type SlideDeck } from "@/lib/slide-decks";
import { Icon } from "../icon";

/** A deck on the home page and under "Read next": the first slide at 16:9 (never cropped, the title sits at its
 *  top left), the event, the title, one sentence and a round ink arrow. The whole card is one link. */
export function DeckCard({ deck }: { deck: SlideDeck }) {
  return (
    <Link className="deck-card" href={deckPath(deck)} data-cursor-text="Read the slides">
      <span className="deck-cover">
        {/* eslint-disable-next-line @next/next/no-img-element -- 960px WebP, shown at about 314px */}
        <img
          src={deckCover(deck)}
          alt=""
          width={960}
          height={540}
          loading="lazy"
          decoding="async"
        />
      </span>
      <span className="deck-foot">
        <span className="deck-copy">
          <span className="deck-event">{deck.event}</span>
          <h3>{deck.title}</h3>
          <p>{deck.sentence}</p>
        </span>
        <span className="deck-button" aria-hidden="true">
          <Icon name="arrow-right" />
        </span>
      </span>
    </Link>
  );
}
