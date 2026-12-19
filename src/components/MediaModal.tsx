import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import type { CreationItem } from '../data/portfolioData';
import { MediaArtwork } from './MediaArtwork';

interface MediaModalProps {
  item: CreationItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  currentIndex: number;
  totalCount: number;
}

export function MediaModal({
  item,
  onClose,
  onPrev,
  onNext,
  currentIndex,
  totalCount,
}: MediaModalProps) {
  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onPrev();
      if (event.key === 'ArrowRight') onNext();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose, onPrev, onNext]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="media-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4 border-b border-[#E4E7EC] px-6 py-4">
          <div className="flex items-center gap-2 text-xs text-[#6B7280] min-w-0">
            <span className="font-mono tabular-nums text-[#1D4ED8]">
              {String(currentIndex + 1).padStart(2, '0')} / {String(totalCount).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{item.categoryLabel}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E4E7EC] text-[#111827] transition-colors hover:bg-[#F2F4F7]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-start">
            {/* Media Frame */}
            <div className="overflow-hidden rounded-xl border border-[#E4E7EC] md:col-span-7">
              {item.youtubeId ? (
                <div className="aspect-video w-full bg-[#0F172A]">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${item.youtubeId}?rel=0`}
                    title={item.title}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block w-full"
                  aria-label={`Watch ${item.title} on Instagram`}
                >
                  <MediaArtwork item={item} compact={item.category === 'vaidik-nari'} />
                </a>
              )}
            </div>

            {/* Metadata & Actions */}
            <div className="flex flex-col justify-between md:col-span-5">
              <div>
                <p className="text-xs font-medium text-[#1D4ED8]">
                  {item.platform === 'youtube' ? item.channel : `Instagram · ${item.channel}`}
                </p>
                <h3
                  id="media-modal-title"
                  className="mt-2 font-display text-2xl font-bold tracking-tight text-[#111827]"
                >
                  {item.title}
                </h3>
                {item.captionTitle && (
                  <p className="mt-1.5 font-editorial text-sm italic text-[#4B5563]">
                    {item.captionTitle}
                  </p>
                )}

                <div className="mt-4 space-y-4 text-sm">
                  <div>
                    <p className="text-xs font-medium text-[#6B7280]">Role &amp; Contribution</p>
                    <p className="mt-1 leading-relaxed text-[#111827]">{item.role}</p>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-[#6B7280]">Summary</p>
                    <p className="mt-1 leading-relaxed text-[#4B5563]">{item.description}</p>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-[#6B7280]">Tools &amp; Craft</p>
                    <p className="mt-1 leading-relaxed text-[#374151]">
                      {item.tools.join(' · ')}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-[#E4E7EC] pt-5">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF]"
                >
                  <span>
                    {item.platform === 'youtube'
                      ? 'Open Track on YouTube'
                      : 'Watch Reel on Instagram'}
                  </span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                {item.platform === 'instagram' && (
                  <p className="mt-2 text-center text-[11px] text-[#6B7280]">
                    Click the thumbnail or button above to open the original reel on Instagram.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="flex items-center justify-between border-t border-[#E4E7EC] bg-[#FAFAFA] px-6 py-3.5">
          <button
            type="button"
            onClick={onPrev}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-[#111827] transition-colors hover:bg-[#ECEEF2]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Previous</span>
          </button>
          <span className="hidden text-[11px] text-[#6B7280] sm:inline">
            Use arrow keys to browse · ESC to close
          </span>
          <button
            type="button"
            onClick={onNext}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-[#111827] transition-colors hover:bg-[#ECEEF2]"
          >
            <span>Next</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
