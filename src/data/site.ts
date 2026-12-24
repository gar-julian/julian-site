// All site content lives here. Edit this file to update the page.

/** A piece of inline text. Objects render as an external link when
 *  `href` is set and as a jump to another entry's details when `entryId` is set.
 *  With neither, they are plain text (add an `href` to make them clickable). */
export type Inline = string | { text: string; href?: string; entryId?: string };

/** One bullet. `sublist` nests another list under it. */
export type ListItem = { content: Inline[]; sublist?: ListBlock };

/** Bulleted list, or numbered when `ordered` is true. */
export type ListBlock = { kind: "list"; ordered?: boolean; items: ListItem[] };

export type Block = { kind: "p"; content: Inline[] } | ListBlock | { kind: "spacer" };

/** strong: 17px semibold · body: 16px regular · muted: 16px grey · accent: 14px blue (dates) */
export type Tone = "strong" | "body" | "muted" | "accent";

export type DetailGroup = { tone: Tone; blocks: Block[] };

export type Entry = {
  id: string;
  title: string;
  /** Grey text under the title on the card. Use \n for line breaks. */
  summary: string;
  /** When it happened. Shown as a small accent line on the card. */
  date?: string;
  /** Square photo shown on the card. The card is text-only when unset. */
  cardImage?: { src: string; alt: string };
  /** Image shown at the top of the details popup. */
  heroImage?: { src: string; alt: string };
  details: DetailGroup[];
};

export type Section = { id: string; title: string; label: string; entries: Entry[] };

export type Photo = { src: string; alt: string };

export type SocialLink = { platform: string; href: string; icon: string };

// Helpers to keep the content below readable.
const p = (...content: Inline[]): Block => ({ kind: "p", content });
/** A list item: a string, a link object, an array of those, or `sub(...)`. */
type ItemInput = Inline | Inline[] | ListItem;
const toItem = (i: ItemInput): ListItem =>
  Array.isArray(i) ? { content: i } : typeof i === "object" && "content" in i ? i : { content: [i] };
/** Bulleted list: list("one", ["two with ", { text: "a link", href: "…" }], sub("three", list("3a"))) */
const list = (...items: ItemInput[]): ListBlock => ({ kind: "list", items: items.map(toItem) });
/** Numbered list, same inputs as `list`. */
const olist = (...items: ItemInput[]): ListBlock => ({ ...list(...items), ordered: true });
/** A list item with a nested list under it. */
const sub = (content: Inline | Inline[], sublist: ListBlock): ListItem => ({
  content: Array.isArray(content) ? content : [content],
  sublist,
});
const gap: Block = { kind: "spacer" };
const group = (tone: Tone, ...blocks: Block[]): DetailGroup => ({ tone, blocks });
const date = (text: string) => group("accent", p(text));

export const profile = {
  name: "julian garcia",
  copyrightYear: 2026,
  intro: "hi, i’m julian garcia! i’m an undergrad studying computer science at uc berkeley.",
  photo: { src: "/images/profile.jpg", alt: "Portrait of Julian Garcia" },
};

/** Pictures shown when the top photo is clicked. One is picked at random each
 *  time, and all are shown once before any repeats.
 *  TODO: replace these placeholders with your own photos in public/images/. */
export const flipPhotos: Photo[] = [
  { src: "/images/seaotter.jpg", alt: "Sea Otter" },
  { src: "/images/wirt.jpeg", alt: "Wirt from Over the Garden Wall" },
  { src: "/images/make-moves.jpeg", alt: "Today I Make Moves" },
  { src: "/images/weird-bird.jpeg", alt: "Old extinct large bird" },
  { src: "/images/muir-woods.jpeg", alt: "Muir Woods"},
  { src: "/images/stickers.jpg", alt: "Stickers on my laptop"}
];

// TODO: replace "#" with your profile URLs.
export const socialLinks: SocialLink[] = [
  { platform: "LinkedIn", href: "https://www.linkedin.com/in/julianangelogarcia/", icon: "/icons/linkedin.svg" },
  { platform: "GitHub", href: "https://github.com/gar-julian", icon: "/icons/github.svg" },
  { platform: "X (Twitter)", href: "https://x.com/fuzzymchns", icon: "/icons/x.svg" },
  { platform: "Instagram", href: "https://www.instagram.com/julianjelo/", icon: "/icons/instagram.svg" },
];

export const underConstruction = {
  title: "under construction!",
  body: "some things may be missing.",
  linkLabel: "visit my old site",
  href: "https://gar-julian.github.io",
};

export const cardButtonLabel = "Details";

