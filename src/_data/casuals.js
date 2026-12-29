// Casuals — every monthly casual, newest first. (The WWDC watch party
// lives in special.js, with the other special events.)
//
// TO ADD A CASUAL (C006, C007, …): drop its photos in
// assets/Events/Casuals/00N/ as 01/02/03, then add an entry to the TOP of
// `events`. The first entry is featured on /casuals; the rest become
// expanded rows in the casuals log. The homepage card follows.
import { photos } from "../_lib/photos.js";
import site from "./site.js";

const C005 = photos("assets/Events/Casuals/005", "jpg");
const C004 = photos("assets/Events/Casuals/004", "jpg");
const C003 = photos("assets/Events/Casuals/003", "jpg");
const C002 = photos("assets/Events/Casuals/002", "jpg");
const C001 = photos("assets/Events/Casuals/001", "jpg");

export default {
  latestLabel: "latest casual",
  logLabel: "casuals.log",

  card: {
    tag: "Casuals",
    tagClass: "casual",
    media: "violet",
    title: "Brunch, once a month.",
    desc: "No talks, no agenda. A long table somewhere in Pune, and the faces behind the names in the group chat.",
    unit: ["casual", "casuals"],
    cta: "Every casual",
    image: C003(1, "SwiftPune students around a long brunch table at Chirp, Pune"),
  },

  events: [
    {
      key: "C005",
      name: "Marz-O-Rin, Camp, Pune",
      date: "2026-12-26",
      title: 'Saturday morning at <span class="ink">Marz-O-Rin</span>.',
      lead: `The last casual of 2026, at Marz-O-Rin cafe in Camp. We
        shared a sneak peek at S003, our upcoming meetup, and it was
        exciting to see more people joining in.`,
      summary: `The last casual of 2026, at Marz-O-Rin cafe in Camp,
        with a sneak peek at S003, the first anniversary meetup.`,
      facts: [
        ["Where", "Marz-O-Rin, Camp, Pune"],
        ["When", "Saturday, December 26, 2026, 10 am to 12:30 pm"],
      ],
      note: { href: site.whatsapp, label: "Hear about the next one on WhatsApp" },
      photos: {
        label: "C005 photos",
        // focus: less wall, more people in the wide page-hero crop.
        items: [
          C005(1, "The SwiftPune casual group at Marz-O-Rin cafe in Camp, Pune", { focus: "50% 78%" }),
          C005(2, "A group selfie around a cafe table at Marz-O-Rin"),
          C005(3, "Another table at Marz-O-Rin, with a fluffy soft toy in the middle"),
        ],
      },
    },

    {
      key: "C004",
      name: "McDonald's, FC Road, Pune",
      date: "2026-11-29",
      title: 'Brunch at <span class="ink">McDonald\'s</span>.',
      lead: `The fourth casual pulled up a long row of chairs at
        McDonald's on FC Road: burgers, coffee, and talk about what
        everyone is building.`,
      facts: [
        ["Where", "McDonald's, FC Road, Pune"],
        ["When", "Sunday, November 29, 2026"],
      ],
      note: { href: site.whatsapp, label: "Hear about the next one on WhatsApp" },
      photos: {
        label: "C004 photos",
        // focus: less ceiling, more people in the wide page-hero crop.
        items: [C004(1, "The SwiftPune casual group at McDonald's on FC Road, Pune", { focus: "50% 72%" })],
      },
    },

    {
      key: "C003",
      name: "Chirp & TOIT, Pune",
      date: "2026-10-24",
      title: 'Brunch for students, <span class="ink">dinner</span> for professionals.',
      lead: `Two tables on one Saturday. Students took over a long
        brunch table at Chirp, then the working crowd met for dinner
        at TOIT, and both ran long on side projects, first jobs and
        what everyone is shipping next.`,
      summary: `Two tables on one Saturday: a students' brunch at
        Chirp, then dinner for professionals at TOIT.`,
      facts: [
        ["Students' brunch", "Chirp — Eat. Play. Work., Pune"],
        ["Professionals' dinner", "TOIT, Pune"],
        ["When", "Saturday, October 24, 2026"],
      ],
      note: { href: site.whatsapp, label: "Hear about the next one on WhatsApp" },
      photos: {
        label: "C003 photos",
        items: [
          C003(1, "SwiftPune students around a long brunch table at Chirp, Pune"),
          C003(2, "A group selfie down the brunch table at Chirp"),
          C003(3, "The students' brunch table under the canopy at Chirp", { width: 960, variants: [640] }),
          C003(4, "SwiftPune professionals at a long dinner table at TOIT, Pune"),
          C003(5, "A group selfie over dinner at TOIT"),
          C003(6, "The professionals' dinner table at TOIT"),
        ],
      },
    },

    {
      key: "C002",
      name: "Babylon Craft Brewery, Pune",
      date: "2026-09-27",
      title: 'Sunday brunch at <span class="ink">Babylon</span>.',
      lead: `A long table at Babylon Craft Brewery, plates passed down
        the middle, and conversations about side projects, day
        jobs and everything in between.`,
      facts: [
        ["Where", "Babylon Craft Brewery, Pune"],
        ["When", "Sunday, September 27, 2026"],
      ],
      note: { href: site.whatsapp, label: "Hear about the next one on WhatsApp" },
      photos: {
        label: "C002 photos",
        items: [
          C002(1, "The SwiftPune casual group in the courtyard at Babylon Craft Brewery"),
          C002(2, "A long table of plates and conversation at Babylon Craft Brewery"),
          C002(3, "A group selfie inside Babylon Craft Brewery"),
        ],
      },
    },

    {
      key: "C001",
      name: "Chirp — Eat. Play. Work., Pune",
      date: "2026-08-22",
      summary: `The first casual. A Saturday table at Chirp, and a
        chance to meet the people from the meetups without
        a stage between us.`,
      facts: [
        ["Where", "Chirp — Eat. Play. Work., Pune"],
        ["When", "Saturday, August 22, 2026"],
      ],
      photos: {
        label: "C001 photos",
        items: [C001(1, "SwiftPune's first casual, around a table at Chirp in Pune", { width: 960, variants: [640] })],
      },
    },
  ],
};
