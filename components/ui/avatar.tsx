import Image from "next/image";
import { cn } from "@/lib/utils";

interface AvatarProps {
  src: string;
  alt: string;
  className?: string;
}

export function Avatar({ src, alt, className }: AvatarProps) {
  return (
    <div className={cn("relative h-9 w-9 overflow-hidden rounded-full border border-primary/20", className)}>
      <Image src={src} alt={alt} fill className="object-cover" sizes="36px" />
    </div>
  );
}
