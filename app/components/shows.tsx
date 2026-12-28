import { useEffect, useRef } from "react";

const widget = "https://widgetv3.bandsintown.com/main.min.js";

export function Shows() {
  const dates = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // This event supplies its billing as the venue. Leave all other shows
    // and any future correction from Bandsintown untouched.
    const root = dates.current;
    if (!root) return;
    const restoreVenue = () => {
      const venue = root.querySelector('a[href*="/e/109280304?"] .bit-venue');
      if (venue?.textContent?.trim() === "Benton w/ Wilde Green, Whistler, Sales Dept. & Turbo Casket") {
        venue.textContent = "The Milestone Club";
      }
    };
    const observer = new MutationObserver(restoreVenue);
    observer.observe(root, { childList: true, subtree: true, characterData: true });
    restoreVenue();
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    // The widget scans the document on load. Inject after hydration only.
    if (document.querySelector('script[src="' + widget + '"]')) return;
    const script = document.createElement("script");
    script.src = widget;
    script.async = true;
    document.head.appendChild(script);
  }, []);

  return (
    <section id="shows" aria-labelledby="dates">
      <h2 id="dates">Shows</h2>
      <div className="dates" ref={dates}>
        <a
          className="bit-widget-initializer"
          data-artist-name="id_490343"
          data-app-id="53fa6c9dc37a0fc7c1e73af53255aac7"
          data-auto-style="false"
          data-font="Georgia"
          data-background-color="rgba(253,252,249,1)"
          data-text-color="rgba(25,26,24,1)"
          data-separator-color="rgba(210,206,199,1)"
          data-display-local-dates="false"
          data-display-past-dates="false"
          data-display-lineup="false"
          data-display-start-time="true"
          data-display-limit="all"
          data-date-format="ddd, MMM D"
          data-date-orientation="horizontal"
          data-date-border-width="0px"
          data-button-label-capitalization="uppercase"
          data-event-ticket-text="Get tickets"
          data-event-ticket-cta-size="medium"
          data-event-ticket-cta-text-color="rgba(255,255,255,1)"
          data-event-ticket-cta-bg-color="rgba(153,67,45,1)"
          data-event-ticket-cta-border-width="0px"
          data-event-ticket-cta-border-radius="0px"
          data-event-rsvp-position="right"
          data-event-rsvp-cta-size="medium"
          data-event-rsvp-cta-text-color="rgba(153,67,45,1)"
          data-event-rsvp-cta-bg-color="rgba(253,252,249,1)"
          data-event-rsvp-cta-border-color="rgba(153,67,45,1)"
          data-event-rsvp-cta-border-radius="0px"
          data-follow-section-position="hidden"
          data-play-my-city-position="hidden"
          data-social-share-icon="false"
          data-bit-logo-position="hidden"
          data-layout-breakpoint="760"
          data-language="en"
        />
        <a className="text-link" href="https://www.bandsintown.com/a/490343">
          Follow on Bandsintown ↗
        </a>
      </div>
    </section>
  );
}
