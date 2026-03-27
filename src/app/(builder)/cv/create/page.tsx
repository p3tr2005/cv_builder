'use client';

import { Suspense } from 'react';

import { useSearchParams } from 'next/navigation';

import { Loader2 } from 'lucide-react';

import { CVForm } from '../_components/sections/cv-form';
import DocumentPreview from '../_components/sections/document-preview';
import HeaderEditor from '../_components/sections/header-editor';

// Kita bungkus dengan Suspense karena menggunakan useSearchParams
// Sesuai aturan Next.js agar tidak error saat build/hydration
function CreateCvContent() {
  const searchParams = useSearchParams();
  const templateId = searchParams.get('template') || 'modern-ats';

  return (
    <div className="bg-muted/30 flex h-screen flex-col overflow-hidden">
      {/* 1. Header Toolbar (Download, Zoom, Save status) */}
      <HeaderEditor selectedTemplate={templateId} />

      <main className="flex flex-1 overflow-hidden">
        {/* 2. Form Input Area (Scrollable) */}
        <section className="scrollbar-hide flex-1 overflow-y-auto p-6 md:p-12 lg:p-16">
          <div className="mx-auto max-w-2xl">
            <CVForm />
          </div>
        </section>

        {/* 3. Real-time Preview Area (Sticky/Fixed on Desktop) */}
        <aside className="scrollbar-thin hidden w-[500px] flex-col items-center overflow-y-auto border-l bg-slate-200/50 p-8 lg:flex xl:w-[750px]">
          <div className="sticky top-0 flex w-full flex-col items-center">
            {/* Kita kirim templateId ke preview untuk switch layout CSS */}
            <DocumentPreview template={templateId} />
          </div>
        </aside>
      </main>

      {/* 4. Mobile Preview Toggle (Optional - buat UX HP) */}
      <div className="fixed right-6 bottom-6 lg:hidden">
        <button className="bg-primary text-primary-foreground flex items-center gap-2 rounded-full p-4 font-bold shadow-2xl">
          Preview CV
        </button>
      </div>
    </div>
  );
}

export default function CreateCvPage() {
  return (
    <Suspense
      fallback={
        <div className="flex h-screen w-screen items-center justify-center">
          <Loader2 className="text-primary h-10 w-10 animate-spin" />
        </div>
      }
    >
      <CreateCvContent />
    </Suspense>
  );
}
