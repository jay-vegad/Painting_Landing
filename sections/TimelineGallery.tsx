"use client";
import { useState } from "react";

const TimelineGallery = () => {
  const [activeTab, setActiveTab] = useState(0);

  const content = [
    {
      id: 1,
      title: "[Early Beginnings]",
      description:
        "I began to explore this fascination through art. Whether it was the intricate designs of nature, or the quiet beauty of a sunset.",
      image: "/timeline/Timeline-1.png",
    },
    {
      id: 2,
      title: "[Style Evolution]",
      description:
        "My style evolved into a blend of realism and abstraction, where each painting tells a story that invites the viewer to find their interpretation.",
      image: "/timeline/Timeline-2.png",
    },
    {
      id: 3,
      title: "[Growth Challenge]",
      description:
        "I have learned to embrace these moments as part of the artistic journey, understanding that they are essential to developing my craft.",
      image: "/timeline/Timeline-3.png",
    },
  ];

  return (
    <section className="w-full py-4 mb-20">
      <div className="h-full w-full flex justify-center items-center gap-4">
        <div className="bg-cover w-[40%] self-start" id="timeline-images">
          <img
            key={content[activeTab].image}
            src={content[activeTab].image}
            alt={`Timeline-${activeTab + 1}`}
            className="w-full h-auto object-cover"
          />
        </div>
        <div className="h-full w-full max-w-6xl flex flex-col justify-between items-center">
          {content.map((item, idx) => {
            return (
              <SectionTimeline
                key={idx}
                title={item.title}
                description={item.description}
                isActive={activeTab === idx}
                onClick={() => setActiveTab(idx)}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};

const SectionTimeline = ({
  title,
  description,
  isActive,
  onClick,
}: {
  title: string;
  description: string;
  isActive: boolean;
  onClick: () => void;
}) => {
  return (
    <div
      className={`h-full w-full max-w-6xl flex justify-between items-center gap-5 p-4 py-10 cursor-pointer ${
        isActive ? "opacity-100 bg-amber-100" : "opacity-40 hover:opacity-70"
      }`}
      onClick={onClick}
    >
      <h1 id="timeline-title" className="text-2xl self-start">
        {title}
      </h1>
      <span className="max-w-3xl text-4xl font-thin">{description}</span>
    </div>
  );
};

export default TimelineGallery;
