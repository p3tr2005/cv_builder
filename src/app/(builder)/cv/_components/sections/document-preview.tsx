'use client';

import { useEffect, useRef, useState } from 'react';

import { Button } from '@/ui/components/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/ui/components/popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/ui/components/select';
import { Slider } from '@/ui/components/slider';
import { Switch } from '@/ui/components/switch';
import { CVSection, useCVStore } from '@/ui/store/use-cv-store';
import html2canvas from 'html2canvas-pro';
import jsPDF from 'jspdf';
import {
  ChevronDown,
  ChevronUp,
  Loader2,
  Scissors,
  Settings2,
  Type,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

interface DocumentPreviewProps {
  template: string;
}

interface SectionSettings {
  [key: string]: {
    font: string;
    lineHeight: number;
    fontSize: number;
    forcePageBreak?: boolean;
    marginTop?: number;
  };
}

export default function DocumentPreview({ template }: DocumentPreviewProps) {
  const {
    personalInfo,
    experiences,
    education,
    projects,
    skills,
    customSections,
    sectionOrder,
    reorderSection,
  } = useCVStore();

  const [zoom, setZoom] = useState(100);
  const [isExporting, setIsExporting] = useState(false);
  const documentRef = useRef<HTMLDivElement>(null);

  const [layout, setLayout] = useState({
    topBottom: 0.7,
    leftRight: 0.7,
    lineHeight: 1.2,
  });

  const [sectionSettings, setSectionSettings] = useState<SectionSettings>({});

  const updateSectionSetting = (id: string, key: keyof SectionSettings[string], value: any) => {
    setSectionSettings((prev) => ({
      ...prev,
      [id]: {
        font: 'font-lexend',
        lineHeight: layout.lineHeight,
        fontSize: 10,
        forcePageBreak: false,
        marginTop: 0,
        ...prev[id],
        [key]: value,
      },
    }));
  };

  const templateConfig = {
    'modern-ats': {
      font: 'font-lexend',
      accentColor: 'border-black',
      nameSize: 'text-3xl',
      nameWeight: 'font-bold',
      sectionSpacing: 'space-y-4',
      containerGap: 'gap-5',
      headingSize: 'text-sm',
      bulletColor: 'bg-gray-700',
    },
    'professional-it': {
      font: 'font-lexend',
      accentColor: 'border-blue-700',
      nameSize: 'text-2xl',
      nameWeight: 'font-extrabold',
      sectionSpacing: 'space-y-2.5',
      containerGap: 'gap-4',
      headingSize: 'text-[13px]',
      bulletColor: 'bg-blue-600',
    },
    'creative-minimal': {
      font: 'font-lexend',
      accentColor: 'border-slate-300',
      nameSize: 'text-4xl',
      nameWeight: 'font-medium',
      sectionSpacing: 'space-y-6',
      containerGap: 'gap-7',
      headingSize: 'text-base',
      bulletColor: 'bg-slate-400',
    },
  }[template] || {
    font: 'font-lexend',
    accentColor: 'border-black',
    nameSize: 'text-3xl',
    nameWeight: 'font-bold',
    sectionSpacing: 'space-y-4',
    containerGap: 'gap-5',
    headingSize: 'text-sm',
    bulletColor: 'bg-gray-700',
  };

  const renderBullets = (text: string, sectionId: string) => {
    if (!text) return null;
    const settings = sectionSettings[sectionId];
    const currentLineHeight = settings?.lineHeight || layout.lineHeight;
    const currentFont = settings?.font || templateConfig.font;
    const currentSize = settings?.fontSize || 10;

    return text
      .split('\n')
      .filter((line) => line.trim())
      .map((line, i) => (
        <li
          key={i}
          className={`relative list-none pl-4 text-justify text-gray-800 ${currentFont}`}
          style={{ lineHeight: currentLineHeight, fontSize: `${currentSize}px` }}
        >
          <span
            className={`absolute left-0 h-1 w-1 rounded-full ${templateConfig.bulletColor}`}
            style={{ top: `calc(${currentLineHeight / 2}em - 2px)` }}
          />
          {line.trim().replace(/^[•\-\*]\s*/, '')}
        </li>
      ));
  };

  const renderSectionContent = (id: CVSection) => {
    if (!personalInfo) return null;
    const settings = sectionSettings[id];
    const currentFont = settings?.font || templateConfig.font;
    const currentLineHeight = settings?.lineHeight || layout.lineHeight;
    const currentSize = settings?.fontSize || 10;

    switch (id) {
      case 'personal': {
        const profileImage = personalInfo.profileImage;
        const imageConfig = personalInfo.imageConfig || {
          enabled: false,
          size: 80,
          position: 'right',
          grayscale: false,
        };
        const isImageVisible = imageConfig.enabled && profileImage;

        return (
          <header
            suppressHydrationWarning
            className={`flex items-start gap-6 ${isImageVisible && imageConfig.position === 'left' ? 'flex-row-reverse' : 'flex-row'} ${currentFont}`}
            style={{ lineHeight: currentLineHeight }}
          >
            <div className="flex-1 space-y-1">
              <h1
                className={`${templateConfig.nameSize} ${templateConfig.nameWeight} leading-none tracking-tight text-gray-900 uppercase`}
              >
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
                {personalInfo.links?.linkedin && (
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
                {personalInfo.links?.github && (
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
                <p
                  className="pt-2 text-justify font-normal whitespace-pre-line text-gray-800"
                  style={{ fontSize: `${currentSize}px` }}
                >
                  {personalInfo.summary}
                </p>
              )}
            </div>
            {isImageVisible && (
              <div
                className="shrink-0 overflow-hidden rounded-sm border border-gray-100 bg-gray-50 shadow-sm"
                style={{ width: `${imageConfig.size}px`, height: `${imageConfig.size * 1.25}px` }}
              >
                <img
                  src={profileImage}
                  className={`h-full w-full object-cover ${imageConfig.grayscale ? 'grayscale' : ''}`}
                  alt="Profile"
                />
              </div>
            )}
          </header>
        );
      }

      case 'experience':
        return (
          experiences.length > 0 && (
            <section
              className={`space-y-2 ${currentFont}`}
              style={{ lineHeight: currentLineHeight }}
            >
              <h2
                className={`border-b-2 ${templateConfig.accentColor} pb-0.5 ${templateConfig.headingSize} font-bold uppercase`}
              >
                Experience
              </h2>
              <div className={templateConfig.sectionSpacing}>
                {experiences.map((exp) => (
                  <div key={exp.id} className="break-inside-avoid space-y-0.5">
                    <div className="flex justify-between" style={{ fontSize: `${currentSize}px` }}>
                      <span className="font-bold">
                        {exp.company} —{' '}
                        <span className="font-medium text-gray-500 italic">{exp.location}</span>
                      </span>
                      <span className="font-bold">{exp.startDate}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <p className="font-medium italic" style={{ fontSize: `${currentSize}px` }}>
                        {exp.position}
                      </p>
                      {exp.link && (
                        <>
                          <span className="text-gray-300" style={{ fontSize: `${currentSize}px` }}>
                            /
                          </span>
                          <span
                            data-link={exp.link}
                            className="cursor-pointer font-bold underline hover:text-blue-600"
                            style={{ fontSize: `${currentSize - 1}px` }}
                          >
                            Project Link
                          </span>
                        </>
                      )}
                    </div>
                    <ul className="mt-1 flex flex-col gap-1">
                      {renderBullets(exp.description, 'experience')}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )
        );

      case 'projects':
        return (
          projects.length > 0 && (
            <section
              className={`space-y-2 ${currentFont}`}
              style={{ lineHeight: currentLineHeight }}
            >
              <h2
                className={`border-b-2 ${templateConfig.accentColor} pb-0.5 ${templateConfig.headingSize} font-bold uppercase`}
              >
                Technical Projects
              </h2>
              <div className={templateConfig.sectionSpacing}>
                {projects.map((proj) => (
                  <div key={proj.id} className="break-inside-avoid space-y-0.5">
                    <div className="flex justify-between" style={{ fontSize: `${currentSize}px` }}>
                      <span className="font-bold">{proj.name}</span>
                      <span className="font-bold">{proj.startDate}</span>
                    </div>
                    <p className="font-medium italic" style={{ fontSize: `${currentSize}px` }}>
                      {proj.role}
                      {proj.link && (
                        <>
                          <span className="mx-1 font-normal text-gray-400">|</span>
                          <span
                            data-link={proj.link}
                            className="cursor-pointer font-bold underline hover:text-blue-600"
                          >
                            Project Link
                          </span>
                        </>
                      )}
                    </p>
                    <ul className="mt-1 flex flex-col gap-1">
                      {renderBullets(proj.description, 'projects')}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )
        );

      case 'education':
        return (
          (education.school || education.degree) && (
            <section
              className={`space-y-2 ${currentFont}`}
              style={{ lineHeight: currentLineHeight }}
            >
              <h2
                className={`border-b-2 ${templateConfig.accentColor} pb-0.5 ${templateConfig.headingSize} font-bold uppercase`}
              >
                Education
              </h2>
              <div style={{ fontSize: `${currentSize}px` }}>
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
            <section
              className={`space-y-2 ${currentFont}`}
              style={{ lineHeight: currentLineHeight }}
            >
              <h2
                className={`border-b-2 ${templateConfig.accentColor} pb-0.5 ${templateConfig.headingSize} font-bold uppercase`}
              >
                Skills & Others
              </h2>
              <div className="space-y-1" style={{ fontSize: `${currentSize}px` }}>
                {skills.hard && (
                  <p>
                    <span className="font-bold">Technical Skills:</span> {skills.hard}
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
                    {personalInfo.courses.split('\n').map((course, idx, arr) => {
                      const urlMatch = course.match(/(https?:\/\/[^\s]+)/g);
                      const cleanName = course.replace(/(https?:\/\/[^\s]+)/g, '').trim();
                      return (
                        <span key={idx}>
                          {urlMatch ? (
                            <span
                              data-link={urlMatch[0]}
                              className="cursor-pointer text-blue-800 hover:underline"
                            >
                              {cleanName || urlMatch[0]}
                            </span>
                          ) : (
                            course
                          )}
                          {idx < arr.length - 1 ? ', ' : ''}
                        </span>
                      );
                    })}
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

      default: {
        const custom = customSections.find((s) => s.id === id);
        return (
          custom && (
            <section
              className={`space-y-2 ${currentFont}`}
              style={{ lineHeight: currentLineHeight }}
            >
              <h2
                className={`border-b-2 ${templateConfig.accentColor} pb-0.5 ${templateConfig.headingSize} font-bold uppercase`}
              >
                {custom.title || 'NEW SECTION'}
              </h2>
              <ul className="mt-1 flex flex-col gap-1">{renderBullets(custom.content, id)}</ul>
            </section>
          )
        );
      }
    }
  };

  const downloadPDF = async () => {
    if (!documentRef.current || isExporting) return;
    setIsExporting(true);
    try {
      const element = documentRef.current;
      const rootRect = element.getBoundingClientRect();
      const linkElements = element.querySelectorAll('[data-link]');
      const linkData = Array.from(linkElements).map((el) => {
        const rect = el.getBoundingClientRect();
        return {
          url: el.getAttribute('data-link') || '',
          x: rect.left - rootRect.left,
          y: rect.top - rootRect.top,
          w: rect.width,
          h: rect.height,
        };
      });

      const canvas = await html2canvas(element, {
        scale: 4,
        useCORS: true,
        backgroundColor: '#ffffff',
        logging: false,
      });
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const htmlToPdfRatio = pdfWidth / rootRect.width;
      const imgData = canvas.toDataURL('image/jpeg', 0.95);
      const marginMM = layout.topBottom * 25.4;
      const effectivePageHeight = pdfHeight - marginMM * 2;
      const totalContentHeightInPDF = (canvas.height * pdfWidth) / canvas.width;

      let heightLeft = totalContentHeightInPDF;
      let sourceY = 0;
      let pageNumber = 1;

      while (heightLeft > 0) {
        if (pageNumber > 1) pdf.addPage();
        pdf.addImage(
          imgData,
          'JPEG',
          0,
          marginMM - sourceY,
          pdfWidth,
          totalContentHeightInPDF,
          undefined,
          'FAST'
        );
        pdf.setFillColor(255, 255, 255);
        pdf.rect(0, 0, pdfWidth, marginMM, 'F');
        pdf.rect(0, pdfHeight - marginMM, pdfWidth, marginMM, 'F');

        const pageStartY = sourceY / htmlToPdfRatio;
        const pageEndY = (sourceY + effectivePageHeight) / htmlToPdfRatio;

        linkData.forEach((link) => {
          if (link.y >= pageStartY && link.y < pageEndY) {
            let finalUrl = link.url;
            if (finalUrl.startsWith('wa:'))
              finalUrl = `https://wa.me/${finalUrl.replace(/\D/g, '')}`;
            else if (!finalUrl.startsWith('http')) finalUrl = `https://${finalUrl}`;
            const relativeYInPdf = link.y * htmlToPdfRatio - sourceY + marginMM;
            pdf.link(
              link.x * htmlToPdfRatio,
              relativeYInPdf,
              link.w * htmlToPdfRatio,
              link.h * htmlToPdfRatio,
              { url: finalUrl }
            );
          }
        });
        sourceY += effectivePageHeight;
        heightLeft -= effectivePageHeight;
        pageNumber++;
      }
      pdf.save(`${personalInfo.fullName || 'CV'}_Resume.pdf`);
    } catch (e) {
      console.error(e);
    } finally {
      setIsExporting(false);
    }
  };

  useEffect(() => {
    const handleTrigger = () => downloadPDF();
    window.addEventListener('download-cv', handleTrigger);
    return () => window.removeEventListener('download-cv', handleTrigger);
  }, [
    personalInfo,
    experiences,
    education,
    projects,
    skills,
    customSections,
    layout,
    sectionSettings,
  ]);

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
          style={{ padding: `${layout.topBottom}in ${layout.leftRight}in` }}
          className={`flex h-fit min-h-[29.7cm] w-[21cm] flex-col ${templateConfig.containerGap} relative overflow-hidden bg-white text-justify text-black shadow-2xl`}
        >
          {sectionOrder.map((sectionId) => {
            const content = renderSectionContent(sectionId);
            if (!content) return null;
            const settings = sectionSettings[sectionId];

            return (
              <div
                key={sectionId}
                className={`group relative ${settings?.forcePageBreak ? 'pt-16' : ''}`}
                style={{ marginTop: settings?.marginTop ? `${settings.marginTop}px` : '0px' }}
              >
                {/* Visual Indicator for Page Break */}
                {settings?.forcePageBreak && (
                  <div className="absolute top-8 left-0 flex w-full items-center justify-center border-t-2 border-dashed border-gray-200 print:hidden">
                    <span className="flex items-center gap-1 bg-white px-2 text-[8px] font-bold tracking-widest text-gray-400 uppercase">
                      <Scissors className="h-2 w-2" /> Page Break
                    </span>
                  </div>
                )}

                <div className="absolute top-0 -left-12 z-10 flex flex-col gap-1 opacity-0 transition-opacity group-hover:opacity-100 print:hidden">
                  <Button
                    variant="secondary"
                    size="icon"
                    className="h-6 w-6 rounded-full border bg-white shadow-md"
                    onClick={() => reorderSection(sectionId, 'up')}
                  >
                    <ChevronUp className="h-4 w-4" />
                  </Button>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="secondary"
                        size="icon"
                        className="h-6 w-6 rounded-full border bg-white shadow-md"
                      >
                        <Type className="h-3.5 w-3.5" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-52 p-3" side="right">
                      <div className="space-y-3">
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-gray-400 uppercase">
                            Font Family
                          </label>
                          <Select
                            value={settings?.font || templateConfig.font}
                            onValueChange={(val) => updateSectionSetting(sectionId, 'font', val)}
                          >
                            <SelectTrigger className="h-7 text-[10px]">
                              <SelectValue placeholder="Select font" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="font-lexend" className="text-[10px]">
                                Lexend
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-1 border-t pt-1">
                          <div className="flex items-center justify-between">
                            <label className="text-[10px] font-bold text-gray-400 uppercase">
                              Typography
                            </label>
                          </div>
                          <div className="space-y-2">
                            <div className="flex flex-col gap-1">
                              <div className="flex justify-between">
                                <span className="text-[9px]">Size</span>
                                <span className="text-[9px]">{settings?.fontSize || 10}px</span>
                              </div>
                              <Slider
                                min={8}
                                max={16}
                                step={0.5}
                                value={[settings?.fontSize || 10]}
                                onValueChange={([val]) =>
                                  updateSectionSetting(sectionId, 'fontSize', val)
                                }
                              />
                            </div>
                            <div className="flex flex-col gap-1">
                              <div className="flex justify-between">
                                <span className="text-[9px]">Line Height</span>
                                <span className="text-[9px]">
                                  {(settings?.lineHeight || layout.lineHeight).toFixed(2)}
                                </span>
                              </div>
                              <Slider
                                min={1}
                                max={2}
                                step={0.05}
                                value={[settings?.lineHeight || layout.lineHeight]}
                                onValueChange={([val]) =>
                                  updateSectionSetting(sectionId, 'lineHeight', val)
                                }
                              />
                            </div>
                          </div>
                        </div>
                        <div className="space-y-2 border-t pt-2">
                          <div className="flex items-center justify-between">
                            <label className="text-[10px] font-bold text-gray-400 uppercase">
                              Page Break
                            </label>
                            <Switch
                              checked={settings?.forcePageBreak || false}
                              onCheckedChange={(val) =>
                                updateSectionSetting(sectionId, 'forcePageBreak', val)
                              }
                            />
                          </div>
                          <div className="flex flex-col gap-1">
                            <div className="flex justify-between">
                              <span className="text-[9px]">Add Space Above</span>
                              <span className="text-[9px]">{settings?.marginTop || 0}px</span>
                            </div>
                            <Slider
                              min={0}
                              max={300}
                              step={10}
                              value={[settings?.marginTop || 0]}
                              onValueChange={([val]) =>
                                updateSectionSetting(sectionId, 'marginTop', val)
                              }
                            />
                          </div>
                        </div>
                      </div>
                    </PopoverContent>
                  </Popover>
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