export const sections: Section[] = [
  {
    id: "projects",
    title: "Projects",
    label: "PROJECTS",
    entries: [
      {
        id: "finn",
        title: "Finn",
        summary: "Web application",
        date: "July 2026 - present",
        details: [group("strong", p("Web application")), date("July 2026 - present")],
      },
      {
        id: "read-in-a-flash",
        title: "Read in a flash",
        summary: "Chrome extension",
        date: "August - December 2026",
        heroImage: { src: "/images/read-in-a-flash.png", alt: "Read in a Flash Chrome extension" },
        details: [
          group(
            "strong",
            p("Built for UC Berkeley ", { text: "PASAE" }, " in Fall 2026."),
            gap,
            p("Collaborators: Julian Chapman, Emma Dominguez, Christian Del Rosario"),
            gap,
            p("Chrome extension"),
            list("HTML, CSS, JS", "Manifest V3", "Git / GitHub", "Claude Code / Cursor"),
            gap,
            p({ text: "GitHub Repo" }, " | ", { text: "Slideshow (external presentation night)" }),
          ),
          date("August - December 2026"),
        ],
      },
      {
        id: "signalspotter",
        title: "SignalSpotter",
        summary: "Web application",
        date: "December 2026",
        heroImage: { src: "/images/signalspotter.png", alt: "SignalSpotter web application" },
        details: [
          group(
            "strong",
            p("Build for UC Berkeley CSUA Build Night (December 1 2026). Received 3rd place overall"),
            gap,
            p("Collaborators: Kelvin Huang, Sravya Sai Nallapareddy"),
            gap,
            p("Web application"),
            list(
              "Python for backend",
              "Supabase for database",
              "TypeScript, React, Next.js for frontend",
            ),
            gap,
            p({ text: "GitHub Repo" }),
          ),
          date("December 2026"),
        ],
      },
      {
        id: "debate-bot",
        title: "Debate Bot",
        summary: "Discord bot",
        date: "August 2025",
        details: [group("strong", p("Discord bot")), date("August 2025")],
      },
      {
        id: "greenspotter",
        title: "GreenSpotter",
        summary: "Web application, machine learning model",
        date: "May 2024",
        details: [
          group(
            "strong",
            p("Built for UC San Diego TritonHacks 2024. Received honorable mention."),
            gap,
            p("Collaborators: Jayden Bui, Kaden Ly, Andy Ly"),
            gap,
            p("Web application, machine learning model"),
            gap,
            p({ text: "GitHub Repo" }, " | ", { text: "Slideshow" }),
          ),
          date("May 2024"),
        ],
      },
      {
        id: "wellness-wednesday",
        title: "Wellness Wednesday",
        summary: "iOS Application",
        date: "May - August 2023",
        details: [group("strong", p("iOS Application")), date("May - August 2023")],
      },
      {
        id: "galaxy-galleons",
        title: "Galaxy Galleons",
        summary: "Web application",
        date: "May 2023",
        details: [group("strong", p("Web application")), date("May 2023")],
      },
      {
        id: "getitdone",
        title: "GetItDone",
        summary: "Web application, Chrome extension",
        date: "December 2022 - April 2023",
        details: [group("strong", p("Web application, Chrome extension")), date("December 2022 - April 2023")],
      },
    ],
  },
  {
    id: "experience",
    title: "Experience",
    label: "EXPERIENCE",
    entries: [
      {
        id: "project-nextech",
        title: "Project NexTech",
        heroImage: {"src": "/images/pnt-hero.JPG", "alt": "3.3 Intro to AI lesson being taught"}, 
        cardImage: {"src": "/images/pnt-logo-square.png", "alt": "Project NexTech"},
        summary: "Programming Curriculum Manager, Senior Board of Directors Member",
        details: [
          group(
            "body",
            p("Programming Curriculum Manager, Senior Board of Directors Member"),
            list(
              "Architected and wrote curricula on Java, Scratch, Artificial Intelligence, and front-end web development",
              "Created web applications to teach course content in an interactive and engaging way",
            ),
            gap,
            p({ text: "Project NexTech website", href: "https://projectnextech.org/" }),
          ),
        ],
      },
      {
        id: "maraudertech-9573",
        title: "MarauderTech 9573",
        summary: "President, Strategy Coach, Programming Contributor",
        details: [group("body", p("President, Strategy Coach, Programming Contributor"))],
      },
    ],
  },
  {
    id: "education",
    title: "Education",
    label: "EDUCATION",
    entries: [
      {
        id: "uc-berkeley",
        title: "UC Berkeley",
        summary:
          "B.A. Computer Science\nCollege of Computing, Data Science, and Society",
        date: "Expected Graduation May 2030",
        cardImage: { src: "/images/uc-berkeley.jpg", alt: "UC Berkeley" },
        heroImage: { src: "/images/berkeley-campus.png", alt: "Campanile and Memorial Glade on UC Berkeley Campus"}, 
        details: [
          group("strong", p("B.A. Computer Science")),
          group("muted", p("College of Computing, Data Science, and Society")),
          date("Expected Graduation May 2030"),
        ],
      },
      {
        id: "miramar-college",
        title: "Miramar College",
        summary: "San Diego, CA",
        heroImage: { src: "/images/miramar-campus.png", alt: "Miramar College" },
        cardImage: { src: "/images/miramar-logo.png", alt: "Miramar College"},
        details: [
          group(
            "strong",
            p("San Diego, CA"),
            gap,
            p("Dual enrollment with ", { text: "Mira Mesa High School", entryId: "mira-mesa-high-school" }),
            list(
              "CISC 190: Introduction to Java Programming",
              "CISC 191: Intermediate Java Programming",
              "MATH 252: Multivariable Calculus",
              "MATH 254: Linear Algebra",
              "MATH 255: Differential Equations",
              "STATC1000: Introduction to Statistics",
            ),
          ),
        ],
      },
      {
        id: "mira-mesa-high-school",
        title: "Mira Mesa High School",
        summary: "San Diego, CA",
        heroImage: { src: "/images/mira-mesa.png", alt: "Mira Mesa High School" },
        cardImage: { src: "/images/mmhs-logo.jpg", alt: "Mira Mesa High School"},
        details: [
          group(
            "strong",
            p("San Diego, CA"),
            p("Class of 2026, Valedictorian"),
            gap,
            p("Class Work:"),
            list(
              "AP Calculus BC",
              "AP Physics C: Mechanics",
              "AP English Language",
              "AP United States History",
              "AP Psychology",
              "Engineering Design and Development",
              "Principles of Engineering",
              ["Dual Enrollment via ", { text: "Miramar College", entryId: "miramar-college" }],
            ),
            gap,
            p("Organizations:"),
            list(
              { text: "MarauderTech 9573", entryId: "maraudertech-9573" },
              { text: "MMHS Speech & Debate", entryId: "mmhs-speech-and-debate" },
              { text: "MMHS Science Olympiad", entryId: "mmhs-science-olympiad" },
            ),
          ),
        ],
      },
    ],
  },
  {
    id: "miscellaneous",
    title: "Miscellaneous",
    label: "MISCELLANEOUS",
    entries: [
      {
        id: "mmhs-speech-and-debate",
        title: "MMHS Speech and Debate",
        summary: "Parliamentary Debate & Lincoln Douglass",
        date: "April 2023 - May 2026",
        details: [group("body", p("Parliamentary Debate & Lincoln Douglass")), date("April 2023 - May 2026")],
      },
      {
        id: "suhsd-magkaisa-conference",
        title: "SUHSD Magkaisa Conference",
        summary:
          "Moderated “All in the Family: Pinsans and their Non-Traditional Careers” panel",
        date: "October 2023",
        details: [
          group(
            "body",
            p("Moderated “All in the Family: Pinsans and their Non-Traditional Careers” panel."),
            gap,
            p("Panelists:"),
            list(
              "Tara Luansing Monsod: Executive Chef at Animae, San Diego",
              "Amanda Luansing: Copy Editor at UCLA Asian American Studies Center",
              "Lysander Luaning Jr.: Master Instructor at Legacy Academy and Bodyworker at Stitched Up Bodyworkers",
              "Nestor Luansing: Apprentice Editor at Fremantle media",
              "Sheena Luansing Medina: Fashion/Wardrobe Stylist and DrJays.com and Freelance",
              "Chris Luansing: Assistant Editor at Right Now Entertainment",
            ),
            gap,
            p({ text: "Slides" }),
            p({ text: "YouTube Video" }),
            p({ text: "SUHSD Magkaisa" }),
          ),
          date("October 2023"),
        ],
      },
      {
        id: "mmhs-science-olympiad",
        title: "MMHS Science Olympiad",
        summary: "Robot Tour",
        date: "September 2023 - April 2024",
        details: [group("body", p("Robot Tour")), date("September 2023 - April 2024")],
      },
    ],
  },
];

export const entriesById: Record<string, { entry: Entry; section: Section }> = Object.fromEntries(
  sections.flatMap((section) => section.entries.map((entry) => [entry.id, { entry, section }])),
);

const inlineText = (parts: Inline[]) =>
  parts.map((part) => (typeof part === "string" ? part : part.text)).join("");

/** Whether the details popup adds anything beyond what the card already shows. */
export function hasDetails(entry: Entry): boolean {
  if (entry.heroImage) return true;
  const onCard = [entry.title, entry.summary, entry.date].join("\n");
  return entry.details.some((group) =>
    group.blocks.some(
      (block) =>
        block.kind === "list" || (block.kind === "p" && !onCard.includes(inlineText(block.content))),
    ),
  );
}
