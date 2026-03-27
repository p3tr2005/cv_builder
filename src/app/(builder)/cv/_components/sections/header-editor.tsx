'use client';

import { useState } from 'react';

import Link from 'next/link';

import { Badge } from '@/ui/components/badge';
import { Button } from '@/ui/components/button';
import { Separator } from '@/ui/components/separator';
import { useCVStore } from '@/ui/store/use-cv-store';
import { ChevronLeft, Download, Loader2, Share2, Sparkles } from 'lucide-react';

import { DataTransfer } from './data-transfer';

export default function HeaderEditor() {
  const { personalInfo } = useCVStore();
  const [isGenerating, setIsGenerating] = useState(false);

  const triggerDownload = () => {
    setIsGenerating(true);
    // Mengirim custom event yang akan ditangkap oleh DocumentPreview
    window.dispatchEvent(new CustomEvent('download-cv'));

    // Beri sedikit buffer untuk simulasi proses render
    setTimeout(() => setIsGenerating(false), 2000);
  };

  return (
    <header className="bg-background z-50 flex h-16 shrink-0 items-center justify-between border-b px-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/">
            <ChevronLeft className="h-5 w-5" />
          </Link>
        </Button>
        <div className="flex flex-col">
          <h1 className="text-sm leading-none font-semibold">
            {personalInfo.fullName ? `${personalInfo.fullName}'s Resume` : 'Untitled Resume'}
          </h1>
          <p className="text-muted-foreground mt-1 flex items-center gap-1 text-xs">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            Live Preview Active
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Badge variant="secondary" className="hidden gap-1.5 px-3 py-1 sm:flex">
          <Sparkles className="h-3.5 w-3.5 text-blue-600" />
          AI Assistant Ready
        </Badge>
        <Separator orientation="vertical" className="mx-2 hidden h-8 sm:block" />
        <Button variant="outline" size="sm" className="gap-2">
          <Share2 className="h-4 w-4" />
          Share
        </Button>

        <DataTransfer />
        <Button
          size="sm"
          className="gap-2 shadow-sm"
          onClick={triggerDownload}
          disabled={isGenerating}
        >
          {isGenerating ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Download className="h-4 w-4" />
          )}
          {isGenerating ? 'Generating...' : 'Download PDF'}
        </Button>
      </div>
    </header>
  );
}
