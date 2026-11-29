import Image from "next/image";

type Props = {
  src: string;
  alt: string;
};

const Avatar = ({ src, alt }: Props) => {
  return (
    <Image
      src={`/${src}`}
      alt={alt}
      width={100}
      height={50}
      className="h-9 w-9 rounded-full object-cover"
    />
  );
};

export default Avatar;
