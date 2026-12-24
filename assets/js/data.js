/* =====================================================================
   Ember & Frames, unified data layer
   ---------------------------------------------------------------------
   Single source of truth for shared copy + all portfolio media.
   To add or change work, edit the arrays below. Nothing else changes:
   drop the files into /assets/media/... and point the paths here.
   ===================================================================== */
window.EF = {

  site: {
    name: "Ember & Frames",
    tagline: "Warm. Intentional. Unforgettable.",
    city: "Hyderabad, India",
    email: "hello@emberandframes.com",
    phoneDisplay: "+91 99894 65578",
    phoneTel: "+919989465578",
    whatsapp: "919989465578",
    instagram: "https://www.instagram.com/emberandframes",
    instagramHandle: "@emberandframes"
  },

  /* Industry navigation. Order matters. live:false renders a "coming soon" page.
     `label` is the full name (mobile menu); `short` is the compact header label. */
  nav: [
    { key: "fnb",         label: "F&B",                       short: "F&B",         href: "fnb.html",         live: true  },
    { key: "interiors",   label: "Interiors & Architecture",  short: "Interiors",   href: "interiors.html",   live: true  },
    { key: "products",    label: "Products",                  short: "Products",    href: "products.html",    live: true  },
    { key: "lifestyle",   label: "Lifestyle",                 short: "Lifestyle",   href: "lifestyle.html",   live: true  },
    { key: "events",      label: "Events",                    short: "Events",      href: "events.html",      live: true  },
    { key: "hospitality", label: "Hospitality",               short: "Hospitality", href: "hospitality.html", live: true  }
  ],

  /* ---------- Shared: ABOUT ----------
     about.html shows all of it; its heading and lede are that page's hero, in about.html.
     Every other page shows the studio strip: both founders' photographs, `strip`, and a link
     to about.html. */
  about: {
    strip: "Founded by Abhipriya <span class=\"brand-amp\">&amp;</span> Shubham, a storyteller and a cinematographer making brands felt.",
    body: "A good photograph does more than record a thing. It carries the warmth of a kitchen, the calm of a well made room, the buzz of a good night out. Across food and beverage, interiors and architecture, events and lifestyle, hospitality and products, our job is to catch that feeling and hand it back to you in frames you are proud to put your name to. We shoot on location, style with intention, and edit every frame for your brand alone, so nothing in it reads as stock.",
    process: [
      { name: "Brief &amp; Discovery",  desc: "A short call to understand the brand, the space, and the mood. We follow up with a shot list and references before the shoot." },
      { name: "Conceptualisation",       desc: "Props, surfaces, light, and a running order. Most of the good stuff is decided long before the camera comes out." },
      { name: "Shoot Day",               desc: "Calm, efficient, with room to chase the happy accidents. Most clients leave with more than they came for." },
      { name: "Delivery",                desc: "Edited, retouched, and ready to use, sent on a private link for your team or your feed. Print and web exports on request." },
      { name: "Publish &amp; Manage",  desc: "Where managed, we carry the work through a considered, consistent presence." }
    ],
    founders: [
      { name: "Abhipriya De", role: "Co-founder \u00b7 Brand, Strategy &amp; Social",
        photo: "assets/media/about/abhipriya-de.jpg",
        bio: "Abhipriya spent nine years in tech as a computer science engineer, with a love of light, colour and the story behind every brand always running underneath. She leads brand, strategy and social. She works out what a brand stands for and who it speaks to, shapes that into a story, and plans the content and the feed that keep building it." },
      { name: "Shubham Srivastava", role: "Co-founder \u00b7 Photography, Cinematography &amp; Production",
        photo: "assets/media/about/shubham-srivastava.jpg",
        bio: "Shubham is a robotics engineer turned cinematographer. Framing, lighting, and the cinematic quality of a moving image became his real language. Years behind the camera made him fluent in gear and fast in post. But what he is really chasing is feeling: the emotional connection a brand makes when its story is told well in pictures." }
    ],
    /* Word for word from the pitch deck, which is the source of truth; the Brand Bible's
       section 10 matches it. */
    promise: {
      yes: [
        "Original photo &amp; film made for your brand.",
        "Full-day shoots with proper time and care.",
        "A consistent presence that grows the accounts we manage.",
        "Colour-graded assets licensed for the service booked.",
        "Reliable cadence and clear communication.",
        "Honesty about what content can and can't do."
      ],
      no: [
        "Virality in advance.",
        "A follower or view count by a date.",
        "Half a day where the work needs a full one."
      ],
      note: "Restraint is our credibility."
    },
    /* Paid clients, by line, exactly as the pitch deck's roster names them (the deck shortens
       the Yolo Summit to fit its line). Own shoots and uncredited stage work are not clients.
       Collaborations are listed apart, in `collabs`. */
    clients: [
      { line: "Food &amp; Beverage", names: ["Con\u00e7u", "R\u00fc Craft Bar", "Kin-R\u00fc", "Tai Tai", "Lunar Cafe"] },
      { line: "Interiors &amp; Architecture", names: ["IRA Moonglade", "Studio 512"] },
      { line: "Events", names: ["The Yolo Summit by The Premia Academy", "PVNS Rohit", "Festival of Play", "You Can Sit With Us", "The Local Train"] },
      { line: "Lifestyle", names: ["Arti Sonthalia", "Koh Foods"] },
      { line: "Products", names: ["Bhima Jewels"] }
    ],
    collabs: [
      { line: "Events", names: ["Pujo on the Barge"] },
      { line: "Hospitality", names: ["The Ivara"] }
    ],
    footQuote: "You get a creative partner, not just a camera. We plan it, shoot it, edit it, and keep it on schedule, so you can stay with the thing you do best.",
    footTag: "If a dish, a space, or a moment deserves more than a quick phone shot, we would love to hear from you."
  },

  /* ---------- Shared: CONTACT ---------- */
  contact: {
    heading: 'Got a moment worth keeping?',
    sub: "Based in Hyderabad. Available for work across India and beyond."
  },

  /* ---------- Shared: ENQUIRE (merged pills from every portfolio) ---------- */
  enquire: {
    heading: 'Send a quick brief',
    sub: "Tell us about your project in a few lines. We read every message and reply within two working days.",
    pills: [
      { label: "Food &amp; Beverage", key: "fnb" },
      { label: "Interiors &amp; Architecture", key: "interiors" },
      { label: "Products", key: "products" },
      { label: "Lifestyle", key: "lifestyle" },
      { label: "Events", key: "events" },
      { label: "Hospitality", key: "hospitality" },
      "Branding &amp; Strategy",
      "Social Media Management",
      "Brand Campaign",
      "Other"
    ]
  },

  /* ---------- Shared: SERVICES (rendered per page by data-page key) ----------
     Same four-item format on every category page. `photo` is a 4:5 copy in
     assets/media/services, cut to keep the corner mark. Copy is tailored per
     discipline; the layout, styling, and order stay identical. ---------- */
  services: {
    /* The home page names the studio's services rather than a line's. */
    home: {
      heading: 'One studio from brief to post.',
      items: [
        { name: "Photography",             desc: "Original stills built around your brand, art-directed on set and delivered as a colour-graded library licensed to you.", photo: "assets/media/services/home-photography.jpg" },
        { name: "Films &amp; Short-form Videos", desc: "Short-form videos, teasers and brand films made for how people actually watch, story first and cut for the platform they live on.", photo: "assets/media/services/home-films.jpg" },
        { name: "Social Media Management", desc: "We take the work we make and give it a home: grid, carousels, reels and stories, planned to a cadence that suits your brand.", photo: "assets/media/services/home-social-media.jpg" },
        { name: "Branding",                desc: "Logo, wordmark, colour and type systems, and the guidelines that keep them consistent everywhere.", photo: "assets/media/services/home-branding.jpg" },
        { name: "Strategy",                desc: "Brand positioning, content direction and campaign planning, so every shoot and post ladders up to where the brand is headed.", photo: "assets/media/services/home-strategy.jpg" }
      ]
    },
    fnb: {
      heading: 'From plate to post.',
      note: "Full-day and monthly retainers. Packages tailored to the brief.",
      items: [
        { name: "Restaurants, Caf\u00e9s &amp; Bars", desc: "Complete visual library for restaurants, caf\u00e9s and bars: signature dishes, detail shots, ambience and the team in action.", photo: "assets/media/services/fnb-restaurants.jpg" },
        { name: "Brand &amp; Packaging",          desc: "Product photography with mood-driven styling for FMCG, gourmet and speciality food brands.", photo: "assets/media/services/fnb-packaging.jpg" },
        { name: "Social Content",                desc: "Ongoing content for the brands we work with, paced to keep feeds consistent, fresh and on-brand.", photo: "assets/media/services/fnb-social.jpg" },
        { name: "Editorial &amp; Cookbooks",     desc: "Long-form food stories and recipe photography with a proper narrative thread.", photo: "assets/media/services/fnb-editorial.jpg" }
      ]
    },
    interiors: {
      heading: 'From room to frame.',
      note: "Day rates and project pricing. Packages tailored to the space.",
      items: [
        { name: "Residential &amp; Show Flats",   desc: "Homes and show flats shot the way they are meant to be lived in, patient with the light.", photo: "assets/media/services/interiors-residential.jpg" },
        { name: "Retail &amp; Commercial Spaces", pill: "Retail &amp; Commercial", desc: "Luxury and boutique stores styled for the walk-in moment. Every space shot with the mood that turns a glance into a visit.", photo: "assets/media/services/interiors-commercial.jpg" },
        { name: "Studios &amp; Workspaces",       desc: "Offices, studios, and creative spaces framed clean and honest about the materials.", photo: "assets/media/services/interiors-studios.jpg" },
        { name: "Architecture &amp; Developers",  desc: "Facades, structures, and detail work for teams who care about the craft.", photo: "assets/media/services/interiors-architecture.jpg" }
      ]
    },
    events: {
      heading: 'From first guest to final frame.',
      note: "Coverage by the day or the event. Photo, film, or both.",
      items: [
        { name: "Concerts &amp; Festivals",         desc: "Headline sets, festival stages and the crowds in front of them, shot from the pit to the back of the field.", photo: "assets/media/services/events-concerts.jpg" },
        { name: "Brand &amp; Corporate Events",     desc: "Launches, activations, summits and conferences, captured with the polish stakeholders expect and the detail that keeps people watching the recap.", photo: "assets/media/services/events-brand.jpg" },
        { name: "Cultural &amp; Editorial Events",  desc: "Exhibitions, showcases, panels, and press previews, shot with the eye for detail that makes for a strong story afterward.", photo: "assets/media/services/events-cultural.jpg" },
        { name: "Social &amp; Community Events",    desc: "Community gatherings, cultural moments, and shared experiences, framed with the warmth and energy that hold a room together.", photo: "assets/media/services/events-community.jpg" }
      ]
    },
    hospitality: {
      heading: 'From lobby to last light.',
      note: "Property shoots by the day or the stay. Photo and film.",
      items: [
        { name: "Hotels &amp; Resorts",     desc: "Full property coverage, from the arrival to the view, shot with warmth and honest light.", photo: "assets/media/services/hospitality-hotels.jpg" },
        { name: "Boutique Stays, Retreats &amp; BnBs", pill: "Boutique Stays &amp; Retreats", desc: "Boutique stays, farm stays, eco retreats, wildlife lodges and BnBs, shot so a guest can picture the stay before they book.", photo: "assets/media/services/hospitality-boutique.jpg" },
        { name: "Dining on Property",       desc: "The restaurant, the bar and in-room dining, shot as part of a guest\u2019s day at the property.", photo: "assets/media/services/hospitality-dining.jpg" },
        { name: "Amenities &amp; Experiences", desc: "Spas, pools and the events a property hosts for its guests, shot as guests live them.", photo: "assets/media/services/hospitality-amenities.jpg" }
      ]
    },
    lifestyle: {
      heading: 'From candid to campaign.',
      note: "Sessions and content days. Packages tailored to the brief.",
      items: [
        { name: "Brand Faces",          desc: "Founders, teams, and talent, shot warm and human, so a company photo still feels like the person.", photo: "assets/media/services/lifestyle-brand-faces.jpg" },
        { name: "Product in Context",   desc: "Everyday objects and spaces styled and shot the way people live with them.", photo: "assets/media/services/lifestyle-product-in-context.jpg" },
        { name: "Editorial",            desc: "Story-led shoots with a proper narrative thread, from first frame to last.", photo: "assets/media/services/lifestyle-editorial.jpg" },
        { name: "World-Building",        desc: "Full scenes and settings styled from the ground up, so a brand's aesthetic reads as one cohesive story.", photo: "assets/media/services/lifestyle-world-building.jpg" }
      ]
    },
    products: {
      heading: 'From shelf to screen.',
      note: "Per-shoot and catalogue pricing. Packages tailored to the range.",
      items: [
        { name: "Packaging &amp; Products",     desc: "Clean, considered product shots that hold up on a shelf and on a screen.", photo: "assets/media/services/products-packaging.jpg" },
        { name: "Catalogue &amp; E-commerce",   desc: "Consistent, high-volume imagery built for a store that needs to scale.", photo: "assets/media/services/products-catalogue.jpg" },
        { name: "Campaign &amp; Hero",          desc: "Statement frames for launches, landing pages, and the top of the funnel.", photo: "assets/media/services/products-campaign.jpg" },
        { name: "Social Content",               desc: "Reels and stills shot in batches so your feed is never running on empty.", photo: "assets/media/services/products-social.jpg" }
      ]
    }
  },

  /* =====================================================================
     F&B media
     Hero + section copy live in fnb.html. These are the filmstrip and the stories.
     ===================================================================== */
  fnb: {
    filmstrip: [
      "assets/media/fnb/Light/Ru%20and%20Kinru/Copy%20of%20Fish%20Pulimunchi.jpg",
      "assets/media/fnb/Light/Lunar%20Cafe/DSC03536.jpg",
      "assets/media/fnb/Light/Tai%20Tai/DSC01920.jpg",
      "assets/media/fnb/Light/Concu/DSC03332.jpg",
      "assets/media/fnb/Light/Concu%20Hamper/DSC06786.jpg",
      "assets/media/fnb/Light/Ru%20and%20Kinru/DSC04941.jpg",
      "assets/media/fnb/Light/Lunar%20Cafe/DSC03445.jpg",
      "assets/media/fnb/Light/Concu/DSC03583.jpg",
      "assets/media/fnb/Light/Concu%20Hamper/DSC06763.jpg",
      "assets/media/fnb/Light/Ru%20and%20Kinru/Copy%20of%20Shichimi%20Edamame.jpg",
      "assets/media/fnb/Light/Concu/DSC03876.jpg",
      "assets/media/fnb/Light/Tai%20Tai/DSC01382.jpg",
      "assets/media/fnb/Light/Concu%20Hamper/DSC06718.jpg",
      "assets/media/fnb/Light/Ru%20and%20Kinru/DSC05601.jpg",
      "assets/media/fnb/Light/Concu/DSC04269.jpg",
      "assets/media/fnb/Light/Lunar%20Cafe/DSC03940.jpg"
    ],
    /* One tab per brand, in tab order: the first entry is the tab that opens. Stories added
       from 6 December 2026 carry an `added` date and go first, newest first. */
    collections: [
      {
        title: "R\u00fc Craft Bar",
        labels: ["The Brief", "What We Did"],
        brief: "R&uuml; and Kin-R&uuml; share one roof and two personalities. R&uuml; is the calm, craft-led restaurant. Kin-R&uuml; is the bar next door, louder and later. The food and the drinks needed to feel like they belonged together without looking the same.",
        vision: "A full menu shoot across both brands, plus a run of social-first reels for the bar. Warm, moody, and built to travel across a feed.",
        sections: [
          {
            label: "Menu",
            alt: "R\u00fc and Kin-R\u00fc menu photography",
            items: [
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/Copy%20of%20Asparagus%20Black%20Garlic%20Dimsum.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/Copy%20of%20Chicken%20Karaage.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/DSC08978.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/DSC05125.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/DSC05114.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/DSC04941.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/DSC03256.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/DSC05206.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/_JOY0070.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/Copy%20of%20Pharoah_s%20fizz.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/Copy%20of%20DSC07326.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/DSC08516.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/Copy%20of%20Kerala%20Fried%20Chicken.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/Copy%20of%20Bidri%20of%20Banjara.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/Copy%20of%20DSC07351.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/DSC05044.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/DSC05089.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/DSC05186.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/Copy%20of%20Khumb%20Peshawari.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/DSC05379.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/Copy%20of%20Black%20Pepper%20Prawns.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/DSC05332.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/DSC05074.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/Copy%20of%20Turnip%20Cake.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/Copy%20of%20Fish%20Pulimunchi.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/DSC03235.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/Copy%20of%20Royyala%20Vepudu.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/DSC07338.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/DSC05297.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/DSC05070.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/DSC08462.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/Copy%20of%20Dal%20Ru.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/Copy%20of%20Moong%20Dal%20Halwa.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/DSC05527.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/Copy%20of%20Smoked%20Pimiento.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/DSC03286.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/Copy%20of%20Shichimi%20Edamame.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/DSC05111.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/Copy%20of%20Banarasi%20Malai%20Kofta.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/DSC08330.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/DSC08589.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/_JOY0064.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/DSC08596.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/DSC04944.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/Copy%20of%20Paneer%20Tikka.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/DSC05008.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/DSC05680.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/DSC05255.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/DSC05460.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/DSC05269.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/DSC05179.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/Copy%20of%20DSC07344.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/DSC04978.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/DSC05692.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/DSC05421.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/DSC05237.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/DSC05038.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/DSC05601.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/DSC05253.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/DSC05688.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/DSC04946.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/Copy%20of%20Avocado%20Papdi%20Chaat.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/DSC05377.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/DSC05145.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Ru%20and%20Kinru/DSC05484.jpg" }
            ]
          },
          {
            label: "Reels",
            alt: "Kin-R\u00fc social reels",
            reels: true,
            items: [
              { type: "video", src: "assets/media/fnb/Videos/Ru%20and%20Kinru/web/%F0%9D%90%96%F0%9D%90%A1%F0%9D%90%9A%F0%9D%90%AD%E2%80%99%F0%9D%90%AC%20%F0%9D%90%9B%F0%9D%90%9E%F0%9D%90%AD%F0%9D%90%AD%F0%9D%90%9E%F0%9D%90%AB%20%F0%9D%90%AD%F0%9D%90%A1%F0%9D%90%9A%F0%9D%90%A7%20%F0%9D%90%9A%20%F0%9D%90%A0%F0%9D%90%A8%F0%9D%90%A8%F0%9D%90%9D%20%F0%9D%90%9C%F0%9D%90%A8%F0%9D%90%9C%F0%9D%90%A4%F0%9D%90%AD%F0%9D%90%9A%F0%9D%90%A2%F0%9D%90%A5%F0%9D%90%80%20%F0%9D%90%9D%F0%9D%90%A2%F0%9D%90%AC%F0%9D%90%A1%20%F0%9D%90%AD%F0%9D%90%A1%F0%9D%90%9A%F0%9D%90%AD%20%F0%9D%90%A4%F0%9D%90%A7%F0%9D%90%A8%F0%9D%90%B0%F0%9D%90%AC%20%F0%9D%90%9E.mp4", poster: "assets/media/fnb/Videos/Ru%20and%20Kinru/web/posters/%F0%9D%90%96%F0%9D%90%A1%F0%9D%90%9A%F0%9D%90%AD%E2%80%99%F0%9D%90%AC%20%F0%9D%90%9B%F0%9D%90%9E%F0%9D%90%AD%F0%9D%90%AD%F0%9D%90%9E%F0%9D%90%AB%20%F0%9D%90%AD%F0%9D%90%A1%F0%9D%90%9A%F0%9D%90%A7%20%F0%9D%90%9A%20%F0%9D%90%A0%F0%9D%90%A8%F0%9D%90%A8%F0%9D%90%9D%20%F0%9D%90%9C%F0%9D%90%A8%F0%9D%90%9C%F0%9D%90%A4%F0%9D%90%AD%F0%9D%90%9A%F0%9D%90%A2%F0%9D%90%A5%F0%9D%90%80%20%F0%9D%90%9D%F0%9D%90%A2%F0%9D%90%AC%F0%9D%90%A1%20%F0%9D%90%AD%F0%9D%90%A1%F0%9D%90%9A%F0%9D%90%AD%20%F0%9D%90%A4%F0%9D%90%A7%F0%9D%90%A8%F0%9D%90%B0%F0%9D%90%AC%20%F0%9D%90%9E.jpg" },
              { type: "video", src: "assets/media/fnb/Videos/Ru%20and%20Kinru/web/From%20the%20calm%20of%20our%20space%20to%20the%20comfort%20on%20your%20plate%20-%20R%C3%BC%20is%20a%20feeling%20you%20settle%20into.Book%20y.mp4", poster: "assets/media/fnb/Videos/Ru%20and%20Kinru/web/posters/From%20the%20calm%20of%20our%20space%20to%20the%20comfort%20on%20your%20plate%20-%20R%C3%BC%20is%20a%20feeling%20you%20settle%20into.Book%20y.jpg" },
              { type: "video", src: "assets/media/fnb/Videos/Ru%20and%20Kinru/web/Just%20another%20night%20behind%20the%20Bar%20at%20Kin-R%C3%BC%20-%20Shakers%20spinning%2C%20smiles%20flashing%2C%20spirits%20high%20an.mp4", poster: "assets/media/fnb/Videos/Ru%20and%20Kinru/web/posters/Just%20another%20night%20behind%20the%20Bar%20at%20Kin-R%C3%BC%20-%20Shakers%20spinning%2C%20smiles%20flashing%2C%20spirits%20high%20an.jpg" },
              { type: "video", src: "assets/media/fnb/Videos/Ru%20and%20Kinru/web/RU_Menu%20Main_45%20sec.mp4", poster: "assets/media/fnb/Videos/Ru%20and%20Kinru/web/posters/RU_Menu%20Main_45%20sec.jpg" },
              { type: "video", src: "assets/media/fnb/Videos/Ru%20and%20Kinru/web/Kinru%20X%20The%20Johri_Cut%204.mp4", poster: "assets/media/fnb/Videos/Ru%20and%20Kinru/web/posters/Kinru%20X%20The%20Johri_Cut%204.jpg" },
              { type: "video", src: "assets/media/fnb/Videos/Ru%20and%20Kinru/web/RU%20X%20FLIPSYD_new.mp4", poster: "assets/media/fnb/Videos/Ru%20and%20Kinru/web/posters/RU%20X%20FLIPSYD_new.jpg" },
              { type: "video", src: "assets/media/fnb/Videos/Ru%20and%20Kinru/web/KinruxMuro%20Cut%203.mp4", poster: "assets/media/fnb/Videos/Ru%20and%20Kinru/web/posters/KinruxMuro%20Cut%203.jpg" },
              { type: "video", src: "assets/media/fnb/Videos/Ru%20and%20Kinru/web/ROASTED%20BELL%20PEPPER.mp4", poster: "assets/media/fnb/Videos/Ru%20and%20Kinru/web/posters/ROASTED%20BELL%20PEPPER.jpg" },
              { type: "video", src: "assets/media/fnb/Videos/Ru%20and%20Kinru/web/%F0%9D%90%80%20%F0%9D%90%AB%F0%9D%90%9E%F0%9D%90%9E%F0%9D%90%A5%20%F0%9D%90%A8%F0%9D%90%9F%20%F0%9D%90%AB%F0%9D%90%9E%F0%9D%90%9A%F0%9D%90%A5%20%F0%9D%90%A6%F0%9D%90%A8%F0%9D%90%A6%F0%9D%90%9E%F0%9D%90%A7%F0%9D%90%AD%F0%9D%90%AC%20%E2%80%94%20grins%20behind%20the%20craft%2C%20dancing%20flames%20in%20the%20kitchen.mp4", poster: "assets/media/fnb/Videos/Ru%20and%20Kinru/web/posters/%F0%9D%90%80%20%F0%9D%90%AB%F0%9D%90%9E%F0%9D%90%9E%F0%9D%90%A5%20%F0%9D%90%A8%F0%9D%90%9F%20%F0%9D%90%AB%F0%9D%90%9E%F0%9D%90%9A%F0%9D%90%A5%20%F0%9D%90%A6%F0%9D%90%A8%F0%9D%90%A6%F0%9D%90%9E%F0%9D%90%A7%F0%9D%90%AD%F0%9D%90%AC%20%E2%80%94%20grins%20behind%20the%20craft%2C%20dancing%20flames%20in%20the%20kitchen.jpg" },
              { type: "video", src: "assets/media/fnb/Videos/Ru%20and%20Kinru/web/%F0%9D%90%93%F0%9D%90%A1%F0%9D%90%9E%20%F0%9D%90%9B%F0%9D%90%9A%F0%9D%90%AB%20%F0%9D%90%A2%F0%9D%90%AC%20%F0%9D%90%AD%F0%9D%90%A1%F0%9D%90%9E%F0%9D%90%A2%F0%9D%90%AB%20%F0%9D%90%9C%F0%9D%90%9A%F0%9D%90%A7%F0%9D%90%AF%F0%9D%90%9A%F0%9D%90%AC.%20%F0%9D%90%93%F0%9D%90%A1%F0%9D%90%9E%20%F0%9D%90%9C%F0%9D%90%A8%F0%9D%90%9C%F0%9D%90%A4%F0%9D%90%AD%F0%9D%90%9A%F0%9D%90%A2%F0%9D%90%A5%2C%20%F0%9D%90%AD%F0%9D%90%A1%F0%9D%90%9E%F0%9D%90%A2%F0%9D%90%AB%20%F0%9D%90%9A%F0%9D%90%AB%F0%9D%90%AD.Celebrate.mp4", poster: "assets/media/fnb/Videos/Ru%20and%20Kinru/web/posters/%F0%9D%90%93%F0%9D%90%A1%F0%9D%90%9E%20%F0%9D%90%9B%F0%9D%90%9A%F0%9D%90%AB%20%F0%9D%90%A2%F0%9D%90%AC%20%F0%9D%90%AD%F0%9D%90%A1%F0%9D%90%9E%F0%9D%90%A2%F0%9D%90%AB%20%F0%9D%90%9C%F0%9D%90%9A%F0%9D%90%A7%F0%9D%90%AF%F0%9D%90%9A%F0%9D%90%AC.%20%F0%9D%90%93%F0%9D%90%A1%F0%9D%90%9E%20%F0%9D%90%9C%F0%9D%90%A8%F0%9D%90%9C%F0%9D%90%A4%F0%9D%90%AD%F0%9D%90%9A%F0%9D%90%A2%F0%9D%90%A5%2C%20%F0%9D%90%AD%F0%9D%90%A1%F0%9D%90%9E%F0%9D%90%A2%F0%9D%90%AB%20%F0%9D%90%9A%F0%9D%90%AB%F0%9D%90%AD.Celebrate.jpg" },
              { type: "video", src: "assets/media/fnb/Videos/Ru%20and%20Kinru/web/%F0%9D%90%8D%F0%9D%90%9E%F0%9D%90%B0%20%F0%9D%90%9F%F0%9D%90%A2%F0%9D%90%AB%F0%9D%90%9E%20%F0%9D%90%9F%F0%9D%90%AB%F0%9D%90%A8%F0%9D%90%A6%20%F0%9D%90%A8%F0%9D%90%AE%F0%9D%90%AB%20%F0%9D%90%A4%F0%9D%90%A2%F0%9D%90%AD%F0%9D%90%9C%F0%9D%90%A1%F0%9D%90%9E%F0%9D%90%A7!Plated%20to%20thrill%2C%20built%20to%20pair%2C%20and%20made%20to%20ling.mp4", poster: "assets/media/fnb/Videos/Ru%20and%20Kinru/web/posters/%F0%9D%90%8D%F0%9D%90%9E%F0%9D%90%B0%20%F0%9D%90%9F%F0%9D%90%A2%F0%9D%90%AB%F0%9D%90%9E%20%F0%9D%90%9F%F0%9D%90%AB%F0%9D%90%A8%F0%9D%90%A6%20%F0%9D%90%A8%F0%9D%90%AE%F0%9D%90%AB%20%F0%9D%90%A4%F0%9D%90%A2%F0%9D%90%AD%F0%9D%90%9C%F0%9D%90%A1%F0%9D%90%9E%F0%9D%90%A7!Plated%20to%20thrill%2C%20built%20to%20pair%2C%20and%20made%20to%20ling.jpg" },
              { type: "video", src: "assets/media/fnb/Videos/Ru%20and%20Kinru/web/%F0%9D%97%98%F0%9D%97%AE%F0%9D%97%B0%F0%9D%97%B5%20%F0%9D%97%BD%F0%9D%97%BC%F0%9D%98%82%F0%9D%97%BF%20%F0%9D%97%AE%F0%9D%98%81%20%F0%9D%97%9E%F0%9D%97%B6%F0%9D%97%BB-%F0%9D%97%A5%C3%BC%20%E2%80%94%20%F0%9D%97%AE%20%F0%9D%97%BA%F0%9D%97%BC%F0%9D%97%BA%F0%9D%97%B2%F0%9D%97%BB%F0%9D%98%81%2C%20%F0%9D%97%AE%20%F0%9D%97%BA%F0%9D%97%BC%F0%9D%97%BC%F0%9D%97%B1%2C%20%F0%9D%97%AE%20%F0%9D%97%BA%F0%9D%97%AE%F0%9D%98%81%F0%9D%97%B0%F0%9D%97%B5.In%20the%20mood%20for%20.mp4", poster: "assets/media/fnb/Videos/Ru%20and%20Kinru/web/posters/%F0%9D%97%98%F0%9D%97%AE%F0%9D%97%B0%F0%9D%97%B5%20%F0%9D%97%BD%F0%9D%97%BC%F0%9D%98%82%F0%9D%97%BF%20%F0%9D%97%AE%F0%9D%98%81%20%F0%9D%97%9E%F0%9D%97%B6%F0%9D%97%BB-%F0%9D%97%A5%C3%BC%20%E2%80%94%20%F0%9D%97%AE%20%F0%9D%97%BA%F0%9D%97%BC%F0%9D%97%BA%F0%9D%97%B2%F0%9D%97%BB%F0%9D%98%81%2C%20%F0%9D%97%AE%20%F0%9D%97%BA%F0%9D%97%BC%F0%9D%97%BC%F0%9D%97%B1%2C%20%F0%9D%97%AE%20%F0%9D%97%BA%F0%9D%97%AE%F0%9D%98%81%F0%9D%97%B0%F0%9D%97%B5.In%20the%20mood%20for%20.jpg" },
              { type: "video", src: "assets/media/fnb/Videos/Ru%20and%20Kinru/web/%F0%9D%97%A5%F0%9D%97%B2%F0%9D%97%B1%F0%9D%97%B1%F0%9D%98%86%20%F0%9D%97%AA%F0%9D%97%B6%F0%9D%97%BB%F0%9D%97%B2%F0%9D%98%80%20%F0%9D%97%A7%F0%9D%97%AE%F0%9D%98%84%F0%9D%97%AE%20%F0%9D%97%A0%F0%9D%97%AE%F0%9D%97%B0%F0%9D%97%B0%F0%9D%97%B5%F0%9D%97%B6%2C%20has%20always%20been%20a%20dish%20that%20drew%20a%20crowd%20%E2%80%94%20crisp%2C%20s.mp4", poster: "assets/media/fnb/Videos/Ru%20and%20Kinru/web/posters/%F0%9D%97%A5%F0%9D%97%B2%F0%9D%97%B1%F0%9D%97%B1%F0%9D%98%86%20%F0%9D%97%AA%F0%9D%97%B6%F0%9D%97%BB%F0%9D%97%B2%F0%9D%98%80%20%F0%9D%97%A7%F0%9D%97%AE%F0%9D%98%84%F0%9D%97%AE%20%F0%9D%97%A0%F0%9D%97%AE%F0%9D%97%B0%F0%9D%97%B0%F0%9D%97%B5%F0%9D%97%B6%2C%20has%20always%20been%20a%20dish%20that%20drew%20a%20crowd%20%E2%80%94%20crisp%2C%20s.jpg" },
              { type: "video", src: "assets/media/fnb/Videos/Ru%20and%20Kinru/web/RUxFLIPSYD_Cut%207.mp4", poster: "assets/media/fnb/Videos/Ru%20and%20Kinru/web/posters/RUxFLIPSYD_Cut%207.jpg" },
              { type: "video", src: "assets/media/fnb/Videos/Ru%20and%20Kinru/web/At%20R%C3%BC%2C%20every%20detail%20is%20crafted%20for%20you!Watch%20closely%20-%20your%20next%20favorite%20drink%20is%20being%20created.mp4", poster: "assets/media/fnb/Videos/Ru%20and%20Kinru/web/posters/At%20R%C3%BC%2C%20every%20detail%20is%20crafted%20for%20you!Watch%20closely%20-%20your%20next%20favorite%20drink%20is%20being%20created.jpg" },
              { type: "video", src: "assets/media/fnb/Videos/Ru%20and%20Kinru/web/Kinru_Three%20Frames_Updated%20Music.mp4", poster: "assets/media/fnb/Videos/Ru%20and%20Kinru/web/posters/Kinru_Three%20Frames_Updated%20Music.jpg" },
              { type: "video", src: "assets/media/fnb/Videos/Ru%20and%20Kinru/web/First%20time%20at%20R%C3%BC%20Hyderabad%20Begin%20with%20our%20chef%E2%80%99s%20%40chefthimma%20favourites.From%20the%20royal%20Patthar%20k.mp4", poster: "assets/media/fnb/Videos/Ru%20and%20Kinru/web/posters/First%20time%20at%20R%C3%BC%20Hyderabad%20Begin%20with%20our%20chef%E2%80%99s%20%40chefthimma%20favourites.From%20the%20royal%20Patthar%20k.jpg" },
              { type: "video", src: "assets/media/fnb/Videos/Ru%20and%20Kinru/web/Kinru_Top%20down_Updated%20Music.mp4", poster: "assets/media/fnb/Videos/Ru%20and%20Kinru/web/posters/Kinru_Top%20down_Updated%20Music.jpg" },
              { type: "video", src: "assets/media/fnb/Videos/Ru%20and%20Kinru/web/From%20the%20embers%2C%20a%20classic%20returns%20-%20Khumb%20Peshawari%2C%20where%20the%20humble%20mushroom%20meets%20centuries%20.mp4", poster: "assets/media/fnb/Videos/Ru%20and%20Kinru/web/posters/From%20the%20embers%2C%20a%20classic%20returns%20-%20Khumb%20Peshawari%2C%20where%20the%20humble%20mushroom%20meets%20centuries%20.jpg" },
              { type: "video", src: "assets/media/fnb/Videos/Ru%20and%20Kinru/web/%F0%9D%90%92%F0%9D%90%A1%F0%9D%90%9E%F0%9D%90%AB-%F0%9D%90%91%C3%BC-%F0%9D%90%92%F0%9D%90%A1%F0%9D%90%9A%F0%9D%90%B2%F0%9D%90%9A%F0%9D%90%AB%F0%9D%90%A2%20-%20where%20Scotch%20meets%20Sauvignon%2C%20citrus%20meets%20honey%2C%20and%20every%20sip%20is.mp4", poster: "assets/media/fnb/Videos/Ru%20and%20Kinru/web/posters/%F0%9D%90%92%F0%9D%90%A1%F0%9D%90%9E%F0%9D%90%AB-%F0%9D%90%91%C3%BC-%F0%9D%90%92%F0%9D%90%A1%F0%9D%90%9A%F0%9D%90%B2%F0%9D%90%9A%F0%9D%90%AB%F0%9D%90%A2%20-%20where%20Scotch%20meets%20Sauvignon%2C%20citrus%20meets%20honey%2C%20and%20every%20sip%20is.jpg" },
              { type: "video", src: "assets/media/fnb/Videos/Ru%20and%20Kinru/web/%F0%9D%97%9B%F0%9D%97%B2%F0%9D%97%BF%F0%9D%97%B2%20%F0%9D%97%AA%F0%9D%97%B2%20%F0%9D%97%96%F0%9D%97%BC%F0%9D%97%BA%F0%9D%97%B2%20%F0%9D%97%A7%F0%9D%97%BC%F0%9D%97%B4%F0%9D%97%B2%F0%9D%98%81%F0%9D%97%B5%F0%9D%97%B2%F0%9D%97%BF%20%E2%80%94%20%F0%9D%98%81%F0%9D%97%BC%20%F0%9D%98%80%F0%9D%97%B6%F0%9D%97%BD%2C%20%F0%9D%98%81%F0%9D%97%BC%20%F0%9D%97%B1%F0%9D%97%AE%F0%9D%97%BB%F0%9D%97%B0%F0%9D%97%B2%2C%20%F0%9D%98%81%F0%9D%97%BC%20%F0%9D%97%B0%F0%9D%97%B2%F0%9D%97%B9%F0%9D%97%B2%F0%9D%97%AF%F0%9D%97%BF%F0%9D%97%AE%F0%9D%98%81%F0%9D%97%B2%20.mp4", poster: "assets/media/fnb/Videos/Ru%20and%20Kinru/web/posters/%F0%9D%97%9B%F0%9D%97%B2%F0%9D%97%BF%F0%9D%97%B2%20%F0%9D%97%AA%F0%9D%97%B2%20%F0%9D%97%96%F0%9D%97%BC%F0%9D%97%BA%F0%9D%97%B2%20%F0%9D%97%A7%F0%9D%97%BC%F0%9D%97%B4%F0%9D%97%B2%F0%9D%98%81%F0%9D%97%B5%F0%9D%97%B2%F0%9D%97%BF%20%E2%80%94%20%F0%9D%98%81%F0%9D%97%BC%20%F0%9D%98%80%F0%9D%97%B6%F0%9D%97%BD%2C%20%F0%9D%98%81%F0%9D%97%BC%20%F0%9D%97%B1%F0%9D%97%AE%F0%9D%97%BB%F0%9D%97%B0%F0%9D%97%B2%2C%20%F0%9D%98%81%F0%9D%97%BC%20%F0%9D%97%B0%F0%9D%97%B2%F0%9D%97%B9%F0%9D%97%B2%F0%9D%97%AF%F0%9D%97%BF%F0%9D%97%AE%F0%9D%98%81%F0%9D%97%B2%20.jpg" },
              { type: "video", src: "assets/media/fnb/Videos/Ru%20and%20Kinru/web/%F0%9D%97%A7%F0%9D%97%B5%F0%9D%97%B2%20%F0%9D%97%B5%F0%9D%97%B2%F0%9D%97%AE%F0%9D%97%BF%F0%9D%98%81%F0%9D%97%AF%F0%9D%97%B2%F0%9D%97%AE%F0%9D%98%81%20%F0%9D%97%BC%F0%9D%97%B3%20%F0%9D%97%A5%C3%BC%20-%20%F0%9D%97%A7%F0%9D%97%B5%F0%9D%97%B2%20%F0%9D%97%9E%F0%9D%97%B6%F0%9D%98%81%F0%9D%97%B0%F0%9D%97%B5%F0%9D%97%B2%F0%9D%97%BB!From%20kitchen%20hustle%20to%20crafted%20perfec.mp4", poster: "assets/media/fnb/Videos/Ru%20and%20Kinru/web/posters/%F0%9D%97%A7%F0%9D%97%B5%F0%9D%97%B2%20%F0%9D%97%B5%F0%9D%97%B2%F0%9D%97%AE%F0%9D%97%BF%F0%9D%98%81%F0%9D%97%AF%F0%9D%97%B2%F0%9D%97%AE%F0%9D%98%81%20%F0%9D%97%BC%F0%9D%97%B3%20%F0%9D%97%A5%C3%BC%20-%20%F0%9D%97%A7%F0%9D%97%B5%F0%9D%97%B2%20%F0%9D%97%9E%F0%9D%97%B6%F0%9D%98%81%F0%9D%97%B0%F0%9D%97%B5%F0%9D%97%B2%F0%9D%97%BB!From%20kitchen%20hustle%20to%20crafted%20perfec.jpg" }
            ]
          }
        ]
      },
      {
        title: "Lunar Cafe",
        labels: ["The Brief", "What We Did"],
        brief: "Lunar Cafe wanted a menu shoot that felt as easy and sunlit as the space itself. Bright, fresh, and unfussy.",
        vision: "A daytime menu shoot leaning into natural light, clean surfaces, and the kind of frames that make you want a slow brunch.",
        alt: "Lunar Cafe menu photography",
        items: [
          { type: "photo", src: "assets/media/fnb/Light/Lunar%20Cafe/DSC03584.jpg" },
          { type: "photo", src: "assets/media/fnb/Light/Lunar%20Cafe/DSC03801.jpg" },
          { type: "photo", src: "assets/media/fnb/Light/Lunar%20Cafe/DSC03429.jpg" },
          { type: "photo", src: "assets/media/fnb/Light/Lunar%20Cafe/DSC03311.jpg" },
          { type: "photo", src: "assets/media/fnb/Light/Lunar%20Cafe/DSC03445.jpg" },
          { type: "photo", src: "assets/media/fnb/Light/Lunar%20Cafe/DSC03644.jpg" },
          { type: "photo", src: "assets/media/fnb/Light/Lunar%20Cafe/DSC03804.jpg" },
          { type: "photo", src: "assets/media/fnb/Light/Lunar%20Cafe/DSC03830.jpg" },
          { type: "photo", src: "assets/media/fnb/Light/Lunar%20Cafe/DSC03541.jpg" },
          { type: "photo", src: "assets/media/fnb/Light/Lunar%20Cafe/DSC03303.jpg" },
          { type: "photo", src: "assets/media/fnb/Light/Lunar%20Cafe/DSC03567.jpg" },
          { type: "photo", src: "assets/media/fnb/Light/Lunar%20Cafe/DSC03881.jpg" },
          { type: "photo", src: "assets/media/fnb/Light/Lunar%20Cafe/DSC03880.jpg" },
          { type: "photo", src: "assets/media/fnb/Light/Lunar%20Cafe/DSC03909.jpg" },
          { type: "photo", src: "assets/media/fnb/Light/Lunar%20Cafe/DSC03940.jpg" },
          { type: "photo", src: "assets/media/fnb/Light/Lunar%20Cafe/DSC03891.jpg" },
          { type: "photo", src: "assets/media/fnb/Light/Lunar%20Cafe/DSC03284.jpg" },
          { type: "photo", src: "assets/media/fnb/Light/Lunar%20Cafe/DSC03609.jpg" },
          { type: "photo", src: "assets/media/fnb/Light/Lunar%20Cafe/DSC03941.jpg" },
          { type: "photo", src: "assets/media/fnb/Light/Lunar%20Cafe/DSC03268.jpg" },
          { type: "photo", src: "assets/media/fnb/Light/Lunar%20Cafe/DSC03698.jpg" },
          { type: "photo", src: "assets/media/fnb/Light/Lunar%20Cafe/DSC03569.jpg" },
          { type: "photo", src: "assets/media/fnb/Light/Lunar%20Cafe/DSC03747.jpg" },
          { type: "photo", src: "assets/media/fnb/Light/Lunar%20Cafe/DSC03932.jpg" },
          { type: "photo", src: "assets/media/fnb/Light/Lunar%20Cafe/DSC03497.jpg" },
          { type: "photo", src: "assets/media/fnb/Light/Lunar%20Cafe/DSC03640.jpg" },
          { type: "photo", src: "assets/media/fnb/Light/Lunar%20Cafe/DSC03700.jpg" },
          { type: "photo", src: "assets/media/fnb/Light/Lunar%20Cafe/DSC03800.jpg" },
          { type: "photo", src: "assets/media/fnb/Light/Lunar%20Cafe/DSC03536.jpg" },
          { type: "photo", src: "assets/media/fnb/Light/Lunar%20Cafe/DSC03398.jpg" }
        ]
      },
      {
        title: "Con\u00e7u",
        labels: ["The Brief", "What We Did"],
        brief: "Con&ccedil;u already had a strong identity and a tight grid to protect. Every new frame had to slot in beside the old ones without breaking the rhythm.",
        vision: "Clean menu photography and a separate set for the festive hampers, styled so the packaging does the talking.",
        sections: [
          {
            label: "Menu",
            alt: "Con\u00e7u menu photography",
            items: [
              { type: "photo", src: "assets/media/fnb/Light/Concu/DSC03919.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu/DSC03363.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu/DSC04713.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu/DSC04746.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu/DSC03332.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu/DSC04865.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu/DSC04806.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu/DSC04607.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu/DSC04046.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu/DSC04142.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu/DSC03452.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu/DSC04419.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu/DSC03686.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu/DSC03766.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu/DSC04429.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu/DSC03876.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu/DSC04773.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu/DSC04369.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu/DSC03756.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu/DSC03979.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu/DSC04352.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu/DSC04791.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu/DSC03810.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu/DSC04165.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu/DSC04479.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu/DSC04875.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu/DSC03583.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu/DSC04804.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu/DSC03358.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu/DSC04862.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu/DSC04269.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu/DSC03303.1.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu/DSC04223.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu/DSC04135.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu/DSC04034.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu/DSC04600.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu/DSC04873.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu/DSC03383.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu/DSC04637.jpg" }
            ]
          },
          {
            label: "Hampers",
            alt: "Con\u00e7u festive hampers",
            items: [
              { type: "photo", src: "assets/media/fnb/Light/Concu%20Hamper/DSC06194.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu%20Hamper/DSC06202.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu%20Hamper/DSC06228.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu%20Hamper/DSC06293.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu%20Hamper/DSC06303.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu%20Hamper/DSC06322.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu%20Hamper/DSC06395.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu%20Hamper/DSC06406.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu%20Hamper/DSC06410.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu%20Hamper/DSC06459.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu%20Hamper/DSC06571.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu%20Hamper/DSC06577.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu%20Hamper/DSC06583.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu%20Hamper/DSC06664.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu%20Hamper/DSC06710.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu%20Hamper/DSC06718.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu%20Hamper/DSC06723.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu%20Hamper/DSC06763.jpg" },
              { type: "photo", src: "assets/media/fnb/Light/Concu%20Hamper/DSC06786.jpg" }
            ]
          }
        ]
      },
      {
        title: "Tai Tai",
        labels: ["The Brief", "What We Did"],
        brief: "Tai Tai is bold, graphic, and unafraid of colour. The food needed to match that energy.",
        vision: "A punchy menu shoot with strong colour and high contrast, made for a brand that likes to be looked at.",
        alt: "Tai Tai menu photography",
        items: [
          { type: "photo", src: "assets/media/fnb/Light/Tai%20Tai/DSC01920.jpg" },
          { type: "photo", src: "assets/media/fnb/Light/Tai%20Tai/DSC01749.jpg" },
          { type: "photo", src: "assets/media/fnb/Light/Tai%20Tai/DSC01382.jpg" },
          { type: "photo", src: "assets/media/fnb/Light/Tai%20Tai/DSC01653.jpg" },
          { type: "photo", src: "assets/media/fnb/Light/Tai%20Tai/DSC01664-2.jpg" },
          { type: "photo", src: "assets/media/fnb/Light/Tai%20Tai/DSC01545.jpg" },
          { type: "photo", src: "assets/media/fnb/Light/Tai%20Tai/DSC02042.jpg" },
          { type: "photo", src: "assets/media/fnb/Light/Tai%20Tai/DSC01405.jpg" },
          { type: "photo", src: "assets/media/fnb/Light/Tai%20Tai/DSC01450.jpg" },
          { type: "photo", src: "assets/media/fnb/Light/Tai%20Tai/DSC01856.jpg" },
          { type: "photo", src: "assets/media/fnb/Light/Tai%20Tai/DSC01802.jpg" },
          { type: "photo", src: "assets/media/fnb/Light/Tai%20Tai/DSC01924.jpg" }
        ]
      }
    ]
  },

  /* =====================================================================
     INTERIORS & ARCHITECTURE, filmstrip and projects
     ===================================================================== */
  interiors: {
    filmstrip: [
      "assets/media/interiors/p5.jpg",
      "assets/media/interiors/r1.jpg",
      "assets/media/interiors/o1.jpg",
      "assets/media/interiors/p2.jpg",
      "assets/media/interiors/r4.jpg",
      "assets/media/interiors/s8.jpg",
      "assets/media/interiors/p7.jpg",
      "assets/media/interiors/o3.jpg",
      "assets/media/interiors/s2.jpg",
      "assets/media/interiors/r6.jpg",
      "assets/media/interiors/p9.jpg",
      "assets/media/interiors/s13.jpg",
      "assets/media/interiors/o5.jpg",
      "assets/media/interiors/p3.jpg",
      "assets/media/interiors/s11.jpg"
    ],
    /* One tab per project, in tab order: the first entry is the tab that opens. Stories added
       from 6 December 2026 carry an `added` date and go first, newest first. */
    collections: [
      {
        title: "Studio 512",
        labels: ["The Space", "What We Did"],
        brief: "Music studio &middot; Hyderabad &middot; 2025 &middot; Photography &amp; lighting",
        vision: "A full-service recording facility with five rooms: two live rooms, a control room, an isolation booth, and a rehearsal space. We lit the rooms in red to match Studio 512\u2019s own brand palette, so the frames carry the studio\u2019s own mood. The brief was to make the gear look as good as it sounds.",
        items: [
          { type: "photo", src: "assets/media/interiors/s5.jpg" },
          { type: "photo", src: "assets/media/interiors/s1.jpg" },
          { type: "photo", src: "assets/media/interiors/s2.jpg" },
          { type: "photo", src: "assets/media/interiors/s13.jpg" },
          { type: "photo", src: "assets/media/interiors/s8.jpg" },
          { type: "photo", src: "assets/media/interiors/s11.jpg" },
          { type: "photo", src: "assets/media/interiors/s9.jpg" },
          { type: "photo", src: "assets/media/interiors/s17.jpg" },
          { type: "photo", src: "assets/media/interiors/s3.jpg" },
          { type: "photo", src: "assets/media/interiors/s15.jpg" },
          { type: "photo", src: "assets/media/interiors/s10.jpg" },
          { type: "photo", src: "assets/media/interiors/s6.jpg" },
          { type: "photo", src: "assets/media/interiors/s12.jpg" },
          { type: "photo", src: "assets/media/interiors/s7.jpg" },
          { type: "photo", src: "assets/media/interiors/s4.jpg" },
          { type: "photo", src: "assets/media/interiors/s16.jpg" },
          { type: "photo", src: "assets/media/interiors/s18.jpg" },
          { type: "photo", src: "assets/media/interiors/s14.jpg" }
        ]
      },
      {
        title: "R\u00fc Craft Bar",
        labels: ["The Space", "What We Did"],
        brief: "Restaurant &amp; bar &middot; Hyderabad &middot; 2025 &middot; Photography",
        vision: "A warm, layered restaurant space built around handwoven lanterns, raw plaster walls, and a boulder that was simply left where it stood. We shot it as the light shifted through the evening, so the room reads both as a crafted space and for the warm, layered mood it settles into after dark.",
        items: [
          { type: "photo", src: "assets/media/interiors/r4.jpg" },
          { type: "photo", src: "assets/media/interiors/r2.jpg" },
          { type: "photo", src: "assets/media/interiors/r1.jpg" },
          { type: "photo", src: "assets/media/interiors/r6.jpg" },
          { type: "photo", src: "assets/media/interiors/r5.jpg" },
          { type: "photo", src: "assets/media/interiors/r3.jpg" },
          { type: "photo", src: "assets/media/interiors/r7.jpg" }
        ]
      },
      {
        title: "IRA Moonglade",
        labels: ["The Space", "What We Did"],
        brief: "Show flat &middot; Hyderabad &middot; 2025 &middot; Lead photography",
        vision: "A three-bedroom show flat completed for the developer\u2019s sales launch. Shot across a single day, the brief was to capture the space as it would feel to a buyer walking in: lived-in, warm, and full of natural light.",
        items: [
          { type: "photo", src: "assets/media/interiors/p5.jpg" },
          { type: "photo", src: "assets/media/interiors/p1.jpg" },
          { type: "photo", src: "assets/media/interiors/p2.jpg" },
          { type: "photo", src: "assets/media/interiors/p3.jpg" },
          { type: "photo", src: "assets/media/interiors/p4.jpg" },
          { type: "photo", src: "assets/media/interiors/p6.jpg" },
          { type: "photo", src: "assets/media/interiors/p7.jpg" },
          { type: "photo", src: "assets/media/interiors/p8.jpg" },
          { type: "photo", src: "assets/media/interiors/p9.jpg" },
          { type: "photo", src: "assets/media/interiors/p10.jpg" }
        ]
      },
      {
        title: "Lunar Cafe",
        labels: ["The Space", "What We Did"],
        brief: "Caf\u00e9 &middot; Hyderabad &middot; 2025 &middot; Photography",
        vision: "An open-air dining garden built around a crescent moon sculpture and a hand-laid pebble mosaic. Shot twice, once in full afternoon light and again as the moon arch lit up at dusk. The space reads completely differently in each light.",
        items: [
          { type: "photo", src: "assets/media/interiors/o1.jpg" },
          { type: "photo", src: "assets/media/interiors/o2.jpg" },
          { type: "photo", src: "assets/media/interiors/o3.jpg" },
          { type: "photo", src: "assets/media/interiors/o4.jpg" },
          { type: "photo", src: "assets/media/interiors/o5.jpg" }
        ]
      }
    ]
  },

  /* =====================================================================
     EVENTS, filmstrip and collections
     ===================================================================== */
  events: {
    filmstrip: [
      "assets/media/events/Photos/The%20Local%20Train/DSC_4440.jpg",
      "assets/media/events/Photos/Festival%20of%20Play/DSC00744.JPG",
      "assets/media/events/Photos/Benny%20Dayal/DSC_6183.jpg",
      "assets/media/events/Photos/Festival%20of%20Play/DSC00510.JPG",
      "assets/media/events/Photos/Lagori/DSC_5978.jpg",
      "assets/media/events/Photos/Festival%20of%20Play/DSC00922.JPG",
      "assets/media/events/Photos/Sunburn/DSC_0304.jpg",
      "assets/media/events/Photos/Festival%20of%20Play/DSC00342.JPG",
      "assets/media/events/Photos/PVNS%20Rohit/DSC09141.jpg",
      "assets/media/events/Photos/Festival%20of%20Play/DSC00228.JPG"
    ],
    collections: [
      {
        title: "Pujo on the Barge",
        added: "2026-12-06",
        note: "",
        brief: "The Barge Company hosts Pujo on the Barge, a Durga Puja celebrated on a barge on the Hooghly in Calcutta. We collaborated with them to document the evening as it unfolded, from the pandal and the dining deck at dusk to the dhak, the dances and the dhunuchi after dark.",
        vision: "We shot it in a documentary style, staying with the essence of the evening as much as the people in it: the idol under its canopy, the bridge across the river, the smoke and the light. Every frame was also made to work as marketing content The Barge Company can use.",
        items: [
          { type: "photo", src: "assets/media/events/Photos/Pujo%20on%20the%20Barge/DSC06415.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Pujo%20on%20the%20Barge/DSC06370.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Pujo%20on%20the%20Barge/DSC06505.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Pujo%20on%20the%20Barge/DSC06452.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Pujo%20on%20the%20Barge/DSC06406.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Pujo%20on%20the%20Barge/DSC06405.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Pujo%20on%20the%20Barge/DSC06357.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Pujo%20on%20the%20Barge/DSC06523.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Pujo%20on%20the%20Barge/DSC06363.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Pujo%20on%20the%20Barge/DSC06436.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Pujo%20on%20the%20Barge/DSC06354.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Pujo%20on%20the%20Barge/DSC06497.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Pujo%20on%20the%20Barge/DSC06411.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Pujo%20on%20the%20Barge/DSC06460.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Pujo%20on%20the%20Barge/DSC06382.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Pujo%20on%20the%20Barge/DSC06361.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Pujo%20on%20the%20Barge/DSC06502.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Pujo%20on%20the%20Barge/DSC06439.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Pujo%20on%20the%20Barge/DSC06417.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Pujo%20on%20the%20Barge/DSC06492.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Pujo%20on%20the%20Barge/DSC06367.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Pujo%20on%20the%20Barge/DSC06450.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Pujo%20on%20the%20Barge/DSC06401.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Pujo%20on%20the%20Barge/DSC06511.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Pujo%20on%20the%20Barge/DSC06454.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Pujo%20on%20the%20Barge/DSC06356.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Pujo%20on%20the%20Barge/DSC06419.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Pujo%20on%20the%20Barge/DSC06467.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Pujo%20on%20the%20Barge/DSC06524.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Pujo%20on%20the%20Barge/DSC06430.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Pujo%20on%20the%20Barge/DSC06487.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Pujo%20on%20the%20Barge/DSC06472.jpg" }
        ]
      },
      {
        title: "PVNS Rohit",
        brief: "PVNS Rohit was playing an evening set at Odeum with his band, planned as an intimate, seated show built around his voice. He wanted vlog-style videos from the night, with a set of photos alongside.",
        vision: "We stayed close to Rohit and the band through sound check to capture their candid moments and the raw energy in between. Later that night we switched to recording full performances of his singles, with more frames of the band in action.",
        items: [
          { type: "video", src: "assets/media/events/Videos/PVNS%20Rohit/PVNS%20Rohit.mp4", poster: "assets/media/events/Videos/PVNS%20Rohit/PVNS%20Rohit.jpg", alt: "PVNS Rohit live, the film" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC09105.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC09242.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC09284.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC09130.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC09064.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC09290.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC09245.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC09295.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC09257.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC09206.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC08950.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC09236.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC09151.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC08906.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC08946.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC09213.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC09279.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC09035.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC09102.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC08993.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC09298.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC09170.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC09221.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC09169.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC09281.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC09216.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC09141.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC09212.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC09091.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC09227.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC09052.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC08983.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC09076.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC09286.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC08953.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC09233.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC09062.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC09187.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC09241.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC09230.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC09272.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC09285.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC09246.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC09201.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC09266.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC09292.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC08973.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC09130-2.jpg" },
          { type: "photo", src: "assets/media/events/Photos/PVNS%20Rohit/DSC09224.jpg" }
        ]
      },
      {
        title: "Festival of Play",
        note: "",
        brief: "Two days of one marketplace, with everything happening at once. Every brand at the stalls, the expert sessions recorded in full, and each event across both days: the performances, the branding and decor, and children at play with their parents. Star Papaya\u2019s products and stalls, and the play space itself, all needed their own frames.",
        vision: "We assigned a dedicated photo and video person to every event, so nothing overlapped and nothing was missed. A shared shot list mapped every piece of footage the content needed, and every member of the team carried a copy, keeping the whole floor in step across both days.",
        items: [
          { type: "photo", src: "assets/media/events/Photos/Festival%20of%20Play/DSC00228.JPG" },
          { type: "photo", src: "assets/media/events/Photos/Festival%20of%20Play/DSC00733.JPG" },
          { type: "photo", src: "assets/media/events/Photos/Festival%20of%20Play/DSC00332.JPG" },
          { type: "photo", src: "assets/media/events/Photos/Festival%20of%20Play/DSC00922.JPG" },
          { type: "photo", src: "assets/media/events/Photos/Festival%20of%20Play/DSC00342.JPG" },
          { type: "photo", src: "assets/media/events/Photos/Festival%20of%20Play/DSC01166.JPG" },
          { type: "photo", src: "assets/media/events/Photos/Festival%20of%20Play/DSC00510.JPG" },
          { type: "photo", src: "assets/media/events/Photos/Festival%20of%20Play/DSC00744.JPG" }
        ]
      },
      {
        title: "You Can Sit With Us",
        reels: true,
        brief: "A full record of the night as it was built: the setups and the games, the dishes and cocktails made for each seating, the brand and drinks sponsors, and the chefs at work in prep before the doors opened.",
        vision: "We also caught the candid side of the night: guests enjoying the room, the kitchen in motion, plating and cocktail-making, service, and the games and reactions as they landed. Photo and film both, so there was more than enough for socials and to sell the next edition.",
        items: [
          { type: "video", src: "assets/media/events/Videos/You%20Can%20Sit%20With%20Us/A%20tiffin%20center%20transformed%20into%20something%20otherworldly.%20A%20glimpse%20into%20the%20world%20we%20reimagined%2C.mp4", poster: "assets/media/events/Videos/You%20Can%20Sit%20With%20Us/A%20tiffin%20center%20transformed%20into%20something%20otherworldly.%20A%20glimpse%20into%20the%20world%20we%20reimagined%2C.jpg" },
          { type: "video", src: "assets/media/events/Videos/You%20Can%20Sit%20With%20Us/You%20Can%20Sit%20With%20Us%20dinner%20experiences%20are%20anything%20but%20conventional.%20We%20transform%20the%20ordinary%20.mp4", poster: "assets/media/events/Videos/You%20Can%20Sit%20With%20Us/You%20Can%20Sit%20With%20Us%20dinner%20experiences%20are%20anything%20but%20conventional.%20We%20transform%20the%20ordinary%20.jpg" },
          { type: "video", src: "assets/media/events/Videos/You%20Can%20Sit%20With%20Us/%F0%9F%8F%AEFor%20one%20night%2C%20a%20South%20Indian%20tiffin%20center%20vanished%20and%20in%20its%20place%2C%20a%20Japanese%20yatai%20appear.mp4", poster: "assets/media/events/Videos/You%20Can%20Sit%20With%20Us/%F0%9F%8F%AEFor%20one%20night%2C%20a%20South%20Indian%20tiffin%20center%20vanished%20and%20in%20its%20place%2C%20a%20Japanese%20yatai%20appear.jpg" },
          { type: "video", src: "assets/media/events/Videos/You%20Can%20Sit%20With%20Us/%F0%9F%92%9B%20The%20air%20was%20alive%20with%20a%20symphony%20of%20flavors%2C%20each%20note%20harmonizing%20with%20the%20hum%20of%20hands%20at%20.mp4", poster: "assets/media/events/Videos/You%20Can%20Sit%20With%20Us/%F0%9F%92%9B%20The%20air%20was%20alive%20with%20a%20symphony%20of%20flavors%2C%20each%20note%20harmonizing%20with%20the%20hum%20of%20hands%20at%20.jpg" }
        ]
      },
      {
        title: "Benny Dayal",
        brief: "Benny Dayal was headlining a festival show, and the brief was editorial-style concert coverage of him in both stills and video.",
        vision: "We used the stage lights and his energy to catch the fun of the show. Alongside Benny, we shot every member of the band and the crowd in front of them, so the coverage shows the whole experience.",
        items: [
          { type: "photo", src: "assets/media/events/Photos/Benny%20Dayal/DSC_6183.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Benny%20Dayal/DSC_6273.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Benny%20Dayal/DSC_6251.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Benny%20Dayal/DSC_6196.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Benny%20Dayal/DSC_6271.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Benny%20Dayal/DSC_6253.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Benny%20Dayal/DSC_6219.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Benny%20Dayal/DSC_6114.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Benny%20Dayal/DSC_6229.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Benny%20Dayal/DSC_6207.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Benny%20Dayal/DSC_6269.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Benny%20Dayal/DSC_6281.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Benny%20Dayal/DSC_6088.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Benny%20Dayal/DSC_6264.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Benny%20Dayal/DSC_6103.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Benny%20Dayal/DSC_6230.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Benny%20Dayal/DSC_6268.jpg" }
        ]
      },
      {
        title: "The Local Train",
        brief: "The Local Train played to a packed crowd who knew every word. We had to get the smoke, colour and noise of the night into the frames, and still give each band member their own shot.",
        vision: "We moved from the sides of the stage to the pit and out into the crowd to take in the full energy of the concert, and used every light that coloured the smoke to give each band member frames of their own.",
        items: [
          { type: "photo", src: "assets/media/events/Photos/The%20Local%20Train/DSC_4440.jpg" },
          { type: "photo", src: "assets/media/events/Photos/The%20Local%20Train/DSC_4497.jpg" },
          { type: "photo", src: "assets/media/events/Photos/The%20Local%20Train/DSC_0044.jpg" },
          { type: "photo", src: "assets/media/events/Photos/The%20Local%20Train/DSC_0137.jpg" },
          { type: "photo", src: "assets/media/events/Photos/The%20Local%20Train/DSC_0079.jpg" },
          { type: "photo", src: "assets/media/events/Photos/The%20Local%20Train/DSC_0131.jpg" },
          { type: "photo", src: "assets/media/events/Photos/The%20Local%20Train/DSC_4448.jpg" },
          { type: "photo", src: "assets/media/events/Photos/The%20Local%20Train/DSC_4475.jpg" },
          { type: "photo", src: "assets/media/events/Photos/The%20Local%20Train/DSC_0103.jpg" },
          { type: "photo", src: "assets/media/events/Photos/The%20Local%20Train/DSC_4485.jpg" },
          { type: "photo", src: "assets/media/events/Photos/The%20Local%20Train/DSC_0173.jpg" },
          { type: "photo", src: "assets/media/events/Photos/The%20Local%20Train/DSC_0115.jpg" },
          { type: "photo", src: "assets/media/events/Photos/The%20Local%20Train/DSC_0097.jpg" },
          { type: "photo", src: "assets/media/events/Photos/The%20Local%20Train/DSC_0124.jpg" },
          { type: "photo", src: "assets/media/events/Photos/The%20Local%20Train/DSC_0127.jpg" },
          { type: "photo", src: "assets/media/events/Photos/The%20Local%20Train/DSC_0055.jpg" },
          { type: "photo", src: "assets/media/events/Photos/The%20Local%20Train/DSC_0119.jpg" }
        ]
      },
      {
        title: "Sunburn",
        brief: "Two artists shared one Sunburn set. We had to capture the energy they built together while keeping the focus on each performance, the mixes and the moves that kept the crowd going.",
        vision: "We went into the crowd and shot from the very back to show the scale of the set, then stayed close to the decks for frames of each artist on their own.",
        items: [
          { type: "photo", src: "assets/media/events/Photos/Sunburn/DSC_0304.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Sunburn/DSC_0175.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Sunburn/DSC_2403.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Sunburn/DSC_2367.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Sunburn/DSC_2356.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Sunburn/WhatsApp%20Image%202026-09-13%20at%2019.40.17.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Sunburn/DSC_0152.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Sunburn/DSC_0043%20(2).jpg" },
          { type: "photo", src: "assets/media/events/Photos/Sunburn/DSC_0205.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Sunburn/DSC_0069.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Sunburn/DSC_2423.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Sunburn/DSC_2365.jpg" }
        ]
      },
      {
        title: "Lagori",
        brief: "Lagori played with six members on stage. The brief was simple: give each of them their own focus, and catch the band's back-and-forth with the crowd.",
        vision: "Every band member got their own moment, each frame carefully composed to show how they felt the music.",
        items: [
          { type: "photo", src: "assets/media/events/Photos/Lagori/DSC_5978.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Lagori/DSC_6067.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Lagori/DSC_5962.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Lagori/DSC_5882.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Lagori/IMG_0975.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Lagori/DSC_5934.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Lagori/DSC_5860.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Lagori/DSC_5929.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Lagori/DSC_6053.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Lagori/DSC_5982.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Lagori/DSC_6037.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Lagori/DSC_6047.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Lagori/DSC_5946.jpg" },
          { type: "photo", src: "assets/media/events/Photos/Lagori/DSC_6055.jpg" }
        ]
      }
    ]
  },

  /* =====================================================================
     LIFESTYLE, filmstrip and collections
     ===================================================================== */
  lifestyle: {
    filmstrip: [
      "assets/media/lifestyle/Photos/Arti%20Sonthalia/DSC02835.jpg",
      "assets/media/lifestyle/Photos/Arti%20Sonthalia/DSC02801.jpg",
      "assets/media/lifestyle/Photos/Arti%20Sonthalia/DSC02820.jpg",
      "assets/media/lifestyle/Photos/Arti%20Sonthalia/DSC02788.jpg",
      "assets/media/lifestyle/Photos/Arti%20Sonthalia/DSC02840.jpg",
      "assets/media/lifestyle/Photos/Arti%20Sonthalia/DSC02765.jpg",
      "assets/media/lifestyle/Photos/Arti%20Sonthalia/DSC02795.jpg",
      "assets/media/lifestyle/Photos/Arti%20Sonthalia/DSC02823.jpg"
    ],
    collections: [
      {
        title: "Arti Sonthalia",
        brief: "Arti wanted her time with the students captured as it happened, and a steady stream of content for her personal Instagram, the kind of frames she could post to show parents and children why a reading habit matters early.",
        vision: "We followed her across school visits and award ceremonies, then went closer and quieter, documenting her writing process, her favourite books, and the inspirations and motivations that keep her at the page.",
        videos: [
          { src: "assets/media/lifestyle/Videos/Arti%20Sonthalia/Arti%20Reel%201%20final.mp4", poster: "assets/media/lifestyle/Videos/Arti%20Sonthalia/Arti%20Reel%201%20final.jpg", alt: "Arti Sonthalia reel" },
          { src: "assets/media/lifestyle/Videos/Arti%20Sonthalia/Discoveri%20Oaks%201.mp4", poster: "assets/media/lifestyle/Videos/Arti%20Sonthalia/Discoveri%20Oaks%201.jpg", alt: "Discoveri Oaks session" },
          { src: "assets/media/lifestyle/Videos/Arti%20Sonthalia/Discoveri%20Oaks%202.mp4", poster: "assets/media/lifestyle/Videos/Arti%20Sonthalia/Discoveri%20Oaks%202.jpg", alt: "Discoveri Oaks session" }
        ],
        items: [
          { type: "photo", src: "assets/media/lifestyle/Photos/Arti%20Sonthalia/DSC02765.jpg" },
          { type: "photo", src: "assets/media/lifestyle/Photos/Arti%20Sonthalia/DSC02772.jpg" },
          { type: "photo", src: "assets/media/lifestyle/Photos/Arti%20Sonthalia/DSC02781.jpg" },
          { type: "photo", src: "assets/media/lifestyle/Photos/Arti%20Sonthalia/DSC02785.jpg" },
          { type: "photo", src: "assets/media/lifestyle/Photos/Arti%20Sonthalia/DSC02795.jpg" },
          { type: "photo", src: "assets/media/lifestyle/Photos/Arti%20Sonthalia/DSC02804.jpg" },
          { type: "photo", src: "assets/media/lifestyle/Photos/Arti%20Sonthalia/DSC02797.jpg" },
          { type: "photo", src: "assets/media/lifestyle/Photos/Arti%20Sonthalia/DSC02820.jpg" },
          { type: "photo", src: "assets/media/lifestyle/Photos/Arti%20Sonthalia/DSC02823.jpg" },
          { type: "photo", src: "assets/media/lifestyle/Photos/Arti%20Sonthalia/DSC02776.jpg" },
          { type: "photo", src: "assets/media/lifestyle/Photos/Arti%20Sonthalia/DSC02840.jpg" },
          { type: "photo", src: "assets/media/lifestyle/Photos/Arti%20Sonthalia/DSC02835.jpg" },
          { type: "photo", src: "assets/media/lifestyle/Photos/Arti%20Sonthalia/DSC02801.jpg" },
          { type: "photo", src: "assets/media/lifestyle/Photos/Arti%20Sonthalia/DSC02788.jpg" }
        ]
      },
      {
        title: "Koh Foods",
        reels: true,
        brief: "Koh wanted to make moringa feel approachable. The reels had to explain what makes it special and how easy it is to use, in simple language and without the wellness hype.",
        vision: "We shot among the trees and on the factory floor, let Koh's team explain their processes, and edited it all into quick vertical reels with clear text on screen.",
        items: [
          { type: "video", src: "assets/media/lifestyle/Videos/Koh%20Foods/Moringa%20reel%201.mp4", poster: "assets/media/lifestyle/Videos/Koh%20Foods/Moringa%20reel%201.jpg" },
          { type: "video", src: "assets/media/lifestyle/Videos/Koh%20Foods/Koh%20Reel%202.mp4", poster: "assets/media/lifestyle/Videos/Koh%20Foods/Koh%20Reel%202.jpg" },
          { type: "video", src: "assets/media/lifestyle/Videos/Koh%20Foods/Koh%20Reel%203.mp4", poster: "assets/media/lifestyle/Videos/Koh%20Foods/Koh%20Reel%203.jpg" },
          { type: "video", src: "assets/media/lifestyle/Videos/Koh%20Foods/KOH%20Reel%204.mp4", poster: "assets/media/lifestyle/Videos/Koh%20Foods/KOH%20Reel%204.jpg" },
          { type: "video", src: "assets/media/lifestyle/Videos/Koh%20Foods/Koh%20reel%206.mp4", poster: "assets/media/lifestyle/Videos/Koh%20Foods/Koh%20reel%206.jpg" },
          { type: "video", src: "assets/media/lifestyle/Videos/Koh%20Foods/Koh%20Reel%207.mp4", poster: "assets/media/lifestyle/Videos/Koh%20Foods/Koh%20Reel%207.jpg" }
        ]
      }
    ]
  },

  /* =====================================================================
     HOSPITALITY, filmstrip and collections
     ===================================================================== */
  hospitality: {
    filmstrip: [
      "assets/media/hospitality/Photos/Maya%20Farm%20Stay/DSC09912.jpg",
      "assets/media/hospitality/Photos/The%20Ivara/DSC07092.jpg",
      "assets/media/hospitality/Photos/The%20Ivara/DSC06921.jpg",
      "assets/media/hospitality/Photos/Maya%20Farm%20Stay/DSC09793.jpg",
      "assets/media/hospitality/Photos/The%20Ivara/DSC07108.jpg",
      "assets/media/hospitality/Photos/The%20Ivara/DSC07104.jpg",
      "assets/media/hospitality/Photos/Maya%20Farm%20Stay/DSC00132.jpg",
      "assets/media/hospitality/Photos/The%20Ivara/DSC07051.jpg",
      "assets/media/hospitality/Photos/The%20Ivara/DSC07068.jpg",
      "assets/media/hospitality/Photos/Maya%20Farm%20Stay/DSC09957.jpg",
      "assets/media/hospitality/Photos/The%20Ivara/DSC06916.jpg",
      "assets/media/hospitality/Photos/The%20Ivara/DSC07025.jpg"
    ],
    collections: [
      {
        title: "Maya Farm Stay",
        added: "2026-12-24",
        alt: "Maya Farm Stay and Tipeshwar safari photography",
        brief: "Maya Farm Stay sits beside Tipeshwar Wildlife Sanctuary in Maharashtra, and a day there starts with a safari. We wanted the pictures to show the whole trip, from the forest at first light to the farm you come back to after dark.",
        vision: "The gallery follows a guest's day. The sun comes up through bare branches, a jeep waits behind wild dogs on the track, and by noon you are back in a cool room with a tiger on the wall. After dark the garden lights come on under the trees.",
        items: [
          { type: "photo", src: "assets/media/hospitality/Photos/Maya%20Farm%20Stay/DSC09912.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/Maya%20Farm%20Stay/DSC00132.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/Maya%20Farm%20Stay/DSC00214.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/Maya%20Farm%20Stay/DSC00195.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/Maya%20Farm%20Stay/DSC00225.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/Maya%20Farm%20Stay/DSC00142.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/Maya%20Farm%20Stay/DSC00212.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/Maya%20Farm%20Stay/DSC00165.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/Maya%20Farm%20Stay/DSC09957.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/Maya%20Farm%20Stay/DSC00130.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/Maya%20Farm%20Stay/DSC00145.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/Maya%20Farm%20Stay/DSC09856.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/Maya%20Farm%20Stay/DSC00210.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/Maya%20Farm%20Stay/DSC00159.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/Maya%20Farm%20Stay/DSC09793.jpg" }
        ]
      },
      {
        title: "The Ivara",
        brief: "The Ivara is a retreat in Barajaguli, 50 minutes from Calcutta, that began as the family's bagan bari and grew into three cottages and eight rooms. We went during Pujo as a brand collaboration. The brief we set ourselves was to show a city fresh from the loudest week of its year what a quiet weekend there feels like.",
        vision: "We photographed the estate as a guest moves through it, from the reception and the shaded paths to the cottages on the pond and the rooms with their lamps lit. Then we filmed Aavrit's Bengali thali and the Chhau dancers who came for the Pujo night. The reels talk the way Calcutta talks, in Bengali words and postcards home.",
        videos: [
          { src: "assets/media/hospitality/Videos/The%20Ivara/Pujo%20Was%20Loud.mp4", poster: "assets/media/hospitality/Videos/The%20Ivara/Pujo%20Was%20Loud.jpg", alt: "Pujo Was Loud, a reel for The Ivara" },
          { src: "assets/media/hospitality/Videos/The%20Ivara/How%20To%20Eat%20A%20Bengali%20Lunch.mp4", poster: "assets/media/hospitality/Videos/The%20Ivara/How%20To%20Eat%20A%20Bengali%20Lunch.jpg", alt: "How To Eat A Bengali Lunch, a reel for The Ivara" },
          { src: "assets/media/hospitality/Videos/The%20Ivara/Which%20Ivara%20Are%20You.mp4", poster: "assets/media/hospitality/Videos/The%20Ivara/Which%20Ivara%20Are%20You.jpg", alt: "Which Ivara Are You, a reel for The Ivara" },
          { src: "assets/media/hospitality/Videos/The%20Ivara/Pick%20A%20Chair.mp4", poster: "assets/media/hospitality/Videos/The%20Ivara/Pick%20A%20Chair.jpg", alt: "Pick A Chair, a reel for The Ivara" },
          { src: "assets/media/hospitality/Videos/The%20Ivara/A%20Dictionary%20Of%20Pause.mp4", poster: "assets/media/hospitality/Videos/The%20Ivara/A%20Dictionary%20Of%20Pause.jpg", alt: "A Dictionary Of Pause, a reel for The Ivara" },
          { src: "assets/media/hospitality/Videos/The%20Ivara/Chhau%20Night.mp4", poster: "assets/media/hospitality/Videos/The%20Ivara/Chhau%20Night.jpg", alt: "Chhau Night, a reel for The Ivara" },
          { src: "assets/media/hospitality/Videos/The%20Ivara/Aashchhe%20Bochhor.mp4", poster: "assets/media/hospitality/Videos/The%20Ivara/Aashchhe%20Bochhor.jpg", alt: "Aashchhe Bochhor, a reel for The Ivara" },
          { src: "assets/media/hospitality/Videos/The%20Ivara/A%20Day%20At%20The%20Ivara.mp4", poster: "assets/media/hospitality/Videos/The%20Ivara/A%20Day%20At%20The%20Ivara.jpg", alt: "A Day At The Ivara, a reel for The Ivara" },
          { src: "assets/media/hospitality/Videos/The%20Ivara/Postcards%20From%20Barajaguli.mp4", poster: "assets/media/hospitality/Videos/The%20Ivara/Postcards%20From%20Barajaguli.jpg", alt: "Postcards From Barajaguli, a reel for The Ivara" }
        ],
        items: [
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07092.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC06921.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07108.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07104.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07051.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07068.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC06916.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07025.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07052.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC06849.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07113.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC06935.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC06927.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC06910.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07029.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC06855.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC06938.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07038.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07095.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07040.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07035.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07054.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07048.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07042.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC06893.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07022.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07044.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC06872.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07072.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07033.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC06901.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07102.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC06920.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07117.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC06936.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC06932-2.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07032.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC06903.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC06946.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC06941.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07121.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07135.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07096.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC06905.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC06973.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07063.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07137.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07026.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07059.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07037.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07046.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07049.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07045.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07101.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07097.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07083.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC06887-2.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07078.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07057.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07103-2.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07062.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07028.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07088.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07047.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC06949.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07090.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC06929.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07024.jpg" },
          { type: "photo", src: "assets/media/hospitality/Photos/The%20Ivara/DSC07031.jpg" }
        ]
      }
    ]
  },
  /* =====================================================================
     PRODUCTS, filmstrip and collections
     ===================================================================== */
  products: {
    filmstrip: [
      "assets/media/products/Photos/Bhima%20Jewels/DSC01209.jpg",
      "assets/media/products/Photos/Numour/DSC05017.jpg",
      "assets/media/products/Photos/Bhima%20Jewels/DSC01038.jpg",
      "assets/media/products/Photos/Numour/DSC00340.jpg",
      "assets/media/products/Photos/Bhima%20Jewels/DSC01204.jpg",
      "assets/media/products/Photos/Numour/DSC00137.jpg",
      "assets/media/products/Photos/Bhima%20Jewels/DSC01205.jpg",
      "assets/media/products/Photos/Numour/DSC05488.jpg",
      "assets/media/products/Photos/Bhima%20Jewels/DSC01034.jpg",
      "assets/media/products/Photos/Numour/DSC00153.jpg",
      "assets/media/products/Photos/Bhima%20Jewels/DSC01200.jpg",
      "assets/media/products/Photos/Numour/DSC05057.jpg",
      "assets/media/products/Photos/Numour/DSC09979.jpg",
      "assets/media/products/Photos/Numour/DSC00090.jpg",
      "assets/media/products/Photos/Numour/DSC05039.jpg",
      "assets/media/products/Photos/Numour/DSC05089.jpg",
      "assets/media/products/Photos/Numour/DSC00110.jpg"
    ],
    collections: [
      {
        title: "Bhima Jewels",
        added: "2026-12-23",
        alt: "Bhima Jewels campaign photography",
        brief: "Bhima Jewels wanted campaign pictures that feel like the occasions their jewellery is worn to. We shot it worn outdoors in the afternoon light, then built a candlelit set for the evening.",
        vision: "In daylight we kept the frame close to each piece and the person wearing it, with silk saris and jasmine around the gold. After dark the candles and a silk runner set a warm, low light, and each necklace got its own bust so the detail in the stones and beads could carry the frame.",
        items: [
          { type: "photo", src: "assets/media/products/Photos/Bhima%20Jewels/DSC01209.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Bhima%20Jewels/DSC01038.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Bhima%20Jewels/DSC01204.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Bhima%20Jewels/DSC01205.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Bhima%20Jewels/DSC01195.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Bhima%20Jewels/DSC01186.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Bhima%20Jewels/DSC01030.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Bhima%20Jewels/DSC01055.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Bhima%20Jewels/DSC01200.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Bhima%20Jewels/DSC01021.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Bhima%20Jewels/DSC01008.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Bhima%20Jewels/DSC01026.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Bhima%20Jewels/DSC01207.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Bhima%20Jewels/DSC01182.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Bhima%20Jewels/DSC01019.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Bhima%20Jewels/DSC01048.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Bhima%20Jewels/DSC01034.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Bhima%20Jewels/DSC01012.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Bhima%20Jewels/DSC01052.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Bhima%20Jewels/DSC01024.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Bhima%20Jewels/DSC01187.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Bhima%20Jewels/DSC01044.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Bhima%20Jewels/DSC01180.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Bhima%20Jewels/DSC01202.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Bhima%20Jewels/DSC01033.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Bhima%20Jewels/DSC01011.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Bhima%20Jewels/DSC01184.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Bhima%20Jewels/DSC01037.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Bhima%20Jewels/DSC01185.jpg" }
        ]
      },
      {
        title: "Numour",
        brief: "We ordered a few products from Numour to try their skincare range: the Collagen Bombshell with its red LED sonic massager, Damn Dewy, the Collagen Barrier and Dewy Mist &amp; Go sunscreens, and the Lit Happens serum. With a free day at home, we wanted to shoot them our way.",
        vision: "We worked with props that were already at home or easy to find, like plants, rice, water and chart paper, and got creative with them. Everything was shot in natural light, and we made the most of golden hour.",
        items: [
          { type: "photo", src: "assets/media/products/Photos/Numour/DSC05017.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Numour/DSC00340.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Numour/DSC00137.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Numour/DSC05089.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Numour/DSC05039.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Numour/DSC00110.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Numour/DSC00090.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Numour/DSC00153.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Numour/DSC09979.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Numour/DSC05057.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Numour/DSC05198.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Numour/DSC05065.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Numour/DSC05036.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Numour/DSC00263.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Numour/DSC00095.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Numour/DSC00131.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Numour/DSC00003.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Numour/DSC05046.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Numour/DSC00029.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Numour/DSC00223.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Numour/DSC09967.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Numour/DSC00087.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Numour/DSC00066.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Numour/DSC05142.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Numour/DSC05064.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Numour/DSC00011.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Numour/DSC09996.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Numour/DSC00353.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Numour/DSC00016.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Numour/DSC00052.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Numour/DSC05030.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Numour/DSC05488.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Numour/DSC00124.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Numour/DSC00166.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Numour/DSC09975.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Numour/DSC05494.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Numour/DSC00038.jpg" },
          { type: "photo", src: "assets/media/products/Photos/Numour/DSC04999.jpg" }
        ]
      }
    ]
  }
};
