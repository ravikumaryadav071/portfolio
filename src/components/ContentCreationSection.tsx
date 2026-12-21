import { useMemo, useState } from 'react';
import { ArrowUpRight, Info, LayoutGrid, List, Play } from 'lucide-react';
import {
  CREATIVE_WORKFLOW,
  CREATION_CATEGORIES,
  CREATION_ITEMS,
  type CreationCategory,
  type CreationItem,
} from '../data/portfolioData';
import { MediaArtwork } from './MediaArtwork';

interface ContentCreationSectionProps {
  onSelectCreation: (item: CreationItem) => void;
}

export function ContentCreationSection({ onSelectCreation }: ContentCreationSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | CreationCategory>('all');
  const [viewMode, setViewMode] = useState<'gallery' | 'index'>('gallery');
  const [playingTrackId, setPlayingTrackId] = useState<string | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return CREATION_ITEMS;
    return CREATION_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const vaidikReels = useMemo(
    () => CREATION_ITEMS.filter((i) => i.category === 'vaidik-nari'),
    []
  );
  const musicTracks = useMemo(
    () => CREATION_ITEMS.filter((i) => i.category === 'music'),
    []
  );
  const eventPromos = useMemo(
    () => CREATION_ITEMS.filter((i) => i.category === 'event-promos'),
    []
  );
  const wishes = useMemo(
    () => CREATION_ITEMS.filter((i) => i.category === 'wishes'),
    []
  );

  const showSection = (cat: CreationCategory) =>
    activeCategory === 'all' || activeCategory === cat;

  return (
    <section id="content-creation" className="scroll-mt-20 bg-[#FAFAFA] py-14 lg:py-20">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#1D4ED8]">Main Body of Work</p>
            <h2 className="mt-2 font-display text-[clamp(2rem,3.5vw,3rem)] font-bold leading-[1.1] tracking-tight text-[#111827]">
              Multimedia &amp; Content Creation
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
              Spiritual short-form reels, original AI-assisted songs, event promos, and animated greetings. Play YouTube tracks directly on the page or click any Instagram reel thumbnail to watch the original post.
            </p>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center gap-1 self-start rounded-lg bg-[#ECEEF2] p-1 lg:self-auto">
            <button
              type="button"
              onClick={() => setViewMode('gallery')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                viewMode === 'gallery'
                  ? 'bg-white text-[#111827] shadow-sm'
                  : 'text-[#4B5563] hover:text-[#111827]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Gallery</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('index')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                viewMode === 'index'
                  ? 'bg-white text-[#111827] shadow-sm'
                  : 'text-[#4B5563] hover:text-[#111827]'
              }`}
            >
              <List className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Index</span>
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter content creation works"
          className="mt-8 flex flex-wrap items-center gap-1.5 border-b border-[#E4E7EC] pb-5"
        >
          {CREATION_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'bg-[#111827] text-white'
                    : 'bg-white text-[#4B5563] border border-[#E4E7EC] hover:border-[#111827]/40 hover:text-[#111827]'
                }`}
              >
                {cat.label}{' '}
                <span className={`ml-1 tabular-nums ${isActive ? 'text-white/75' : 'text-[#6B7280]'}`}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Gallery View */}
        {viewMode === 'gallery' ? (
          <div className="mt-12 space-y-20">
            {/* Chapter 1: Vaidik Nari Series */}
            {showSection('vaidik-nari') && (
              <div>
                <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                  <div>
                    <h3 className="font-display text-2xl font-bold tracking-tight text-[#111827]">
                      01. Vaidik Nari Series
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4B5563]">
                      Edited scripts into short formats, generated voiceovers, managed audio editing in Audacity, and composed/generated background music via Suno AI.
                    </p>
                  </div>
                  <p className="text-xs text-[#6B7280] whitespace-nowrap shrink-0">
                    7 Instagram Reels · @djjssantulan
                  </p>
                </div>

                {/* Highlighted First Reel */}
                {(() => {
                  const featuredReel = vaidikReels.find((r) => r.indexNumber === '01');
                  if (!featuredReel) return null;
                  return (
                    <article className="group mt-8 grid grid-cols-1 overflow-hidden rounded-2xl border border-[#1D4ED8]/35 bg-white md:grid-cols-12">
                      <a
                        href={featuredReel.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block md:col-span-4 lg:col-span-3"
                        aria-label={`Watch ${featuredReel.title} on Instagram`}
                      >
                        <MediaArtwork item={featuredReel} compact />
                      </a>
                      <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-8 lg:col-span-9">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#1D4ED8] font-medium">
                            <span>Highlighted Reel</span>
                            <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
                            <span>{featuredReel.channel}</span>
                            <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
                            <span className="font-mono tabular-nums">REEL 01</span>
                          </div>
                          <h4 className="mt-2 font-display text-xl font-bold tracking-tight text-[#111827] sm:text-2xl">
                            {featuredReel.shortLabel} — {featuredReel.captionTitle}
                          </h4>
                          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#4B5563]">
                            {featuredReel.description}
                          </p>
                          <p className="mt-4 text-xs text-[#6B7280]">
                            {featuredReel.tools.join(' · ')}
                          </p>
                        </div>

                        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#F2F4F7] pt-4 text-xs">
                          <a
                            href={featuredReel.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-4 py-2 font-semibold text-white transition-colors hover:bg-[#1E40AF] whitespace-nowrap"
                          >
                            <span>Watch Featured Reel</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                          <button
                            type="button"
                            onClick={() => onSelectCreation(featuredReel)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E4E7EC] px-4 py-2 font-semibold text-[#111827] transition-colors hover:border-[#111827] whitespace-nowrap"
                          >
                            <Info className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Inspect Details</span>
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })()}

                <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                  {vaidikReels
                    .filter((item) => item.indexNumber !== '01')
                    .map((item) => (
                    <article
                      key={item.id}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-[#E4E7EC] bg-white transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#1D4ED8]/50"
                    >
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block w-full"
                        aria-label={`Watch ${item.title} on Instagram`}
                      >
                        <MediaArtwork item={item} />
                      </a>
                      <div className="flex flex-1 flex-col justify-between p-3.5">
                        <div>
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-display text-sm font-semibold text-[#111827] hover:text-[#1D4ED8] transition-colors"
                          >
                            {item.shortLabel}
                          </a>
                          <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-[#6B7280]">
                            {item.captionTitle ?? 'Script · Voice · Music'}
                          </p>
                        </div>
                        <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#F2F4F7] pt-2.5 text-xs">
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-[#1D4ED8] hover:underline"
                          >
                            <span>Watch</span>
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          </a>
                          <button
                            type="button"
                            onClick={() => onSelectCreation(item)}
                            className="inline-flex items-center gap-1 text-[11px] font-medium text-[#6B7280] hover:text-[#111827]"
                            aria-label={`Details for ${item.title}`}
                          >
                            <Info className="h-3 w-3" aria-hidden="true" />
                            <span>Info</span>
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {/* Chapter 2: Music Composition & Song Generation (Inline YouTube Player + Thumbnail) */}
            {showSection('music') && (
              <div className={activeCategory === 'all' ? 'border-t border-[#E4E7EC] pt-16' : ''}>
                <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                  <div>
                    <h3 className="font-display text-2xl font-bold tracking-tight text-[#111827]">
                      02. Music Composition &amp; Song Generation
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4B5563]">
                      Written, composed, and generated original AI-assisted music and vocals. Click any video thumbnail to play the YouTube song right here.
                    </p>
                  </div>
                  <p className="text-xs text-[#6B7280] whitespace-nowrap shrink-0">
                    3 Original Tracks · YouTube
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                  {musicTracks.map((item) => {
                    const isPlayingInline = playingTrackId === item.id && Boolean(item.youtubeId);
                    return (
                      <article
                        key={item.id}
                        className="group flex flex-col overflow-hidden rounded-2xl border border-[#E4E7EC] bg-white transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#1D4ED8]/50"
                      >
                        {isPlayingInline ? (
                          <div className="aspect-video w-full bg-[#0F172A]">
                            <iframe
                              src={`https://www.youtube-nocookie.com/embed/${item.youtubeId}?autoplay=1&rel=0`}
                              title={item.title}
                              className="h-full w-full"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                            />
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setPlayingTrackId(item.id)}
                            className="block w-full text-left"
                            aria-label={`Play ${item.title} inline`}
                          >
                            <MediaArtwork item={item} />
                          </button>
                        )}

                        <div className="flex flex-1 flex-col justify-between p-5">
                          <div>
                            <div className="flex items-center gap-2 text-xs text-[#6B7280]">
                              <span className="font-mono tabular-nums text-[#1D4ED8]">
                                {item.indexNumber}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{item.channel}</span>
                            </div>
                            <h4 className="mt-2 font-display text-lg font-semibold leading-snug text-[#111827]">
                              {item.captionTitle ?? item.shortLabel}
                            </h4>
                            <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
                              {item.role}
                            </p>
                          </div>

                          <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#F2F4F7] pt-3.5 text-xs">
                            <div className="flex items-center gap-3">
                              <button
                                type="button"
                                onClick={() =>
                                  setPlayingTrackId(isPlayingInline ? null : item.id)
                                }
                                className="inline-flex items-center gap-1.5 font-semibold text-[#111827] hover:text-[#1D4ED8] transition-colors"
                              >
                                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>{isPlayingInline ? 'Stop Player' : 'Play Here'}</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => onSelectCreation(item)}
                                className="font-medium text-[#6B7280] hover:text-[#111827]"
                              >
                                Details
                              </button>
                            </div>
                            <a
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-medium text-[#1D4ED8] hover:underline whitespace-nowrap"
                            >
                              <span>YouTube</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Chapter 3: Event Promos & Video Production */}
            {showSection('event-promos') && (
              <div className={activeCategory === 'all' ? 'border-t border-[#E4E7EC] pt-16' : ''}>
                <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                  <div>
                    <h3 className="font-display text-2xl font-bold tracking-tight text-[#111827]">
                      03. Event Promos &amp; Video Production
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4B5563]">
                      Promotional drama generation using Google Veo edited in Clipchamp, alongside custom theme song generation refined through iterative feedback.
                    </p>
                  </div>
                  <p className="text-xs text-[#6B7280] whitespace-nowrap shrink-0">
                    2 Featured Reels · Instagram
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
                  {eventPromos.map((item) => (
                    <article
                      key={item.id}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-[#E4E7EC] bg-white transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#1D4ED8]/50"
                    >
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block w-full"
                        aria-label={`Watch ${item.title} on Instagram`}
                      >
                        <MediaArtwork item={item} />
                      </a>
                      <div className="flex items-center justify-between gap-4 p-5">
                        <div className="min-w-0">
                          <h4 className="font-display text-base font-semibold text-[#111827]">
                            {item.shortLabel}
                          </h4>
                          <p className="mt-0.5 text-xs text-[#4B5563]">{item.description}</p>
                        </div>
                        <div className="flex shrink-0 items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onSelectCreation(item)}
                            className="rounded-lg border border-[#E4E7EC] px-3 py-2 text-xs font-medium text-[#4B5563] hover:border-[#111827] hover:text-[#111827] transition-colors whitespace-nowrap"
                          >
                            Details
                          </button>
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg bg-[#111827] px-3 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8] transition-colors whitespace-nowrap"
                          >
                            <span>Watch</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {/* Chapter 4: Animated Greetings & Multimedia Wishes (All 9 with real clickable Instagram thumbnails) */}
            {showSection('wishes') && (
              <div className={activeCategory === 'all' ? 'border-t border-[#E4E7EC] pt-16' : ''}>
                <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                  <div>
                    <h3 className="font-display text-2xl font-bold tracking-tight text-[#111827]">
                      04. Animated Greetings &amp; Multimedia Wishes
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4B5563]">
                      Eleven published greeting reels spanning concept development, visual design, motion animation, editing, and original music composition. Click any thumbnail to watch on Instagram.
                    </p>
                  </div>
                  <p className="text-xs text-[#6B7280] whitespace-nowrap shrink-0">
                    11 Instagram Reels · @djjsworld
                  </p>
                </div>

                {/* Featured Full-Cycle Wish 1 */}
                {wishes[0] && (
                  <article className="group mt-8 grid grid-cols-1 overflow-hidden rounded-2xl border border-[#E4E7EC] bg-white md:grid-cols-12 transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#1D4ED8]/50">
                    <a
                      href={wishes[0].url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block md:col-span-4 lg:col-span-3"
                      aria-label={`Watch ${wishes[0].title} on Instagram`}
                    >
                      <MediaArtwork item={wishes[0]} aspectClass="aspect-[4/5]" />
                    </a>
                    <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-8 lg:col-span-9">
                      <div>
                        <p className="text-xs font-medium text-[#1D4ED8]">
                          Full End-to-End Production · @djjsworld
                        </p>
                        <h4 className="mt-2 font-display text-xl font-bold tracking-tight text-[#111827] sm:text-2xl">
                          {wishes[0].shortLabel} — {wishes[0].captionTitle}
                        </h4>
                        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#4B5563]">
                          {wishes[0].description}
                        </p>
                        <p className="mt-4 text-xs text-[#6B7280]">
                          {wishes[0].tools.join(' · ')}
                        </p>
                      </div>
                      <div className="mt-6 flex items-center justify-between border-t border-[#F2F4F7] pt-4 text-xs">
                        <button
                          type="button"
                          onClick={() => onSelectCreation(wishes[0])}
                          className="font-semibold text-[#111827] hover:text-[#1D4ED8] transition-colors"
                        >
                          Details
                        </button>
                        <a
                          href={wishes[0].url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-[#1D4ED8] hover:underline"
                        >
                          <span>Watch Reel</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </article>
                )}

                {/* Wishes 2–11 in a 2x5 Grid (2 columns, 5 rows) */}
                <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {wishes.slice(1).map((item) => (
                    <article
                      key={item.id}
                      className="group flex overflow-hidden rounded-2xl border border-[#E4E7EC] bg-white transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#1D4ED8]/50"
                    >
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block w-32 shrink-0 sm:w-40"
                        aria-label={`Watch ${item.title} on Instagram`}
                      >
                        <MediaArtwork item={item} aspectClass="h-full min-h-[150px] aspect-[4/5]" />
                      </a>
                      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                        <div>
                          <div className="flex items-center gap-2 text-[11px] text-[#6B7280]">
                            <span className="font-mono tabular-nums text-[#1D4ED8]">
                              WISH {item.indexNumber}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{item.channel}</span>
                          </div>
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-1 block font-display text-base font-semibold leading-snug text-[#111827] hover:text-[#1D4ED8] transition-colors"
                          >
                            {item.shortLabel}
                            {item.captionTitle ? ` — ${item.captionTitle}` : ''}
                          </a>
                          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#4B5563]">
                            {item.role}
                          </p>
                        </div>
                        <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#F2F4F7] pt-3 text-xs">
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-[#1D4ED8] hover:underline"
                          >
                            <span>Watch Reel</span>
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          </a>
                          <button
                            type="button"
                            onClick={() => onSelectCreation(item)}
                            className="inline-flex items-center gap-1 text-[11px] font-medium text-[#6B7280] hover:text-[#111827]"
                            aria-label={`Details for ${item.title}`}
                          >
                            <Info className="h-3 w-3" aria-hidden="true" />
                            <span>Info</span>
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Index View: Clean Monograph Table with Thumbnail Previews */
          <div className="mt-8 overflow-x-auto rounded-2xl border border-[#E4E7EC] bg-white">
            <table className="w-full min-w-[740px] text-left text-sm">
              <thead>
                <tr className="border-b border-[#E4E7EC] bg-[#FAFAFA] text-xs font-medium text-[#6B7280]">
                  <th className="px-5 py-3.5 w-14">No.</th>
                  <th className="px-5 py-3.5 w-20">Preview</th>
                  <th className="px-5 py-3.5">Title</th>
                  <th className="px-5 py-3.5">Series</th>
                  <th className="px-5 py-3.5">Scope</th>
                  <th className="px-5 py-3.5 text-right">Link</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2F4F7]">
                {filteredItems.map((item, idx) => (
                  <tr key={item.id} className="transition-colors hover:bg-[#FAFAFA]">
                    <td className="px-5 py-3.5 font-mono text-xs tabular-nums text-[#6B7280]">
                      {String(idx + 1).padStart(2, '0')}
                    </td>
                    <td className="px-5 py-3.5">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block h-12 w-16 overflow-hidden rounded-lg border border-[#E4E7EC] bg-[#0F172A]"
                        aria-label={`Open ${item.title}`}
                      >
                        <img
                          src={item.thumbnailUrl}
                          alt={item.title}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      </a>
                    </td>
                    <td className="px-5 py-3.5">
                      <button
                        type="button"
                        onClick={() => onSelectCreation(item)}
                        className="font-display font-semibold text-[#111827] hover:text-[#1D4ED8] transition-colors text-left"
                      >
                        {item.title}
                      </button>
                      {item.captionTitle && (
                        <p className="mt-0.5 text-xs text-[#6B7280]">{item.captionTitle}</p>
                      )}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-[#4B5563] whitespace-nowrap">
                      {item.categoryLabel}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-[#4B5563] max-w-xs">
                      {item.role}
                    </td>
                    <td className="px-5 py-3.5 text-right whitespace-nowrap">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] hover:underline"
                      >
                        <span>{item.platform === 'youtube' ? 'YouTube' : 'Instagram'}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Creative Production Workflow Band */}
        <div className="mt-20 border-t border-[#E4E7EC] pt-14">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium text-[#1D4ED8]">Production Process</p>
              <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-[#111827] sm:text-2xl">
                End-to-End Content Workflow
              </h3>
            </div>
            <p className="text-xs text-[#6B7280]">From script adaptation to published reel</p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CREATIVE_WORKFLOW.map((stage) => (
              <div
                key={stage.step}
                className="flex flex-col justify-between rounded-2xl border border-[#E4E7EC] bg-white p-6"
              >
                <div>
                  <span className="font-mono text-xs tabular-nums text-[#1D4ED8]">
                    {stage.step}
                  </span>
                  <h4 className="mt-2 font-display text-base font-semibold text-[#111827]">
                    {stage.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                    {stage.detail}
                  </p>
                </div>
                <p className="mt-5 border-t border-[#F2F4F7] pt-3 text-xs font-medium text-[#6B7280]">
                  {stage.tools}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
