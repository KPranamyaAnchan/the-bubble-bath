import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/data";

type Props = { size?: "sm" | "lg"; className?: string };

// Brand mark + name. The logo image is a placeholder until the real TBB badge is added.
export default function Logo({ size = "sm", className = "" }: Props) {
  if (size === "lg") {
    return (
      <Image src={site.logo} alt={`${site.name} logo`} width={88} height={88} className={`size-16 lg:size-20 ${className}`} />
    );
  }
  return (
    <Link href="/" className={`flex items-center gap-3 ${className}`} aria-label={`${site.name} home`}>
      <Image src={site.logo} alt="" width={52} height={52} className="size-9 lg:size-10" />
      <span className="whitespace-nowrap font-display text-base font-semibold lg:text-lg">{site.name}</span>
    </Link>
  );
}
