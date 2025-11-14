import Image from "next/image";

const Hero = () => {
  return (
    <div className="flex flex-col items-center w-full p-4 mb-48">
      <h1 className="text-[234px] font-medium">Thoughts The Art.</h1>
      <div className="self-end">
        <Image
          src={"/assets/Hero-1.png"}
          alt="Hero-1"
          width={500}
          height={500}
        />
      </div>
    </div>
  );
};

export default Hero;
