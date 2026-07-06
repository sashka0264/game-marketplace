import Image from "next/image";
import { cn } from "@/lib/cn";

interface AvatarProps {
  src: string;
  online?: boolean;
  size?: number;
}

export default function Avatar({ src, online, size = 28 }: AvatarProps) {
  return (
    <span
      className="relative inline-block shrink-0"
      style={{ width: size, height: size }}
    >
      <Image
        src={src}
        alt=""
        width={size}
        height={size}
        className="block h-full w-full rounded-full"
      />
      <span
        className={cn(
          "absolute bottom-0 right-0 h-2 w-2 rounded-full border-2 border-white",
          online ? "bg-rate-green" : "bg-ink-400"
        )}
      />
    </span>
  );
}