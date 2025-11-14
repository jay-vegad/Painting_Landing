import Image from "next/image";
const Collabration = () => {
  return (
    <section className="h-screen bg-amber-100 flex flex-col mb-10">
      <div className="flex gap-[400px] p-10 w-[70%] ">
        <span className="text-2xl text-neutral-500 leading-tight">
          [Create Collection]
        </span>
        <Image
          src={"/collabration/c-1.png"}
          alt="collaboration-1"
          width={500}
          height={40}
        />
      </div>
      <div className="p-20">
        <h1 className="text-[110px] leading-tight">
          Explore, experience, and embrace the beauty of nature in every
          brushstroke
        </h1>
      </div>
    </section>
  );
};

export default Collabration;
