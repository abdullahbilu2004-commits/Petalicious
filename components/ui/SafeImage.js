"use client";
import Image from "next/image";
import { useState } from "react";
import { Flower2 } from "lucide-react";

export default function SafeImage({ src, alt, className = "", fill, ...props }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div role="img" aria-label={alt} className={`flex items-center justify-center bg-gradient-to-br from-blush to-rose/30 text-rose ${fill ? "absolute inset-0" : "h-full w-full"} ${className}`}>
        <Flower2 className="h-10 w-10" strokeWidth={1.5} />
      </div>
    );
  }
  return <Image src={src} alt={alt} fill={fill} className={className} onError={() => setFailed(true)} {...props} />;
}
