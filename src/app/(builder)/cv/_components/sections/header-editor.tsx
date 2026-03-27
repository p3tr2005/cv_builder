'use client';

import { useState } from 'react';

import Link from 'next/link';

import { Badge } from '@/ui/components/badge';
import { Button } from '@/ui/components/button';
import { Separator } from '@/ui/components/separator';
import { useCVStore } from '@/ui/store/use-cv-store';
import { ChevronLeft, Download, Layout, Loader2, Share2, Sparkles } from 'lucide-react';

import { DataTransfer } from './data-transfer';

// 1. Tambahkan Interface Props
interface HeaderEditorProps {
  selectedTemplate: string;
}

// 2. Terima props di fungsi
export default function HeaderEditor({ selectedTemplate }: HeaderEditorProps) {
  const { personalInfo } = useCVStore();
  const [isGenerating, setIsGenerating] = useState(false);

  const triggerDownload = () => {
    setIsGenerating(true);
    window.dispatchEvent(new CustomEvent('download-cv'));
    setTimeout(() => setIsGenerating(false), 2000);
  };

  return (
    <header className="bg-background z-50 flex h-16 shrink-0 items-center justify-between border-b px-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/cv">
            <ChevronLeft className="h-5 w-5" />
          </Link>
        </Button>
        <div className="flex flex-col">
          <h1 className="text-sm leading-none font-semibold">
            {personalInfo.fullName ? `${personalInfo.fullName}'s Resume` : 'Untitled Resume'}
          </h1>
          <p className="text-muted-foreground mt-1 flex items-center gap-1 text-xs font-medium tracking-wider uppercase">
            <Layout className="h-3 w-3" />
            Template: <span className="text-primary">{selectedTemplate.replace('-', ' ')}</span>
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Badge
          variant="secondary"
          className="hidden gap-1.5 px-3 py-1 text-[10px] font-bold sm:flex"
        >
          <Sparkles className="h-3.5 w-3.5 text-blue-600" />
          AI ASSISTANT READY
        </Badge>

        <Separator orientation="vertical" className="mx-2 hidden h-8 sm:block" />

        <Button variant="outline" size="sm" className="hidden gap-2 md:flex">
          <Share2 className="h-4 w-4" />
          Share
        </Button>

        <DataTransfer />

        <Button
          size="sm"
          className="gap-2 font-bold shadow-sm"
          onClick={triggerDownload}
          disabled={isGenerating}
        >
          {isGenerating ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Download className="h-4 w-4" />
          )}
          {isGenerating ? 'GENERATING...' : 'DOWNLOAD PDF'}
        </Button>
      </div>
    </header>
  );
}
