"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

interface Props extends ImageProps {
  /** local land graphic shown if the photo cannot load */
  fallback?: string;
}

/**
 * next/image with a graceful fallback: if the remote photo fails we show a
 * local land/field graphic (or a soft green gradient) instead of a broken icon.
 */
export default function SafeImage({ alt, className = "", fallback, ...rest }: Props) {
  const [failed, setFailed] = useState(false);

  // Direct links (https://...) ko Next ka host-check / optimizer chahiye hi nahi:
  // `unoptimized` lagane se KISI BHI website ka image link bina next.config badle chalta hai
  // ("hostname is not configured" error kabhi nahi aata). Public folder ki images optimize hoti rehti hain.
  const isRemote = typeof rest.src === "string" && /^(https?:)?\/\//i.test(rest.src);

  if (failed) {
    if (fallback) {
      return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={fallback}
          alt={alt}
          className={`absolute inset-0 h-full w-full ${className}`}
        />
      );
    }
    return (
      <div
        role="img"
        aria-label={alt}
        className="absolute inset-0 bg-gradient-to-br from-emerald-100 via-lime-200 to-emerald-400/60"
      />
    );
  }

  return (
    <Image
      {...rest}
      alt={alt}
      className={className}
      unoptimized={rest.unoptimized ?? isRemote}
      referrerPolicy={isRemote ? "no-referrer" : rest.referrerPolicy} // Google/other sites ki hotlink blocking kam hoti hai
      onError={() => setFailed(true)}
    />
  );
}