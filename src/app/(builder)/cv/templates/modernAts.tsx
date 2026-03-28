'use client';

import React from 'react';

import { cn } from '@/ui/lib/utils';
import { useCVStore } from '@/ui/store/use-cv-store';
import { ChevronDown, ChevronUp, MoveVertical, Trash2 } from 'lucide-react';

interface ModernAtsProps {
  data: any;
  config: {
    fontSize: number;
    lineHeight: number;
    fontFamily: string;
    margins: { x: number; y: number };
  };
}

export const ModernAts: React.FC<ModernAtsProps> = ({ config }) => {
  const {
    personalInfo,
    experiences,
    projects,
    education,
    skills,
    organizations, // Tambahkan ini
    sectionOrder,
    customSections,
    pageBreaks,
    reorderSection,
    togglePageBreak,
    updatePageBreak,
  } = useCVStore();

  const imgCfg = personalInfo.imageConfig;

  // --- HELPERS ---
  const formatUrl = (url: string) => {
    if (!url) return '';
    const cleanUrl = url.trim();
    return cleanUrl.startsWith('http') ? cleanUrl : `https://${cleanUrl}`;
  };

  const renderBulletPoints = (content: string | undefined) => {
    if (!content) return null;
    return (
      <ul className="ml-4 list-disc space-y-0.5 text-justify text-[12px] font-normal text-black">
        {content
          .split('\n')
          .filter((line: string) => line.trim())
          .map((item: string, idx: number) => (
            <li key={idx} className="pl-1">
              {item.replace(/^[•\-\*]\s*/, '')}
            </li>
          ))}
      </ul>
    );
  };

  const renderSectionContent = (id: string) => {
    if (id.startsWith('custom-')) {
      const custom = customSections.find((s: any) => s.id === id);
      if (!custom || (!custom.title && !custom.content)) return null;
      return (
        <section className="mb-5">
          <h2 className="mb-2 border-b border-gray-900 text-[12px] font-bold tracking-widest text-black uppercase">
            {custom.title || 'Untitled Section'}
          </h2>
          {renderBulletPoints(custom.content)}
        </section>
      );
    }

    switch (id) {
      case 'personal':
        return (
          <header className="relative mb-6 flex flex-col items-center text-center">
            {personalInfo.profileImage && imgCfg?.enabled && (
              <div
                className="absolute top-0 overflow-hidden border border-gray-900 bg-gray-50 shadow-sm transition-all duration-300"
                style={{
                  width: `${imgCfg.size || 80}px`,
                  height: `${(imgCfg.size || 80) * 1.2}px`,
                  right: imgCfg.position === 'right' ? 0 : 'auto',
                  left: imgCfg.position === 'left' ? 0 : 'auto',
                  filter: imgCfg.grayscale ? 'grayscale(1)' : 'none',
                  transform: `scale(${imgCfg.scale || 1}) translate(${imgCfg.x || 0}px, ${imgCfg.y || 0}px)`,
                }}
              >
                <img
                  src={personalInfo.profileImage}
                  alt="Profile"
                  className="h-full w-full object-cover"
                />
              </div>
            )}
            <div className="mb-4 w-full border-b-2 border-gray-900 pb-4">
              <h1 className="mb-1 text-3xl font-bold tracking-tight text-black uppercase">
                {personalInfo.fullName || 'Your Name'}
              </h1>
              <p className="mb-2 text-base font-medium tracking-wide text-gray-800 uppercase">
                {personalInfo.jobTitle || 'Full Stack Developer'}
              </p>
              <div
                className="mx-auto flex flex-wrap justify-center gap-x-2 text-[11px] text-black"
                style={{ maxWidth: personalInfo.profileImage && imgCfg?.enabled ? '75%' : '100%' }}
              >
                {personalInfo.phone && <span>{personalInfo.phone}</span>}
                {personalInfo.email && (
                  <span className="flex items-center">
                    <span className="mx-1">|</span>
                    <a href={`mailto:${personalInfo.email}`} className="underline">
                      {personalInfo.email}
                    </a>
                  </span>
                )}
                {personalInfo.links?.linkedin && (
                  <span className="flex items-center">
                    <span className="mx-1">|</span>
                    <a
                      href={formatUrl(personalInfo.links.linkedin)}
                      target="_blank"
                      rel="noreferrer"
                      className="italic underline"
                    >
                      LinkedIn
                    </a>
                  </span>
                )}
                {personalInfo.links?.github && (
                  <span className="flex items-center">
                    <span className="mx-1">|</span>
                    <a
                      href={formatUrl(personalInfo.links.github)}
                      target="_blank"
                      rel="noreferrer"
                      className="italic underline"
                    >
                      GitHub
                    </a>
                  </span>
                )}
              </div>
            </div>
            {personalInfo.summary && (
              <div className="mb-2 w-full text-justify text-[12px] leading-relaxed text-black">
                <p>{personalInfo.summary}</p>
              </div>
            )}
          </header>
        );

      case 'experience':
        return (
          experiences?.length > 0 && (
            <section className="mb-5 text-left">
              <h2 className="mb-3 border-b border-gray-900 text-[12px] font-bold tracking-widest text-black uppercase">
                Experience
              </h2>
              {experiences.map((exp: any) => (
                <div key={exp.id} className="mb-4">
                  <div className="flex justify-between text-[13px] font-bold">
                    <span>{exp.position}</span>
                    <span>{exp.startDate}</span>
                  </div>
                  <div className="mb-1 flex justify-between text-[12px] text-gray-900 italic">
                    <span>{exp.company}</span>
                    <span>{exp.location}</span>
                  </div>
                  {renderBulletPoints(exp.description)}
                </div>
              ))}
            </section>
          )
        );

      case 'projects':
        return (
          projects?.length > 0 && (
            <section className="mb-5 text-left">
              <h2 className="mb-3 border-b border-gray-900 text-[12px] font-bold tracking-widest text-black uppercase">
                Projects
              </h2>
              {projects.map((proj: any) => (
                <div key={proj.id} className="mb-4">
                  <div className="flex justify-between text-[13px] font-bold">
                    <span>{proj.name}</span>
                    <span>{proj.startDate}</span>
                  </div>
                  {proj.role && (
                    <div className="mb-1 text-[11px] font-medium text-gray-800 italic">
                      {proj.role}
                    </div>
                  )}
                  {renderBulletPoints(proj.description)}
                </div>
              ))}
            </section>
          )
        );

      case 'education':
        return (
          (education.school || education.degree) && (
            <section className="mb-5 text-left">
              <h2 className="mb-2 border-b border-gray-900 text-[12px] font-bold tracking-widest text-black uppercase">
                Education
              </h2>
              <div className="text-[12px] text-black">
                <div className="flex justify-between font-bold">
                  <span>{education.school}</span>
                  <span>{education.period}</span>
                </div>
                <div className="italic">
                  {education.degree} {education.gpa && `(GPA: ${education.gpa})`}
                </div>
              </div>
            </section>
          )
        );

      case 'skills':
        return (
          (skills.hard || skills.soft) && (
            <section className="mb-5 text-left">
              <h2 className="mb-2 border-b border-gray-900 text-[12px] font-bold tracking-widest text-black uppercase">
                Skills
              </h2>
              <div className="text-[12px] leading-relaxed">
                {skills.hard && (
                  <p>
                    <span className="font-bold">Technical: </span>
                    {skills.hard}
                  </p>
                )}
                {skills.soft && (
                  <p>
                    <span className="font-bold">Soft Skills: </span>
                    {skills.soft}
                  </p>
                )}
              </div>
            </section>
          )
        );

      case 'organizations':
        return (
          organizations?.length > 0 && (
            <section className="mb-5 text-left">
              <h2 className="mb-3 border-b border-gray-900 text-[12px] font-bold tracking-widest text-black uppercase">
                Organizations
              </h2>
              {organizations.map((org: any) => (
                <div key={org.id} className="mb-4">
                  <div className="flex justify-between text-[13px] font-bold">
                    <span>{org.name}</span>
                    <span>{org.startDate}</span>
                  </div>
                  <div className="mb-1 flex justify-between text-[12px] text-gray-900 italic">
                    <span>{org.role}</span>
                  </div>
                  {renderBulletPoints(org.description)}
                </div>
              ))}
            </section>
          )
        );

      default:
        return null;
    }
  };

  return (
    <div
      className={cn(
        'relative mx-auto bg-white text-black shadow-none transition-all',
        config.fontFamily
      )}
      style={{
        padding: `${config.margins.y}in ${config.margins.x}in`,
        lineHeight: config.lineHeight,
        fontSize: `${config.fontSize}px`,
        minHeight: '297mm',
        width: '210mm',
      }}
    >
      {sectionOrder.map((sectionId: string, index: number) => {
        const spacerHeight = pageBreaks[sectionId];
        const hasSpacer = spacerHeight !== undefined;

        return (
          <div key={sectionId} className="group relative">
            {/* --- SPACER CONTROL --- */}
            {hasSpacer && (
              <div className="relative" style={{ height: `${spacerHeight}px` }}>
                <div className="absolute inset-0 flex items-center justify-center border-y border-dashed border-blue-200 bg-blue-50/10 transition-colors hover:bg-blue-50/30 print:hidden">
                  <div className="z-50 flex items-center gap-3 rounded-lg border border-blue-200 bg-white px-3 py-1.5 shadow-md">
                    <MoveVertical size={14} className="text-blue-500" />
                    <input
                      type="range"
                      min="0"
                      max="800"
                      value={spacerHeight}
                      onChange={(e) => updatePageBreak(sectionId, parseInt(e.target.value))}
                      className="h-1.5 w-32 cursor-pointer appearance-none rounded-lg bg-blue-100 accent-blue-600"
                    />
                    <span className="w-[40px] text-center font-mono text-[10px] font-bold text-blue-600">
                      {spacerHeight}px
                    </span>
                    <button
                      onClick={() => togglePageBreak(sectionId)}
                      className="text-gray-400 hover:text-red-500"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
                <div style={{ height: `${spacerHeight}px` }} className="w-full" />
              </div>
            )}

            {/* --- FLOATING CONTROLS --- */}
            <div className="absolute top-0 -left-12 flex translate-x-2 flex-col gap-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 print:hidden">
              <button
                onClick={() => reorderSection(sectionId, 'up')}
                disabled={index === 0}
                className="rounded-md bg-gray-900 p-1.5 text-white shadow-md hover:bg-gray-700 disabled:opacity-20"
              >
                <ChevronUp size={16} />
              </button>

              <button
                onClick={() => togglePageBreak(sectionId)}
                className={cn(
                  'rounded-md p-1.5 text-white shadow-md transition-all',
                  hasSpacer ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-900 hover:bg-gray-700'
                )}
                title="Add Dynamic Page Break"
              >
                <MoveVertical size={16} />
              </button>

              <button
                onClick={() => reorderSection(sectionId, 'down')}
                disabled={index === sectionOrder.length - 1}
                className="rounded-md bg-gray-900 p-1.5 text-white shadow-md hover:bg-gray-700 disabled:opacity-20"
              >
                <ChevronDown size={16} />
              </button>
            </div>

            {/* --- SECTION CONTENT WRAPPER --- */}
            <div className="rounded-sm transition-all duration-300 group-hover:bg-blue-50/10 group-hover:ring-1 group-hover:ring-blue-100/50">
              {renderSectionContent(sectionId)}
            </div>
          </div>
        );
      })}
    </div>
  );
};
