import { Hero } from "@/components/home/hero";
import { SelectedWork } from "@/components/home/selected-work";
import { Capabilities } from "@/components/home/capabilities";
import { ArtistIntroduction, VentureIntroduction } from "@/components/home/world-introductions";
import { AboutPreview, ContactCallout } from "@/components/home/about-contact";

export default function HomePage() {
  return (
    <main id="main-content">
      <Hero />
      <SelectedWork />
      <Capabilities />
      <VentureIntroduction />
      <ArtistIntroduction />
      <AboutPreview />
      <ContactCallout />
    </main>
  );
}
