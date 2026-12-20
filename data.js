// ===== Jake photocard archive: data =====
// Edit this file to add real photocards.
// ERAS: one entry per album/era. kind: "Korean" | "Japanese" | "Special".
// date: "YYYY-MM" (used for sorting). color: tile colour used when a card has no photo yet.
// versions: { "Version name": "picture of that album version" } for the album page (optional).
// cover: album cover picture for the Albums tab, e.g. "images/covers/dark-blood.webp" (optional; a coloured cover is shown until you add one).
const ERAS = [
  { id: "blood-saga",        name: "Blood Saga",                 kind: "Tour",     date: "2025-07", color: "#9aa0bd" }, // tour cards: only shown in Others → Tours
  { id: "walk-the-line",     name: "Walk the Line",              kind: "Tour",     date: "2024-07", color: "#2b5370" }, // tour cards: only shown in Others → Tours
  { id: "japanese-events",   name: "Japanese Events",            kind: "Event",    date: "2021-01", color: "#6f7f86" }, // only shown in Others → Events
  { id: "season-greeting",   name: "Season's Greeting",          kind: "Season's Greeting", date: "2021-01", color: "#5a6a8a" }, // only shown in Others → Season's Greeting
  { id: "dicon",             name: "Dicon",                      kind: "Dicon",    date: "2021-01", color: "#b7a6c9" }, // only shown in Others → Dicon
  { id: "enniversary",       name: "Enniversary",                kind: "Enniversary", date: "2021-01", color: "#9a9a9a" }, // only shown in Others → Enniversary
  { id: "lightstick",        name: "Lightstick",                 kind: "Lightstick", date: "2021-01", color: "#5b5b60" }, // only shown in Others → Lightstick
  { id: "house-of-vampire",  name: "House of Vampire",           kind: "Museum",   date: "2021-01", color: "#3b6fd8" }, // only shown in Others → House of Vampire
  { id: "enhypen-world",     name: "ENHYPEN World",              kind: "Game",     date: "2021-01", color: "#8b1a2b" }, // only shown in Others → ENHYPEN World
  { id: "cinema",            name: "Cinema",                     kind: "Cinema",   date: "2021-01", color: "#b9c8f5" }, // only shown in Others → Cinema
  { id: "dark-moon",         name: "Dark Moon",                  kind: "Webtoon",  date: "2023-01", color: "#a8323e" }, // webtoon cards: only shown in Others → Jino
  { id: "border-day-one",    name: "Border: Day One",            kind: "Korean",   date: "2020-11", color: "#3d5a80", cover: "images/albums/border-day-one-cover.webp", versions: { Dawn: "images/albums/border-day-one-dawn.webp", Dusk: "images/albums/border-day-one-dusk.webp" } },
  { id: "border-carnival",   name: "Border: Carnival",           kind: "Korean",   date: "2021-04", color: "#e07a5f", cover: "images/albums/border-carnival-cover.webp", versions: { Hype: "images/albums/border-carnival-hype.webp", Down: "images/albums/border-carnival-down.webp", Up: "images/albums/border-carnival-up.webp" } },
  { id: "border-hakanai",    name: "Border: Hakanai",            kind: "Japanese", date: "2021-07", color: "#81b29a", cover: "images/albums/border-hakanai-cover.webp", versions: { "Solo jacket": "images/albums/border-hakanai-solo.webp" } },
  { id: "dimension-dilemma", name: "Dimension: Dilemma",         kind: "Korean",   date: "2021-10", color: "#6d597a", cover: "images/albums/dimension-dilemma-cover.webp", versions: { Odysseus: "images/albums/dimension-dilemma-odysseus.webp", Scylla: "images/albums/dimension-dilemma-scylla.webp", Charybdis: "images/albums/dimension-dilemma-charybdis.webp", Essential: "images/albums/dimension-dilemma-essential.webp" } },
  { id: "dimension-answer",  name: "Dimension: Answer",          kind: "Korean",   date: "2022-01", color: "#b56576", cover: "images/albums/dimension-answer-cover.webp", versions: { Yet: "images/albums/dimension-answer-yet.webp", No: "images/albums/dimension-answer-no.webp" } },
  { id: "dimension-senkou",  name: "Dimension: Senkou",          kind: "Japanese", date: "2022-05", color: "#e5989b", cover: "images/albums/dimension-senkou-cover.webp", versions: { "Solo jacket": "images/albums/dimension-senkou-solo.webp" } },
  { id: "manifesto-day-1",   name: "Manifesto: Day 1",           kind: "Korean",   date: "2022-07", color: "#264653", cover: "images/albums/manifesto-day-1-cover.webp",
    versions: { J: "images/albums/manifesto-day-1-j.webp", M: "images/albums/manifesto-day-1-m.webp", D: "images/albums/manifesto-day-1-d.webp",
      "Engene J": "images/albums/manifesto-day-1-j-engene.webp", "Engene M": "images/albums/manifesto-day-1-m-engene.webp", "Engene D": "images/albums/manifesto-day-1-d-engene.webp", Weverse: "images/albums/manifesto-day-1-weverse.webp" } },
  { id: "sadame",            name: "Sadame",                     kind: "Japanese", date: "2022-11", color: "#2a9d8f", cover: "images/albums/sadame-cover.webp", versions: { Standard: "images/albums/sadame-standard.webp", "Solo jacket": "images/albums/sadame-solo.webp", "Limited A": "images/albums/sadame-limited-a.webp", "Limited B": "images/albums/sadame-limited-b.webp" } },
  { id: "you",               name: "You",                        kind: "Japanese", date: "2023-07", color: "#5e8fb8", cover: "images/albums/you-cover.webp", versions: { Standard: "images/albums/you-standard.webp", "Solo jacket": "images/albums/you-solo.webp", "Limited A": "images/albums/you-limited-a.webp", "Limited B": "images/albums/you-limited-b.webp" } },
  { id: "dark-blood",        name: "Dark Blood",                 kind: "Korean",   date: "2023-05", color: "#6a040f",
    cover: "images/albums/dark-blood-cover.webp",
    versions: { Half: "images/albums/dark-blood-half.webp", New: "images/albums/dark-blood-new.webp", Full: "images/albums/dark-blood-full.webp",
                Engene: "images/albums/dark-blood-engene.webp", Weverse: "images/albums/dark-blood-weverse.webp" } },
  { id: "orange-blood",      name: "Orange Blood",               kind: "Korean",   date: "2023-11", color: "#f77f00",
    cover: "images/albums/orange-blood-cover.webp",
    versions: { Ksana: "images/albums/orange-blood-ksana.webp", Kalpa: "images/albums/orange-blood-kalpa.webp",
                Engene: "images/albums/orange-blood-engene.webp", Weverse: "images/albums/orange-blood-weverse.webp" } },
  { id: "memorabilia",       name: "Memorabilia",                kind: "Korean",   date: "2024-05", color: "#9c6644",
    cover: "images/albums/memorabilia-cover.webp",
    versions: { Moon: "images/albums/memorabilia-moon.webp", Vargr: "images/albums/memorabilia-vargr.webp", "Decelis Kit": "images/albums/memorabilia-decelis-kit.webp" } },
  { id: "romance-untold",    name: "Romance: Untold",            kind: "Korean",   date: "2024-07", color: "#c9184a", cover: "images/albums/romance-untold-cover.webp",
    versions: { Inceptio: "images/albums/romance-untold-inceptio.webp", Arcanum: "images/albums/romance-untold-arcanum.webp", Concessio: "images/albums/romance-untold-concessio.webp", Engene: "images/albums/romance-untold-engene.webp", Weverse: "images/albums/romance-untold-weverse.webp", Vinyl: "images/albums/romance-untold-vinyl.webp" } },
  { id: "romance-daydream",  name: "Daydream", kind: "Korean",   date: "2024-11", color: "#7209b7", cover: "images/albums/romance-daydream-cover.webp",
    versions: { "Blue Noon": "images/albums/romance-daydream-blue-noon.webp", "White Midnight": "images/albums/romance-daydream-white-midnight.webp", Japanese: "images/albums/romance-daydream-japanese.webp", Weverse: "images/albums/romance-daydream-weverse.webp" } },
  { id: "desire-unleash",    name: "Desire: Unleash",            kind: "Korean",   date: "2025-06", color: "#1d3557", cover: "images/albums/desire-unleash-cover.webp",
    versions: { Make: "images/albums/desire-unleash-make.webp", You: "images/albums/desire-unleash-you.webp", Mine: "images/albums/desire-unleash-mine.webp", Engene: "images/albums/desire-unleash-engene.webp", Weverse: "images/albums/desire-unleash-weverse.webp", Vinyl: "images/albums/desire-unleash-vinyl.webp", "Bath Bomb": "images/albums/desire-unleash-bath-bomb.webp", Keyring: "images/albums/desire-unleash-keyring.webp" } },
  { id: "the-sin-vanish",    name: "The Sin: Vanish",            kind: "Korean",   date: "2026-01", color: "#3c1518", cover: "images/albums/the-sin-vanish-cover.webp",
    versions: { Forbidden: "images/albums/the-sin-vanish-forbidden.webp", Afterlight: "images/albums/the-sin-vanish-afterlight.webp", Storm: "images/albums/the-sin-vanish-storm.webp", Engene: "images/albums/the-sin-vanish-engene.webp", Weverse: "images/albums/the-sin-vanish-weverse.webp", "Plush Keyring": "images/albums/the-sin-vanish-plush-keyring.webp", "Jewel Case": "images/albums/the-sin-vanish-japanese.webp" } },
  { id: "the-sin-bliss",     name: "The Sin: Bliss",             kind: "Korean",   date: "2026-06", color: "#b5838d", cover: "images/albums/the-sin-bliss-cover.webp",
    versions: { "Take 1": "images/albums/the-sin-bliss-take-1.webp", "Take 2": "images/albums/the-sin-bliss-take-2.webp", "Take 3": "images/albums/the-sin-bliss-take-3.webp", "Take 4": "images/albums/the-sin-bliss-take-4.webp", Engene: "images/albums/the-sin-bliss-engene.webp", Weverse: "images/albums/the-sin-bliss-weverse.webp", ID: "images/albums/the-sin-bliss-id.webp", Vinyl: "images/albums/the-sin-bliss-vinyl.webp" } },
  { id: "parallel-world",    name: "Parallel World",             kind: "Korean",   date: "2026-10", color: "#457b9d", cover: "images/albums/parallel-world-cover.webp",
    versions: { Day: "images/albums/parallel-world-day.webp", Night: "images/albums/parallel-world-night.webp", Dream: "images/albums/parallel-world-dream.webp", "Engene Day": "images/albums/parallel-world-engene-day.webp", "Engene Night": "images/albums/parallel-world-engene-night.webp", Weverse: "images/albums/parallel-world-weverse.webp", "Locket Necklace": "images/albums/parallel-world-locket-necklace.webp", "Single CD": "images/albums/parallel-world-single-cd.webp" } },
  { id: "yoi",               name: "Yoi",                        kind: "Japanese", date: "2025-07", color: "#4a3f6b", cover: "images/albums/yoi-cover.webp", versions: { Standard: "images/albums/yoi-standard.webp", "Solo jacket": "images/albums/yoi-solo.webp", "Limited EI": "images/albums/yoi-limited-ei.webp", "Limited EN": "images/albums/yoi-limited-en.webp" } },
  { id: "to-sort",           name: "To sort",                    kind: "Korean",   date: "9999-12", color: "#b9b9b9", tbd: true }, // binder previews waiting for their info (era included)
];

// CARD TYPES shown in the filter, in this order. Within an era, cards are listed in this order too.
const TYPES = ["Album", "POB", "Lucky draw", "VCE", "Broadcast", "Event", "Tour", "Merch", "Other"];

// REGIONS: where a card was released. Shown as a flag next to the card.
const REGIONS = { KR: ["🇰🇷", "Korea"], JP: ["🇯🇵", "Japan"], US: ["🇺🇸", "USA"], CN: ["🇨🇳", "China"], MO: ["🇲🇴", "Macau"], PH: ["🇵🇭", "Philippines"], TH: ["🇹🇭", "Thailand"], TW: ["🇹🇼", "Taiwan"], GB: ["🇬🇧", "United Kingdom"], HK: ["🇭🇰", "Hong Kong"], SG: ["🇸🇬", "Singapore"], ID: ["🇮🇩", "Indonesia"], USEU: ["🇺🇸🇪🇺", "USA & Europe"] };

// CARDS: one entry per photocard.
//   era: an ERAS id · version: the bold name (album version or store) · type: one of TYPES
//   detail: small text under the name, e.g. "Ver. A", "R2", "Engene zone" (optional)
//   region: a REGIONS code (optional) · merch: true to list it in the Merch tab (optional) · group: number, used only for sorting (optional) · img: path to the card photo (optional)
const CARDS = [];
const add = (era, version, type, detail = "", region = "", img = "") =>
  CARDS.push({ id: `${era}-${CARDS.filter(c => c.era === era).length + 1}`, era, version, type, detail, region, img });

