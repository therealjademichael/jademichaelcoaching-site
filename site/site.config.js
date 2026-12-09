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
  pricesHiddenText: "",  // Jade, 12.8.26: no line on the cards, just the button

  email: "jade@jademichael.co",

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
    // sand: true gives the sand card. (Jade, 12.8.26)
    {
      name: "The Artistry of Consciousness",  // the year-long container (Jade, 12.8.26)
      tag: "The full journey",
      deep: true,
      summary: "In one year, we rewrite the code that keeps you in the healing loop & awaken the artist inside.",  // Jade, 12.8.26
      price: "",  // set with Jade before showPrices goes on
      priceNote: "",
      includes: [
        "Months one to six: Mind Coding with Source Code",
        "Months seven to twelve: Artist Activation",
        "Twenty-four 90-minute sessions on Zoom (bi\u2011weekly)",  // \u2011 keeps "bi-weekly" together
        "A recording of every session"
      ]
    },
    {
      name: "The Six\u2011Month Rewrite",  // Jade, 12.8.26; \u2011 keeps "Six-Month" together
      tag: "Quantum Mind Coding only",  // Jade, 12.8.26
      deep: false,
      sand: true,
      summary: "Six months to rewrite the code running your consciousness and reality.",  // Jade, 12.8.26
      price: "$500",
      priceNote: "per month for six months",
      includes: [
        "The full coding arc",
        "Twelve 90-minute sessions on Zoom (bi\u2011weekly)",
        "A recording of every session"
      ]
    },
    {
      name: "The Three\u2011Month Rewrite",  // Jade, 12.8.26; \u2011 keeps "Three-Month" together
      tag: "Quantum Mind Coding only",  // Jade, 12.8.26
      deep: false,
      summary: "Three months to rewrite the code running your consciousness and reality.",  // Jade, 12.8.26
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
