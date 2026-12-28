import type { ServiceLinks } from "./components/social-icons";

export const releases = [
  {
    title: "The Heart Roars Like A Lion",
    format: "Single · 2024",
    cover: "/lion.jpg",
    links: {
      Spotify: "https://open.spotify.com/album/5LGH7gdt19DT1Gb5Gtm7Ky",
      "Apple Music": "https://music.apple.com/us/album/the-heart-roars-like-a-lion-single/1782541346",
      Bandcamp: "https://whistlerband.bandcamp.com/track/the-heart-roars-like-a-lion",
    },
  },
  {
    title: "I Fell",
    format: "Single · 2024",
    cover: "/fell.jpg",
    links: {
      Spotify: "https://open.spotify.com/album/3DKVJSgXV3xCoWxx5q8SPv",
      "Apple Music": "https://music.apple.com/us/album/i-fell-single/1768754808",
      Bandcamp: "https://whistlerband.bandcamp.com/track/i-fell-2",
    },
  },
  {
    title: "Everywhere But Here",
    format: "EP · 2021",
    cover: "/Everywhere But Here Art.jpg",
    links: {
      Spotify: "https://open.spotify.com/album/0iUXuGzWvYtt7rhoACju4q",
      "Apple Music": "https://music.apple.com/us/album/everywhere-but-here-ep/1592341606",
      Bandcamp: "https://whistlerband.bandcamp.com/album/everywhere-but-here",
    },
  },
] satisfies Array<{ title: string; format: string; cover: string; links: ServiceLinks }>;