// ---- Dark Blood (real cards, from the template, in template order) ----
[
  ["Half", "Album", "Ver. A"], ["Naver", "POB", "", "KR"], ["Namil", "POB", "R2", "KR"], ["Kpopmerch", "VCE", "R2", "KR"],
  ["Soundwave", "Lucky draw", "", "KR"], ["Yizhiyu", "VCE", "", "CN"], ["Fate tour", "Tour", "Engene zone", "US"], ["Weverse", "POB", "", "US"],
  ["Weverse", "Lucky draw", "", "JP"], ["Half", "Album", "Ver. B"],
  ["New", "Album", "Ver. A"], ["UMS", "POB", "", "JP"], ["Kpopmerch", "VCE", "R2", "KR"], ["New", "Album", "Ver. B"],
  ["Showcase", "Event", "Attendee gift", "KR"], ["Chocker", "Merch", "", "KR"], ["Yizhiyu", "VCE", "R2", "CN"], ["Naver", "POB", "", "KR"],
  ["UMS", "POB", "", "JP"], ["Full", "Album", "Ver. B"],
  ["Engene", "Album", "Ver. A"], ["Kpopmerch", "VCE", "R1", "KR"], ["M2U", "Lucky draw", "R2", "KR"], ["Full", "Album", "Ver. A"],
  ["Broadcast", "Broadcast", "Bite Me", "KR"], ["Namil", "POB", "", "KR"], ["Powerstation", "Lucky draw", "R2", "KR"], ["Target", "POB", "", "US"],
  ["Soundwave", "Lucky draw", "R2", "KR"], ["Engene", "Album", "Ver. B"],
  ["Weverse", "POB", "", "JP"], ["Weverse", "Album", "Ver. A"], ["UMS", "Lucky draw", "", "JP"], ["M2U", "Lucky draw", "", "KR"],
  ["Weverse", "Album", "Ver. B"], ["Namil", "Lucky draw", "", "KR"], ["Dear My Muse", "POB", "", "KR"], ["Showcase", "Lucky draw", "", "KR"],
  ["Showcase", "Lucky draw", "", "KR"], ["Powerstation", "Lucky draw", "", "KR"],
  ["Fate tour", "Tour", "Trading card", "KR"], ["Fate tour", "Tour", "Windbreaker", "KR"], ["Fate tour", "Tour", "Hoodie", "US"], ["Fate tour", "Tour", "Engene zone", "KR"],
  ["Fate tour", "Tour", "Hoodie", "JP"], ["Yizhiyu", "Lucky draw", "", "CN"], ["Yizhiyu", "Lucky draw", "R2", "CN"], ["Kpopmerch", "VCE", "R3", "KR"],
  ["Broadcast", "Broadcast", "Sacrifice", "KR"], ["Yizhiyu", "VCE", "R5", "CN"],
  ["Yizhiyu", "VCE", "R3", "CN"], ["Yizhiyu", "VCE", "R6", "CN"], ["Yizhiyu", "VCE", "R4", "CN"], ["Fate tour", "Tour", "Lucky draw", "US"],
  ["Fate tour", "Tour", "Engene zone", "JP"],
].forEach(([v, t, d, r = ""], i) => add("dark-blood", v, t, d, r, `images/dark-blood/${String(i + 1).padStart(2, "0")}.webp`));

// Dark Blood display order: [first card, last card] groups of visually similar cards, in template order
// (card 1 = top-left of the template). Cards are sorted on the site in the order of these groups.
[[1, 10], [11, 13], [14, 14], [15, 19], [20, 20], [21, 31], [32, 34], [35, 36], [37, 38], [39, 39], [40, 40], [41, 41], [42, 42], [43, 43], [44, 44], [45, 45], [46, 46], [47, 47], [48, 48], [49, 49], [50, 50], [51, 51], [52, 52], [53, 53], [54, 54], [55, 55]].forEach(([a, b], g) => { for (let n = a; n <= b; n++) CARDS.find(c => c.id === "dark-blood-" + n).group = g + 1; });

// Cards that come with official merch (shown in the Merch tab). Cards with type "Merch" are included automatically.
for (const n of [41, 42, 43, 45]) CARDS.find(c => c.id === "dark-blood-" + n).merch = true; // Fate tour trading card, windbreaker, hoodies

