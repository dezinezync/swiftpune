// Special events — the days outside the regular programmes, newest
// first: the WWDC watch party every June, the conferences the
// community travels to together, and the odd hands-on workshop.
//
// TO ADD ONE: drop its photos in assets/Events/<folder>/ as 01/02/03 (see
// README for the -1024 / -640 variants), then add an entry to the TOP of
// `events`. The first entry is featured on /special-events; the rest
// become expanded rows in the log. The homepage card follows.
import { photos } from "../_lib/photos.js";
import site from "./site.js";

const ADC26 = photos("assets/Events/SwiftOnServerADC2026", "jpg");
const SB26 = photos("assets/Events/SwiftBharat2026", "jpg");
const WWDC26 = photos("assets/Events/watchparty/wwdc26", "jpg");

// Keeps the "Swift Bharat 2026" backdrop in frame when the photo is
// cropped wide (page hero, homepage card).
const SB26_COVER = { focus: "50% 28%" };

// Keeps the whole group in frame when the photo is cropped wide.
const ADC26_COVER = { focus: "50% 62%" };

const NIKHIL ='<a href="https://www.linkedin.com/in/dezinezync/" target="_blank" rel="noopener">Nikhil Nigade</a>';
const RATNESH = '<a href="https://www.linkedin.com/in/ratnesh-jain-7a2270146/" target="_blank" rel="noopener">Ratnesh Jain</a>';

export default {
  latestLabel: "latest special",
  logLabel: "special_events.log",

  card: {
    tag: "Special events",
    tagClass: "special",
    media: "orange",
    title: "The days we go bigger.",
    desc: "The WWDC keynote on a big screen every June, a crowd from Pune at the bigger Swift gatherings, and hands-on workshops like Swift on Server in Bengaluru.",
    unit: ["event", "events"],
    cta: "Every special event",
    image: SB26(1, "The SwiftPune group in front of the Swift Bharat 2026 backdrop in Mumbai", SB26_COVER),
  },

  events: [
    {
      key: "ADC26",
      tag: "Swift on Server workshop",
      name: "Swift on Server workshop, Apple Developer Centre, Bengaluru",
      date: "2026-12-12",
      title: 'Swift on Server, <span class="ink">hands-on</span>.',
      lead: `Nikhil Nigade and Ratnesh Jain ran a hands-on Swift on
        Server workshop at the Apple Developer Centre in Bengaluru. The
        room built along on laptops, from how a Swift package is laid
        out to reading and writing a database with Fluent.`,
      facts: [
        ["Where", "Apple Developer Centre, Bengaluru"],
        ["When", "Saturday, December 12, 2026"],
        ["Workshop", `“Swift on Server” — ${NIKHIL} &amp; ${RATNESH}`],
      ],
      note: { href: site.whatsapp, label: "Hear about the next one on WhatsApp" },
      photos: {
        label: "Swift on Server workshop photos",
        items: [
          ADC26(1, "The Swift on Server workshop group at the Apple Developer Centre in Bengaluru", ADC26_COVER),
          ADC26(2, "A speaker walks through Fluent's create, read and delete calls on the big screen"),
          ADC26(3, "A speaker at the lectern explains how a Swift package is laid out"),
        ],
      },
    },

    {
      key: "SB26",
      tag: "Swift Bharat 2026",
      name: "Swift Bharat 2026, Mumbai",
      date: "2026-11-19",
      title: 'Pune, out in force at <span class="ink">Swift Bharat</span>.',
      lead: `Swift Bharat 2026 ran for two days in Mumbai, and a big group
        from the Pune community made the trip. Nikhil Nigade from the core
        team and Ratnesh Jain gave a talk on Swift on Server together, and
        Nikhil was a guest on the Launched podcast.`,
      facts: [
        ["Where", "Swift Bharat 2026, Mumbai"],
        ["When", "Thursday &amp; Friday, November 19–20, 2026"],
        ["Talk", `“Swift on Server” — ${NIKHIL} &amp; ${RATNESH}`],
        ["Podcast", `${NIKHIL}, a guest on Launched`],
      ],
      note: { href: site.whatsapp, label: "Hear about the next one on WhatsApp" },
      photos: {
        label: "Swift Bharat 2026 photos",
        items: [
          SB26(1, "The SwiftPune group in front of the Swift Bharat 2026 backdrop in Mumbai", SB26_COVER),
          SB26(2, "A big group from SwiftPune on the steps at Swift Bharat 2026"),
          SB26(3, "SwiftPune members on the red carpet at Swift Bharat 2026"),
        ],
      },
    },

    {
      key: "WWDC26",
      tag: "WWDC26 watch party",
      name: "Watch party, The Daily All Day, Pune",
      date: "2026-06",
      title: 'The community\'s first proper <span class="ink">party</span>.',
      lead: `For WWDC26 we took over The Daily All Day in Pune, put the
        keynote on the big screen, and spent the evening reacting to
        every announcement in a room full of people who care as much
        as you do.`,
      facts: [
        ["Where", "The Daily All Day, Pune"],
        ["When", "Keynote night, June 2026"],
        ["The vibe", "Keynote on the big screen, the whole community around it"],
      ],
      note: { href: site.whatsapp, label: "Catch the next one on WhatsApp" },
      photos: {
        label: "WWDC26 watch party photos",
        items: [1, 2, 3].map((n) => WWDC26(n, `SwiftPune WWDC26 watch party at The Daily All Day — photo ${n}`)),
      },
    },
  ],
};
