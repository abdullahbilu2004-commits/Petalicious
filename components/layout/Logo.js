import Link from "next/link";
import { Flower2 } from "lucide-react";
export default function Logo({ light = false }) {
  return (
    <Link href="/" className={`flex items-center gap-2 font-serif text-2xl font-semibold ${light ? "text-white" : "text-wine"}`} aria-label="Petalicious home">
      <Flower2 className={`h-7 w-7 ${light ? "text-blush" : "text-rose"}`} strokeWidth={1.5} /> Petalicious
    </Link>
  );
}
