import Image from "next/image";

type BrandLogoProps = {
  alt?: string;
  className?: string;
  loading?: "eager" | "lazy";
};

export function BrandLogo({
  alt = "Shade Studios",
  className,
  loading,
}: BrandLogoProps) {
  return (
    <Image
      alt={alt}
      className={className}
      height={308}
      loading={loading}
      src="/brand/shade-studios-logo.webp"
      unoptimized
      width={1785}
    />
  );
}
