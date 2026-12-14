/*
  site.config.js — every editable value for the site lives here.
  Change something here and every page picks it up.
  Values marked PLACEHOLDER still need Jade's input.
*/
window.SITE = {
  brand: "Jade Michael",
  business: "Jade Michael Co LLC",
  tagline: "The artistry of consciousness.",
  roles: ["Mind Coder", "Artist"],
  // The title line in the logo lockups (Guidelines 02)
  titleLine: "Mind Coder \u00b7 Artist",

  hmlName: "Holy Motherlover",

  // PLACEHOLDER: the name of the 1:1 offer
  offerName: "1:1 Source Code Sessions",

  // Prices stay hidden until Jade says otherwise. Flip to true to show them everywhere.
  showPrices: false,
  pricesHiddenText: "Investment shared on your free connection call.",

  email: "jade@jademichael.co",

  // The newsletter signup in the footer of every page. People who join land on the
  // contact list with the tag "JadeMichael.co Newsletter". DRAFT words: Jade to approve.
  newsletter: {
    heading: "Stay close",
    line: "New offerings, music and musings, sent to your inbox.",
    button: "Join the list",
    note: "Unsubscribe any time.",
    thanks: "You're on the list. Thank you, love."
  },

  // The little line sketch (hair + sunglasses) floating in the bottom-right corner.
  // Retired in Guidelines v1.0 (10.28.26). Click it and you land on the apply page.
  showSketch: false,
  sketchLabel: "Hey love. Book a free connection call",

  links: {
    apply: "apply.html",
    intakeFormEmbed: "https://forms.monday.com/forms/embed/aeee108f7b164ce2e61c5d1fa7339398?r=use1",
    intakeFormShort: "https://wkf.ms/4i3Bv3f",
    connectionCall: "https://tidycal.com/1xge45p/30-minute-meeting",
    bookSession: "https://tidycal.com/1xge45p/90-minute-meeting",
    drSam: "https://drsamrader.com",
    instagram: "https://instagram.com/jademichaelll",
    substack: "https://jademichael.substack.com",
    music: "https://open.spotify.com/track/3w2lPV3MOQwv8n4LyDziYl",
    musicEmbed: "https://open.spotify.com/embed/track/3w2lPV3MOQwv8n4LyDziYl?utm_source=generator",
    // The Holy Motherlover website. The Fashion door and the footer link go here.
    hmlSite: "https://holymotherlover.com"
  },

  // PLACEHOLDER: package names are working titles
  offers: [
    // tag: the small label on the card. deep: true gives the dark card. (Jade, 12.1.26)
    {
      name: "The Year\u2011Long Container",  // \u2011 keeps "Year-Long" together
      tag: "The full journey",
      deep: true,
      summary: "Six months of coding, then six months of Artist Activation. Twenty-four sessions in all.",
      price: "",  // set with Jade before showPrices goes on
      priceNote: "",
      includes: [
        "Months one to six: Mind Coding with Source Code",
        "Months seven to twelve: Artist Activation, awakening the artist in you",
        "Twenty-four 90-minute sessions on Zoom, two a month",
        "A recording of every session",
        "Starts with a free 30-minute connection call"
      ]
    },
    {
      name: "The Six-Month Container",
      tag: "The deep container",
      deep: false,
      summary: "Six months of coding, two sessions a month. Twelve sessions in all.",
      price: "$500",
      priceNote: "per month for six months",
      includes: [
        "Twelve 90-minute Source Code sessions on Zoom",
        "Two sessions a month, for the deep, layered stuff",
        "A recording of every session",
        "Starts with a free 30-minute connection call"
      ]
    },
    {
      name: "The Three-Month Container",
      tag: "The beginning",
      deep: false,
      summary: "Three months of coding, two sessions a month. Six sessions in all.",
      price: "",  // set with Jade before showPrices goes on
      priceNote: "",
      includes: [
        "Six 90-minute Source Code sessions on Zoom",
        "Two sessions a month, so each shift has room to land",
        "A recording of every session",
        "Starts with a free 30-minute connection call"
      ]
    }
  ],

  // Main menu. "match" lists the pages that light up that menu item.
  nav: [
    { label: "Coaching", href: "coaching.html", match: ["coaching", "source-code", "session", "work-with-jade", "apply"] },
    { label: "Artistry", href: "artistry.html", match: ["artistry", "holy-mother-lover"] },
    { label: "About", href: "about.html" },
    { label: "FAQ", href: "faq.html" }
  ],

  // Extra links that only appear in the footer
  navMore: [
    { label: "Source Code", href: "source-code.html" },
    { label: "Your Session", href: "session.html" },
    { label: "Work With Jade", href: "work-with-jade.html" },
    { label: "Holy Motherlover", href: "https://holymotherlover.com" }
  ],

  // PLACEHOLDER: episode links not collected yet. Add a url and it becomes a link.
  podcasts: [
    { show: "Lunacy", episode: "#55", title: "Neuro-Sovereignty with Jade Michael", url: "" }
  ],

  disclaimer: "Source Code is not intended as treatment for any medical or mental health condition. Coaching is offered as a complementary service; you remain responsible for seeking and continuing professional care."
};
