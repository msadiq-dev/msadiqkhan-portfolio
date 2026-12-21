"use client";

import Image from "next/image";
import { useState } from "react";

interface ProjectGalleryProps {
  title: string;
  screenshots: string[];
}

export function ProjectGallery({ title, screenshots }: ProjectGalleryProps) {
  const [failedImages, setFailedImages] = useState<Record<string, true>>({});

  const availableScreenshots = screenshots.filter((src) => !failedImages[src]);

  if (availableScreenshots.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg tablet:text-xl font-semibold text-[var(--primary)]">
        Screenshots
      </h2>
      <div className="grid grid-cols-1 gap-6 tablet:grid-cols-2">
        {availableScreenshots.map((src, index) => (
          <figure
            key={src}
            className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--card)] p-2"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[var(--bg)]">
              <Image
                src={src}
                alt={`${title} screenshot ${index + 1}`}
                fill
                sizes="(min-width: 960px) 520px, (min-width: 600px) 46vw, 92vw"
                referrerPolicy="no-referrer"
                className="object-contain"
                onError={() => {
                  setFailedImages((prev) => ({ ...prev, [src]: true }));
                }}
              />
            </div>
          </figure>
        ))}
      </div>
    </div>
  );
}
