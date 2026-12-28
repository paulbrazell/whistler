import { useEffect } from "react";
import { Shows } from "~/components/shows";
import { SocialIcons } from "~/components/social-icons";
import { releases } from "~/releases";

const bio = "Charlotte indie rock. Washed-out guitars, soft vocals, and honest stories of love and loss.";
const booking = "mailto:whistler.royson@gmail.com";
const title = "Whistler — Charlotte, NC";

export function meta() {
  return [
    { title },
    { name: "description", content: bio },
    { property: "og:title", content: title },
    { property: "og:description", content: bio },
    { property: "og:image", content: "https://whistler.band/Spotify%20Header.jpg" },
  ];
}

function MailingList() {
  useEffect(() => {
    // Queue the public account ID before the MailerLite universal script loads.
    const host = window as Window & { ml?: typeof queue };
    function queue(...args: string[]) {
      queue.q.push(args);
    }
    queue.q = [] as string[][];
    if (host.ml) return;
    host.ml = queue;
    host.ml("account", "2891698");
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://assets.mailerlite.com/js/universal.js";
    document.head.appendChild(script);
  }, []);

  return (
    <section id="join" aria-labelledby="join-heading">
      <div>
        <h2 id="join-heading">Stay in touch</h2>
        <p>New music, upcoming shows, and the occasional note from Whistler.</p>
      </div>
      <div className="signup">
        <div className="ml-embedded" data-form="g0Oz7q" />
        <a className="text-link" href="https://preview.mailerlite.io/forms/2891698/208136800693126691/share">
          Open signup form ↗
        </a>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <header id="top">
        <img src="/Spotify Header.jpg" alt="" fetchPriority="high" />
        <nav aria-label="Main">
          <a href="#music">Music</a>
          <a href="#shows">Shows</a>
          <a href="https://whistlerband.bandcamp.com/merch">Merch ↗</a>
          <a href="#about">About</a>
          <a href={booking}>Booking ↗</a>
        </nav>
        <div>
          <h1>Whistler</h1>
          <p>Indie rock from Charlotte, NC</p>
        </div>
      </header>
      <main>
        <Shows />
        <section id="music">
          <h2>Music</h2>
          <div className="records">
            {releases.map(({ title, cover, format, links }) => (
              <article key={title}>
                <a href={links.Bandcamp}>
                  <img src={cover} alt={title + " on Bandcamp"} loading="lazy" />
                </a>
                <p>{format}</p>
                <h3>{title}</h3>
                <SocialIcons name={title} links={links} />
              </article>
            ))}
          </div>
        </section>
        <section id="about">
          <img src="/pub.jpg" alt="Paul and Will at Tommy’s Pub" loading="lazy" />
          <div>
            <h2>Whistler</h2>
            <p>{bio}</p>
            <a className="text-link" href={booking}>Booking &amp; press ↗</a>
          </div>
        </section>
        <MailingList />
      </main>
      <footer>
        <SocialIcons name="Whistler" links={{
          Instagram: "https://www.instagram.com/whistler.band/",
          Spotify: "https://open.spotify.com/artist/6EQ9te2ITSVOT6Tle0ZqYY",
          "Apple Music": "https://music.apple.com/us/artist/whistler/1516938797",
          Bandcamp: "https://whistlerband.bandcamp.com/music",
        }} />
        <a className="text-link" href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}
