import Link from "next/link";
import { deckCardCover, deckCardFrost, deckPath, type SlideDeck } from "@/lib/slide-decks";
import { WORK_SIZES } from "@/lib/work";
import { Icon } from "../icon";

/** A deck on the home page and under "Read next": the work cards' own card (`.work-card`, styles in globals.css).
 *  The whole first slide on top, never cropped, then the same fluid, noisy melt into the white (it lies under the slide,
 *  not over it: a slide's last row holds its date and logos), then the title with the round ink arrow on one row and
 *  the sentence right under it. The whole card is one link. */
export function DeckCard({ deck }: { deck: SlideDeck }) {
  const set = (ext: "avif" | "webp") =>
    ([480, 640, 960] as const).map((w) => `${deckCardCover(deck, w, ext)} ${w}w`).join(", ");
  return (
    <Link
      className="work-card"
      data-size="half"
      href={deckPath(deck)}
      data-cursor-text="Read the slides"
    >
      <picture className="work-cover" data-ratio="16x9">
        <source type="image/avif" srcSet={set("avif")} sizes={WORK_SIZES.half} />
        <img
          src={deckCardCover(deck, 960, "webp")}
          srcSet={set("webp")}
          sizes={WORK_SIZES.half}
          alt=""
          width={960}
          height={540}
          loading="lazy"
          decoding="async"
        />
      </picture>
      <picture className="work-frost" data-over="0">
        <source type="image/avif" srcSet={deckCardFrost(deck, "avif")} />
        <img
          src={deckCardFrost(deck, "webp")}
          alt=""
          width={960}
          height={160}
          loading="lazy"
          decoding="async"
        />
      </picture>
      <span className="work-copy">
        <h3>{deck.title}</h3>
        <span className="work-note">{deck.sentence}</span>
        <span className="work-button" aria-hidden="true">
          <Icon name="arrow-right" />
        </span>
      </span>
    </Link>
  );
}
