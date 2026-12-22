"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

type VkVideoEmbedProps = {
  oid: string;
  id: string;
  title: string;
  pageUrl: string;
  posterSrc: string;
  className?: string;
};

const VkVideoEmbed = ({
  oid,
  id,
  title,
  pageUrl,
  posterSrc,
  className,
}: VkVideoEmbedProps) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const embedSrc = `https://vk.com/video_ext.php?oid=${oid}&id=${id}&hd=2${
    isPlaying ? "&autoplay=1" : ""
  }`;

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <h2 className="text-xl sm:text-2xl font-bold">{title}</h2>
      <div className="relative w-full overflow-hidden rounded-3xl bg-black aspect-video">
        {isPlaying ? (
          <iframe
            src={embedSrc}
            className="absolute inset-0 h-full w-full"
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture; screen-wake-lock;"
            allowFullScreen
            title={title}
          />
        ) : (
          <button
            type="button"
            onClick={() => setIsPlaying(true)}
            className="group absolute inset-0"
            aria-label={`Смотреть видео: ${title}`}
          >
            <Image
              src={posterSrc}
              alt={title}
              fill
              sizes="(max-width: 900px) 100vw, 900px"
              className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              priority={false}
            />
            <span className="absolute inset-0 bg-black/25 transition-colors group-hover:bg-black/35" />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform duration-200 group-hover:scale-105 sm:h-20 sm:w-20">
                <svg
                  viewBox="0 0 24 24"
                  className="ml-1 h-8 w-8 fill-current sm:h-9 sm:w-9"
                  aria-hidden
                >
                  <path d="M8 5.14v13.72L19.5 12 8 5.14z" />
                </svg>
              </span>
            </span>
          </button>
        )}
      </div>
      <a
        href={pageUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm text-primary underline underline-offset-4 w-fit"
      >
        Открыть во ВКонтакте
      </a>
    </div>
  );
};

export default VkVideoEmbed;
