import Link from "next/link";
import Image from "next/image";

import { visualAssets } from "@/config/visual-assets";

export function Logo() {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-3 rounded-full px-2 py-1 focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:outline-none"
    >
      <Image
        src={visualAssets.refinedLogo.src}
        alt={visualAssets.refinedLogo.alt}
        width={visualAssets.refinedLogo.width}
        height={visualAssets.refinedLogo.height}
        sizes="220px"
        className="h-11 w-auto rounded-2xl bg-white px-3 py-2 shadow-lg shadow-sky-950/20"
        priority
      />
    </Link>
  );
}
