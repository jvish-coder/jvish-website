import Image from "next/image";

type SiteImageProps = {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  preload?: boolean;
  fill?: boolean;
  width?: number;
  height?: number;
};

export function SiteImage({
  src,
  alt,
  className,
  sizes,
  preload,
  fill,
  width,
  height,
}: SiteImageProps) {
  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        unoptimized
        sizes={sizes || "100vw"}
        preload={preload}
        loading={preload ? "eager" : "lazy"}
        className={className}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width || 1200}
      height={height || 800}
      unoptimized
      sizes={sizes}
      preload={preload}
      loading={preload ? "eager" : "lazy"}
      className={className}
    />
  );
}
