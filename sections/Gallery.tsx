import Image from "next/image";
import TextParagraph from "@/components/TextParagraph";

const Gallery = () => {
  return (
    <section
      className="flex justify-between h-[556px] items-center mb-20"
      id="gallery-section"
    >
      <div className="flex flex-col gap-2" id="Image-Gallery-content">
        <div className="flex justify-between items-center">
          <GalleryTopText text="PAINTING" />
          <GalleryTopText text="BASED ON ITALY" />
        </div>
        <div>
          <Image
            src="/assets/Gallery-1.png"
            alt="Gallery-1"
            width={1000}
            height={1000}
          />
        </div>
      </div>
      <div className="flex flex-col justify-between h-full">
        <div className="max-w-xl mt-6">
          <TextParagraph text="The art of painting is a journey of discovery, a way to express emotions and ideas through colors and shapes. It is a way to connect with the world and with ourselves." />
        </div>
        <div className="" id="Section-Title">
          <span className="text-4xl font-medium underline">
            Explore Gallery
          </span>
        </div>
      </div>
    </section>
  );
};

const GalleryTopText = ({ text }: { text: string }) => {
  return (
    <div className="flex justify-between items-center text-neutral-600 text-2xl">
      <span>{text}</span>
    </div>
  );
};

export default Gallery;
