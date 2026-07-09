import Image from "next/image";

import { visualAssets, type VisualAssetKey } from "@/config/visual-assets";

interface VisualAssetProps {
  asset: VisualAssetKey;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  sizes?: string;
}

export function VisualAsset({
  asset,
  className = "",
  imageClassName = "",
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
}: VisualAssetProps) {
  const image = visualAssets[asset];

  return (
    <div
      className={`border-border/70 bg-card/70 relative overflow-hidden rounded-[2rem] border shadow-2xl shadow-sky-950/30 backdrop-blur ${className}`}
    >
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        preload={priority}
        className={`h-auto w-full object-cover ${imageClassName}`}
      />
    </div>
  );
}

interface VisualFeatureSectionProps {
  asset: VisualAssetKey;
  eyebrow: string;
  title: string;
  description: string;
  reverse?: boolean;
}

export function VisualFeatureSection({
  asset,
  eyebrow,
  title,
  description,
  reverse = false,
}: VisualFeatureSectionProps) {
  return (
    <section className="mx-auto mt-16 grid w-full max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
      <div className={`space-y-4 ${reverse ? "lg:order-2" : ""}`}>
        <p className="text-sm font-semibold tracking-[0.28em] text-sky-600 uppercase dark:text-sky-300">
          {eyebrow}
        </p>
        <h2 className="text-foreground text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          {title}
        </h2>
        <p className="text-muted-foreground text-base leading-8">
          {description}
        </p>
      </div>
      <VisualAsset asset={asset} />
    </section>
  );
}
