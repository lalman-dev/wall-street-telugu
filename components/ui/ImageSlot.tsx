"use client";

import { useState } from "react";

export default function ImageSlot({
  src,
  alt,
  label,
  className = "",
}: {
  src: string;
  alt: string;
  label: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`relative overflow-hidden bg-bg-2 ${className}`}>
      {failed ? (
        <div
          className="absolute inset-0 grid place-items-center"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, rgba(255,255,255,0.03) 0 1px, transparent 1px 12px)",
          }}
        >
          <p className="px-4 text-center text-[0.58rem] leading-5 tracking-[0.25em] text-muted">
            {label}
            {process.env.NODE_ENV === "development" && (
              <>
                <br />
                <span className="text-gold/70">{src}</span>
              </>
            )}
          </p>
        </div>
      ) : (
        <img
          ref={(el) => {
            if (el && el.complete && el.naturalWidth === 0) setFailed(true);
          }}
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      )}
    </div>
  );
}
