import ActivationPageDynamic from "@/components/ActivationPageDynamic";

export default function Page() {
  return <ActivationPageDynamic
    slug="urban-slide"
    title="Urban Slide"
    cat="EVENT"
    catColor="#1D6FE0"
    tagline="A waterslide through downtown"
    heroImg="/email/slide-aerial.jpg"
    galleryImgs={["/email/slide-aerial.jpg", "/email/slide-arches.jpg", "/email/slide-rider.jpg"]}
    videoId="yxdALAzbnqc"
    about="We fit a modular waterslide to your street and work with your city on closures, timed entry and cleanup."
    includes={[
      "Full permitting support",
      "Traffic control planning",
      "Day-of operations crew",
      "Insurance documentation",
      "Site plan design",
      "Equipment transport",
      "Safety staff",
      "Post-event recap",
    ]}
    capacity="500–15,000 people"
    duration="4–8 hours"
    pricing="Custom quote"
    parentHref="/events"
    parentLabel="Events"
    stats={[
      { value: "65+", label: "Events across all programs" },
      { value: "330K+", label: "Participants across all programs" },
      { value: "2,000+", label: "Riders in Gadsden, AL in 2026" },
    ]}
  />;
}