// ---- Orange Blood (real cards, from the template, in template order) ----
[
  ["Comeback live", "Lucky draw", "", "KR"], ["Yizhiyu", "VCE", "R3", "CN"], ["Fate+ tour", "Tour", "Engene zone", "MO"], ["Ksana", "Album", "Ver. B"],
  ["Weverse", "POB", "", "JP"], ["Ksana", "Album", "Ver. A"], ["Yizhiyu", "VCE", "R4", "CN"], ["Weverse", "POB", "", "KR"],
  ["Powerstation", "Lucky draw", "", "KR"], ["QQ Music", "Lucky draw", "", "CN"],
  ["Kalpa", "Album", "Ver. A"], ["Weverse", "POB", "", "JP"], ["Soundwave", "Lucky draw", "", "KR"], ["Yizhiyu", "Lucky draw", "R1", "CN"],
  ["Broadcast", "Broadcast", "Sweet Venom", "KR"], ["Kalpa", "Album", "Ver. B"], ["YouTube", "Lucky draw", "", "KR"], ["Yizhiyu", "VCE", "R1", "CN"],
  ["UMS", "POB", "", "JP"], ["Gayo", "Broadcast", "2023", "KR"],
  ["Earrings", "Merch", "", "KR"], ["UMS", "POB", "", "JP"], ["Yizhiyu", "Lucky draw", "R2", "CN"], ["Kakaotalk", "POB", "", "KR"],
  ["Engene", "Album", "Ver. B"], ["Weverse", "Album", "Ver. C"], ["Powerstation", "Lucky draw", "", "KR"], ["M2U", "Lucky draw", "", "KR"],
  ["Engene", "Album", "Ver. A"], ["Kpopmerch", "VCE", "R2", "KR"],
  ["Comeback live", "Lucky draw", "", "KR"], ["Kpopmerch", "VCE", "R1", "KR"], ["M2U", "Lucky draw", "", "KR"], ["Fate+ tour", "Tour", "Lucky draw", "KR"],
  ["Showcase", "Event", "Attendee benefit", "KR"], ["Weverse", "Album", "Ver. A"], ["Weverse", "Album", "Ver. B"], ["Weverse", "Lucky draw", "", "JP"],
  ["Fate+ tour", "Tour", "Engene zone", "KR"], ["Fate+ tour", "Tour", "Hoodie", "US"],
  ["Kpopmerch", "VCE", "R3", "KR"], ["Soundwave", "Lucky draw", "", "KR"], ["Fate+ tour", "Tour", "Lucky draw", "KR"], ["GS25", "Lucky draw", "", "KR"],
  ["Yizhiyu", "VCE", "R2", "CN"], ["UMS", "Lucky draw", "", "JP"], ["Fate+ tour", "Tour", "Hoodie", "KR"], ["Fate+ tour", "Tour", "Necklace", "KR"],
  ["Fate+ tour", "Tour", "Slogan", "KR"], ["Akasaka", "Lucky draw", "", "JP"],
  ["Akasaka", "Lucky draw", "", "JP"], ["Akasaka", "Event", "After party", "JP"], ["UMS", "Lucky draw", "", "JP"], ["Weverse", "Lucky draw", "", "JP"],
  ["Yizhiyu", "VCE", "R6", "CN"], ["Music Korea", "Lucky draw", "", "KR"], ["Sponge Music", "Lucky draw", "", "KR"], ["Sponge Music", "Lucky draw", "", "KR"],
  ["Yizhiyu", "Event", "Fansign", "CN"], ["Yizhiyu", "Event", "Fansign", "CN"],
  ["Yizhiyu", "VCE", "R5", "CN"], ["Fate+ tour", "Tour", "Hoodie", "JP"], ["Fate+ tour", "Tour", "Spending benefit", "JP"],
].forEach(([v, t, d, r = ""], i) => add("orange-blood", v, t, d, r, `images/orange-blood/${String(i + 1).padStart(2, "0")}.webp`));
// Orange Blood display order (outfit groups, template numbering)
[[1, 10], [11, 19], [20, 20], [21, 30], [31, 38], [39, 40], [41, 46], [47, 49], [50, 52], [53, 53], [54, 54], [55, 55], [56, 56], [57, 58], [59, 60], [61, 61], [62, 63]].forEach(([a, b], g) => { for (let n = a; n <= b; n++) CARDS.find(c => c.id === "orange-blood-" + n).group = g + 1; });
for (const n of [40, 47, 48, 49, 62]) CARDS.find(c => c.id === "orange-blood-" + n).merch = true; // Fate+ tour hoodies, necklace, slogan
// ---- Memorabilia (real cards, from the template, in template order; 18-19 are the illustrated album cards) ----
[
  ["Moon", "Album", "Ver. A"], ["Moon", "Album", "Ver. B"], ["Decelis Kit", "Album", "Pack"], ["Weverse", "POB", "", "KR"],
  ["Weverse live", "Lucky draw", "", "KR"], ["UMS", "POB", "", "JP"],
  ["Pop up", "Lucky draw", "", "KR"], ["Pop up", "Lucky draw", "", "KR"], ["Weverse", "Lucky draw", "", "KR"],
  ["Withmuu", "Lucky draw", "", "KR"], ["Withmuu", "Lucky draw", "", "KR"], ["Musicart", "Lucky draw", "", "KR"],
  ["Musicart", "Lucky draw", "", "KR"], ["Powerstation", "Lucky draw", "", "KR"], ["Powerstation", "Lucky draw", "", "KR"],
  ["Yizhiyu", "Lucky draw", "", "CN"], ["Broadcast", "Broadcast", "Fatal Trouble", "KR"],
  ["Moon", "Album", "Ver. C"], ["Vargr", "Album", ""],
].forEach(([v, t, d, r = ""], i) => add("memorabilia", v, t, d, r, `images/memorabilia/${String(i + 1).padStart(2, "0")}.webp`));
// Memorabilia display order (outfit groups, template numbering)
[[1, 15], [16, 16], [17, 17], [18, 19]].forEach(([a, b], g) => { for (let n = a; n <= b; n++) CARDS.find(c => c.id === "memorabilia-" + n).group = g + 1; });
// ---- Manifesto: Day 1 (template order) ----
[
  ["J", "Album", "Ver. A"], ["Hybe Insight", "Lucky draw", "", "KR"], ["Weverse", "POB", "", "KR"], ["Engene J", "Album", "Ver. A"], ["Lazada", "Lucky draw", "", "KR"],
  ["Weverse", "Lucky draw", "", "JP"], ["Manifesto", "Event", "Engene Zone", "PH"], ["Soundwave", "Lucky draw", "", "KR"], ["Tower Record", "POB", "", "JP"],
  ["Naver", "POB", "", "KR"], ["M", "Album", "Ver. A"], ["Yizhiyu", "VCE", "", "CN"], ["Broadcast", "Broadcast", "Future Perfect", "KR"], ["Powerstation", "Lucky draw", "", "KR"],
  ["Engene M", "Album", "Ver. A"], ["Weverse", "POB", "", "JP"], ["UMS", "Lucky draw", "", "JP"], ["Manifesto", "Event", "Engene Zone", "KR"],
  ["Manifesto", "Event", "Engene Zone", "TH"], ["Target", "POB", "", "US"], ["M2U", "Lucky draw", "", "KR"], ["Yizhiyu", "VCE", "", "CN"], ["D", "Album", "Ver. A"],
  ["Engene D", "Album", "Ver. A"], ["Weverse", "POB", "", "JP"], ["D", "Album", "Ver. B"], ["Engene D", "Album", "Ver. B"],
  ["J", "Album", "Ver. B"], ["Engene J", "Album", "Ver. B"], ["M", "Album", "Ver. B"], ["Engene M", "Album", "Ver. B"], ["Weverse", "Album", "Ver. B"],
  ["Powerstation", "Lucky draw", "", "KR"], ["Weverse", "Album", "Ver. A"], ["Yizhiyu", "VCE", "", "CN"], ["Gayo", "Broadcast", "2022", "KR"],
  ["Weverse", "POB", "", "KR"], ["Lazada", "Lucky draw", "", "PH"], ["Manifesto tour", "Tour", "Hoodie", "KR"], ["Manifesto tour", "Tour", "Trading card", "KR"],
  ["M2U", "Lucky draw", "", "KR"], ["Soundwave", "Lucky draw", "", "KR"],
].forEach(([v, t, d, r = ""], i) => { add("manifesto-day-1", v, t, d, r, `images/manifesto-day-1/${String(i + 1).padStart(2, "0")}.webp`); CARDS[CARDS.length - 1].group = i + 1; });
for (const n of [39, 40]) CARDS.find(c => c.id === "manifesto-day-1-" + n).merch = true; // Manifesto tour hoodie, trading card
for (const n of [7, 18, 19]) CARDS.find(c => c.id === "manifesto-day-1-" + n).other = "engene-zone";
// ---- Album photocards from the album templates (template order) ----
[["Forbidden", "Album", "Ver. A"], ["Forbidden", "Album", "Ver. B"], ["Afterlight", "Album", "Ver. A"], ["Afterlight", "Album", "Ver. B"], ["Storm", "Album", "Ver. A"], ["Storm", "Album", "Ver. B"], ["Engene", "Album", "Ver. A"], ["Engene", "Album", "Ver. B"], ["Weverse", "Album", "Ver. A"], ["Weverse", "Album", "Ver. B"], ["Weverse", "Album", "Ver. C"], ["Plush Keyring", "Album", ""], ["Jewel Case", "Album", ""]].forEach(([v, t, d], i) => { add("the-sin-vanish", v, t, d, "", `images/the-sin-vanish/${String(i + 1).padStart(2, "0")}.webp`); CARDS[CARDS.length - 1].group = i + 1; });
[["Blue Noon", "Album", "Ver. A"], ["Blue Noon", "Album", "Ver. B"], ["White Midnight", "Album", "Ver. A"], ["White Midnight", "Album", "Ver. B"], ["Japanese", "Album", ""], ["Weverse", "Album", "Ver. A"], ["Weverse", "Album", "Ver. B"]].forEach(([v, t, d], i) => { add("romance-daydream", v, t, d, "", `images/romance-daydream/${String(i + 1).padStart(2, "0")}.webp`); CARDS[CARDS.length - 1].group = i + 1; });
[["Inceptio", "Album", "Ver. A"], ["Inceptio", "Album", "Ver. B"], ["Arcanum", "Album", "Ver. A"], ["Arcanum", "Album", "Ver. B"], ["Concessio", "Album", "Ver. A"], ["Concessio", "Album", "Ver. B"], ["Engene", "Album", "Ver. A"], ["Engene", "Album", "Ver. B"], ["Weverse", "Album", "Ver. A"], ["Weverse", "Album", "Ver. B"], ["Weverse", "Album", "Ver. C"]].forEach(([v, t, d], i) => { add("romance-untold", v, t, d, "", `images/romance-untold/${String(i + 1).padStart(2, "0")}.webp`); CARDS[CARDS.length - 1].group = i + 1; });
[["Take 1", "Album", "Ver. A"], ["Take 1", "Album", "Ver. B"], ["Take 2", "Album", "Ver. A"], ["Take 2", "Album", "Ver. B"], ["Take 3", "Album", "Ver. A"], ["Take 3", "Album", "Ver. B"], ["Take 4", "Album", "Ver. A"], ["Take 4", "Album", "Ver. B"], ["Engene", "Album", "Ver. A"], ["Engene", "Album", "Ver. B (Member)"], ["Engene", "Album", "Ver. C (Group)"], ["Weverse", "Album", "Ver. A"], ["Weverse", "Album", "Ver. B"], ["Weverse", "Album", "Ver. C"], ["ID", "Album", ""], ["Vinyl", "Album", ""]].forEach(([v, t, d], i) => { add("the-sin-bliss", v, t, d, "", `images/the-sin-bliss/${String(i + 1).padStart(2, "0")}.webp`); CARDS[CARDS.length - 1].group = i + 1; });
[["Day", "Album", "Ver. A"], ["Day", "Album", "Ver. B"], ["Night", "Album", "Ver. A"], ["Night", "Album", "Ver. B"], ["Dream", "Album", "Ver. A"], ["Dream", "Album", "Ver. B"], ["Engene Day", "Album", "Ver. A"], ["Engene Day", "Album", "Ver. B"], ["Engene Night", "Album", "Ver. A"], ["Engene Night", "Album", "Ver. B"], ["Weverse", "Album", "Ver. A"], ["Weverse", "Album", "Ver. B"], ["Weverse", "Album", "Ver. C"], ["Locket Necklace", "Album", ""]].forEach(([v, t, d], i) => { add("parallel-world", v, t, d, "", `images/parallel-world/${String(i + 1).padStart(2, "0")}.webp`); CARDS[CARDS.length - 1].group = i + 1; });
[["Make", "Album", "Ver. A"], ["Make", "Album", "Ver. B"], ["You", "Album", "Ver. A"], ["You", "Album", "Ver. B"], ["Mine", "Album", "Ver. A"], ["Mine", "Album", "Ver. B"], ["Engene", "Album", "Ver. A"], ["Engene", "Album", "Ver. B"], ["Weverse", "Album", "Ver. A"], ["Weverse", "Album", "Ver. B"], ["Weverse", "Album", "Ver. C"], ["Vinyl", "Album", ""], ["Bath Bomb", "Album", ""], ["Keyring", "Album", ""]].forEach(([v, t, d], i) => { add("desire-unleash", v, t, d, "", `images/desire-unleash/${String(i + 1).padStart(2, "0")}.webp`); CARDS[CARDS.length - 1].group = i + 1; });
// ---- Benefits from the era templates (template order; group = position in the template) ----
// sp: [picture sheet, place on it]. Each sheet holds 10 cards, 5 across and 2 down, in the same order as the list.
[[2, "Weverse Pop-up", "Event", "Spending +70k", "KR"], [5, "Ktown4u", "Lucky draw", "", "KR"], [6, "Weverse", "Lucky draw", "", "JP"], [7, "Bloody Paradise", "Broadcast", "W1 broadcast", "KR"], [8, "HMV", "POB", "", "JP"], [9, "Soundwave", "Lucky draw", "", "KR"], [10, "Everline", "Lucky draw", "", "KR"], [12, "Makestar", "VCE", "R2 POB", "CN"], [13, "Signed", "Event", "Lottery", "JP"], [14, "Weverse", "POB", "", "JP"], [15, "Weverse", "Lucky draw", "", "KR"], [16, "UMS", "POB", "Engene", "JP"], [17, "UMS", "Lucky draw", "", "JP"], [18, "Weverse", "POB", "", "KR"], [19, "Hello82", "POB", "", "US"], [20, "Musinsa", "POB", "", "KR"], [21, "Tower Record", "Lucky draw", "", "JP"], [22, "Olive Young", "POB", "", "KR"], [25, "Makestar", "VCE", "R4 POB", "CN"], [26, "Walmart", "POB", "", "US"], [27, "Pop-up", "Lucky draw", "", "KR"], [29, "Pop-up", "Event", "Spending +70k", "KR"], [30, "Kpopnara", "POB", "", "US"], [31, "GS25", "POB", "", "KR"], [33, "Target", "POB", "", "US"], [35, "Makestar", "VCE", "R3 POB", "CN"], [36, "Kakaotalk", "POB", "", "KR"], [37, "Nymusic", "VCE", "R1 POB", "KR"], [38, "HMV", "Lucky draw", "", "JP"], [40, "Kpopnara", "POB", "Engene", "US"], [41, "Hello82", "POB", "Engene", "US"], [43, "Jingdong", "POB", "", "CN"], [45, "Weverse", "POB", "Engene", "KR"], [46, "Makestar", "Lucky draw", "", "CN"], [47, "Weverse", "POB", "Engene", "JP"], [48, "Makestar", "VCE", "R1 POB", "CN"], [49, "UMS", "POB", "", "JP"], [51, "Comeback live", "Lucky draw", "", "KR"], [55, "Blood Saga", "Event", "Engene Zone", "KR"], [56, "Blood Saga", "Lucky draw", "", "KR"], [57, "Busan event", "Lucky draw", "D1", "KR"], [58, "Ticketlink", "Lucky draw", "", "KR"], [59, "Busan event", "Lucky draw", "D2", "KR"], [60, "Makestar", "Event", "Fansign", "CN"], [61, "Makestar", "Event", "Picture", "CN"], [62, "Makestar", "Event", "Fansign winner", "CN"], [63, "Special", "Lucky draw", "", "KR"], [64, "Nymusic", "VCE", "R2 POB", "KR"], [65, "Comeback live", "Lucky draw", "", "KR"], [66, "Ticketlink", "Lucky draw", "R2", "KR"], [67, "Nymusic", "Lucky draw", "R2", "KR"], [68, "Nymusic", "Lucky draw", "R5", "KR"], [69, "Makestar", "Event", "Fansign", "TW"], [70, "Makestar", "Event", "Picture", "TW"], [71, "Youtube", "Lucky draw", "", "KR"], [72, "Weverse", "Lucky draw", "", "JP"], [73, "Makestar", "Lucky draw", "", "CN"], [74, "Makestar", "VCE", "R5 POB", "CN"], [75, "UMS", "Lucky draw", "", "JP"], [76, "Bloody Paradise", "Broadcast", "W2 broadcast", "KR"], [77, "Nymusic", "Lucky draw", "R3", "KR"], [78, "Muvve", "VCE", "R3 POB", "KR"], [79, "Muvve", "VCE", "R1 POB", "KR"], [80, "Shopee", "Event", "Café", "PH"], [81, "Nymusic", "Lucky draw", "R4", "KR"], [82, "Muvve", "VCE", "R2 POB", "KR"], [83, "Makestar", "Event", "Fansign winner", "TW"], [84, "Shopee", "Event", "Fansign", "PH"], [85, "Shopee", "Event", "Fansign", "TH"], [86, "Blood Saga", "Event", "Engene Zone", "MO"], [87, "Nymusic", "Lucky draw", "", "KR"], [88, "Shopee", "Event", "Café", "TH"], [89, "Blood Saga", "Event", "Spending +¥7k", "JP"], [90, "Tour merch", "Tour", "Knit", "JP"], [91, "Blood Saga", "Event", "Spending +¥7k", "JP"], [92, "Tour merch", "Tour", "Half zip up", "JP"], [93, "Youtube", "Lucky draw", "R2", "KR"], [94, "Ktown4u", "Lucky draw", "R2", "KR"], [95, "Nymusic", "VCE", "R3 POB", "KR"], [96, "Weverse", "Lucky draw", "R2", "KR"], [97, "Everline", "Lucky draw", "R2", "KR"], [98, "Nymusic", "VCE", "R4 POB", "KR"], [99, "Soundwave", "Lucky draw", "R2", "KR"], [100, "Mcountdown", "Lucky draw", "", "KR"], [101, "Makestar", "Lucky draw", "R2", "CN"], [102, "Muvve", "Lucky draw", "", "KR"], [103, "Makestar", "Lucky draw", "R3", "CN"], [104, "Makestar", "Lucky draw", "R3", "CN"], [105, "Tour pop up", "Lucky draw", "", "JP"], [106, "Weverse merch", "Event", "Spending +70k", "KR"]].forEach(([n, v, t, d, r], p) => { add("the-sin-bliss", v, t, d, r); const c = CARDS[CARDS.length - 1]; c.sp = [`images/the-sin-bliss/s${(p / 10 | 0) + 1}.webp`, p % 10]; c.group = n; if (/engene zone/i.test(d)) c.other = "engene-zone"; else if (d === "Fansign") c.other = "fansign"; });
[[2, "Weverse", "Lucky draw", "", "KR"], [3, "Tower Record", "Lucky draw", "", "JP"], [5, "Weverse", "Lucky draw", "", "KR"], [6, "Target", "POB", "", "US"], [7, "Yizhiyu", "VCE", "R2", "CN"], [8, "Weverse", "POB", "", "KR"], [9, "Pop-up", "Lucky draw", "", "CN"], [10, "Comeback live", "Lucky draw", "", "KR"], [11, "Musicplant", "Lucky draw", "R1", "KR"], [12, "GS25", "Lucky draw", "", "KR"], [14, "Broadcast", "Broadcast", "Daydream", "KR"], [15, "UMS", "POB", "", "JP"], [17, "Apple Music", "Lucky draw", "R2", "KR"], [18, "Weverse", "POB", "", "JP"], [19, "Yizhiyu", "VCE", "R1", "CN"], [20, "Broadcast", "Broadcast", "No Doubt", "KR"], [22, "Powerstation", "Lucky draw", "R1", "KR"], [23, "Weverse", "Event", "Spending benefit", "KR"], [25, "Walmart", "POB", "", "US"], [27, "Yizhiyu", "VCE", "R4", "CN"], [28, "Signed", "Event", "Lottery", "JP"], [29, "Apple Music", "Lucky draw", "R1", "KR"], [30, "Kakaotalk", "POB", "", "KR"], [31, "Kpopmerch", "VCE", "R1", "KR"], [32, "Weverse", "Lucky draw", "", "JP"], [33, "Yizhiyu", "VCE", "R3", "CN"], [34, "Yizhiyu", "Lucky draw", "R1", "CN"], [35, "Musicplant", "Lucky draw", "R2", "KR"], [36, "UMS", "Lucky draw", "", "JP"], [37, "Pop-up", "Lucky draw", "", "CN"], [38, "Yizhiyu", "POB", "", "CN"], [39, "Youtube gift", "Lucky draw", "", "KR"], [40, "Weverse", "Lucky draw", "", "KR"], [41, "Olive Young", "Lucky draw", "", "KR"], [42, "Kpopmerch", "Lucky draw", "", "KR"], [43, "Powerstation", "Lucky draw", "R2", "KR"], [44, "Unseen", "Merch", "Trading card", "KR"], [45, "Unseen", "Merch", "Trading card", "KR"], [46, "Weverse", "Lucky draw", "", "JP"], [47, "Yizhiyu", "Lucky draw", "R2", "CN"], [48, "Yizhiyu", "Lucky draw", "R3", "CN"], [49, "Weverse", "Lucky draw", "", "JP"], [50, "Gayo", "Broadcast", "2024", "KR"], [51, "Yizhiyu", "Lucky draw", "R4", "CN"], [52, "Studio Choom", "Lucky draw", "", "KR"], [53, "Yizhiyu", "Event", "Fansign", "CN"], [54, "Pop-up", "Lucky draw", "", "CN"], [55, "QQ Music", "POB", "", "CN"]].forEach(([n, v, t, d, r], p) => { add("romance-daydream", v, t, d, r); const c = CARDS[CARDS.length - 1]; c.sp = [`images/romance-daydream/s${(p / 10 | 0) + 1}.webp`, p % 10]; c.group = n; if (/engene zone/i.test(d)) c.other = "engene-zone"; else if (d === "Fansign") c.other = "fansign"; });
[[2, "Weverse", "POB", "", "KR"], [3, "Target", "POB", "", "US"], [5, "Musicplant", "Lucky draw", "", "KR"], [6, "UMS", "POB", "", "JP"], [7, "Pop-up", "Event", "Spending benefit", "CN"], [10, "Kpopmerch", "VCE", "", "KR"], [11, "Yizhiyu", "VCE", "R2", "CN"], [12, "Showcase", "Lucky draw", "", "KR"], [13, "Kpopmerch", "POB", "", "KR"], [16, "UMS", "Lucky draw", "", "JP"], [17, "Showcase", "Lucky draw", "", "KR"], [18, "Walk the Line", "Lucky draw", "", "JP"], [19, "Yizhiyu", "Event", "Fansign", "CN"], [20, "Pop-up", "Lucky draw", "", "KR"], [21, "Withmuu", "Lucky draw", "", "KR"], [23, "Kakaotalk", "POB", "", "KR"], [24, "Walmart", "POB", "", "US"], [26, "Yizhiyu", "VCE", "R3", "CN"], [28, "Kpopnara", "POB", "", "US"], [30, "Ktown4u", "Lucky draw", "", "KR"], [31, "Signed", "Event", "Lottery", "JP"], [32, "Yizhiyu", "Event", "Fansign", "CN"], [33, "Ktown4u", "Lucky draw", "", "KR"], [35, "Weverse", "POB", "", "KR"], [36, "Showcase", "Event", "Attendee gift", "KR"], [37, "Weverse", "POB", "", "JP"], [39, "GS25", "Lucky draw", "", "KR"], [40, "Shopee", "Event", "Fansign", "TH"], [41, "Yizhiyu", "Lucky draw", "", "CN"], [42, "Pop-up", "Lucky draw", "", "CN"], [43, "Tower Record", "Lucky draw", "", "JP"], [45, "Yizhiyu", "Lucky draw", "R2", "CN"], [46, "Olive Young", "POB", "", "KR"], [47, "Weverse", "Lucky draw", "", "KR"], [49, "Comeback", "Lucky draw", "", "KR"], [50, "Weverse", "Lucky draw", "", "JP"], [51, "Yizhiyu", "VCE", "R1", "CN"], [52, "Broadcast", "Broadcast", "Bad Desire", "KR"], [53, "Yizhiyu", "POB", "R2", "CN"], [54, "Youtube", "Lucky draw", "", "KR"], [55, "Yizhiyu", "POB", "R1", "CN"], [56, "Withmuu", "Lucky draw", "R2", "KR"], [57, "Weverse", "Lucky draw", "", "JP"], [58, "Musicplant", "Lucky draw", "R2", "KR"], [59, "Youtube", "Lucky draw", "R2", "KR"], [60, "Yizhiyu", "VCE", "R5", "CN"], [61, "Walk the Line", "Lucky draw", "", "SG"], [62, "Broadcast", "Broadcast", "Outside", "KR"], [63, "Youtube", "Lucky draw", "R2", "KR"], [64, "Ktown4u", "Lucky draw", "R2", "KR"], [65, "Yizhiyu", "VCE", "R4", "CN"], [66, "Ktown4u", "Lucky draw", "R3", "KR"], [67, "HMV", "Lucky draw", "", "JP"], [68, "Shopee", "Event", "Café", "TH"], [69, "Killing Voice", "Lucky draw", "", "KR"], [70, "Hello82", "Lucky draw", "", "US"], [71, "Weverse", "Lucky draw", "R3", "KR"], [72, "Musicplant", "Lucky draw", "R3", "KR"], [73, "Studio Choom", "Lucky draw", "", "KR"], [74, "Studio Choom", "Lucky draw", "", "KR"], [75, "Withmuu", "Lucky draw", "R3", "KR"], [76, "Weverse", "Lucky draw", "R3", "KR"], [77, "Withmuu", "Lucky draw", "R3", "KR"], [78, "Musicplant", "Lucky draw", "R3", "KR"], [79, "Ktown4u", "Lucky draw", "R3", "KR"], [80, "Yizhiyu", "Lucky draw", "R4", "CN"], [81, "Weverse", "Lucky draw", "", "US"], [82, "Kpopnara", "Lucky draw", "", "US"], [83, "Kpopnara", "Lucky draw", "", "US"], [84, "Pop-up", "Lucky draw", "", "KR"], [85, "Yizhiyu", "VCE", "R7", "CN"], [86, "Yizhiyu", "VCE", "R6", "CN"], [87, "Yizhiyu", "Lucky draw", "R3", "CN"]].forEach(([n, v, t, d, r], p) => { add("desire-unleash", v, t, d, r); const c = CARDS[CARDS.length - 1]; c.sp = [`images/desire-unleash/s${(p / 10 | 0) + 1}.webp`, p % 10]; c.group = n; if (/engene zone/i.test(d)) c.other = "engene-zone"; else if (d === "Fansign") c.other = "fansign"; });
[[2, "Necklace", "Merch", "Ring", "KR"], [4, "Showcase", "Lucky draw", "", "KR"], [5, "Kakaotalk", "POB", "", "KR"], [6, "Broadcast", "Broadcast", "XO", "KR"], [7, "Yizhiyu", "VCE", "R1", "CN"], [8, "Powerstation", "Lucky draw", "R2", "KR"], [10, "GS25", "Lucky draw", "", "KR"], [11, "Yetimall", "Lucky draw", "R1", "CN"], [12, "Yizhiyu", "VCE", "R5", "CN"], [13, "Musicart", "Lucky draw", "R2", "KR"], [14, "UMS", "Lucky draw", "", "JP"], [16, "Powerstation", "Lucky draw", "", "KR"], [18, "Musicart", "Lucky draw", "", "KR"], [19, "Dear My Muse", "Lucky draw", "", "KR"], [20, "Showcase", "Lucky draw", "", "KR"], [21, "KCON LA", "Lucky draw", "", "US"], [22, "Fate+", "Event", "Engene Zone", "ID"], [23, "Signed", "Event", "Lottery", "JP"], [25, "Yizhiyu", "VCE", "R3", "CN"], [28, "Musicplant", "Lucky draw", "R2", "KR"], [29, "Weverse", "POB", "", "KR"], [31, "Kpopmerch", "Lucky draw", "", "KR"], [32, "Idoustage", "Lucky draw", "", "CN"], [33, "Yizhiyu", "VCE", "R6", "CN"], [34, "Yizhiyu", "VCE", "R2", "CN"], [35, "Fate+", "Lucky draw", "", "ID"], [36, "Showcase", "Event", "Attendee gift", "KR"], [37, "Weverse", "Lucky draw", "", "JP"], [38, "UMS", "Lucky draw", "", "JP"], [39, "Yizhiyu", "VCE", "R4", "CN"], [40, "Comeback live", "Lucky draw", "", "KR"], [42, "Weverse", "POB", "Engene", "JP"], [43, "Weverse", "POB", "", "KR"], [44, "Necklace", "Merch", "Ring", "KR"], [45, "Target", "POB", "", "US"], [46, "Weverse", "POB", "", "JP"], [47, "Fate+", "Lucky draw", "", "ID"], [48, "Yizhiyu", "Lucky draw", "R5", "CN"], [49, "Yizhiyu", "Lucky draw", "R2", "CN"], [50, "Yizhiyu", "Event", "Fansign", "CN"], [52, "Kpopmerch", "VCE", "R1", "KR"], [53, "Pop-up", "Lucky draw", "", "KR"], [54, "Yetimall", "Lucky draw", "R2", "CN"], [55, "Musicplant", "Lucky draw", "", "KR"], [56, "Youtube", "Lucky draw", "R1", "KR"], [57, "Yizhiyu", "Event", "Fansign", "CN"], [58, "Youtube", "Lucky draw", "R2", "KR"], [59, "Broadcast", "Broadcast", "BTHB", "KR"], [60, "Yizhiyu", "Lucky draw", "R5", "CN"], [61, "Weverse", "Event", "Lottery", "JP"], [62, "UMS", "Event", "Lottery", "JP"], [63, "Yizhiyu", "Lucky draw", "R1", "CN"], [64, "Yizhiyu", "Lucky draw", "R3", "CN"], [65, "Yizhiyu", "Lucky draw", "R6", "CN"], [66, "Yizhiyu", "Lucky draw", "R7", "CN"]].forEach(([n, v, t, d, r], p) => { add("romance-untold", v, t, d, r); const c = CARDS[CARDS.length - 1]; c.sp = [`images/romance-untold/s${(p / 10 | 0) + 1}.webp`, p % 10]; c.group = n; if (/engene zone/i.test(d)) c.other = "engene-zone"; else if (d === "Fansign") c.other = "fansign"; });
[[2, "Weverse Pop-up", "Event", "Spending +70k", "KR"], [5, "UMS", "POB", "", "JP"], [6, "Weverse Japan", "POB", "Engene", "JP"], [7, "GS25", "Lucky draw", "", "KR"], [8, "Makestar", "VCE", "R1 POB", "CN"], [9, "Comeback live", "Lucky draw", "", "KR"], [10, "Olive Young", "Lucky draw", "", "KR"], [14, "Pop-up", "Event", "Spending +70k", "KR"], [16, "Pop-up", "Lucky draw", "", "KR"], [18, "Weverse Global", "POB", "Engene", "KR"], [19, "Weverse Japan", "POB", "", "JP"], [21, "Makestar", "POB", "", "CN"], [22, "UMS", "Lucky draw", "", "JP"], [23, "Musinsa", "POB", "", "KR"], [24, "Kakaotalk", "POB", "", "KR"], [27, "Target", "POB", "", "US"], [28, "Weverse Global", "POB", "Engene", "KR"], [30, "Broadcast", "Broadcast", "I Want You", "KR"], [32, "Weverse", "Lucky draw", "R1", "KR"], [33, "UMS", "POB", "Engene", "JP"], [35, "Weverse Japan", "Lucky draw", "", "JP"], [36, "Walmart", "POB", "", "US"], [37, "Blood Saga", "Event", "Engene Zone", "JP"], [38, "Barnes & Noble", "POB", "", "US"], [39, "Hello82", "POB", "", "US"], [40, "Kpopnara", "POB", "", "US"], [41, "Musickorea", "Lucky draw", "R2", "KR"], [42, "Musicplant", "Lucky draw", "R1", "KR"], [43, "Musickorea", "Lucky draw", "R1", "KR"], [44, "Youtube", "Lucky draw", "", "KR"], [45, "Makestar", "VCE", "R2 POB", "CN"], [46, "Hellolive", "VCE", "R1", "KR"], [47, "Blood Saga", "Lucky draw", "", "JP"], [48, "Makestar", "Lucky draw", "R1", "CN"], [49, "Makestar", "Event", "Fansign", "HK"], [50, "Apple Music", "Lucky draw", "R2", "KR"], [51, "Tower Record", "Lucky draw", "", "JP"], [52, "Musicplant", "Lucky draw", "R2", "KR"], [53, "Apple Music", "Lucky draw", "R1", "KR"], [54, "HMV", "Lucky draw", "", "JP"], [55, "Weverse", "Lucky draw", "R2", "KR"], [56, "Studio Choom", "Lucky draw", "", "KR"]].forEach(([n, v, t, d, r], p) => { add("parallel-world", v, t, d, r); const c = CARDS[CARDS.length - 1]; c.sp = [`images/parallel-world/s${(p / 10 | 0) + 1}.webp`, p % 10]; c.group = n; if (/engene zone/i.test(d)) c.other = "engene-zone"; else if (d === "Fansign") c.other = "fansign"; });
[[1, "Dusk", "Album", "", ""], [2, "Dusk", "Album", "", ""], [3, "Fansign", "Event", "Lottery", "JP"], [4, "Dusk", "Album", "", ""], [5, "Broadcast", "Broadcast", "Given-Taken", "KR"], [6, "Yizhiyu", "VCE", "", "CN"], [7, "Dawn", "Album", "", ""], [8, "Dawn", "Album", "", ""], [9, "Dawn", "Album", "", ""], [10, "Weverse", "Lucky draw", "", "KR"], [11, "Weverse", "POB", "", "KR"]].forEach(([n, v, t, d, r], p) => { add("border-day-one", v, t, d, r); const c = CARDS[CARDS.length - 1]; c.sp = [`images/border-day-one/s${(p / 10 | 0) + 1}.webp`, p % 10]; c.group = n; if (/engene zone/i.test(d)) c.other = "engene-zone"; else if (d === "Fansign") c.other = "fansign"; });
[[1, "Weverse", "POB", "", "JP"], [2, "UMS", "Lucky draw", "", "JP"], [3, "Manifesto tour", "Event", "Engene Zone", "JP"], [4, "Tower Record", "Lucky draw", "", "JP"], [5, "Standard", "Album", "", ""], [6, "Limited A", "Album", "", ""], [7, "Solo jacket", "Album", "", ""], [8, "Solo jacket", "Album", "", ""], [9, "Weverse", "POB", "", "JP"], [10, "Standard", "Album", "", ""], [11, "Limited B", "Album", "", ""], [12, "UMS", "Lucky draw", "", "JP"], [13, "HMV", "Lucky draw", "", "JP"]].forEach(([n, v, t, d, r], p) => { add("sadame", v, t, d, r); const c = CARDS[CARDS.length - 1]; c.sp = [`images/sadame/s${(p / 10 | 0) + 1}.webp?2`, p % 10]; c.group = n; if (/engene zone/i.test(d)) c.other = "engene-zone"; else if (d === "Fansign") c.other = "fansign"; else if (d === "Renewal gift") c.other = "membership"; });
[[1, "UMS", "Lucky draw", "", "JP"], [2, "Membership", "Event", "Renewal gift", "JP"], [3, "Solo jacket", "Album", "", ""], [4, "Merch", "Merch", "Trading card", "JP"], [5, "UMS", "Lucky draw", "", "JP"], [6, "Limited A", "Album", "", ""], [7, "Standard", "Album", "", ""], [8, "Standard", "Album", "", ""], [9, "Weverse", "POB", "", "JP"], [10, "Solo jacket", "Album", "", ""], [11, "Weverse", "POB", "", "JP"], [12, "Weverse", "POB", "", "JP"], [13, "Limited B", "Album", "", ""], [14, "UMS", "Lucky draw", "", "JP"], [15, "Tower Record", "POB", "", "JP"], [16, "HMV", "POB", "", "JP"]].forEach(([n, v, t, d, r], p) => { add("you", v, t, d, r); const c = CARDS[CARDS.length - 1]; c.sp = [`images/you/s${(p / 10 | 0) + 1}.webp?2`, p % 10]; c.group = n; if (/engene zone/i.test(d)) c.other = "engene-zone"; else if (d === "Fansign") c.other = "fansign"; else if (d === "Renewal gift") c.other = "membership"; });
[[1, "Solo jacket", "Album", "", ""], [2, "Limited EN", "Album", "", ""], [3, "Weverse", "POB", "", "KR"], [4, "Weverse", "POB", "", "JP"], [5, "Tower Record", "Lucky draw", "", "JP"], [6, "Target", "POB", "", "US"], [7, "HMV", "Lucky draw", "", "JP"], [8, "Weverse", "Lucky draw", "", "JP"], [9, "UMS", "Lucky draw", "", "JP"], [10, "Standard", "Album", "", ""], [11, "Signed", "Event", "Lottery", "JP"], [12, "UMS", "POB", "", "JP"], [13, "Weverse", "Lucky draw", "", "JP"], [14, "UMS", "Lucky draw", "", "JP"], [15, "Solo jacket", "Album", "", ""], [16, "Limited EI", "Album", "", ""], [17, "Amazon Japan", "POB", "", "JP"], [18, "Walk the Line tour", "Lucky draw", "", "JP"], [19, "Walk the Line tour", "Lucky draw", "", "JP"]].forEach(([n, v, t, d, r], p) => { add("yoi", v, t, d, r); const c = CARDS[CARDS.length - 1]; c.sp = [`images/yoi/s${(p / 10 | 0) + 1}.webp?2`, p % 10]; c.group = n; if (/engene zone/i.test(d)) c.other = "engene-zone"; else if (d === "Fansign") c.other = "fansign"; else if (d === "Renewal gift") c.other = "membership"; });
// ---- Dark Moon webtoon cards of Jino (template order; 3-4 are memorabilia-18/19) ----
[[1, "Weverse", "Event", "Spending benefit", "KR"], [2, "Lotte World", "Event", "Ticket", "KR"], [5, "Pop-up", "Lucky draw", "", "KR"], [6, "Naver", "Event", "", "KR"], [7, "Lotte World", "Event", "Lenti", "KR"], [8, "Lotte World", "Event", "Ticket", "KR"], [9, "Lalasweet", "Event", "", "KR"], [10, "Blood Night", "Event", "", "KR"]].forEach(([n, v, t, d, r], p) => { add("dark-moon", v, t, d, r); const c = CARDS[CARDS.length - 1]; c.sp = ["images/dark-moon/s1.webp", p]; c.group = n; c.who = "Jino"; c.other = "jino"; });
for (const id of ["memorabilia-18", "memorabilia-19"]) CARDS.find(c => c.id === id).other = "jino";
// ---- Walk the Line tour (template order; 6 = yoi-19 and 9 = desire-unleash-61, already listed with their eras) ----
[[1, "Goyang", "Event", "Engene Zone", "KR"], [2, "Japan", "Event", "Engene Zone", "JP"], [3, "Bulacan", "Event", "Engene Zone", "PH"], [4, "Bangkok", "Event", "Engene Zone", "TH"], [5, "Japan", "Event", "Engene Zone", "JP"], [7, "Los Angeles", "Event", "Engene Zone", "US"], [8, "London", "Event", "Engene Zone", "GB"], [10, "Seoul", "Event", "Engene Zone", "KR"], [11, "Walk the Line", "Lucky draw", "", "KR"],
 [12, "WTL", "Tour", "Trading card", ""], [13, "WTL", "Tour", "Jacket", ""], [14, "WTL Japan", "Tour", "Spending benefit", "JP"], [15, "WTL Japan", "Tour", "Trading card", "JP"], [16, "WTL Japan", "Tour", "Trading card", "JP"], [17, "WTL DVD", "POB", "", ""], [18, "WTL Summer", "Tour", "Spending benefit", ""], [19, "WTL Summer", "Tour", "Jersey", ""], [20, "WTL Final", "Tour", "Spending benefit", ""], [21, "WTL Final", "Tour", "Trading card", ""]].forEach(([n, v, t, d, r], p) => { add("walk-the-line", v, t, d, r); const c = CARDS[CARDS.length - 1]; c.sp = [`images/walk-the-line/s${(p / 10 | 0) + 1}.webp`, p % 10]; c.group = n; c.tour = "walk-the-line"; if (d === "Engene Zone") c.other = "engene-zone"; else if (v === "WTL DVD") { c.other = "dvd"; c.vrow = "Walk The Line Digital · 2025"; } else if (t === "Tour") c.other = "tour"; });
