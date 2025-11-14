import Container from "@/components/Container";
import Content from "@/sections/Content";
import FindPublic from "@/sections/FindPublic";
import Gallery from "@/sections/Gallery";
import Hero from "@/sections/Hero";
import Highlight from "@/sections/Highlight";
import MasterpieceSection from "@/sections/MasterpieceSection";
import TimelineGallery from "@/sections/TimelineGallery";
import CTCSection from "@/sections/CTCSection";
import Collabration from "@/sections/Collabration";
import Footer from "@/sections/Footer";

export default function Home() {
  return (
    <div className="flex justify-center items-center --font-manrope bg-amber-50">
      <Container>
        <Hero />
        <Gallery />
        <Content />
        <TimelineGallery />
        <MasterpieceSection />
        <Highlight />
        <FindPublic />
        <CTCSection />
        <Collabration />
        <Footer />
      </Container>
    </div>
  );
}
