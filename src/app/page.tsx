import { Nav } from "@/components/nav/Nav";
import { MotionBoot } from "@/components/motion/MotionBoot";
import { CinematicHero } from "@/components/hero/CinematicHero";
import { Welcome } from "@/components/sections/Welcome";
import { Rooms } from "@/components/sections/Rooms";
import { Experiences } from "@/components/sections/Experiences";
import { Location } from "@/components/sections/Location";
import { Faq } from "@/components/sections/Faq";
import { Footer } from "@/components/sections/Footer";
import { WhatsFloat } from "@/components/ui/WhatsFloat";

export default function Home() {
  return (
    <>
      <MotionBoot />
      <Nav />
      <main>
        <CinematicHero />
        <Welcome />
        <Rooms />
        <Experiences />
        <Location />
        <Faq />
      </main>
      <Footer />
      <WhatsFloat />
    </>
  );
}