// ---- Binder previews (Dec 2026): cards not on the site yet, info coming from the user. "Preview N" = number on the preview sheet ----
const PREVIEW_DONE = new Set([48, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 24, 45, 53, 51, 98, 118, 117, 116, 119, 3, 6, 23, 30, 31, 36, 37, 42, 52, 62, 67, 99, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 88, 89, 90, 91, 103, 104, 105, 121, 122, 123, 8, 9, 10, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 34, 35, 55, 56, 57, 58, 59, 60, 61, 63, 64, 65, 66, 54, 11]); // previews now added as real cards
Array.from({ length: 67 }).forEach((_, p) => { if (PREVIEW_DONE.has(p + 1)) return; add("to-sort", `Preview ${p + 1}`, "Other"); const c = CARDS[CARDS.length - 1]; c.sp = [`images/preview/s${(p / 10 | 0) + 1}.webp`, p % 10]; c.group = 1000 + p; c.preview = true; });
// second batch of binder pages: Preview 68–123
Array.from({ length: 56 }).forEach((_, p) => { if (PREVIEW_DONE.has(p + 68)) return; add("to-sort", `Preview ${p + 68}`, "Other"); const c = CARDS[CARDS.length - 1]; c.sp = [`images/preview/b2-s${(p / 10 | 0) + 1}.webp`, p % 10]; c.group = 1067 + p; c.preview = true; });
// ---- Japanese Events template (new cards; the others are already listed with their eras) ----
[[1, "Fleet event", "Event", "Photocard", "JP"], [2, "Questionnaire", "Event", "2021", "JP"], [3, "Line Music", "Event", "Lottery", "JP"], [4, "Questionnaire", "Event", "2022", "JP"], [5, "Membership", "Event", "Renewal gift", "JP"], [6, "Questionnaire", "Event", "2023", "JP"], [10, "Questionnaire", "Event", "2024", "JP"], [14, "Questionnaire", "Event", "2025", "JP"], [16, "Questionnaire", "Event", "2026", "JP"]].forEach(([n, v, t, d, r], p) => { add("japanese-events", v, t, d, r); const c = CARDS[CARDS.length - 1]; c.sp = ["images/japanese-events/s1.webp", p]; c.group = n; c.other = "japanese-events"; });
add("the-sin-vanish", "Signed", "Event", "Lottery", "JP"); Object.assign(CARDS[CARDS.length - 1], { sp: ["images/japanese-events/s1.webp", 9], group: 44 });
// ---- The Sin: Vanish benefits (template order; group = template position; 87-91 are the Blood Saga tour cards) ----
[[2, "Kpop-up", "Event", "Spending benefit", "KR"], [3, "Weverse", "Lucky draw", "", "KR"], [5, "Yizhiyu", "POB", "", "CN"], [6, "Weverse", "Lucky draw", "", "JP"], [7, "Yizhiyu", "VCE", "R4", "CN"], [9, "Yizhiyu", "VCE", "R1", "CN"], [10, "Weverse", "POB", "", "KR"], [11, "Withmuu", "Lucky draw", "", "KR"], [12, "Musinsa", "POB", "", "KR"], [13, "UMS", "POB", "", "JP"], [15, "Hello82", "POB", "", "US"], [17, "Broadcast", "Broadcast", "BGDC", "KR"], [18, "Hellolive", "VCE", "R1", "KR"], [19, "Kpopnara", "POB", "", "US"], [20, "Kakaotalk", "POB", "", "KR"], [21, "Showcase", "Lucky draw", "", "KR"], [22, "Shopee", "Event", "Café", "TH"], [24, "Withmuu", "Lucky draw", "R2", "KR"], [25, "Weverse", "Event", "Spending benefit", "KR"], [26, "Yizhiyu", "VCE", "R5", "CN"], [27, "Apple Music", "Lucky draw", "", "KR"], [29, "Weverse", "POB", "", "JP"], [30, "UMS", "Lucky draw", "", "JP"], [31, "Yizhiyu", "Lucky draw", "R3", "CN"], [35, "Red Cross", "Event", "Blood donation", "KR"], [36, "UMS", "POB", "Engene", "JP"], [37, "Tower Record", "Lucky draw", "", "JP"], [38, "Target", "POB", "", "USEU"], [39, "Yizhiyu", "VCE", "R2", "CN"], [40, "Comeback live", "Lucky draw", "", "KR"], [41, "Olive Young", "POB", "", "KR"], [42, "Pop-up", "Event", "Spending benefit", "CN"], [43, "Musicplant", "Lucky draw", "", "KR"], [46, "Showcase", "Lucky draw", "", "KR"], [49, "Yizhiyu", "VCE", "R3", "CN"], [50, "Weverse", "POB", "Engene", "KR"], [51, "HMV", "Lucky draw", "", "JP"], [52, "Weverse", "POB", "Engene", "JP"], [53, "CU", "Lucky draw", "", "KR"], [54, "Walmart", "POB", "", "US"], [55, "Showcase", "Event", "Attendee gift", "KR"], [56, "Pop-up", "Lucky draw", "", "KR"], [57, "Yizhiyu", "Lucky draw", "", "CN"], [58, "Nymusic", "VCE", "R1", "KR"], [59, "Yizhiyu", "Event", "Fansign", "CN"], [60, "Youtube", "Lucky draw", "", "KR"], [61, "Apple Music", "Lucky draw", "R2", "KR"], [62, "Muvve", "Lucky draw", "R3", "KR"], [63, "Yizhiyu", "VCE", "R7", "CN"], [64, "Weverse", "Lucky draw", "R2", "JP"], [65, "Shopee", "Event", "Fansign", "TH"], [66, "Broadcast", "Broadcast", "Knife", "KR"], [67, "Studio Choom", "Lucky draw", "", "KR"], [68, "Studio Choom", "Lucky draw", "", "KR"], [69, "Musicplant", "Lucky draw", "R2", "KR"], [70, "Pop-up", "Lucky draw", "", "CN"], [71, "Weverse", "Lucky draw", "R2", "KR"], [72, "Muvve", "Lucky draw", "R2", "KR"], [73, "Muvve", "Lucky draw", "R1", "KR"], [74, "UMS", "Lucky draw", "R2", "JP"], [75, "Yizhiyu", "VCE", "R6", "CN"], [76, "Yizhiyu", "VCE", "R8", "CN"], [77, "Hellolive", "VCE", "R1", "KR"], [78, "Nymusic", "Lucky draw", "", "KR"], [79, "Yizhiyu", "Event", "Fansign", "CN"], [80, "Yizhiyu", "Lucky draw", "R2", "CN"], [81, "Yizhiyu", "Lucky draw", "R5", "CN"], [82, "Nymusic", "VCE", "R2", "KR"], [83, "Weverse", "Lucky draw", "", "JP"], [84, "Yizhiyu", "Lucky draw", "R3", "CN"], [85, "Yizhiyu", "Lucky draw", "R6", "CN"], [86, "Yizhiyu", "Lucky draw", "R7", "CN"]].forEach(([n, v, t, d, r], p) => { add("the-sin-vanish", v, t, d, r); const c = CARDS[CARDS.length - 1]; c.sp = [`images/the-sin-vanish/s${(p / 10 | 0) + 1}.webp`, p % 10]; c.group = n; if (d === "Fansign") c.other = "fansign"; });
[[87, "Blood Saga", "Event", "Engene Zone", "KR"], [88, "Blood Saga", "Lucky draw", "", "KR"], [89, "Merch", "Tour", "Spending benefit", "KR"], [90, "Merch", "Tour", "Spending benefit", "KR"], [91, "Merch", "Tour", "Jacket", "KR"]].forEach(([n, v, t, d, r], p) => { add("the-sin-vanish", v, t, d, r); const c = CARDS[CARDS.length - 1]; c.sp = ["images/blood-saga/s1.webp", p]; c.group = n; c.tour = "blood-saga"; c.other = d === "Engene Zone" ? "engene-zone" : t === "Tour" ? "tour" : undefined; });
for (const id of ["you-2", "romance-untold-29", "romance-daydream-28", "desire-unleash-35", "the-sin-vanish-14", "yoi-11", "the-sin-bliss-25", "romance-untold-61", "romance-untold-62"]) CARDS.find(c => c.id === id).other = "japanese-events";
// ---- Season's Greeting template (template order) ----
[[1, "2021", "Merch", "Photocard", ""], [2, "2022", "Merch", "Photocard", ""], [3, "2023", "Merch", "Photocard", ""], [4, "2024", "Merch", "Photocard", ""], [5, "Yes24 (2025)", "POB", "", "KR"], [6, "Pop up (2027)", "Event", "Spending benefit", "KR"], [7, "Pop up (2027)", "Event", "Spending benefit", "CN"]].forEach(([n, v, t, d, r], p) => { add("season-greeting", v, t, d, r); const c = CARDS[CARDS.length - 1]; c.sp = ["images/season-greeting/s1.webp", p]; c.group = n; c.other = "season-greeting"; });
// ---- Dicon template (template order; 20-22 = The Origin, still undisclosed) ----
[["D'festa", "Mini photobook"], ["D'festa", "Special photobook"], ["D'festa", "Mini photobook"], ["D'festa", "Special photobook"], ["D'festa", "Mini photobook"], ["D'festa", "Special photobook"], ["D'festa", "Special photobook"], ["Volume N°19", "Unit photobook"], ["Volume N°19", "Unit photobook"], ["Volume N°19", "Single photobook"], ["Volume N°19", "Unit photobook"], ["Volume N°19", "Unit photobook"], ["Volume N°19", "Single photobook"], ["Volume N°30", "Golden Age photobook"], ["Volume N°30", "Golden Age photobook"], ["Volume N°30", "Golden Age photobook"], ["Volume N°30", "Even More photobook"], ["Volume N°30", "Even More photobook"], ["Volume N°30", "Even More photobook"], ["D'festa The Origin", "Photobook"], ["D'festa The Origin", "Photobook"], ["D'festa The Origin", "Photobook"]].forEach(([v, d], p) => { add("dicon", v, "Merch", d); const c = CARDS[CARDS.length - 1]; c.sp = [`images/dicon/s${(p / 10 | 0) + 1}.webp`, p % 10]; c.group = p + 1; c.other = "dicon"; });
// ---- Cinema: VR concert template (template order) ----
[["Immersion VR", "1st set"], ["Immersion VR", "2nd set"], ["Immersion VR", "Special"], ["Destiny VR", "1st set"], ["Destiny VR", "2nd set"], ["Destiny VR", "Special"]].forEach(([v, d], p) => { add("cinema", v, "Event", d); const c = CARDS[CARDS.length - 1]; c.sp = ["images/cinema/s1.webp", p]; c.group = p + 1; c.other = "cinema"; });
// ---- Fate+ Japan Engene Zone (from the Engene Zone template; was binder Preview 48) ----
add("orange-blood", "Fate+", "Event", "Engene Zone", "JP", "images/orange-blood/fate-plus-japan.webp"); Object.assign(CARDS[CARDS.length - 1], { group: 99, other: "engene-zone", tour: "fate" });
// ---- House of Vampire (Korea & Japan museum) template (template order) ----
[["Benefit", "Event", "Spending"], ["Benefit", "Event", "Spending"], ["Ticket", "Event", "Regular · Week 1"], ["Ticket", "Event", "Regular · Week 2"], ["Ticket", "Event", "Regular · Week 3"], ["Ticket", "Event", "Regular · Week 4"], ["Room", "Event", "Jealousy"], ["Room", "Event", "Trust"], ["Ticket", "Event", "VIP · Week 1/2"], ["Ticket", "Event", "VIP · Week 3/4"]].forEach(([v, t, d], p) => { add("house-of-vampire", v, t, d); const c = CARDS[CARDS.length - 1]; c.sp = ["images/house-of-vampire/s1.webp", p]; c.group = p + 1; c.other = "house-of-vampire"; });
[["Version 1", "Merch", "Lightstick"], ["Version 2", "Merch", "Lightstick"], ["Renewal", "Merch", "Lightstick"]].forEach(([v, t, d], p) => { add("lightstick", v, t, d, "KR"); const c = CARDS[CARDS.length - 1]; c.sp = ["images/lightstick/s1.webp", p]; c.group = p + 1; c.other = "lightstick"; });
// ---- Enniversary template (template order) ----
[["Frame", "Merch", "2021"], ["Frame", "Merch", "2022"], ["Frame", "Merch", "2023"], ["Carabiner", "Merch", "2023"], ["Photolamp", "Merch", "2024"], ["Numbering", "Event", "2025 · Spending benefit"], ["Numbering", "Event", "2025 · Spending benefit"], ["Numbering", "Event", "2025 · Spending benefit"], ["Weverse", "Lucky draw", "2025"]].forEach(([v, t, d], p) => { add("enniversary", v, t, d, "KR"); const c = CARDS[CARDS.length - 1]; c.sp = ["images/enniversary/s1.webp", p]; c.group = p + 1; c.other = "enniversary"; });
for (const c of CARDS) if (c.era === "the-sin-bliss" && c.version === "Tour merch") c.merch = true; // Bliss tour knit, half zip up
for (const c of CARDS) if (/^engene zone$/i.test(c.detail)) c.detail = "Engene Zone";
// Who: every card shows Jake unless listed here ("Jino" = the illustrated character, "Jakey" = the puppy character)
for (const id of ["memorabilia-18", "memorabilia-19"]) CARDS.find(c => c.id === id).who = "Jino";
// Scans: every card is an IKEUpdate scan unless listed here
CARDS.find(c => c.id === "yoi-11").scan = "other";
CARDS.find(c => c.id === "parallel-world-37").scan = "other";

