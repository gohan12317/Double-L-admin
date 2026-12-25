import Image from "next/image";
import Link from "next/link";

export default function Brandmark({
  href = "/dashboard",
  compact = false,
}: {
  href?: string;
  compact?: boolean;
}) {
  return (
    <Link href={href} className="flex items-center gap-3">
      <Image
        src="/images/logo.jpg"
        alt="Double L Builders logo"
        width={40}
        height={40}
        className="h-10 w-10 object-cover"
        preload
      />
      <div>
        <p className="text-sm font-black tracking-[0.16em] text-white">
          DOUBLE L
        </p>
        <p className="text-[9px] uppercase tracking-[0.28em] text-stone-400">
          {compact ? "Admin" : "Builders Inc."}
        </p>
      </div>
    </Link>
  );
}
