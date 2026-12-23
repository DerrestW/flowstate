import { denverRun } from "@/lib/events/graffitiRun";
import ActivationPageDynamic from "@/components/ActivationPageDynamic";

export default function Page() {
  return <ActivationPageDynamic
    slug="color-run"
    title="Color / Graffiti Runs"
    cat="EVENT"
    catColor="#BE185D"
    tagline="Every finish line is a canvas"
    heroImg="/field/graffiti-run.jpg"
    galleryImgs={["/field/graffiti-run.jpg", "/field/race-start.jpg"]}
    videoId="v0I80eACoj8"

    about="We plan the 5K route, set up color stations and manage the start, finish and cleanup with your team."
    example={denverRun}
    includes={[
      "Color powder stations",
      "Start and finish gates",
      "Professional timing",
      "Photography ops",
      "Branded merchandise tent",
      "Sound system and MC",
      "Safety staff",
      "Clean-up crew",
    ]}
    capacity="500–15,000 people"
    duration="Half day"
    pricing="Custom quote"
    parentHref="/events"
    parentLabel="Events"

  />;
}
