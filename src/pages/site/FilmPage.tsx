import React from "react";
import { PageShell, usePageMeta } from "@/components/site/blocks";
import DemoCalendar from "@/components/site/DemoCalendar";

/* /film: the "Welcome to Willow" film (Aaron, Dec 11). The site's nav and footer, a small green
   label, the film, then the demo booking calendar right under it (Aaron, Dec 11). Linked only from the footer (Resources →
   Demo), kept out of search (film.html's robots tag and vercel.json's X-Robots-Tag), and
   film.html gives the link its own preview picture. HEVC 1080p where the browser plays it,
   otherwise H.264 1080p; both files are index-first so playback starts before the download ends.
   Encoded from the final Dec 10 frames (review/frames/_film-hq, the cut on the Canva link) by
   willow/_planning/welcome-film/tools/film-mux.swift. */

const FilmPage = () => {
  usePageMeta(
    "Welcome to Willow",
    "A two-minute film on how Willow keeps estate plans current and your firm at the center, long after the signing.",
  );

  return (
    <PageShell footerCta={false}>
      <div className="pb-20 pt-12 md:pb-28 md:pt-16">
        <div className="container mx-auto max-w-6xl px-5 md:px-8">
          {/* Just a small green label over the film, in the Careers page's style (Aaron, Dec 11). It is
              the page's heading, so screen readers get one too. */}
          <h1 className="enter mb-6 text-center font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0C7370] md:mb-8">
            The future of estate planning
          </h1>

          <div className="enter overflow-hidden rounded-xl md:mx-6 border border-gray-200 bg-[#0C7370] shadow-[0_4px_12px_rgba(0,0,0,0.06)]">
            <video
              className="block aspect-video w-full"
              controls
              playsInline
              preload="metadata"
              poster="/videos/welcome-to-willow-poster.jpg"
              aria-label="Welcome to Willow, a two-minute film"
            >
              <source src="/videos/welcome-to-willow-hevc.mp4" type='video/mp4; codecs="hvc1"' />
              <source src="/videos/welcome-to-willow-h264.mp4" type="video/mp4" />
            </video>
          </div>

          {/* Book a demo straight from the page: the same calendar as /request-access */}
          {/* Fit mode: the calendar sizes itself to its content. The film sits 24px in from each
              side on wider screens to meet the edges of the card Cal.com draws inside its frame. */}
          <div className="mt-10 md:mt-14">
            <DemoCalendar fit />
          </div>
        </div>
      </div>
    </PageShell>
  );
};

export default FilmPage;
