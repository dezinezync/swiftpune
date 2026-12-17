// Links and contact details used across every page. Change a URL here and
// it changes in the nav, the Connect block and the footer at once.
export default {
  url: "https://swiftpune.org",
  email: "community@swiftpune.org",

  whatsapp: "https://chat.whatsapp.com/FbfE8mr1aIA8Ac97EHV4yw",
  linkedin: "https://www.linkedin.com/company/swiftpune/",
  youtube: "https://www.youtube.com/@SwiftPune",
  instagram: "https://www.instagram.com/swiftpune/",
  x: "https://twitter.com/swiftpune",
  mastodon: "https://mastodon.social/@swiftpune",

  // CommunityTalks — Swift community events across India, in one app.
  // `ct=SwiftPuneWebsite` credits installs from this site in App Store Connect.
  communityTalks: "https://apps.apple.com/app/apple-store/id6755958142?pt=127439708&ct=SwiftPuneWebsite&mt=8",

  // The event banner at the top of the homepage and /meetups
  // (src/_includes/partials/banner.njk). It stops rendering on the first
  // build after `until`, so a forgotten banner never outlives its event.
  banner: {
    href: "https://luma.com/56gkr21l",
    until: "2027-01-16",
  },

  forms: {
    pitchTalk: "https://forms.gle/r2qK6PbT3RxkErJm9",
    campus: "https://forms.gle/CeZP6YjRmobC9hE4A",
    openHourTopic: "https://forms.gle/BQ1RxPA1hUG9RBzH9",
  },

  // Top-level pages, in nav order. `key` matches each page's `nav` front matter.
  nav: [
    { key: "meetups", href: "/meetups", label: "Meetups", mobile: "Meetups" },
    { key: "outreach", href: "/student-outreach", label: "Students", mobile: "Student outreach" },
    { key: "casuals", href: "/casuals", label: "Casuals", mobile: "Casuals" },
    { key: "openhour", href: "/open-hour", label: "Open Hour", mobile: "Open Hour" },
    { key: "special", href: "/special-events", label: "Special events", mobile: "Special events" },
  ],

  // The follow-along channels in the Connect block, after the WhatsApp tile.
  channels: [
    { icon: "linkedin", key: "linkedin", name: "LinkedIn", desc: "Announcements and event recaps.", brand: "#0A66C2" },
    { icon: "youtube", key: "youtube", name: "YouTube", desc: "Every meetup talk, recorded.", brand: "#FF0000" },
    { icon: "instagram", key: "instagram", name: "Instagram", desc: "Photos from our events.", brand: "#E4405F" },
    { icon: "x", key: "x", name: "X (Twitter)", desc: "Quick updates from the community.", brand: "#000000" },
  ],
};
