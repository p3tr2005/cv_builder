'use client';

import { useRef } from 'react';

import { Button } from '@/ui/components/button';
import { useCVStore } from '@/ui/store/use-cv-store';
import { Download, FileJson, Upload } from 'lucide-react';
import { toast } from 'sonner';

// Jika pakai sonner, atau ganti dengan alert biasa

export function DataTransfer() {
  const store = useCVStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Fungsi Export
  const exportJSON = () => {
    try {
      // Kita ambil data mentah dari store (kecuali fungsi/actions)
      const dataToExport = {
        personalInfo: store.personalInfo,
        experiences: store.experiences,
        projects: store.projects,
        education: store.education,
        skills: store.skills,
        customSections: store.customSections,
        sectionOrder: store.sectionOrder,
      };

      const blob = new Blob([JSON.stringify(dataToExport, null, 2)], {
        type: 'application/json',
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');

      link.href = url;
      link.download = `${store.personalInfo.fullName || 'my-resume'}_data.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      toast.success('Data exported successfully!');
    } catch (error) {
      toast.error('Failed to export data');
    }
  };

  // Fungsi Import
  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target?.result as string);

        // Validasi sederhana: pastikan ada personalInfo
        if (!json.personalInfo) throw new Error('Invalid CV format');

        store.setFullState(json);
        toast.success('Data imported successfully!');

        // Reset input file agar bisa upload file yang sama lagi jika perlu
        if (fileInputRef.current) fileInputRef.current.value = '';
      } catch (error) {
        toast.error('Invalid JSON file or corrupted data');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="flex items-center gap-2">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleImport}
        accept=".json"
        className="hidden"
      />

      <Button
        variant="outline"
        size="sm"
        onClick={() => fileInputRef.current?.click()}
        className="gap-2"
      >
        <Upload className="h-4 w-4" />
        Import JSON
      </Button>

      <Button variant="outline" size="sm" onClick={exportJSON} className="gap-2">
        <Download className="h-4 w-4" />
        Export JSON
      </Button>
    </div>
  );
}
