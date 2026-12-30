export function BrandLogo({
  className,
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <picture>
      <source
        type="image/webp"
        srcSet="/images/jvish-logo-2x.webp 2x, /images/jvish-logo-3x.webp 3x"
      />
      <img
        src="/images/jvish-logo-3x.png"
        srcSet="/images/jvish-logo-2x.png 2x, /images/jvish-logo-3x.png 3x"
        alt="Jvish"
        width={485}
        height={192}
        className={className}
        decoding="async"
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
      />
    </picture>
  );
}
