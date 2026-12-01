import { useState } from "react";
import { Dumbbell } from "lucide-react";

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: "eager" | "lazy";
  decoding?: "async" | "sync" | "auto";
}

export function ResilientImage({
  src,
  alt,
  className = "",
  fallbackLabel,
  loading = "lazy",
  decoding = "async",
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1B1E21] via-[#141618] to-[#0C0D0E] text-center p-6 ${className}`}
      >
        <Dumbbell className="w-7 h-7 text-accent/80 mb-2" aria-hidden="true" />
        <span className="text-xs font-medium text-[#9DA3AE] max-w-[20ch]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