// ---- Border: Hakanai & Dimension: Senkou (template order) ----
[[1, "Solo jacket", "Album", "", ""], [2, "Solo jacket", "Album", "", ""], [3, "Tower Record", "Lucky draw", "", "JP"], [4, "UMS", "Lucky draw", "", "JP"], [5, "UMS", "Lucky draw", "", "JP"], [6, "Line Music", "Event", "Lottery", "JP"]].forEach(([n, v, t, d, r], p) => { add("border-hakanai", v, t, d, r); const c = CARDS[CARDS.length - 1]; c.sp = [`images/border-hakanai/s1.webp?2`, p]; c.group = n; });
Object.assign(CARDS.find(c => c.id === "border-hakanai-6"), { other: "japanese-events", scan: "other" });
CARDS.splice(CARDS.findIndex(c => c.id === "japanese-events-3"), 1);
[[1, "Solo jacket", "Album", "", ""], [2, "Solo jacket", "Album", "", ""], [3, "Tower Record", "Lucky draw", "", "JP"], [4, "UMS", "Lucky draw", "", "JP"], [5, "UMS", "Lucky draw", "", "JP"], [6, "HMV", "Lucky draw", "", "JP"]].forEach(([n, v, t, d, r], p) => { add("dimension-senkou", v, t, d, r); const c = CARDS[CARDS.length - 1]; c.sp = [`images/dimension-senkou/s1.webp?2`, p]; c.group = n; });

