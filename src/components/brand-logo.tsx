import Image from "next/image";
import logo from "../../public/brand/freejhills-horizontal.png";

/** FreejHills logo (monogram + wordmark, horizontal) for headers. */
export function BrandLogo({ className, priority }: { className?: string; priority?: boolean }) {
  return <Image src={logo} alt="FreejHills" className={className ?? "h-7 w-auto"} priority={priority} />;
}
