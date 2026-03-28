'use client';

import { useRef, useState } from 'react';

import { Button } from '@/ui/components/button';
import { useCVStore } from '@/ui/store/use-cv-store';
import html2canvas from 'html2canvas-pro';
import jsPDF from 'jspdf';
import { Download, Loader2, Maximize, MoveVertical, Type, ZoomIn, ZoomOut } from 'lucide-react';

import { ModernAts } from '../../templates/modernAts';

export default function DocumentPreview() {
  const store = useCVStore();
  const [zoom, setZoom] = useState(100);
  const [isExporting, setIsExporting] = useState(false);
  const documentRef = useRef<HTMLDivElement>(null);

  const [config, setConfig] = useState({
    fontSize: 11,
    lineHeight: 1.4,
    fontFamily: 'font-lexend',
    margins: { x: 0.7, y: 0.7 },
  });

  const downloadPDF = async () => {
    if (!documentRef.current) return;
    setIsExporting(true);
    setZoom(100); // Reset zoom agar kalkulasi rect akurat

    try {
      // Tunggu sebentar agar zoom reset selesai di-render
      await new Promise((resolve) => setTimeout(resolve, 300));

      const element = documentRef.current;
      const canvas = await html2canvas(element, {
        scale: 3, // 3 sudah cukup tajam dan menjaga performa
        useCORS: true,
        backgroundColor: '#ffffff',
        // Penting: abaikan elemen slider saat screenshot
        ignoreElements: (el) => el.classList.contains('print:hidden'),
      });

      const imgData = canvas.toDataURL('image/jpeg', 1.0);
      const pdf = new jsPDF('p', 'mm', 'a4');

      const pdfWidth = 210;
      const pdfHeight = 297;
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;

      // Hitung tinggi gambar dalam unit mm
      const contentHeightInMm = (imgHeight * pdfWidth) / imgWidth;

      let heightLeft = contentHeightInMm;
      let position = 0;

      // Halaman Pertama
      pdf.addImage(imgData, 'JPEG', 0, position, pdfWidth, contentHeightInMm, undefined, 'FAST');
      heightLeft -= pdfHeight;

      // Tambahkan Halaman Baru jika konten masih ada (Multi-page support)
      while (heightLeft > 0) {
        position = heightLeft - contentHeightInMm;
        pdf.addPage();
        pdf.addImage(imgData, 'JPEG', 0, position, pdfWidth, contentHeightInMm, undefined, 'FAST');
        heightLeft -= pdfHeight;
      }

      // --- LOGIKA LINK (Tetap dipertahankan) ---
      const links = element.querySelectorAll('a');
      const rootRect = element.getBoundingClientRect();

      links.forEach((link) => {
        const rect = link.getBoundingClientRect();
        const x = ((rect.left - rootRect.left) * pdfWidth) / rootRect.width;
        // Kalkulasi y harus mempertimbangkan multi-page jika link ada di halaman 2+
        const yTotal = ((rect.top - rootRect.top) * contentHeightInMm) / rootRect.height;
        const pageNum = Math.floor(yTotal / pdfHeight) + 1;
        const yInPage = yTotal % pdfHeight;

        const w = (rect.width * pdfWidth) / rootRect.width;
        const h = (rect.height * pdfHeight) / (rootRect.height * (pdfHeight / contentHeightInMm));

        if (pageNum <= pdf.getNumberOfPages()) {
          pdf.setPage(pageNum);
          pdf.link(x, yInPage, w, h, { url: link.href });
        }
      });

      pdf.save(`CV_${store.personalInfo.fullName.replace(/\s+/g, '_')}.pdf`);
    } catch (error) {
      console.error('Export PDF Error:', error);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col items-center bg-gray-100/50 py-12">
      {/* Floating Toolbar */}
      <div className="fixed right-10 bottom-10 z-50 flex items-center gap-6 rounded-2xl border border-gray-200 bg-white/80 px-8 py-4 shadow-[0_20px_50px_rgba(0,0,0,0.1)] backdrop-blur-xl transition-all hover:bg-white">
        <div className="flex items-center gap-2 border-r border-gray-200 pr-6">
          <Button variant="ghost" size="icon" onClick={() => setZoom((z) => Math.max(z - 10, 50))}>
            <ZoomOut className="h-4 w-4 text-gray-500" />
          </Button>
          <span className="w-14 text-center text-[11px] font-bold text-gray-700 tabular-nums">
            {zoom}%
          </span>
          <Button variant="ghost" size="icon" onClick={() => setZoom((z) => Math.min(z + 10, 150))}>
            <ZoomIn className="h-4 w-4 text-gray-500" />
          </Button>
        </div>

        <div className="flex items-center gap-8 border-r border-gray-200 pr-6">
          <div className="flex flex-col gap-1.5">
            <label className="flex items-center gap-1.5 text-[10px] font-bold tracking-widest text-gray-400 uppercase">
              <Type className="h-3 w-3" /> Size
            </label>
            <input
              type="range"
              min="8"
              max="14"
              step="0.5"
              value={config.fontSize}
              onChange={(e) => setConfig({ ...config, fontSize: parseFloat(e.target.value) })}
              className="h-1.5 w-20 cursor-pointer appearance-none rounded-lg bg-gray-200 accent-black"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="flex items-center gap-1.5 text-[10px] font-bold tracking-widest text-gray-400 uppercase">
              <MoveVertical className="h-3 w-3" /> Leading
            </label>
            <input
              type="range"
              min="1"
              max="2"
              step="0.1"
              value={config.lineHeight}
              onChange={(e) => setConfig({ ...config, lineHeight: parseFloat(e.target.value) })}
              className="h-1.5 w-20 cursor-pointer appearance-none rounded-lg bg-gray-200 accent-black"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5 border-r border-gray-200 pr-6">
          <label className="flex items-center gap-1.5 text-[10px] font-bold tracking-widest text-gray-400 uppercase">
            <Maximize className="h-3 w-3" /> Margins
          </label>
          <input
            type="range"
            min="0.3"
            max="1.2"
            step="0.05"
            value={config.margins.x}
            onChange={(e) => {
              const val = parseFloat(e.target.value);
              setConfig({ ...config, margins: { x: val, y: val } });
            }}
            className="h-1.5 w-24 cursor-pointer appearance-none rounded-lg bg-gray-200 accent-black"
          />
        </div>

        <Button
          onClick={downloadPDF}
          disabled={isExporting}
          className="h-12 rounded-xl bg-black px-8 text-xs font-bold tracking-widest text-white uppercase transition-all hover:scale-105 active:scale-95 disabled:bg-gray-400"
        >
          {isExporting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Processing...
            </>
          ) : (
            <>
              <Download className="mr-2 h-4 w-4" /> Download PDF
            </>
          )}
        </Button>
      </div>

      {/* Paper Container */}
      <div
        className="origin-top transition-all duration-700 ease-[cubic-bezier(0.2,1,0.3,1)]"
        style={{ transform: `scale(${zoom / 100})` }}
      >
        <div ref={documentRef} className="w-[210mm] bg-white shadow-2xl ring-1 ring-black/5">
          <ModernAts
            data={{
              personalInfo: store.personalInfo,
              experiences: store.experiences,
              projects: store.projects,
              education: store.education,
              skills: store.skills,
              sectionOrder: store.sectionOrder,
              customSections: store.customSections,
            }}
            config={config}
          />
        </div>
      </div>
    </div>
  );
}
