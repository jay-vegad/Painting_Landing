import React from "react";
import Image from "next/image";
import { div } from "motion/react-client";

const artworks = [
  {
    title: "The Tranquil Harmony of Water, Light, and Lush Greenery.",
    description:
      "A peaceful landscape featuring sunlit hills, river, and vibrant greenery.",
    dimension: 'Dimension 28" x 36"',
    imageUrl: "/ctc/ctc-1.png",
  },
  {
    title: "A Celebration of Perennial Bloom and Infinite Beauty.",
    description: "A vivid flowering landscape in golden tones.",
    dimension: 'Dimension 30" x 40"',
    imageUrl: "/ctc/ctc-2.png",
  },
  {
    title:
      "Whispers of the Hidden Valley. An Ode to Nature’s Secret Sanctuary.",
    description: "A tall canvas of a pastel sunrise valley, with a lone tree.",
    dimension: 'Dimension 24" x 36"',
    imageUrl: "/ctc/ctc-3.png",
  },
  {
    title: "The Delicate Embrace of Dawn’s First Light.",
    description: "A pristine, gentle morning with subtle light and open space.",
    dimension: 'Dimension 32" x 36"',
    imageUrl: "/ctc/ctc-4.png",
  },
];

const CTCSection = () => {
  return (
    <section className="flex flex-col items-center bg-white py-8 mb-10">
      <h1 className="text-6xl font-medium max-w-[1450px] mt-4">
        Discover Our Exquisite Collection of Featured Masterpieces That Capture
        the Essence, Amazing and Beauty of the Natural World.
      </h1>
      <div className="flex justify-center gap-10 w-full mt-20">
        {artworks.map((artwork, idx) => (
          <CardComponent
            key={idx}
            title={artwork.title}
            description={artwork.description}
            dimension={artwork.dimension}
            imageUrl={artwork.imageUrl}
          />
        ))}
      </div>
    </section>
  );
};

const CardComponent = ({
  title,
  description,
  dimension,
  imageUrl,
}: {
  title: string;
  description: string;
  dimension: string;
  imageUrl: string;
}) => {
  return (
    <div className="flex flex-col items-center w-[330px] min-h-[370px]">
      <div className="rounded overflow-hidden bg-white mb-4">
        <div className="text-lg font-normal text-neutral-500 mb-1 text-left w-full">
          {dimension}
        </div>
        <div className="text-2xl font-medium text-neutral-900 mb-1 text-left w-full">
          {title}
        </div>{" "}
        <Image
          src={imageUrl}
          alt={title}
          width={330}
          height={200}
          style={{ objectFit: "cover" }}
        />
      </div>
    </div>
  );
};

export default CTCSection;
