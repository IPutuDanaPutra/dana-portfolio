import type { Col, Glance, Pic, Stat } from "./farmacare-pages";
import { WORK_PATH } from "./work";

// The copy and pictures of the Vidio page, from the owner's handoff (`Beyond-the-Match.zip`). The copy is final
// (verbatim, first person): change a string only when the owner says so. Pictures are baked by
// docs/tools/bake-project-images.py into public/assets/work/; the names say what each shows. Numbers come only from the
// owner's text and the design file: 86 screens (43 in Light, 43 in Night), 3 formats, 13 questions to 3 people, "3 of 3"
// and about $78 billion for virtual events in 2019. Never add a result, a launch, a traffic or conversion figure or a team
// size, and never say Vidio built, shipped or adopted the design. Names, photos and amounts on the watch screens are demo
// content (chapter 4's caption says so). The role title ("UI/UX Designer") was approved by the owner. Vidio is a third-party
// brand: its logo and screens are in the hero, the card cover and every mockup. No video, no disclaimer, no Figma link.

export const VIDIO_SLUG = "vidio-live-events-and-podcasts";
export const VIDIO_PATH = `${WORK_PATH}/${VIDIO_SLUG}`;

/** The meta description (the lede is 183 characters; search results cut near 160). */
export const VIDIO_DESCRIPTION =
  "I designed live events and podcasts for Vidio.com as UI/UX Designer in the Vidio UX Challenge: 86 screens, in Light and in Night. 2022.";

/** One of the five research findings: the tag ("3 of 3"), the finding, what the design does and where to see it. */
export type Finding = { tag: string; title: string; text: string; where: string };
/** A screen of the four-step flow. */
export type Step = { n: string; label: string; file: string; alt: string };
/** A tile of the colour treemap. `g` is the share of its row; `role` is the line under the hex. */
export type Swatch = { hex: string; row: 1 | 2 | 3; g: number; role?: string };
/** A stage of the design-system card: the baked picture, a title and one sentence. `strip`: a wide crop that takes a
 *  whole row of the card; the others sit two across. `baked` is the width of the file; `w` x `h` its size. */
export type Stage = {
  title: string;
  text: string;
  file: string;
  alt: string;
  baked: number;
  w: number;
  h: number;
  strip?: boolean;
  /** For a strip: the width in CSS px it takes inside its own tile on a phone, where it scrolls sideways (half the export). */
  scroll?: number;
};
export type StageBand = { title: string; text: string; items: readonly Stage[] };

const N = "vidio";

const finding = (title: string, text: string, where: string): Finding => ({
  tag: "3 of 3",
  title,
  text,
  where: `In the design: ${where}`,
});

const step = (n: number, label: string, slug: string): Step => ({
  n: String(n).padStart(2, "0"),
  label,
  file: `${N}-flow-${n}-${slug}`,
  alt: `Vidio screen: ${label}`,
});

const chapter = (
  label: string,
  title: string,
  text: string,
  slug: string,
  h: number,
  caption: string,
) => ({
  label,
  title,
  text,
  pic: { file: `${N}-chapter-${slug}`, w: 1920, h, caption } satisfies Pic,
});

/** A stage: `src` is the export's size, `baked` the width of the file that was made from it (never upscaled). */
const stage = (
  slug: string,
  title: string,
  text: string,
  src: readonly [number, number],
  baked: number,
  strip?: boolean,
): Stage => ({
  title,
  text,
  file: `${N}-design-system-${slug}`,
  alt: title,
  baked,
  w: baked,
  h: Math.round((baked * src[1]) / src[0]),
  strip,
  scroll: strip ? Math.round(src[0] / 2) : undefined,
});

