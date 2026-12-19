import { ArrowDownRight, ArrowUpRight, Mail, MapPin, Download } from 'lucide-react';
import {
  CREATION_ITEMS,
  KEY_PROJECTS,
  PROFILE,
  RESUME_URL,
  SKILL_GROUPS,
  type ProjectItem,
} from '../data/portfolioData';

interface HeroAndHighlightsProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function IntroHero({ onSelectProject }: HeroAndHighlightsProps) {
  const creativeToolsCount = SKILL_GROUPS[0].items.length;

  return (
    <section id="top" className="border-b border-[#E4E7EC] bg-[#FAFAFA]">
      <div className="mx-auto max-w-6xl px-6 pt-12 pb-10 lg:pt-16 lg:pb-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Column: Identity & Statement */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-medium text-[#1D4ED8] tracking-wide">
                Multimedia Content Creator · AI &amp; Software Engineer
              </p>

              <h1 className="mt-4 font-display text-[clamp(2.5rem,4.5vw,3.9rem)] font-bold leading-[1.06] tracking-tight text-[#111827]">
                {PROFILE.name}
              </h1>

              <p className="mt-5 max-w-xl font-editorial text-lg leading-relaxed text-[#374151] sm:text-xl">
                {PROFILE.statement}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#4B5563]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#6B7280]" aria-hidden="true" />
                  {PROFILE.location}
                </span>
                <span aria-hidden="true" className="text-[#CBD5E1]">
                  ·
                </span>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#1D4ED8] transition-colors"
                >
                  <Mail className="h-3.5 w-3.5 text-[#6B7280]" aria-hidden="true" />
                  {PROFILE.email}
                </a>
                <span aria-hidden="true" className="text-[#CBD5E1]">
                  ·
                </span>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#1D4ED8] transition-colors"
                >
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#content-creation"
                className="inline-flex items-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] whitespace-nowrap shrink-0"
              >
                <span>Explore Content Creation</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#D1D5DB] bg-white px-5 py-3 text-sm font-semibold text-[#111827] transition-colors hover:border-[#111827] whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>View Resume</span>
              </a>
            </div>
          </div>

          {/* Right Column: Top-of-Page Spotlight on Key Projects & Core Skills */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E4E7EC] bg-white p-6 sm:p-8 lg:col-span-6">
            <div>
              <div className="flex items-baseline justify-between gap-4 border-b border-[#E4E7EC] pb-4">
                <h2 className="font-display text-lg font-semibold tracking-tight text-[#111827]">
                  Key Projects &amp; Skills Snapshot
                </h2>
                <a
                  href="#highlights"
                  className="text-xs font-medium text-[#1D4ED8] hover:underline whitespace-nowrap shrink-0"
                >
                  Full details
                </a>
              </div>

              <div className="divide-y divide-[#F2F4F7]">
                {KEY_PROJECTS.map((project, index) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="group flex w-full items-start justify-between gap-4 py-4 text-left transition-colors hover:bg-[#FAFAFA]"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-xs text-[#6B7280]">
                        <span className="font-mono tabular-nums text-[#1D4ED8]">
                          0{index + 1}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{project.type}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{project.period}</span>
                      </div>
                      <p className="mt-1 font-display text-sm font-semibold text-[#111827] group-hover:text-[#1D4ED8] transition-colors">
                        {project.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                        {project.description}
                      </p>
                    </div>
                    <ArrowUpRight
                      className="mt-1 h-4 w-4 shrink-0 text-[#9CA3AF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1D4ED8]"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 border-t border-[#E4E7EC] pt-4">
              <p className="text-xs font-medium text-[#6B7280]">Core Tools &amp; Stack</p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#111827]">
                Audacity · Suno AI · ElevenLabs · Google Veo/Omni · Kling AI · Clipchamp · Python · Flutter · DRF · Deep Learning
              </p>
            </div>
          </div>
        </div>

        {/* Full-Width Factual Summary Strip */}
        <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#E4E7EC] pt-8 sm:grid-cols-4">
          <div>
            <p className="font-display text-2xl font-bold tabular-nums text-[#111827] sm:text-3xl">
              {CREATION_ITEMS.length}
            </p>
            <p className="mt-1 text-xs text-[#6B7280]">Published content works</p>
          </div>
          <div>
            <p className="font-display text-2xl font-bold tabular-nums text-[#111827] sm:text-3xl">
              4
            </p>
            <p className="mt-1 text-xs text-[#6B7280]">Multimedia series &amp; formats</p>
          </div>
          <div>
            <p className="font-display text-2xl font-bold tabular-nums text-[#111827] sm:text-3xl">
              {KEY_PROJECTS.length}
            </p>
            <p className="mt-1 text-xs text-[#6B7280]">Featured engineering &amp; AI projects</p>
          </div>
          <div>
            <p className="font-display text-2xl font-bold tabular-nums text-[#111827] sm:text-3xl">
              {creativeToolsCount}
            </p>
            <p className="mt-1 text-xs text-[#6B7280]">Creative production tools</p>
          </div>
        </div>
      </div>

      {/* Subtle Editorial Marquee Divider */}
      <div
        aria-hidden="true"
        className="marquee-container overflow-hidden border-t border-[#E4E7EC] bg-[#111827] py-3 text-xs font-medium tracking-wide text-white/80"
      >
        <div className="marquee-track">
          {Array.from({ length: 2 }).map((_, dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8 whitespace-nowrap">
              <span>Vaidik Nari Series</span>
              <span className="text-blue-400">·</span>
              <span>Music Composition &amp; Song Generation</span>
              <span className="text-blue-400">·</span>
              <span>Event Promos &amp; AI Video Production</span>
              <span className="text-blue-400">·</span>
              <span>Animated Greetings &amp; Multimedia Wishes</span>
              <span className="text-blue-400">·</span>
              <span>Audacity · Suno AI · ElevenLabs · Google Veo · Kling AI · Clipchamp</span>
              <span className="text-blue-400">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProjectsAndSkillsSection({ onSelectProject }: HeroAndHighlightsProps) {
  return (
    <section id="highlights" className="scroll-mt-20 border-t border-[#E4E7EC] bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium text-[#1D4ED8]">Engineering &amp; Technical Profile</p>
            <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
              Key Projects &amp; Skills
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#4B5563]">
            Independent software builds, deep learning research, and the creative and engineering toolset supporting the portfolio.
          </p>
        </div>

        {/* 3-Column Projects Row */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {KEY_PROJECTS.map((project, index) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              className="group flex flex-col justify-between rounded-2xl border border-[#E4E7EC] bg-[#FAFAFA] p-6 text-left transition-colors hover:border-[#1D4ED8]/50 hover:bg-white"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#6B7280]">
                  <span className="font-mono tabular-nums text-[#1D4ED8]">0{index + 1}</span>
                  <span className="tabular-nums">{project.period}</span>
                </div>
                <h3 className="mt-3 font-display text-base font-semibold leading-snug text-[#111827] group-hover:text-[#1D4ED8] transition-colors">
                  {project.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#6B7280]">{project.type}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                  {project.description}
                </p>
              </div>
              <div className="mt-5 border-t border-[#E4E7EC] pt-3 text-xs text-[#4B5563]">
                {project.stack.join(' · ')}
              </div>
            </button>
          ))}
        </div>

        {/* 4-Column Unboxed Skills Matrix */}
        <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[#E4E7EC] pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((group) => (
            <div key={group.category}>
              <h3 className="font-display text-sm font-semibold text-[#111827]">
                {group.category}
              </h3>
              <p className="mt-0.5 text-xs text-[#6B7280]">{group.focus}</p>
              <p className="mt-3 text-sm leading-7 text-[#374151]">
                {group.items.join(' · ')}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
