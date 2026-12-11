import React from "react";
import { PageShell, usePageMeta } from "@/components/site/blocks";
import DemoCalendar from "@/components/site/DemoCalendar";

/* /film: the "Welcome to Willow" film (Aaron, Dec 11). The site's nav and footer, the heading,
   the film, then the demo booking calendar right under it (Aaron, Dec 11). Linked only from the footer (Resources →
   Demo), kept out of search (film.html's robots tag and vercel.json's X-Robots-Tag), and
   film.html gives the link its own preview picture. HEVC 1080p where the browser plays it,
   otherwise H.264 720p; both files are index-first so playback starts before the download ends.
   Cut from the 1080p master by willow/_planning/welcome-film/tools/film-mux.swift. */

const FilmPage = () => {
  usePageMeta(
    "Welcome to Willow",
    "A two-minute film on how Willow keeps estate plans current and your firm at the center, long after the signing.",
  );

  return (
    <PageShell>
      <div className="pb-20 pt-12 md:pb-28 md:pt-16">
        <div className="container mx-auto max-w-6xl px-5 md:px-8">
          <section className="enter mx-auto max-w-2xl text-center">
            <h1 className="font-heading text-[2rem] font-light text-[#222222] sm:text-[2.5rem]" style={{ lineHeight: 1.15, letterSpacing: "-0.01em", textWrap: "balance" }}>
              Welcome to Willow
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-[16px] text-gray-500 md:text-[17px]" style={{ lineHeight: 1.6, textWrap: "balance" }}>
              How Willow keeps every plan current and your firm at the center, long after the signing.
            </p>
          </section>

          <div className="enter mt-10 overflow-hidden rounded-xl border border-gray-200 bg-[#0C7370] shadow-[0_4px_12px_rgba(0,0,0,0.06)] md:mt-12">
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
          <div className="mt-10 md:mt-14">
            <DemoCalendar />
          </div>
        </div>
      </div>
    </PageShell>
  );
};

export default FilmPage;