export const VIDIO = {
  eyebrow: "Vidio UX Challenge · 2022",
  title: "Beyond the Match: Live Events and Podcasts on Vidio",
  lede: "What if Vidio.com were also the place to watch a concert, join a seminar and listen to a podcast, live? I designed that experience as UI/UX Designer: 86 screens, in Light and in Night.",
  glance: [
    { label: "Role", value: "UI/UX Designer" },
    { label: "Year", value: "2022" },
    { label: "Challenge", value: "Vidio UX Challenge" },
    { label: "Platform", value: "Web, Light and Night" },
  ] satisfies Glance,
  hero: {
    file: `${N}-hero-laptop-with-the-new-home-podcast-banner-and-podcast-live-row`,
    w: 2800,
    h: 2200,
    caption:
      "Vidio.com: the Home with its new podcast banner and Podcast Live row, and the screens of the redesign behind it.",
  } satisfies Pic,
  outcome: {
    title: "Outcome",
    lead: "A new home on Vidio.com for live events and podcasts.",
    text: [
      "The people who come to Vidio for a live match could now also come for a live concert, a seminar with a question to the speaker, or a podcast that talks back. I took it from the first interview to the last screen: how an event is found, bought and watched, how a podcast is played, read and joined, and how the people on the stage meet the people in the crowd.",
    ],
    stats: [
      { n: "86", text: "screens, 43 in Light and 43 in Night" },
      { n: "3", text: "new content formats: e-concert, e-seminar and podcast" },
      { n: "3 of 3", text: "respondents raised each of the five research findings" },
    ] satisfies Stat[],
  },
  chance: {
    title: "A chance the pandemic opened",
    text: [
      "The pandemic moved mass activities online: live music, workshops, seminars. Vidio saw a chance to grow beyond video, into live events led by sound and voice: the e-concert, the podcast and the e-seminar.",
    ],
  },
  worth: {
    title: "Still worth building in 2022?",
    text: [
      "Virtual events were popular even before the pandemic, a sector of about $78 billion in 2019, and they stay popular today. Podcasts in Indonesia keep trending up, with more public figures joining. So I set out to make Vidio.com the platform that makes the most of hybrid and online events, and the best newcomer in podcasts.",
    ],
  },
  research: {
    title: "What people told me",
    text: [
      "I put 13 questions to 3 people in online interviews, over a Slack Huddle, a WhatsApp call and WhatsApp chat. Five things came up with every one of them, and each became something in the design.",
    ],
    findings: [
      finding(
        "They come to Vidio for sports livestreams and anime",
        "Live is already what people use Vidio for, so live events had to feel native. The home gets a red NEW badge on Live, and an announcement that concerts and seminars can now be watched.",
        "Home, Live page",
      ),
      finding(
        "The guest star or speaker, and the topic, decide whether they come",
        "The Buy page leads with who and what: the event details, the line-up and schedule, things to know and a FAQ, all before the price.",
        "Buy page, organizer profile",
      ),
      finding(
        "A poor connection makes audio and video hard to enjoy",
        "Auto Transkrip puts the words of a podcast on the page, so a weak signal does not mean a lost episode. It also serves people who are hard of hearing.",
        "Podcast player, Podcast Live",
      ),
      finding(
        "They want a better, more interactive live chat",
        "One chat with General and Group tabs sits beside every live video. Live Vote lets the crowd answer a question together.",
        "Watch Concert, Watch Seminar",
      ),
      finding(
        "They want to be closer to the artist or speaker, and to each other",
        "Raise Hand sends a question to the speaker. Donate, Group Chat and private messages let the audience take part, not just watch.",
        "Watch Seminar, Messages",
      ),
    ] satisfies Finding[],
  },
  designed: {
    title: "What I designed",
    text: [
      "Three parts that share one design: the red that means act, a chat that is always within reach, and a Night version of every page.",
    ],
    items: [
      {
        title: "Live events",
        text: "A new Live page for concerts and seminars, a Buy page designed from the organizer’s point of view, a Payment page, and watch pages for E-Concert and E-Seminar.",
      },
      {
        title: "Podcasts",
        text: "A podcast homepage, a page for each show, a player with a transcript and a playlist, Auto Pause for listeners who fall asleep, and Podcast Live.",
      },
      {
        title: "People",
        text: "An event organizer profile, a profile for every user and creator, and messages for everyone, with a Private option that asks permission first.",
      },
    ] satisfies Col[],
  },
  flow: {
    title: "From finding an event to watching it",
    text: ["The path from a curious click to a seat in the crowd takes four screens."],
    steps: [
      step(1, "Find it", "find-it"),
      step(2, "Buy it", "buy-it"),
      step(3, "Pay for it", "pay-for-it"),
      step(4, "Watch it", "watch-it"),
    ] satisfies Step[],
  },
  experience: {
    title: "The experience, chapter by chapter",
    text: [
      "Seven moments, from the front door to a podcast with a live audience. Each one starts with what a viewer wants, and shows how the design answers it.",
    ],
    chapters: [
      chapter(
        "Chapter 1",
        "A new front door for live events",
        "Nobody looks for something that is not announced. The home gets a red NEW badge on Live, and a message that concerts and seminars can now be watched. The Live page opens on a banner for what is new, then gathers Nonton Konser and Nonton Conference in rows, so the next show is always one glance away.",
        "1-live-page-with-new-banner-concerts-and-conferences",
        1240,
        "The Live page: a banner, and the concerts and conferences below it.",
      ),
      chapter(
        "Chapter 2",
        "The people behind the event",
        "A show is the people who make it. Every organizer gets a profile with a cover, a name and a verified badge, a Follow button that shows how many already do, and a way to write to them or share them. Under the tabs live their videos, playlists, trailers and merchandise.",
        "2-event-organizer-profile-with-cover-and-tabs",
        1240,
        "An event organizer profile.",
      ),
      chapter(
        "Chapter 3",
        "From ticket to seat",
        "The Buy page is designed from the organizer’s point of view. A fan can choose a ticket, a bundle or the recap, and the page tells the story before the price: the event details, the schedule and line-up, things to know and a FAQ. When the organizer allows it, the recap can be bought too. One quick Payment page closes the sale.",
        "3-buying-an-e-concert-ticket-and-paying",
        1180,
        "Buying an E-Concert ticket, then paying.",
      ),
      chapter(
        "Chapter 4",
        "Watch with the crowd",
        "A live event is better when someone is watching with you. The watch page keeps like, dislike, comment, review and merchandise under the video, and a live chat beside it. In the improved E-Seminar, Live Vote lets the audience answer together, and a donation card lets them give to a cause the event supports.",
        "4-e-seminar-with-live-vote-and-donation-card",
        1240,
        "The E-Seminar with Live Vote and a donation card. Names, photos and amounts on these screens are demo content.",
      ),
      chapter(
        "Chapter 5",
        "Ask the speaker",
        "In a room, you raise your hand. Online, you used to scroll and hope. Raise Hand opens a small window to write a question for the speaker, with Kirim to send it and Tutup to close it, and the seminar goes on behind it.",
        "5-raise-hand-question-window-on-watch-seminar",
        1240,
        "Raise Hand on the Watch Seminar page.",
      ),
      chapter(
        "Chapter 6",
        "Podcasts get a home",
        "A podcast should feel as easy as a video. The new homepage shows featured shows, every episode and the podcasts that are live right now. Each show has its own page, and the player carries a playlist, comments, share, download and report. A transcript runs beside the player, for listeners who are hard of hearing or whose connection will not carry the audio. Auto Pause asks, after a while, whether you are still listening, for the ones who fall asleep to a podcast.",
        "6-podcast-homepage-and-player-with-transcript",
        980,
        "The podcast homepage, and the player with its transcript.",
      ),
      chapter(
        "Chapter 7",
        "A podcast with a live audience",
        "Podcast Live turns a show into a room. A listener can join one, create one or invite friends. The page shows who is speaking, and Auto Transkrip writes it down as it goes. A listener can ask to speak, raise a hand, or leave, each one tap away.",
        "7-podcast-live-with-speakers-and-controls",
        1240,
        "Podcast Live, with its speakers and controls.",
      ),
    ],
  },
  mood: {
    title: "Light and Night",
    text: [
      "Many people watch in the evening, so every one of the 43 screens has a Night version, with the same layout, the same reds and a quieter surface.",
    ],
    pic: {
      file: `${N}-light-and-night-e-seminar-watch-page-in-both-themes`,
      w: 1920,
      h: 1000,
      caption:
        "The E-Seminar watch page in Light and in Night. Every one of the 43 screens has both.",
    } satisfies Pic,
  },
  system: {
    title: "A design system, built from the screens",
    text: [
      "The file keeps its parts inside the screens, so the system is read from them. The header, the pills, the chat and the buttons are the same wherever they appear, which is what makes 86 screens feel like one product. What follows is taken straight from the design file.",
    ],
    foundations: {
      title: "Foundations",
      text: "A red that means act, a blue that means people, and a yellow for giving. The same hex values in Light and in Night, read from the file.",
      colours: [
        { hex: "#FC0F3A", row: 1, g: 30, role: "Header action" },
        { hex: "#E60E35", row: 1, g: 30, role: "Action buttons" },
        { hex: "#1A4FFD", row: 1, g: 22, role: "Follow and chat" },
        { hex: "#E9D731", row: 1, g: 18, role: "Donate card" },
        { hex: "#0D0D0A", row: 2, g: 25, role: "Night page" },
        { hex: "#181818", row: 2, g: 25, role: "Night chat" },
        { hex: "#1E1E1E", row: 2, g: 25, role: "Night card" },
        { hex: "#757575", row: 2, g: 25, role: "Quiet text" },
        { hex: "#FFFFFF", row: 3, g: 20 },
        { hex: "#FAFAFA", row: 3, g: 20, role: "Light page" },
        { hex: "#F0F0F0", row: 3, g: 20 },
        { hex: "#E8EAF4", row: 3, g: 20 },
        { hex: "#CACEDE", row: 3, g: 20 },
      ] satisfies Swatch[],
    },
    bands: [
      {
        title: "Atoms",
        text: "The smallest parts: the header, the pills, the type and the buttons.",
        items: [
          stage(
            "header",
            "Header",
            "The logo, the main navigation with a red NEW badge on Live, search, a red Langganan button and the profile.",
            [1712, 210],
            1128,
            true,
          ),
          stage(
            "action-pills",
            "Action pills",
            "Like, dislike, auto transcript, comment, review and merchandise, as one row of outlined pills.",
            [1712, 185],
            1128,
            true,
          ),
          stage(
            "type",
            "Type",
            "Segoe UI in Regular, Semibold and Bold: a title, a section head and a card with its meta line.",
            [480, 400],
            480,
          ),
          stage(
            "buttons",
            "Buttons",
            "Red for the main step, a blue outline for follow and chat. Donate and modal buttons are set in Poppins Medium.",
            [480, 400],
            480,
          ),
          stage(
            "icon-buttons",
            "Icon buttons",
            "Round and outlined: raise hand, share and report.",
            [480, 330],
            480,
          ),
          stage(
            "speaker-avatars",
            "Speaker avatars",
            "A red ring for the active speaker, a hand badge for a raised hand, and a mic badge for muted.",
            [480, 330],
            480,
          ),
        ],
      },
      {
        title: "Molecules",
        text: "Atoms that work together as one unit.",
        items: [
          stage(
            "live-podcast-card",
            "Live podcast card",
            "The title, who is on, how many are listening, and a red LIVE pill.",
            [480, 400],
            480,
          ),
          stage(
            "price-card",
            "Price card",
            "A starting price, the old price struck through, one red Cari Tiket button and a line on availability.",
            [480, 400],
            480,
          ),
          stage(
            "podcast-live-controls",
            "Podcast Live controls",
            "Auto Transkrip, Minta Untuk Bicara, Angkat Tangan and Keluar Dari Podcast Live.",
            [1712, 209],
            1128,
            true,
          ),
          stage(
            "profile-actions-and-tabs",
            "Profile actions and tabs",
            "Follow with its follower count, Tulis Pesan and Bagikan, over the tabs: Beranda, Vidio, Koleksi, Pengikut, Diikuti and Tentang.",
            [1200, 279],
            1128,
            true,
          ),
          stage(
            "ticket-card",
            "Ticket card",
            "A promo pass with its terms, the price, View Details and a red Pilih.",
            [1712, 630],
            1128,
            true,
          ),
        ],
      },
      {
        title: "Organisms",
        text: "Molecules that make a complete part of a screen.",
        items: [
          stage(
            "live-chat",
            "Live chat",
            "General and Group Chat, the messages, and a field to write in.",
            [480, 540],
            480,
          ),
          stage(
            "live-chat-night",
            "Live chat, Night",
            "The same chat on the dark theme.",
            [480, 540],
            480,
          ),
          stage(
            "live-vote",
            "Live Vote",
            "A red panel above the chat asks a question, so the crowd can answer together.",
            [480, 540],
            480,
          ),
          stage(
            "donation-card",
            "Donation card",
            "A yellow card for a cause, the amount raised so far and one button to donate.",
            [480, 540],
            480,
          ),
          stage(
            "episode-playlist",
            "Episode playlist",
            "The podcast, a season picker, and the episodes with their lengths.",
            [480, 540],
            480,
          ),
          stage(
            "auto-transcript",
            "Auto transcript",
            "The words of the podcast, on the page, for anyone who cannot hear them or cannot get a clear signal.",
            [480, 540],
            480,
          ),
          stage(
            "raise-hand",
            "Raise Hand",
            "A question for the speaker, with Kirim to send it and Tutup to close.",
            [1712, 791],
            1128,
            true,
          ),
          stage(
            "speaker-grid",
            "Speaker grid",
            "Everyone on a live podcast: who is speaking, who is muted and who raised a hand.",
            [1712, 1015],
            1128,
            true,
          ),
          stage(
            "organizer-profile-header",
            "Organizer profile header",
            "A cover, the avatar with a verified badge, the follow button with its count, and the tabs.",
            [1712, 528],
            1128,
            true,
          ),
        ],
      },
      {
        title: "Pages",
        text: "The parts, put together.",
        items: [
          stage(
            "page-live",
            "Live",
            "Concerts and conferences in rows, under a banner for what is new.",
            [760, 520],
            760,
          ),
          stage(
            "page-podcast-home",
            "Podcast home",
            "Featured shows, all episodes, and the podcasts that are live now.",
            [760, 520],
            760,
          ),
          stage(
            "page-payment",
            "Payment",
            "The payment form beside a summary of the order.",
            [760, 520],
            760,
          ),
          stage(
            "page-messages",
            "Messages",
            "Conversations on the left, the chat on the right.",
            [760, 520],
            760,
          ),
        ],
      },
    ] satisfies StageBand[],
  },
  behind: {
    title: "Behind the screens",
    text: [
      "I designed Vidio’s live events and podcasts from the first interview to the last screen, in Light and in Night. The same decisions run through all of it: a red that means act, a chat that is always in reach, and a Night version of every page, so events and podcasts feel as if they were always part of Vidio.",
    ],
  },
};
