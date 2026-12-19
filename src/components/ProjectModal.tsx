import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E4E7EC] px-6 py-4">
          <p className="text-xs font-medium text-[#1D4ED8]">{project.type}</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E4E7EC] text-[#111827] hover:bg-[#F2F4F7]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6">
          <p className="text-xs text-[#6B7280] tabular-nums">{project.period}</p>
          <h3
            id="project-modal-title"
            className="mt-1.5 font-display text-2xl font-bold leading-tight tracking-tight text-[#111827]"
          >
            {project.title}
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-[#374151]">{project.description}</p>

          <div className="mt-6 border-t border-[#E4E7EC] pt-5">
            <p className="text-xs font-medium text-[#6B7280]">Key Focus</p>
            <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[#4B5563]">
              {project.highlights.map((line) => (
                <li key={line} className="flex gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1D4ED8]" aria-hidden="true" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 border-t border-[#E4E7EC] pt-5">
            <p className="text-xs font-medium text-[#6B7280]">Technologies &amp; Concepts</p>
            <p className="mt-1.5 text-sm text-[#111827]">{project.stack.join(' · ')}</p>
          </div>

          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg bg-[#111827] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1D4ED8] transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