// ---- Dimension: Dilemma, Border: Carnival, Dimension: Answer (template order; group = template position) ----
[[1, "Odysseus", "Album", "", ""], [2, "Yizhiyu", "VCE", "", "CN"], [3, "M2U", "Lucky draw", "", "KR"], [4, "Essential", "Album", "Odysseus", ""], [5, "Odysseus", "Album", "", ""], [6, "Soundwave", "Lucky draw", "", "KR"], [7, "Scylla", "Album", "", ""], [8, "Scylla", "Album", "", ""], [9, "Essential", "Album", "Scylla", ""], [10, "Soundwave", "Lucky draw", "", "KR"], [11, "Powerstation", "Lucky draw", "", "KR"], [12, "Naver", "Lucky draw", "", "KR"], [13, "Charybdis", "Album", "", ""], [14, "M2U", "Lucky draw", "", "KR"], [15, "Powerstation", "Lucky draw", "", "KR"], [16, "Charybdis", "Album", "", ""], [17, "Shopee", "VCE", "", "CN"], [18, "Essential", "Album", "Charybdis", ""], [19, "Broadcast", "Broadcast", "Tamed-Dashed", "KR"], [20, "Yizhiyu", "VCE", "", "CN"], [21, "Weverse", "POB", "", "KR"]].forEach(([n, v, t, d, r], p) => { add("dimension-dilemma", v, t, d, r); const c = CARDS[CARDS.length - 1]; c.sp = [`images/dimension-dilemma/s${(p / 10 | 0) + 1}.webp`, p % 10]; c.group = n; });
[[1, "Up", "Album", "", ""], [2, "Soundwave", "Lucky draw", "", "KR"], [3, "Up", "Album", "", ""], [4, "Yizhiyu", "VCE", "", "CN"], [5, "Up", "Album", "Lenti", ""], [6, "Hype", "Album", "", ""], [7, "M2U", "Lucky draw", "", "KR"], [8, "Hype", "Album", "", ""], [9, "Yizhiyu", "VCE", "", "CN"], [10, "Hype", "Album", "Lenti", ""], [11, "Down", "Album", "", ""], [12, "Down", "Album", "", ""], [13, "Powerstation", "Lucky draw", "", "KR"], [14, "Down", "Album", "Lenti", ""], [15, "Broadcast", "Broadcast", "Drunk-Dazed", "KR"], [16, "Weverse", "POB", "", "KR"]].forEach(([n, v, t, d, r], p) => { add("border-carnival", v, t, d, r); const c = CARDS[CARDS.length - 1]; c.sp = [`images/border-carnival/s${(p / 10 | 0) + 1}.webp`, p % 10]; c.group = n; });
[[1, "Yet", "Album", "", ""], [2, "Powerstation", "Lucky draw", "", "KR"], [3, "UMS", "Lucky draw", "", "JP"], [4, "UMS", "Lucky draw", "", "JP"], [5, "No", "Album", "", ""], [6, "Shopee", "VCE", "", "CN"], [7, "M2U", "Lucky draw", "", "KR"], [8, "Weverse", "POB", "", "KR"], [9, "Yizhiyu", "Lucky draw", "", "CN"], [10, "Weverse", "Event", "Lottery", "JP"], [11, "Target", "Lucky draw", "", "US"], [12, "Soundwave", "Lucky draw", "", "KR"], [13, "Weverse", "POB", "", "KR"], [14, "Broadcast", "Broadcast", "Blessed-Cursed", "KR"], [15, "Powerstation", "Lucky draw", "", "KR"]].forEach(([n, v, t, d, r], p) => { add("dimension-answer", v, t, d, r); const c = CARDS[CARDS.length - 1]; c.sp = [`images/dimension-answer/s${(p / 10 | 0) + 1}.webp`, p % 10]; c.group = n; });
// Red titles: not mine yet
for (const id of ["dimension-dilemma-6", "dimension-dilemma-11", "dimension-dilemma-12", "dimension-dilemma-14", "dimension-answer-4", "dimension-answer-7", "dimension-answer-8", "border-day-one-3", "border-day-one-6", "border-day-one-10"]) CARDS.find(c => c.id === id).scan = "other";

