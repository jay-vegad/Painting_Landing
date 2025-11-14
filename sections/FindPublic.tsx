import Image from "next/image";

const FindPublic = () => {
  return (
    <section className="flex justify-center items-center h-screen mt-10">
      <div className="flex flex-col items-center">
        <div>
          <h1 className="text-[90px] font-medium">Where To Find Me Next.</h1>
          <div
            id="paragraph"
            className="text-4xl font-medium max-w-2xl ml-[500px] mt-20"
          >
            <span className="text-neutral-500">
              Details about your upcoming exhibitions, gallery shows, or art
              fairs.
            </span>{" "}
            Join at the Spring Art Fair on June 25th to see my latest collection
          </div>
        </div>
        <div className="mt-24 flex gap-52">
          <ImageContent
            imageUrl="/Line/Line-1.jpg"
            description="Details about your upcoming exhibitions, gallery shows, or art fairs. Join at the Spring Art Fair on June 25th to see my latest collection"
          />
          <ImageContent
            imageUrl="/Line/Line-2.jpg"
            description="Details about your upcoming exhibitions, gallery shows, or art fairs. Join at the Spring Art Fair on June 25th to see my latest collection"
            className="mt-32"
          />
          <ImageContent
            imageUrl="/Line/Line-3.jpg"
            description="Details about your upcoming exhibitions, gallery shows, or art fairs. Join at the Spring Art Fair on June 25th to see my latest collection"
            className="mt-64"
          />
        </div>
      </div>
    </section>
  );
};

const ImageContent = ({
  imageUrl,
  description,
  className,
}: {
  imageUrl: string;
  description: string;
  className?: string;
}) => {
  return (
    <div className={`flex flex-col gap-4 ${className}`}>
      <Image src={imageUrl} alt="image" width={200} height={100} />
      <span className="max-w-lg text-2xl font-medium">{description}</span>
    </div>
  );
};

export default FindPublic;
