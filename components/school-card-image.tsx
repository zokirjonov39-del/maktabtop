"use client";

import Image from "next/image";
import { useState } from "react";
import { DEFAULT_SCHOOL_IMAGE, isRemoteImage } from "@/lib/school-image";

type SchoolCardImageProps = {
  src: string;
  alt: string;
};

export function SchoolCardImage({ src, alt }: SchoolCardImageProps) {
  const [imageSrc, setImageSrc] = useState(src || DEFAULT_SCHOOL_IMAGE);
  const [hasError, setHasError] = useState(false);

  const handleError = () => {
    if (!hasError) {
      setHasError(true);
      setImageSrc(DEFAULT_SCHOOL_IMAGE);
    }
  };

  const isRemote = isRemoteImage(imageSrc);

  return (
    <div className="relative h-48 w-full overflow-hidden rounded-t-lg bg-slate-100">
      <Image
        src={imageSrc}
        alt={alt}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
        className="h-48 w-full object-cover rounded-t-lg"
        onError={handleError}
        unoptimized={isRemote}
        priority={false}
      />
    </div>
  );
}
