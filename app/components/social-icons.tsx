import { SiApplemusic, SiBandcamp, SiInstagram, SiSpotify } from "react-icons/si";

const platforms = {
  Instagram: SiInstagram,
  Spotify: SiSpotify,
  "Apple Music": SiApplemusic,
  Bandcamp: SiBandcamp,
};

export type ServiceLinks = Record<Exclude<keyof typeof platforms, "Instagram">, string>
  & { Instagram?: string };

export function SocialIcons({ name, links }: { name: string; links: ServiceLinks }) {
  return (
    <div className="services">
      {(Object.keys(platforms) as Array<keyof typeof platforms>).map((service) => {
        const Icon = platforms[service];
        const href = links[service];
        return href && (
          <a key={service} href={href} aria-label={name + " on " + service}
             title={service} target="_blank" rel="noopener noreferrer">
            <Icon aria-hidden="true" size={25} />
          </a>
        );
      })}
    </div>
  );
}
