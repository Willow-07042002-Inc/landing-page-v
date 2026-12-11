import { useSearchParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DemoCalendar from "@/components/site/DemoCalendar";

/* The Founding Partner sign-up pages send attorneys here to claim the offer
   and mark the hand-off with ?claim=1. For them the booking isn't optional —
   it's the step that claims it — so the eyebrow says so. Everyone else
   arrives from the nav wanting an ordinary demo, and sees the plain label. */
const CLAIM_PARAM = "claim";

const RequestAccess = () => {
  const [searchParams] = useSearchParams();
  const isClaiming = searchParams.get(CLAIM_PARAM) === "1";


  return (
    <div className="min-h-screen flex flex-col bg-[#FCFCFD]">
      <Navbar />
      <main className="flex-grow bg-[#FCFCFD]">
        {/* Hero Section with Calendar */}
        <section className="bg-[#FCFCFD] pt-28 md:pt-32 pb-24 md:pb-32 hero-section">
          <div className="container mx-auto px-4 md:px-8 max-w-6xl w-full">
            <div className="text-center mb-8 md:mb-10">
              <div className="mb-4 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0C7370]">
                {isClaiming ? "Request a demo to claim your offer" : "Request a demo"}
              </div>
              <h1 className="mx-auto max-w-3xl font-heading text-2xl font-light text-[#222222] sm:text-3xl md:text-4xl" style={{ lineHeight: 1.25 }}>
                Explore how Willow can best support your <br className="hidden md:inline" />firm and simplify life for your clients.
              </h1>
            </div>

            <DemoCalendar />

            <style>{`
              /* Hide reviews below 768px – section removed, footer moves up */
              @media (max-width: 767px) {
                .reviews-section {
                  display: none !important;
                }
              }
              
              /* Hero section - dynamic height, 100px bottom padding on vertical layouts */
              .hero-section {
                min-height: auto !important;
                height: auto !important;
                display: block !important;
              }
              
              /* Ensure container wraps content tightly */
              .hero-section > div {
                margin-bottom: 0 !important;
                padding-bottom: 0 !important;
              }
              
            `}</style>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
};

export default RequestAccess;