// ENHYPEN World (mobile game): physical photocards, in template order
[["Vampire", "Event", "Special/gift", ""], ["Vampire", "Event", "Basic", ""], ["Vampire", "Event", "Pop up benefit", ""], ["Pilot", "Event", "Gift", ""], ["Pilot", "Event", "Basic", ""], ["Pilot", "Event", "Pop up benefit", ""], ["Rock band", "Event", "Special/gift", ""], ["Rock band", "Event", "Basic", ""], ["Rock band", "Event", "Pop up benefit", ""], ["Holiday", "Event", "Special/gift", ""], ["Holiday", "Event", "Basic", ""], ["Holiday", "Event", "Pop up benefit", ""], ["Recipe", "Event", "Basic", ""], ["Scientist", "Event", "Special/gift", ""], ["Scientist", "Event", "Basic", ""], ["Pyjama", "Event", "Special/gift", ""], ["Pyjama", "Event", "Basic", ""], ["Sweet", "Event", "Special/gift", ""], ["Sweet", "Event", "Basic", ""], ["High school", "Event", "Special/gift", ""], ["High school", "Event", "Basic", ""], ["Club sports", "Event", "Special/gift", ""], ["Club sports", "Event", "Basic", ""], ["Campus life", "Event", "Basic", ""], ["Campus life", "Event", "Special", ""], ["Campus life", "Event", "Gift", ""], ["Racer", "Event", "Basic", ""], ["Racer", "Event", "Special", ""], ["Racer", "Event", "Gift", ""], ["Sailor", "Event", "Basic", ""], ["Sailor", "Event", "Special", ""], ["Sailor", "Event", "Gift", ""], ["Forensics", "Event", "Basic", ""], ["Forensics", "Event", "Game pack", ""], ["Forensics", "Event", "Game pack UR", ""], ["Summer", "Event", "Collector", ""], ["Summer", "Event", "Game pack", ""], ["Summer", "Event", "Game pack UR", ""], ["After class", "Event", "Special", ""], ["After class", "Event", "Game pack UR", ""], ["Information", "Event", "Later", ""], ["Information", "Event", "Later", ""]].forEach(([v, t, d, r], p) => { add("enhypen-world", v, t, d, r); const c = CARDS[CARDS.length - 1]; c.sp = [`images/enhypen-world/s${(p / 10 | 0) + 1}.webp`, p % 10]; c.group = p + 1; c.other = "enhypen-world"; });
// ---- Other eras: SAMPLE placeholders, replace with real cards ----
for (const e of ERAS) {
  if (["dark-blood", "orange-blood", "memorabilia", "manifesto-day-1", "the-sin-vanish", "romance-daydream", "romance-untold", "the-sin-bliss", "parallel-world", "desire-unleash", "border-carnival", "border-day-one", "dimension-dilemma", "dimension-answer", "border-hakanai", "dimension-senkou", "sadame", "you", "yoi", "dark-moon", "walk-the-line", "blood-saga", "to-sort", "japanese-events", "season-greeting", "dicon", "cinema", "enniversary", "house-of-vampire", "lightstick", "enhypen-world"].includes(e.id)) continue;
  if (e.kind === "Korean") {
    for (const v of ["Version A", "Version B", "Version C"]) add(e.id, v, "Album");
    add(e.id, "Weverse", "POB", "", "KR");
    add(e.id, "Soundwave", "Lucky draw", "", "KR");
  } else {
    add(e.id, "Limited A", "Album"); add(e.id, "Tower Records", "POB", "", "JP");
  }
}

// ===== Jakey tab =====
// img: Jakey's picture at the top of the tab · tagline: the line under his name.
// items: Jakey merch, in order: [name, note (optional), where it's exclusive to (optional)].
//   Item pictures are images/jakey/01.webp, 02.webp, … in the same order.
const JAKEY = {
  name: "Jakey",
  img: "images/jakey/jakey.webp",
  tagline: "Jake's enchin character",
  items: [
    ["Plush keyring", "", ""],
    ["Plush PC holder", "", ""],
    ["Lightstick cover", "", ""],
    ["Pouch", "", ""],
    ["Face cushion", "", ""],
    ["Mini photo holder", "", ""],
    ["Cushion keyring", "1 random out of 6", ""],
    ["Shaker keyring", "", ""],
    ["Shopping bag", "", ""],
    ["Acrylic keyring", "1 random out of 6", ""],
    ["Lenti badge", "", ""],
    ["Hair clips", "", ""],
    ["3D sticker", "", ""],
    ["Plush bag", "", ""],
    ["Mini tarpaulin bag", "", "Global pop-up"],
    ["Smart tok", "", "Global pop-up"],
    ["Tin case keyring", "", "Global pop-up"],
    ["Pill pin button", "", "Global pop-up"],
    ["Smart tok", "", "China pop-up"],
    ["Passport case", "", "China pop-up"],
    ["Carabiner", "", "China pop-up"],
    ["Neck pillow", "", "China pop-up"],
    ["Phone chain", "", "Philippines pop-up"],
    ["Smart tok", "", "Philippines pop-up"],
    ["Sticky note pad", "", "Philippines pop-up"],
    ["Raglan shirt", "", "Philippines pop-up"],
    ["Hood towel", "", "Philippines pop-up"],
    ["Plush keyring", "", "Japan pop-up"],
    ["Eye mask", "", "Japan pop-up"],
    ["Passport case", "", "Japan pop-up"],
    ["Travel pouch", "", "Japan pop-up"],
    ["Accessory case", "", "Japan pop-up"],
    ["Hair scrunchie", "", "Japan pop-up"],
    ["Sticker", "Random", "Japan pop-up"],
    ["Hand towel", "Membership only", "Japan pop-up"],
    ["Luggage tag", "Membership only", "Japan pop-up"],
    ["Luggage belt", "", "Japan pop-up"],
    ["Boston bag", "", "Japan pop-up"],
    ["Phone holder", "", "Taipei pop-up"],
    ["Slipper", "", "Taipei pop-up"],
    ["Scrunchie band", "", "Taipei pop-up"],
    ["Cup sleeve", "", "Taipei pop-up"],
    ["Lanyard set", "", "Taipei pop-up"],
    ["Lip pouch", "", "Blood Saga Japan"],
    ["Towel cap", "", "Blood Saga Japan"],
    ["Local enchin badge", "1 random out of 6 each local stop", "Blood Saga Japan"],
    ["Spending benefit", "Every 70,000 won at the pop-up", "Pop-up"],
    ["Spending benefit", "Every 70,000 won on Weverse", ""],
  ],
  // Category of each item, by name
  category: {
    "Plush keyring": "Plush", "Plush PC holder": "Plush", "Face cushion": "Plush", "Plush pillow": "Plush", "Plush pouch keyring": "Plush", "Spooky keyring": "Plush",
    "Mini photo holder": "Keyring", "Cushion keyring": "Keyring", "Shaker keyring": "Keyring", "Acrylic keyring": "Keyring", "Tin case keyring": "Keyring", "Carabiner": "Keyring", "Band keyring": "Keyring", "Mini keyring": "Keyring", "Glow in the dark keychain": "Keyring", "Lenticular keychain": "Keyring", "Keychain": "Keyring", "Reflector keychain": "Keyring", "Clicker keychain": "Keyring",
    "Pouch": "Bag & pouch", "Lip pouch": "Bag & pouch", "Shopping bag": "Bag & pouch", "Plush bag": "Bag & pouch", "Mini tarpaulin bag": "Bag & pouch", "Accessory case": "Bag & pouch", "Boston bag": "Bag & pouch", "Pouch bag": "Bag & pouch", "Eco-friendly bag": "Bag & pouch",
    "Lenti badge": "Badge & pin", "Local enchin badge": "Badge & pin", "Pill pin button": "Badge & pin", "Badge keychain": "Badge & pin",
    "3D sticker": "Stationery", "Sticky note pad": "Stationery", "Sticker": "Stationery", "Stickers": "Stationery", "Pen": "Stationery", "Stamp": "Stationery",
    "Smart tok": "Phone accessory", "Phone chain": "Phone accessory", "Phone holder": "Phone accessory", "Cleaner strap": "Phone accessory", "Lanyard set": "Phone accessory",
    "Hair clips": "Hair accessory", "Hair scrunchie": "Hair accessory", "Scrunchie band": "Hair accessory", "Hair sticker": "Hair accessory",
    "Passport case": "Travel", "Neck pillow": "Travel", "Eye mask": "Travel", "Travel pouch": "Travel", "Luggage tag": "Travel", "Luggage belt": "Travel", "Passport holder": "Travel",
    "Hood towel": "Home", "Towel cap": "Home", "Hand towel": "Home", "Cup sleeve": "Home", "Mood lamp": "Home",
    "Raglan shirt": "Clothing", "Slipper": "Clothing",
    "Lightstick cover": "Lightstick deco", "Lightstick deco": "Lightstick deco",
    "Figure": "Figure & toy", "Stress ball": "Figure & toy",
    "Spending benefit": "Spending benefit",
  },
  // Spooky collection: [number, name, note, exclusive to]
  spooky: [
    [1, "Plush keyring", "", ""],
    [2, "Plush pillow", "", ""],
    [3, "Plush pouch keyring", "", ""],
    [4, "Figure", "", ""],
    [5, "Hand towel", "", ""],
    [6, "Pen", "", ""],
    [7, "Stamp", "1 random out of 6", ""],
    [8, "Stickers", "", ""],
    [9, "Band keyring", "", ""],
    [10, "Spooky keyring", "", ""],
    [11, "Stress ball", "", ""],
    [12, "Lightstick deco", "", ""],
    [13, "Cleaner strap", "1 random out of 6", ""],
    [14, "Mini keyring", "1 random out of 6", ""],
    [15, "Mood lamp", "", ""],
    [16, "Pouch bag", "", ""],
    [17, "Glow in the dark keychain", "", "Global pop-up"],
    [18, "Lenticular keychain", "", "Global pop-up"],
    [19, "Keychain", "", "Global pop-up"],
    [20, "Reflector keychain", "", "Global pop-up"],
    [21, "Clicker keychain", "", "Global pop-up"],
    [22, "Passport holder", "", "China pop-up"],
    [23, "Badge keychain", "", "China pop-up"],
    [24, "Eco-friendly bag", "", "China pop-up"],
    [25, "Hair sticker", "", "China pop-up"],
    [27, "Spending benefit", "Every 70,000 won at the pop-up", "Pop-up"],
    [28, "Spending benefit", "Every 70,000 won on Weverse", ""],
  ],
};

// ===== Update page =====
// recent: ONLY cards that were in undisclosed and got their clear picture (nothing else goes here), newest first: [date "YYYY-MM-DD", [card ids]]
// undisclosed: ids of the photocards that aren't revealed yet (their pictures are still blurry)
const UPDATES = {
  recent: [],
  undisclosed: ["parallel-world-14", "parallel-world-45", "parallel-world-46", "parallel-world-49", "dicon-20", "dicon-21", "dicon-22"],
};

