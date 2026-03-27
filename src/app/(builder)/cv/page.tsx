'use client';

import { useRouter } from 'next/navigation';

import { Badge } from '@/ui/components/badge';
import { Button } from '@/ui/components/button';
import { Card, CardContent, CardFooter } from '@/ui/components/card';
import { Check, ShieldCheck, Sparkles, Wand2, Zap } from 'lucide-react';

const TEMPLATES = [
  {
    id: 'modern-ats',
    name: 'Modern ATS',
    description: 'Tata letak kolom tunggal yang bersih, dioptimalkan untuk sistem rekrutmen (ATS).',
    image:
      'https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=400&h=500&auto=format&fit=crop',
    tag: 'ATS Friendly',
    color: 'bg-blue-500',
    features: ['Single Column', 'High Readability', 'Minimalist'],
  },
  {
    id: 'professional-it',
    name: 'Professional IT',
    description: 'Cocok untuk software engineer. Fokus pada technical skills dan GitHub projects.',
    image:
      'https://images.unsplash.com/photo-1626197031507-c17099753214?q=80&w=400&h=500&auto=format&fit=crop',
    tag: 'Best for Tech',
    color: 'bg-purple-500',
    features: ['Skills Matrix', 'Project Focused', 'Compact Design'],
  },
  {
    id: 'creative-minimal',
    name: 'Creative Minimal',
    description: 'Desain modern dengan sentuhan kreatif tanpa menghilangkan kesan profesional.',
    image:
      'https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?q=80&w=400&h=500&auto=format&fit=crop',
    tag: 'Creative',
    color: 'bg-orange-500',
    features: ['Modern Typography', 'Visual Impact', 'Clean Space'],
  },
];

export default function CvTemplates() {
  const router = useRouter();

  const handleSelectTemplate = (templateId: string) => {
    // Kita arahkan ke /cv/create sambil membawa id template di query params
    router.push(`/cv/create?template=${templateId}`);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] px-4 py-16">
      <div className="mx-auto max-w-6xl space-y-12">
        {/* Header Section */}
        <div className="space-y-4 text-center">
          <div className="bg-primary/10 text-primary border-primary/20 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-bold tracking-wider uppercase">
            <Sparkles className="fill-primary h-3 w-3" />
            Template Selection
          </div>
          <h1 className="text-4xl font-black tracking-tight text-slate-900 md:text-5xl">
            Siap untuk <span className="text-primary">Langkah Selanjutnya?</span>
          </h1>
          <p className="mx-auto max-w-xl text-sm font-medium text-slate-500 md:text-base">
            Pilih template yang paling sesuai dengan profilmu. Tenang saja, kamu bisa mengubahnya
            nanti kapan saja.
          </p>
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
          {TEMPLATES.map((template) => (
            <Card
              key={template.id}
              className="group relative flex cursor-pointer flex-col overflow-hidden border-none shadow-sm transition-all duration-500 hover:shadow-2xl"
              onClick={() => handleSelectTemplate(template.id)}
            >
              {/* Image Preview with Hover Overlay */}
              <div className="relative aspect-[3/4] overflow-hidden bg-slate-200">
                <img
                  src={template.image}
                  alt={template.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:blur-[2px]"
                />

                {/* Badge di atas gambar */}
                <div className="absolute top-4 left-4">
                  <Badge className={`${template.color} border-none font-bold text-white shadow-md`}>
                    {template.tag}
                  </Badge>
                </div>

                {/* Hover Action UI */}
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/40 p-6 text-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="flex translate-y-4 flex-col items-center transition-transform duration-300 group-hover:translate-y-0">
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-xl">
                      <Wand2 className="text-primary h-6 w-6" />
                    </div>
                    <p className="text-lg font-bold text-white">Gunakan Template Ini</p>
                  </div>
                </div>
              </div>

              {/* Description */}
              <CardContent className="flex-1 bg-white p-6">
                <h3 className="mb-2 text-xl font-bold text-slate-800">{template.name}</h3>
                <p className="mb-4 text-sm leading-relaxed text-slate-500">
                  {template.description}
                </p>
                <div className="mt-auto flex flex-wrap gap-2">
                  {template.features.map((f) => (
                    <span
                      key={f}
                      className="rounded bg-slate-100 px-2 py-1 text-[10px] font-bold text-slate-600 uppercase"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </CardContent>

              <CardFooter className="bg-white p-6 pt-0">
                <Button
                  className="h-11 w-full font-bold"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelectTemplate(template.id);
                  }}
                >
                  Pilih & Lanjut
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Info Footer */}
        <div className="grid grid-cols-1 gap-6 border-t border-slate-200 pt-12 md:grid-cols-3">
          <div className="flex items-start gap-4 p-4">
            <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-green-100">
              <ShieldCheck className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <h4 className="text-sm font-bold">Data Aman</h4>
              <p className="text-xs text-slate-500">Data kamu tersimpan secara lokal dan aman.</p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-4">
            <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-100">
              <Zap className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <h4 className="text-sm font-bold">Proses Cepat</h4>
              <p className="text-xs text-slate-500">Isi form dan CV jadi dalam hitungan menit.</p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-4">
            <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-purple-100">
              <Check className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <h4 className="text-sm font-bold">Gratis 100%</h4>
              <p className="text-xs text-slate-500">Tanpa biaya langganan atau watermark.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
