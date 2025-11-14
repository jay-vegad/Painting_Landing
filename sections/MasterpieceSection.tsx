import Image from "next/image";

const MasterpieceSection = () => {
  return (
    <div className="flex justify-center items-center h-[1000px] gap-10">
      <div className="h-full w-[50%]">
        <div className="flex flex-col">
          <span className="text-2xl font-medium text-neutral-600">
            Introduce Our Masterpiece
          </span>
          <span className="text-4xl font-medium max-w-3xl">
            Embark on a Journey Through the Exquisite Masterpiece Artistry
            Collection.
          </span>
        </div>
        <div
          className="mt-40 w-full flex items-end justify-end max-w-[860px]"
          id="middle-image"
        >
          <Image
            src={"/masterpiece/masterpiece-2.png"}
            alt="Masterpiece-2"
            width={400}
            height={500}
          />
        </div>
        <div className="mt-40 flex flex-col gap-5">
          <span className="text-4xl font-extralight">
            Experience through art
          </span>
          <span className="text-2xl max-w-2xl">
            Step Into a Realm Where Time Stands Still, and Beauty Knows No
            Bounds. Embark on an Enchanting Journey Through the Masterpiece
            Artistry Collection
          </span>
        </div>
      </div>
      <div>
        <Image
          src="/masterpiece/masterpiece-1.jpg"
          alt="Masterpiece-1"
          width={800}
          height={500}
        />
      </div>
    </div>
  );
};

export default MasterpieceSection;