// Others tab: categories shown on its first page, in this order. cover (optional): "images/others/<id>.webp"
const OTHERS = [
  { id: "dvd",             name: "Media",            icon: "🎬", color: "#cfd8e8", compact: true, unit: "item", fit: "contain", vkey: "version", vkeep: true, vcovers: { "ENconnect · 2021": "images/others/v/enconnect-2021.webp", "Memories DVD · 2022": "images/others/v/memories-dvd-2022.webp", "Memories Digital · 2022": "images/others/v/memories-digital-2022.webp", "Pieces of Memories · 2022": "images/others/v/pieces-2022.webp", "Manifesto DVD · 2023": "images/others/v/manifesto-dvd-2023.webp", "Manifesto Digital · 2023": "images/others/v/manifesto-digital-2023.webp", "Memories DVD · 2023": "images/others/v/memories-dvd-2023.webp", "Memories Digital · 2023": "images/others/v/memories-digital-2023.webp", "Pieces of Memories · 2023": "images/others/v/pieces-2023.webp", "Fate Digital · 2024": "images/others/v/fate-digital-2024.webp", "Fate Other Stories · 2024": "images/others/v/fate-other-stories-2024.webp", "Walk The Line Digital · 2025": "images/others/v/wtl-digital-2025.webp", "ENdive Digital · 2026": "images/others/v/endive-digital-2026.webp" } },
  { id: "tour",            name: "Tours",            icon: "🎤", color: "#d9cfe8" }, // shows the TOURS below, every card with tour: "<tour id>"
  { id: "engene-zone",     name: "Engene Zones",     icon: "💌", color: "#cde6dc" },
  { id: "ggu-ggu-package", name: "Ggu Ggu Package",  icon: "🎁", color: "#f0e2bf", compact: true, unit: "package", fit: "contain", vkey: "version", vcovers: { "2021": "images/others/v/gg-2021.webp", "2022": "images/others/v/gg-2022.webp", "2023": "images/others/v/gg-2023.webp", "2024": "images/others/v/gg-2024.webp" } },
  { id: "merch", name: "Merch", icon: "🛍️", color: "#d6dde0" },
  { id: "broadcast", name: "Broadcast", icon: "📺", color: "#d6dde0", sections: [["", ["border-day-one-5", "border-carnival-15", "dimension-dilemma-19", "dimension-answer-14", "manifesto-day-1-13", "dark-blood-25", "dark-blood-49", "orange-blood-15", "memorabilia-17", "romance-untold-15", "romance-untold-59", "romance-daydream-23", "romance-daydream-18", "desire-unleash-52", "desire-unleash-62", "the-sin-vanish-66", "the-sin-vanish-26", "the-sin-bliss-20", "the-sin-bliss-76", "parallel-world-32", "manifesto-day-1-36", "orange-blood-20", "romance-daydream-50"]]] },
  { id: "questionnaire", name: "Membership", icon: "📝", color: "#d6dde0", sections: [["", ["japanese-events-2", "japanese-events-4", "japanese-events-6", "japanese-events-7", "japanese-events-8", "japanese-events-9"]]] },
  { id: "signed", name: "Signed", icon: "✍️", color: "#d6dde0", sections: [["", ["romance-untold-29", "romance-daydream-28", "desire-unleash-35", "the-sin-vanish-14", "yoi-11", "the-sin-bliss-25"]]] },
  { id: "japanese-events", name: "Events", icon: "🎟️", color: "#d6dde0", sections: [["", ["japanese-events-1", "border-hakanai-6", "japanese-events-5", "you-2", "romance-untold-61", "romance-untold-62"]]] },
  { id: "season-greeting", name: "Season's Greeting", icon: "🗓️", color: "#d4e4ef", compact: true, unit: "year", fit: "contain", vkey: "version", vcovers: { "2021": "images/others/v/sg-2021.webp", "2022": "images/others/v/sg-2022.webp", "2023": "images/others/v/sg-2023.webp", "2024": "images/others/v/sg-2024.webp" } },
  { id: "enhypen-world", name: "ENHYPEN World", icon: "🎮", color: "#d6dde0" },
  { id: "cinema",          name: "Cinema",           icon: "🍿", color: "#dbe3fb", sections: [["Immersion", ["cinema-1", "cinema-2", "cinema-3"]], ["Destiny", ["cinema-4", "cinema-5", "cinema-6"]]] }, // sections: separators, each with its cards in order
  { id: "enniversary",     name: "Enniversary",      icon: "🎉", color: "#e4e4e4", compact: true, unit: "item", fit: "contain", vkey: "detail", vcovers: { "2021": "images/others/v/en-2021.webp", "2022": "images/others/v/en-2022.webp", "2023": "images/others/v/en-2023.webp", "2023 · Carabiner": "images/others/v/en-2023-carabiner.webp", "2024": "images/others/v/en-2024.webp" } },
  { id: "lightstick",      name: "Lightstick",       icon: "🔦", color: "#dfe3f0", compact: true, unit: "lightstick", fit: "contain", vcovers: {
    "Version 1 · Lightstick": "images/lightstick/v1.webp?2",
    "Version 2 · Lightstick": "images/lightstick/v2.webp?2",
    "Renewal · Lightstick": "images/lightstick/renewal.webp?2" } },
  { id: "house-of-vampire", name: "House of Vampire", icon: "🦇", color: "#e8cfd3" },
  { id: "dicon",           name: "Dicon",            icon: "📸", color: "#e3d9ec", vcovers: {
    "D'festa · Mini photobook": "images/dicon/dfesta-mini.webp",
    "D'festa · Special photobook": "images/dicon/dfesta-special.webp",
    "Volume N°19 · Single photobook": "images/dicon/vol19-single.webp",
    "Volume N°19 · Unit photobook": "images/dicon/vol19-unit.webp",
    "Volume N°30 · Golden Age photobook": "images/dicon/vol30-golden-age.webp",
    "Volume N°30 · Even More photobook": "images/dicon/vol30-even-more.webp",
    "D'festa The Origin · Photobook": "images/dicon/dfesta-origin.webp" } },
  // order: show these cards as one list in this order (Dark Moon template order) instead of by era
  { id: "jino",            name: "Jino",             icon: "🧛", color: "#ecc8cc", order: ["dark-moon-1", "dark-moon-2", "memorabilia-18", "memorabilia-19", "dark-moon-3", "dark-moon-4", "dark-moon-5", "dark-moon-6", "dark-moon-7", "dark-moon-8"] },
];
// Others tab first page: groups of tiles, in this order. "tour/<id>" = a tour from TOURS below
const OTHER_GROUPS = [
  ["Merch", ["ggu-ggu-package", "season-greeting", "dicon", "enniversary", "dvd", "lightstick", "merch"]],
  ["Tour", ["tour/manifesto", "tour/fate", "tour/walk-the-line", "tour/blood-saga", "engene-zone"]],
  ["Other", ["broadcast", "questionnaire", "signed", "japanese-events", "jino", "cinema", "house-of-vampire", "enhypen-world"]],
];
// Tours (inside Others → Tours), in this order. cover (optional): "images/others/<id>.webp"
const TOURS = [
  { id: "manifesto",     name: "Manifesto",     icon: "📢", color: "#e6dccb" },
  { id: "fate",          name: "Fate / Fate+",  icon: "⭐", color: "#e3cfe3" },
  { id: "walk-the-line", name: "Walk the Line", icon: "🎤", color: "#cfe0e6",
    // sections: the tour page in template order: [title, [card ids]]; tour cards not listed here show after them
    sections: [["Engene Zone & Lucky draw", ["walk-the-line-1", "walk-the-line-2", "walk-the-line-3", "walk-the-line-4", "walk-the-line-5", "yoi-19", "walk-the-line-6", "walk-the-line-7", "desire-unleash-61", "walk-the-line-8", "walk-the-line-9"]],
               ["Merchandise", ["walk-the-line-10", "walk-the-line-11", "walk-the-line-12", "walk-the-line-13", "walk-the-line-14", "walk-the-line-15", "walk-the-line-16", "walk-the-line-17", "walk-the-line-18", "walk-the-line-19"]]] },
  { id: "blood-saga",    name: "Blood Saga",    icon: "🩸", color: "#ecc8cc",
    sections: [["Engene Zone & Lucky draw", ["the-sin-vanish-87", "the-sin-vanish-88", "the-sin-bliss-55", "the-sin-bliss-56", "the-sin-bliss-86", "parallel-world-37", "parallel-world-47"]],
               ["Merchandise", ["the-sin-vanish-89", "the-sin-vanish-90", "the-sin-vanish-91", "the-sin-bliss-89", "the-sin-bliss-91", "the-sin-bliss-90", "the-sin-bliss-92", "the-sin-bliss-105"]]] },
];
for (const n of [6, 7, 8]) CARDS.find(c => c.id === "enniversary-" + n).year = 2025; // Numbering (2025)
// Where each album photocard sits in its era's benefit template (so same-outfit cards stay together in the Masterlist)
const TEMPLATE_POS = {"the-sin-bliss-1": 1, "the-sin-bliss-2": 3, "the-sin-bliss-3": 4, "the-sin-bliss-4": 11, "the-sin-bliss-5": 23, "the-sin-bliss-6": 24, "the-sin-bliss-7": 32, "the-sin-bliss-8": 34, "the-sin-bliss-9": 39, "the-sin-bliss-10": 44, "the-sin-bliss-11": 50, "the-sin-bliss-12": 52, "the-sin-bliss-13": 53, "the-sin-bliss-14": 54, "the-sin-bliss-15": 42, "the-sin-bliss-16": 28, "desire-unleash-1": 1, "desire-unleash-2": 9, "desire-unleash-3": 14, "desire-unleash-4": 15, "desire-unleash-5": 25, "desire-unleash-6": 29, "desire-unleash-7": 34, "desire-unleash-8": 44, "desire-unleash-9": 38, "desire-unleash-10": 4, "desire-unleash-11": 48, "desire-unleash-12": 8, "desire-unleash-13": 27, "desire-unleash-14": 22, "romance-untold-1": 1, "romance-untold-2": 3, "romance-untold-3": 15, "romance-untold-4": 9, "romance-untold-5": 17, "romance-untold-6": 24, "romance-untold-7": 26, "romance-untold-8": 27, "romance-untold-9": 30, "romance-untold-10": 51, "romance-untold-11": 41, "romance-daydream-1": 26, "romance-daydream-2": 16, "romance-daydream-3": 1, "romance-daydream-4": 13, "romance-daydream-5": 21, "romance-daydream-6": 24, "romance-daydream-7": 4, "parallel-world-1": 11, "parallel-world-2": 12, "parallel-world-3": 25, "parallel-world-4": 34, "parallel-world-5": 1, "parallel-world-6": 3, "parallel-world-7": 13, "parallel-world-8": 15, "parallel-world-9": 31, "parallel-world-10": 29, "parallel-world-11": 4, "parallel-world-12": 26, "parallel-world-13": 17, "parallel-world-14": 20, "the-sin-vanish-1": 1, "the-sin-vanish-2": 14, "the-sin-vanish-3": 16, "the-sin-vanish-4": 23, "the-sin-vanish-5": 32, "the-sin-vanish-6": 33, "the-sin-vanish-7": 45, "the-sin-vanish-8": 47, "the-sin-vanish-9": 4, "the-sin-vanish-10": 28, "the-sin-vanish-11": 34, "the-sin-vanish-12": 48, "the-sin-vanish-13": 8};
for (const [id, p] of Object.entries(TEMPLATE_POS)) CARDS.find(c => c.id === id).tpos = p;
// Spending benefits: Korean cards "Spending +70k₩", Japanese cards "Spending +7k¥"
for (const c of CARDS) if (/spending/i.test(c.detail)) { if (c.region === "KR") c.detail = "Spending +70k₩"; else if (c.region === "JP") c.detail = "Spending +7k¥"; }
// Which tour a card belongs to, from its name (set tour: "<tour id>" on a card to choose by hand)
for (const c of CARDS) if (!c.tour) {
  const v = c.version;
  if (/^manifesto/i.test(v)) c.tour = "manifesto";
  else if (/^fate/i.test(v)) c.tour = "fate";
  else if (/^walk the line/i.test(v)) c.tour = "walk-the-line";
  else if (/^blood saga/i.test(v) || (c.era === "the-sin-bliss" && /^tour /i.test(v))) c.tour = "blood-saga";
}
// Engene Zone cards are named after their tour (Fate+ cards from the Orange Blood and Untold eras)
for (const c of CARDS) if (c.detail === "Engene Zone" && c.tour) c.version = c.tour === "fate" ? (/\+/.test(c.version) || ["orange-blood", "romance-untold"].includes(c.era) ? "Fate+" : "Fate") : TOURS.find(t => t.id === c.tour).name;
// No "tour" in card names ("Fate+ tour" → "Fate+", "Tour merch" → "Merch")
for (const c of CARDS) if (/\btour\b/i.test(c.version)) { const v = c.version.replace(/\s*\btour\b\s*/i, " ").trim(); c.version = v.charAt(0).toUpperCase() + v.slice(1); }
// Which Others category a card goes in: set other: "<category id>" on a card.
// Cards marked merch are sorted automatically: tour merch goes in Tour, the rest in Merch.
for (const c of CARDS) if (!c.other && (c.type === "Merch" || c.merch)) c.other = c.type === "Tour" ? "tour" : "merch";

// ---- Templates page (top menu → Templates) ----
// TEMPLATES_DRIVE: the Google Drive link people open to download the templates.
// TEMPLATES: { name, group ("Korean comebacks" | "Japanese comebacks" | "Tours" | "Others"), img (top square crop of the template, 600px — the full file is not on the site), note } shown as previews, in order.
window.TEMPLATES_DRIVE = "https://drive.google.com/drive/folders/1lPhhM29XTkqyorWVj8pnHM5aZZnzrkfZ";
window.TEMPLATES = [
  { name: "Engene Zone", group: "Tours", img: "images/templates/engene-zone-t.webp?3" },
  { name: "Hakanai & Senkou", group: "Japanese comebacks", img: "images/templates/hakanai-senkou-t.webp?2" },
  { name: "Sadame", group: "Japanese comebacks", img: "images/templates/sadame-t.webp?2" },
  { name: "You", group: "Japanese comebacks", img: "images/templates/you-t.webp?2" },
  { name: "Yoi", group: "Japanese comebacks", img: "images/templates/yoi-t.webp?2" },
  { name: "VR Concert", group: "Others", img: "images/templates/vr-concert-t.webp" },
];

// ---- About page buttons: personal accounts (leave "" until set) ----
window.PERSONAL_TWITTER = "https://x.com/simyoiyun";
window.PERSONAL_INSTAGRAM = "https://www.instagram.com/simyoiyun";

// Pictures redone with the centered watermark: force browsers to load the new files
// album page order (user asked): selfie PCs first (Scylla, Charybdis)
for (const id of ["dimension-dilemma-8", "dimension-dilemma-16"]) CARDS.find(c => c.id === id).ao = -1;
// Enniversary: the carabiner card gets its own row (vrow = its vcovers key)
CARDS.find(c => c.id === "enniversary-4").vrow = "2023 · Carabiner";
const RENEW = new Set(["images/border-day-one/s1.webp", "images/border-day-one/s2.webp", "images/blood-saga/s1.webp", "images/cinema/s1.webp", "images/desire-unleash/s5.webp", "images/parallel-world/s3.webp", "images/parallel-world/s4.webp", "images/romance-untold/s2.webp", "images/romance-untold/s3.webp", "images/romance-untold/s4.webp", "images/sadame/s1.webp", "images/the-sin-bliss/s4.webp", "images/the-sin-bliss/s7.webp", "images/walk-the-line/s1.webp", "images/yoi/s2.webp", "images/manifesto-day-1/18.webp", "images/manifesto-day-1/19.webp", "images/manifesto-day-1/07.webp", "images/dark-blood/44.webp", "images/dark-blood/55.webp", "images/dark-blood/07.webp", "images/dark-blood/54.webp", "images/orange-blood/39.webp", "images/orange-blood/43.webp", "images/orange-blood/34.webp", "images/orange-blood/fate-plus-japan.webp", "images/orange-blood/03.webp"]);
for (const c of CARDS) { if (c.sp && RENEW.has(c.sp[0].split("?")[0])) c.sp = [c.sp[0].split("?")[0] + "?r1", c.sp[1]]; if (c.img && RENEW.has(c.img.split("?")[0])) c.img = c.img.split("?")[0] + "?r1"; }
