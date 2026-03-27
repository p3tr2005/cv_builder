'use client';

import { useEffect, useRef, useState } from 'react';

import { Button } from '@/ui/components/button';
import { CVSection, useCVStore } from '@/ui/store/use-cv-store';
import html2canvas from 'html2canvas-pro';
import jsPDF from 'jspdf';
import {
  AlignLeft,
  ArrowLeftRight,
  ChevronDown,
  ChevronUp,
  Loader2,
  Settings2,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

export default function DocumentPreview() {
  const { personalInfo, experiences, education, projects, skills, sectionOrder, reorderSection } =
    useCVStore();
  const [zoom, setZoom] = useState(100);
  const [isExporting, setIsExporting] = useState(false);
  const documentRef = useRef<HTMLDivElement>(null);

  const [layout, setLayout] = useState({
    topBottom: 0.7,
    leftRight: 0.7,
    lineHeight: 1.2,
  });

  const renderBullets = (text: string) => {
    if (!text) return null;
    return text
      .split('\n')
      .filter((line) => line.trim())
      .map((line, i) => (
        <li key={i} className="relative list-none pl-4 text-justify text-[10px] text-gray-800">
          <span
            className="absolute left-0 h-1 w-1 rounded-full bg-gray-700"
            style={{ top: `calc(${layout.lineHeight / 2}em - 2px)` }}
          />
          {line.trim().replace(/^[•\-\*]\s*/, '')}
        </li>
      ));
  };

  const renderSectionContent = (id: CVSection) => {
    switch (id) {
      case 'personal':
        return (
          <header className="space-y-1">
            <h1 className="text-3xl leading-none font-bold tracking-tight text-gray-900 uppercase">
              {personalInfo.fullName || 'YOUR NAME'}
            </h1>
            <div className="flex flex-wrap items-center gap-x-1.5 text-[10px] leading-tight font-medium text-gray-600">
              <span>{personalInfo.email}</span>
              {personalInfo.phone && (
                <>
                  <span className="text-gray-300">|</span>
                  <span
                    data-link={`wa:${personalInfo.phone}`}
                    className="cursor-pointer hover:underline"
                  >
                    {personalInfo.phone}
                  </span>
                </>
              )}
              {personalInfo.links.linkedin && (
                <>
                  <span className="text-gray-300">|</span>
                  <span
                    data-link={`linkedin.com/in/${personalInfo.links.linkedin}`}
                    className="cursor-pointer hover:underline"
                  >
                    linkedin.com/in/{personalInfo.links.linkedin}
                  </span>
                </>
              )}
              {personalInfo.links.github && (
                <>
                  <span className="text-gray-300">|</span>
                  <span
                    data-link={`github.com/${personalInfo.links.github}`}
                    className="cursor-pointer hover:underline"
                  >
                    github.com/
                    {personalInfo.links.github.replace(/https?:\/\/(www\.)?github\.com\//, '')}
                  </span>
                </>
              )}
            </div>
            {personalInfo.summary && (
              <p className="pt-2 text-justify text-[10px] whitespace-pre-line text-gray-800">
                {personalInfo.summary}
              </p>
            )}
          </header>
        );

      case 'experience':
        return (
          experiences.length > 0 && (
            <section className="space-y-2">
              <h2 className="border-b-2 border-black pb-0.5 text-sm font-bold uppercase">
                Experience
              </h2>
              <div className="space-y-4">
                {experiences.map((exp) => (
                  <div key={exp.id} className="break-inside-avoid space-y-0.5">
                    <div className="flex justify-between text-[10px]">
                      <span className="font-bold">
                        {exp.company} —{' '}
                        <span className="font-medium text-gray-500 italic">{exp.location}</span>
                      </span>
                      <span className="font-bold">{exp.startDate}</span>
                    </div>
                    <p className="text-[10px] font-medium italic">{exp.position}</p>
                    <ul className="mt-1 flex flex-col gap-1">{renderBullets(exp.description)}</ul>
                  </div>
                ))}
              </div>
            </section>
          )
        );

      case 'projects':
        return (
          projects.length > 0 && (
            <section className="space-y-2">
              <h2 className="border-b-2 border-black pb-0.5 text-sm font-bold uppercase">
                Technical Projects
              </h2>
              <div className="space-y-4">
                {projects.map((proj) => (
                  <div key={proj.id} className="break-inside-avoid space-y-0.5">
                    <div className="flex justify-between text-[10px]">
                      <span className="font-bold">{proj.name}</span>
                      <span className="font-bold">{proj.startDate}</span>
                    </div>
                    <p data-link={proj.link} className="text-[10px] font-medium italic">
                      {proj.role}
                      {proj.link && ` | ${proj.link}`}
                    </p>
                    <ul className="mt-1 flex flex-col gap-1">{renderBullets(proj.description)}</ul>
                  </div>
                ))}
              </div>
            </section>
          )
        );

      case 'education':
        return (
          (education.school || education.degree) && (
            <section className="space-y-2">
              <h2 className="border-b-2 border-black pb-0.5 text-sm font-bold uppercase">
                Education
              </h2>
              <div className="text-[10px]">
                <div className="flex justify-between font-bold uppercase">
                  <span>{education.school}</span>
                  <span>{education.period}</span>
                </div>
                <p className="italic">{education.degree}</p>
                {education.gpa && (
                  <p>
                    <span className="font-bold">GPA:</span> {education.gpa}
                  </p>
                )}
                {education.relevantSubjects && (
                  <p>
                    <span className="font-bold">Relevant Coursework:</span>{' '}
                    {education.relevantSubjects}
                  </p>
                )}
              </div>
            </section>
          )
        );

      case 'skills':
        return (
          (skills.hard || skills.soft || personalInfo.courses || personalInfo.interests) && (
            <section className="space-y-2">
              <h2 className="border-b-2 border-black pb-0.5 text-sm font-bold uppercase">
                Skills & Others
              </h2>
              <div className="space-y-1 text-[10px]">
                {skills.hard && (
                  <p>
                    <span className="font-bold">Hard Skills:</span> {skills.hard}
                  </p>
                )}
                {skills.soft && (
                  <p>
                    <span className="font-bold">Soft Skills:</span> {skills.soft}
                  </p>
                )}
                {personalInfo.courses && (
                  <p>
                    <span className="font-bold">Courses:</span>{' '}
                    {personalInfo.courses.replace(/\n/g, ', ')}
                  </p>
                )}
                {personalInfo.interests && (
                  <p>
                    <span className="font-bold">Interests:</span> {personalInfo.interests}
                  </p>
                )}
              </div>
            </section>
          )
        );
      default:
        return null;
    }
  };

  const downloadPDF = async () => {
    if (!documentRef.current || isExporting) return;
    setIsExporting(true);

    try {
      const element = documentRef.current;
      const linkElements = element.querySelectorAll('[data-link]');
      const linkData: { url: string; x: number; y: number; w: number; h: number }[] = [];
      const rootRect = element.getBoundingClientRect();

      linkElements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        linkData.push({
          url: el.getAttribute('data-link') || '',
          x: rect.left - rootRect.left,
          y: rect.top - rootRect.top,
          w: rect.width,
          h: rect.height,
        });
      });

      const canvas = await html2canvas(element, {
        scale: 3,
        useCORS: true,
        backgroundColor: '#ffffff',
        logging: false,
      });

      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const marginMM = layout.topBottom * 25.4;
      const effectivePageHeight = pdfHeight - marginMM * 2;
      const scaleFactor = canvas.width / pdfWidth;
      const htmlToPdfRatio = pdfWidth / rootRect.width;

      let heightLeftPixels = canvas.height;
      let sY = 0;
      let isFirstPage = true;

      while (heightLeftPixels > 0) {
        const currentMarginTop = isFirstPage ? 0 : marginMM;
        const currentEffectivePixelHeight = isFirstPage
          ? (pdfHeight - marginMM) * scaleFactor
          : effectivePageHeight * scaleFactor;
        const currentPixelHeight = Math.min(heightLeftPixels, currentEffectivePixelHeight);

        const pageCanvas = document.createElement('canvas');
        pageCanvas.width = canvas.width;
        pageCanvas.height = currentPixelHeight;
        const pageCtx = pageCanvas.getContext('2d');
        if (pageCtx) {
          pageCtx.drawImage(
            canvas,
            0,
            sY,
            canvas.width,
            currentPixelHeight,
            0,
            0,
            canvas.width,
            currentPixelHeight
          );
        }

        const imgData = pageCanvas.toDataURL('image/jpeg', 0.95);
        pdf.addImage(
          imgData,
          'JPEG',
          0,
          currentMarginTop,
          pdfWidth,
          pageCanvas.height / scaleFactor,
          undefined,
          'FAST'
        );

        const pageStartYHtml = sY / scaleFactor;
        const pageEndYHtml = (sY + currentPixelHeight) / scaleFactor;

        linkData.forEach((link) => {
          if (link.y >= pageStartYHtml && link.y < pageEndYHtml) {
            const relativeYInPdf = (link.y - pageStartYHtml) * htmlToPdfRatio + currentMarginTop;
            let finalUrl = link.url;
            if (finalUrl.startsWith('wa:')) {
              finalUrl = `https://wa.me/${finalUrl.replace(/\D/g, '')}`;
            } else if (!finalUrl.startsWith('http')) {
              finalUrl = `https://${finalUrl}`;
            }
            pdf.link(
              link.x * htmlToPdfRatio,
              relativeYInPdf,
              link.w * htmlToPdfRatio,
              link.h * htmlToPdfRatio,
              { url: finalUrl }
            );
          }
        });

        heightLeftPixels -= currentPixelHeight;
        sY += currentPixelHeight;
        isFirstPage = false;
        if (heightLeftPixels > 0) pdf.addPage();
      }

      pdf.save(`${personalInfo.fullName || 'CV'}_Resume.pdf`);
    } catch (error) {
      console.error('PDF Error:', error);
    } finally {
      setIsExporting(false);
    }
  };

  useEffect(() => {
    const handleTrigger = () => downloadPDF();
    window.addEventListener('download-cv', handleTrigger);
    return () => window.removeEventListener('download-cv', handleTrigger);
  }, [personalInfo, experiences, education, projects, skills, layout]);

  return (
    <div className="flex w-full flex-col items-center">
      <div className="mb-4 flex w-full flex-wrap items-center justify-end gap-3 px-4">
        {isExporting && (
          <div className="text-primary flex animate-pulse items-center gap-2 text-xs font-bold">
            <Loader2 className="h-4 w-4 animate-spin" /> EXPORTING...
          </div>
        )}
        <div className="bg-background flex items-center gap-4 rounded-md border p-1.5 shadow-sm">
          <Settings2 className="text-muted-foreground h-3.5 w-3.5" />
          <div className="flex flex-col items-center">
            <span className="text-[8px] font-bold text-gray-400 uppercase">Margin Y</span>
            <input
              type="range"
              min="0.3"
              max="1.2"
              step="0.1"
              value={layout.topBottom}
              onChange={(e) => setLayout({ ...layout, topBottom: parseFloat(e.target.value) })}
              className="h-1 w-14"
            />
          </div>
          <div className="flex flex-col items-center border-l pl-3">
            <span className="text-[8px] font-bold text-gray-400 uppercase">Margin X</span>
            <input
              type="range"
              min="0.3"
              max="1.2"
              step="0.1"
              value={layout.leftRight}
              onChange={(e) => setLayout({ ...layout, leftRight: parseFloat(e.target.value) })}
              className="h-1 w-14"
            />
          </div>
          <div className="flex flex-col items-center border-l pl-3">
            <span className="text-[8px] font-bold text-gray-400 uppercase">Spacing</span>
            <input
              type="range"
              min="1.0"
              max="1.8"
              step="0.05"
              value={layout.lineHeight}
              onChange={(e) => setLayout({ ...layout, lineHeight: parseFloat(e.target.value) })}
              className="h-1 w-14"
            />
          </div>
        </div>

        <div className="bg-background flex items-center rounded-md border px-1 shadow-sm">
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={() => setZoom((prev) => Math.max(prev - 10, 50))}
          >
            <ZoomOut className="h-3.5 w-3.5" />
          </Button>
          <span className="w-10 text-center text-[10px] font-medium">{zoom}%</span>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={() => setZoom((prev) => Math.min(prev + 10, 150))}
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      <div
        className="flex w-full origin-top justify-center transition-transform duration-200"
        style={{ transform: `scale(${zoom / 100})` }}
      >
        <div
          ref={documentRef}
          style={{
            padding: `${layout.topBottom}in ${layout.leftRight}in`,
            lineHeight: layout.lineHeight,
          }}
          className="flex min-h-[29.7cm] w-[21cm] flex-col gap-5 bg-white text-justify text-black shadow-2xl"
        >
          {sectionOrder.map((sectionId) => {
            const content = renderSectionContent(sectionId);
            if (!content) return null;
            return (
              <div key={sectionId} className="group relative">
                {/* Floating controls for ordering */}
                <div className="absolute top-0 -left-10 flex flex-col gap-1 opacity-0 transition-opacity group-hover:opacity-100 print:hidden">
                  <Button
                    variant="secondary"
                    size="icon"
                    className="h-6 w-6 rounded-full border bg-white shadow-md"
                    onClick={() => reorderSection(sectionId, 'up')}
                  >
                    <ChevronUp className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="secondary"
                    size="icon"
                    className="h-6 w-6 rounded-full border bg-white shadow-md"
                    onClick={() => reorderSection(sectionId, 'down')}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </div>
                {content}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
