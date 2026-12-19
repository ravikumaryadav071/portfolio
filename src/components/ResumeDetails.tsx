import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, Mail, MapPin, Phone } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  REFEREES,
  RESUME_URL,
} from '../data/portfolioData';

export function ResumeDetails() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      {/* Supporting Experience, Education & Certifications */}
      <section
        id="experience"
        className="scroll-mt-20 border-t border-[#E4E7EC] bg-white py-16 lg:py-20"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            {/* Work Experience */}
            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-[#1D4ED8]">Background</p>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
                Work Experience
              </h2>

              <div className="mt-8 divide-y divide-[#E4E7EC]">
                {EXPERIENCE.map((item) => (
                  <div key={item.company} className="py-6 first:pt-0 last:pb-0">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                      <h3 className="font-display text-lg font-semibold text-[#111827]">
                        {item.company}
                        <span className="font-normal text-[#6B7280]"> · {item.location}</span>
                      </h3>
                      <span className="text-xs text-[#6B7280] tabular-nums whitespace-nowrap shrink-0">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-[#1D4ED8]">{item.role}</p>
                    <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">{item.summary}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Education & Certifications */}
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-[#1D4ED8]">Academic Profile</p>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
                Education
              </h2>

              <div className="mt-8 space-y-6">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.institution}
                    className="rounded-2xl border border-[#E4E7EC] bg-[#FAFAFA] p-5"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-base font-semibold text-[#111827]">
                        {edu.institution}
                      </h3>
                      <span className="text-xs text-[#6B7280] tabular-nums whitespace-nowrap shrink-0">
                        {edu.period}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm font-medium text-[#374151]">{edu.degree}</p>
                    <p className="mt-1 text-xs text-[#6B7280]">{edu.note}</p>
                  </div>
                ))}
              </div>

              <div className="mt-10 border-t border-[#E4E7EC] pt-8">
                <h3 className="font-display text-lg font-semibold text-[#111827]">
                  Online Certifications
                </h3>
                <ul className="mt-4 divide-y divide-[#F2F4F7] text-sm text-[#374151]">
                  {CERTIFICATIONS.map((cert) => (
                    <li key={cert} className="py-2.5">
                      {cert}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Referees */}
      <section
        id="contact"
        className="scroll-mt-20 border-t border-[#E4E7EC] bg-[#FAFAFA] py-16 lg:py-20"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Direct Contact */}
            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-[#1D4ED8]">Get in Touch</p>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
                Contact Details
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#4B5563]">
                Available for multimedia content creation, AI-assisted audio and video production, and software or mathematical modeling collaborations.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#E4E7EC] bg-white p-5">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-xs font-medium text-[#6B7280]">
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      Email
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] hover:underline"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="mt-2 block break-all font-display text-sm font-semibold text-[#111827] hover:text-[#1D4ED8] transition-colors"
                  >
                    {PROFILE.email}
                  </a>
                </div>

                <div className="rounded-2xl border border-[#E4E7EC] bg-white p-5">
                  <span className="inline-flex items-center gap-2 text-xs font-medium text-[#6B7280]">
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    Phone
                  </span>
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                    className="mt-2 block font-display text-sm font-semibold tabular-nums text-[#111827] hover:text-[#1D4ED8] transition-colors"
                  >
                    {PROFILE.phone}
                  </a>
                </div>

                <div className="rounded-2xl border border-[#E4E7EC] bg-white p-5">
                  <span className="inline-flex items-center gap-2 text-xs font-medium text-[#6B7280]">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    Location &amp; Profile
                  </span>
                  <p className="mt-2 font-display text-sm font-semibold text-[#111827]">
                    {PROFILE.location}
                    <span className="font-normal text-[#6B7280]"> · DOB: {PROFILE.dob}</span>
                  </p>
                </div>

                <div className="flex flex-col justify-between rounded-2xl border border-[#E4E7EC] bg-white p-5">
                  <span className="text-xs font-medium text-[#6B7280]">Links</span>
                  <div className="mt-2 flex flex-wrap items-center gap-4 text-sm font-semibold">
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#1D4ED8] hover:underline"
                    >
                      <span>LinkedIn</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={RESUME_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#111827] hover:text-[#1D4ED8] transition-colors"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Resume PDF</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Referees */}
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-[#1D4ED8]">References</p>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
                Referees
              </h2>

              <div className="mt-8 space-y-4">
                {REFEREES.map((ref) => (
                  <div
                    key={ref.email}
                    className="rounded-2xl border border-[#E4E7EC] bg-white p-6"
                  >
                    <h3 className="font-display text-base font-semibold text-[#111827]">
                      {ref.name}
                    </h3>
                    <p className="mt-1 text-sm text-[#4B5563]">
                      {ref.role}, {ref.institution}
                    </p>
                    <a
                      href={`mailto:${ref.email}`}
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#1D4ED8] hover:underline"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{ref.email}</span>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#E4E7EC] bg-white py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-xs text-[#6B7280] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#content-creation" className="hover:text-[#111827] transition-colors">
              Content Creation
            </a>
            <a href="#highlights" className="hover:text-[#111827] transition-colors">
              Projects &amp; Skills
            </a>
            <a href="#experience" className="hover:text-[#111827] transition-colors">
              Experience
            </a>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#111827] transition-colors"
            >
              Resume PDF
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
