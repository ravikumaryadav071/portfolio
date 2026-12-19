import { useState } from 'react';
import { ArrowUpRight, Film, Headphones, Play } from 'lucide-react';
import type { CreationItem } from '../data/portfolioData';

interface MediaArtworkProps {
  item: CreationItem;
  compact?: boolean;
  aspectClass?: string;
}

export function MediaArtwork({ item, compact = false, aspectClass }: MediaArtworkProps) {
  const [imgError, setImgError] = useState(false);

  const defaultAspect =
    item.category === 'vaidik-nari'
      ? compact
        ? 'aspect-[4/5]'
        : 'aspect-[9/14]'
      : item.category === 'music' || item.category === 'event-promos'
        ? 'aspect-video'
        : 'aspect-[4/5]';

  const frameClass = aspectClass ?? defaultAspect;

  return (
    <div className={`relative w-full overflow-hidden bg-[#0F172A] ${frameClass}`}>
      {!imgError ? (
        <img
          src={item.thumbnailUrl}
          alt={item.captionTitle ? `${item.title} — ${item.captionTitle}` : item.title}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#1E3A8A] to-[#0F172A] p-4 text-center text-white">
          {item.platform === 'youtube' ? (
            <Headphones className="h-7 w-7 text-blue-300" aria-hidden="true" />
          ) : (
            <Film className="h-7 w-7 text-blue-300" aria-hidden="true" />
          )}
          <p className="mt-2 font-display text-sm font-semibold">{item.shortLabel}</p>
        </div>
      )}

      {/* Measured gradient scrim for legible overlay controls */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/35"
      />

      {/* Top row: Platform & index */}
      <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-2 p-3 text-[11px] font-medium text-white/90">
        <span className="font-mono tabular-nums">
          {item.platform === 'youtube' ? `TRACK ${item.indexNumber}` : `REEL ${item.indexNumber}`}
        </span>
        <span className="truncate text-white/80">
          {item.platform === 'youtube' ? 'YouTube' : item.channel}
        </span>
      </div>

      {/* Center play affordance */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/92 text-[#111827] shadow-lg transition-transform duration-200 group-hover:scale-110 group-hover:bg-[#1D4ED8] group-hover:text-white">
          <Play className="h-4 w-4 fill-current pl-0.5" />
        </span>
      </div>

      {/* Bottom caption label */}
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3.5 text-white">
        <div className="min-w-0">
          <p className="truncate font-display text-sm font-semibold leading-tight">
            {item.shortLabel}
          </p>
          {item.captionTitle && (
            <p className="mt-0.5 truncate text-[11px] text-white/80">{item.captionTitle}</p>
          )}
        </div>
        <ArrowUpRight
          className="h-3.5 w-3.5 shrink-0 text-white/85 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
