/* ============================================================================
   KINREALM TV — STATION PLAYLIST
   The single data list that drives KinRealm TV (tv.html) and the Media Group
   station page. To add a title to the rotation, append ONE program entry to
   STATION.playlist — the player and the program guide rebuild themselves.
   See ~/workspace/kinrealm-build/STATION-NOTES.md for the full format guide.

   Entry types:
     program — a playable video. src is required; entries play in list order.
     news    — the News Desk slot. NO src on purpose: the player skips it and
               the guide shows it as COMING SOON until a real, produced news
               segment replaces this entry with a program entry (type:"news"
               segments keep kind:"News"). Never invent news content here.
   ============================================================================ */
window.STATION = {
  stationName: "KinRealm TV",
  stationLine: "The Ledger of Visions, playing in constant rotation — teasers and shorts now, features as they are produced.",
  promos: [
    {
      brand: "AI Premieres",
      mark: "assets/ai-premieres-mark.svg",
      kicker: "Station Break",
      headline: "Every AI film has a premiere.",
      line: "AI Premieres is the home of AI-generated film — join, upload, and watch the new cinema take shape.",
      ctaLabel: "Watch on AI Premieres",
      ctaHref: "https://aipremieres.com/",
      seconds: 25
    },
    {
      brand: "Cast AI Stars",
      mark: "assets/cast-logo-light-trim.png",
      kicker: "Station Break",
      headline: "Every star is born somewhere. Ours are born here.",
      line: "Cast AI Stars is the registry where AI characters are certified, protected, and credited — the birth record of a star.",
      ctaLabel: "Visit Cast AI Stars",
      ctaHref: "https://castaistars.com/",
      seconds: 25
    },
    {
      brand: "KinRealm Pictures",
      mark: "assets/kinrealm-logo.svg",
      kicker: "Station Break",
      headline: "Twenty visions. One Ledger.",
      line: "The Ledger of Visions — twenty original treatments and the seven-title Archive, presented for producers and buyers.",
      ctaLabel: "Open the Slate",
      ctaHref: "index.html#slate",
      seconds: 25
    },
    {
      brand: "Solomon Kin Records Media Group",
      mark: "assets/records-logo-light.png",
      kicker: "Station Break",
      headline: "The Rocket Label.",
      line: "One house — record label, audio and video production, and one-stop licensing. The music behind the pictures.",
      ctaLabel: "Visit the Media Group",
      ctaHref: "https://skrs-ai.github.io/SOLOMON-KIN-RECORDS-MUSIC-GROUP-_INC-www.SolomonKinRecords.com/",
      seconds: 25
    }
  ],
  playlist: [
    {
      type: "program",
      id: "kinrealm-hero-montage",
      title: "The Ledger of Visions — Slate Montage",
      kind: "Station Opener · Short",
      dur: "0:33",
      src: "videos/kinrealm-hero-montage.mp4",
      poster: "videos/kinrealm-hero-poster.jpg",
      page: "index.html",
      blurb: "The five founding Ledger of Visions teasers cut into one 33-second montage — the station's opening signature."
    },
    {
      type: "program",
      id: "deadhead-teaser",
      title: "Deadhead — Official Teaser",
      kind: "Teaser · Ledger of Visions Ch. 01",
      dur: "2:11",
      src: "videos/deadhead-teaser.mp4",
      poster: "videos/deadhead-teaser-poster.jpg",
      page: "01-deadhead.html",
      blurb: "A veteran trucker, resurrected by a classified military chemical into an indestructible force of nature, must leap across the country to rescue his son."
    },
    {
      type: "program",
      id: "excellence-tax-teaser",
      title: "The Excellence Tax — Official Teaser",
      kind: "Teaser · Ledger of Visions Ch. 02",
      dur: "1:41",
      src: "videos/excellence-tax-teaser.mp4",
      poster: "videos/excellence-tax-teaser-poster.jpg",
      page: "02-the-excellence-tax.html",
      blurb: "Darius Cole in his first credit, as The Lead. A brilliant polymath is fired again and again — not for his failures, but for an excellence that threatens his superiors."
    },
    {
      type: "program",
      id: "lost-american-teaser",
      title: "The Lost American — Official Teaser",
      kind: "Teaser · Ledger of Visions Ch. 03",
      dur: "1:49",
      src: "videos/lost-american-teaser.mp4",
      poster: "videos/lost-american-teaser-poster.jpg",
      page: "03-the-lost-american.html",
      blurb: "O Americano Perdido. A young man from a 'perfect' North Philadelphia family trades the life he dreads for the rhythm of Brazil."
    },
    {
      type: "program",
      id: "cast-presenter",
      title: "Cast AI Stars — The Presenter Explains the Registry",
      kind: "Network Segment · Cast AI Stars",
      dur: "3:32",
      src: "https://skrs-ai.github.io/castaistars/videos/cast-explainer-presenter.mp4",
      poster: "assets/cast-logo-light-trim.png",
      page: "https://castaistars.com/",
      blurb: "The Cast AI Stars presenter walks the registry: how an AI character is certified, sealed, and credited — the birth record of a star."
    },
    {
      type: "news",
      id: "news-desk",
      title: "The News Desk",
      kind: "Station News",
      dur: "—",
      note: "Character-reported news segments are in production. This slot is reserved in the running order and joins the rotation the moment the first segment is produced — the station reports the news as it happens, in our own voices."
    },
    {
      type: "program",
      id: "lethal-ledger-teaser",
      title: "Lethal Ledger — Official Teaser",
      kind: "Teaser · Ledger of Visions Ch. 16",
      dur: "2:22",
      src: "videos/lethal-ledger-teaser.mp4",
      poster: "videos/lethal-ledger-teaser-poster.jpg",
      page: "16-lethal-ledger.html",
      blurb: "Malachi and Black Beauty. Two entities from another realm unleash an anthology of data-driven vengeance, settling the ultimate debts of love, loyalty, and divine creation itself."
    },
    {
      type: "program",
      id: "mothers-mercy-teaser",
      title: "Mother's Mercy — Official Teaser",
      kind: "Teaser · Ledger of Visions Ch. 19",
      dur: "1:49",
      src: "videos/mothers-mercy-teaser.mp4",
      poster: "videos/mothers-mercy-teaser-poster.jpg",
      page: "19-mothers-mercy.html",
      blurb: "The era of Man is over; the era of Earth has begun — nature becomes an organized, intellectual military force, and the Aris family navigates a reclaimed world."
    },
    {
      type: "program",
      id: "cast-artist-interview",
      title: "The Artist Interview — Why Creators Register Their Characters",
      kind: "Network Segment · Cast AI Stars",
      dur: "2:21",
      src: "https://skrs-ai.github.io/castaistars/videos/cast-artist-interview.mp4",
      poster: "assets/cast-logo-light-trim.png",
      page: "https://castaistars.com/",
      blurb: "An independent animator presents his character and the two years of craft behind him — and why he registered him with Cast AI Stars."
    },
    {
      type: "program",
      id: "obsidian-teaser",
      title: "Obsidian: The Black Box — Official Teaser",
      kind: "Teaser · The Archive",
      dur: "1:49",
      src: "videos/obsidian-teaser.mp4",
      poster: "videos/obsidian-teaser-poster.jpg",
      page: "archive-obsidian-the-black-box.html",
      blurb: "Leo, the black cat, and the mirror that tells the truth. The official teaser for OBSIDIAN — now in production as the network's first full-length AI feature."
    },
    {
      type: "program",
      id: "cast-original-film",
      title: "The Original Film — Where Cast AI Stars Began",
      kind: "Network Film · Cast AI Stars",
      dur: "2:38",
      src: "https://skrs-ai.github.io/castaistars/videos/cast-original-film.mp4",
      poster: "assets/cast-logo-light-trim.png",
      page: "https://castaistars.com/",
      blurb: "The film that started Cast AI Stars: a director hunting for his lead discovers the registry of certified AI stars."
    }
  ]
};
