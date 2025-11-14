import Image from "next/image";
const Highlight = () => {
  return (
    <section className="h-screen bg-amber-100 flex flex-col justify-center items-center mb-10">
      <div id="first-section" className="flex justify-center items-center">
        <h1 className="text-6xl font-medium max-w-7xl text-center">
          Feel the power and serenity of the ocean in <br />
          <span className="underline">
            "Eternal Waves of the Ocean's Embrace"
          </span>{" "}
          <br />
          capturing both the force and grace of the sea.
        </h1>
      </div>
      <div className="flex mt-32" id="second-section">
        <div
          className="flex items-start justify-start w-full max-w-6xl"
          id="image-section"
        >
          <Image
            src={"/highlight/highlight-1.png"}
            alt="Highlight-1"
            width={500}
            height={100}
          />
        </div>
        <div id="content-section">
          <span className="flex flex-col text-3xl max-w-5xl">
            The interplay of deep blues, frothy whites, and shimmering aqua hues
            reflects the ever-changing moods of the ocean, from calm tranquility
            to roaring tempest. The painting's intricate details and fluid
            motion draw you into the heart of the seascape
          </span>

          <div id="Image-section" className="flex flex-col gap-10 mt-20">
            <Image
              src={"/highlight/highlight-2.png"}
              alt="Highlight-2"
              width={200}
              height={100}
            />
            <span className="text-4xl font-medium max-w-xl">
              Eternal Beautee Waves of the Great Ocean’s Embrace
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Highlight;
