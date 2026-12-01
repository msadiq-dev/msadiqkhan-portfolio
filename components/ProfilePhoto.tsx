"use client";

import { User } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

interface ProfilePhotoProps {
  name: string;
}

export function ProfilePhoto({ name }: ProfilePhotoProps) {
  const [hasError, setHasError] = useState(false);

  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 3)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <div className="relative h-[140px] w-[140px] sm:h-[180px] sm:w-[180px] shrink-0 rounded-full border-2 border-[#00D9C0] bg-[#080D17] p-[4px] shadow-[0_0_45px_rgba(0,217,192,0.28),0_0_95px_rgba(0,191,255,0.18)]">
      <div
        className={`relative h-full w-full overflow-hidden rounded-full ${
          hasError ? "bg-[#111A2C]" : "bg-white"
        }`}
      >
        {!hasError ? (
          <div className="absolute inset-x-0 top-[4%] bottom-0">
            <Image
              src="/profile.jpg"
              alt={`Portrait of ${name}`}
              fill
              priority
              sizes="(min-width: 640px) 180px, 140px"
              referrerPolicy="no-referrer"
              className="object-cover object-[center_top]"
              onError={() => setHasError(true)}
            />
          </div>
        ) : (
          <div
            role="img"
            aria-label={`Portrait placeholder for ${name}`}
            className="flex h-full w-full flex-col items-center justify-center gap-1 bg-[#111A2C] text-[#00D9C0]"
          >
            <User className="h-8 w-8" aria-hidden="true" />
            <span className="text-sm font-bold tracking-wider">{initials}</span>
          </div>
        )}
      </div>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-[14px] bottom-[14px] sm:right-[19px] sm:bottom-[19px] h-4 w-4 rounded-full border-2 border-[#080D17] bg-[#00D9C0] shadow-[0_0_10px_rgba(0,217,192,0.8)]"
      />
    </div>
  );
}
