import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturesBar from "@/components/FeaturesBar";
import AboutSection from "@/components/AboutSection";
import LearningTracks from "@/components/LearningTracks";
import EventDetails from "@/components/EventDetails";
import WhySetsUsApart from "@/components/WhySetsUsApart";
import VenueSection from "@/components/VenueSection";
import ApplyForm from "@/components/ApplyForm";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

const eventJsonLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: "Plan B Wealth Summit",
  description:
    "An exclusive 3-day private wealth forum for 20 high-net-worth individuals covering citizenship, asset protection, banking, real estate, and portfolio design.",
  startDate: "2026-05-20",
  endDate: "2026-05-23",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  eventStatus: "https://schema.org/EventScheduled",
  location: {
    "@type": "Place",
    name: "Private Venue",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Zurich",
      addressCountry: "CH",
    },
  },
  offers: {
    "@type": "Offer",
    price: "25000",
    priceCurrency: "USD",
    availability: "https://schema.org/LimitedAvailability",
    validFrom: "2026-01-01",
  },
  organizer: {
    "@type": "Organization",
    name: "Plan B Wealth Summit",
    url: "https://planbwealth.com",
  },
  maximumAttendeeCapacity: 20,
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }}
      />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-gold-500 focus:text-white focus:px-4 focus:py-2 focus:rounded-lg focus:font-semibold"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="overflow-x-hidden min-w-0">
        <Hero />
        <FeaturesBar />
        <div className="section-divider" />
        <AboutSection />
        <div className="section-divider" />
        <LearningTracks />
        <div className="section-divider" />
        <EventDetails />
        <div className="section-divider" />
        <WhySetsUsApart />
        <div className="section-divider" />
        <VenueSection />
        <div className="section-divider" />
        <ApplyForm />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
