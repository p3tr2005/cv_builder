'use client';

import { CVForm } from '../_components/sections/cv-form';
import DocumentPreview from '../_components/sections/document-preview';
import HeaderEditor from '../_components/sections/header-editor';

export default function CreateCvPage() {
  return (
    <div className="bg-muted/30 flex h-screen flex-col">
      <HeaderEditor />
      <main className="flex flex-1 overflow-hidden">
        <section className="flex-1 overflow-y-auto p-6 md:p-12 lg:p-16">
          <div className="mx-auto max-w-2xl space-y-12 pb-32">
            <CVForm />
          </div>
        </section>

        <aside className="bg-muted/10 hidden w-[500px] flex-col items-center overflow-y-auto border-l p-8 lg:flex xl:w-[650px]">
          <DocumentPreview />
        </aside>
      </main>
    </div>
  );
}
