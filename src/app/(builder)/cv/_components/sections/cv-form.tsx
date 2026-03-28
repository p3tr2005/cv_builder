'use client';

import { ChangeEvent } from 'react';

import { Button } from '@/ui/components/button';
import { Input } from '@/ui/components/input';
import { Label } from '@/ui/components/label';
import { Separator } from '@/ui/components/separator';
import { Slider } from '@/ui/components/slider';
import { Switch } from '@/ui/components/switch';
import { Textarea } from '@/ui/components/textarea';
import { useCVStore } from '@/ui/store/use-cv-store';
import {
  Briefcase,
  ChevronDown,
  ChevronUp,
  FolderGit2,
  Globe,
  Image as ImageIcon,
  LayoutGrid,
  MoveDown,
  MoveUp,
  Plus,
  Settings,
  Trash2,
  User,
  Users, // Icon tambahan untuk Organization
} from 'lucide-react';

import { compressImage } from '@/utils/fn';

export function CVForm() {
  const {
    personalInfo,
    setPersonalInfo,
    setProfileImage,
    setImageConfig,
    experiences,
    addExperience,
    updateExperience,
    removeExperience,
    reorderExperience,
    projects,
    addProject,
    updateProject,
    removeProject,
    reorderProject,
    organizations, // Tambahan
    addOrganization, // Tambahan
    updateOrganization, // Tambahan
    removeOrganization, // Tambahan
    reorderOrganization, // Tambahan
    education,
    setEducation,
    skills,
    setSkills,
    customSections,
    addCustomSection,
    updateCustomSection,
    removeCustomSection,
    sectionOrder,
    reorderSection,
  } = useCVStore();

  const handleImageChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const compressed = await compressImage(file);
      setProfileImage(compressed);
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-12 pb-24">
      {/* 0. Section Ordering */}
      <section className="bg-muted/20 space-y-4 rounded-xl border p-6">
        <h3 className="text-primary flex items-center gap-2 text-lg font-bold">
          <LayoutGrid className="h-5 w-5" /> Section Order
        </h3>
        <p className="text-muted-foreground text-[10px] font-bold uppercase">
          Use arrows to reorder CV sections layout
        </p>
        <div className="grid grid-cols-1 gap-2">
          {sectionOrder.map((sectionId, index) => (
            <div
              key={sectionId}
              className="bg-background flex items-center justify-between rounded-lg border px-4 py-2 shadow-sm"
            >
              <span className="text-[11px] font-bold tracking-wider uppercase italic">
                {sectionId.replace('-', ' ')}
              </span>
              <div className="flex gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => reorderSection(sectionId, 'up')}
                  disabled={index === 0}
                >
                  <MoveUp className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => reorderSection(sectionId, 'down')}
                  disabled={index === sectionOrder.length - 1}
                >
                  <MoveDown className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Separator />

      {/* 1. Photo Configuration */}
      <section className="bg-muted/30 space-y-4 rounded-xl border border-dashed p-6">
        <h3 className="text-primary flex items-center gap-2 text-lg font-bold">
          <ImageIcon className="h-5 w-5" /> Profile Photo
        </h3>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="space-y-3">
            <Label className="text-[10px] font-bold uppercase">Upload Photo</Label>
            <div className="flex items-center gap-4">
              {personalInfo.profileImage ? (
                <div className="bg-background relative h-16 w-16 overflow-hidden rounded-md border">
                  <img
                    src={personalInfo.profileImage}
                    className="h-full w-full object-cover"
                    alt="Preview"
                  />
                  <button
                    onClick={() => setProfileImage(undefined)}
                    className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity hover:opacity-100"
                  >
                    <Trash2 className="h-4 w-4 text-white" />
                  </button>
                </div>
              ) : (
                <div className="bg-background flex h-16 w-16 items-center justify-center rounded-md border border-dashed">
                  <User className="text-muted-foreground h-6 w-6" />
                </div>
              )}
              <Input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="text-xs"
              />
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label
                className="cursor-pointer text-[10px] font-bold uppercase"
                htmlFor="photo-toggle"
              >
                Show Photo on CV
              </Label>
              <Switch
                id="photo-toggle"
                checked={personalInfo.imageConfig?.enabled || false}
                onCheckedChange={(val) => setImageConfig({ enabled: val })}
              />
            </div>

            <div className="flex items-center justify-between">
              <Label
                className="cursor-pointer text-[10px] font-bold uppercase"
                htmlFor="grayscale-toggle"
              >
                Grayscale Filter
              </Label>
              <Switch
                id="grayscale-toggle"
                checked={personalInfo.imageConfig?.grayscale || false}
                onCheckedChange={(val) => setImageConfig({ grayscale: val })}
              />
            </div>
          </div>

          {personalInfo.imageConfig?.enabled && (
            <div className="col-span-full grid grid-cols-1 gap-6 pt-4 md:grid-cols-2">
              <div className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <Label className="text-[10px] font-bold uppercase">Photo Size</Label>
                    <span className="font-mono text-[10px]">{personalInfo.imageConfig.size}px</span>
                  </div>
                  <Slider
                    value={[personalInfo.imageConfig.size]}
                    min={60}
                    max={150}
                    step={1}
                    onValueChange={([val]) => setImageConfig({ size: val })}
                  />
                </div>

                <div className="space-y-3">
                  <Label className="text-[10px] font-bold uppercase">Alignment</Label>
                  <div className="flex gap-2">
                    <Button
                      variant={personalInfo.imageConfig.position === 'left' ? 'default' : 'outline'}
                      size="sm"
                      className="h-8 flex-1 text-[10px]"
                      onClick={() => setImageConfig({ position: 'left' })}
                    >
                      LEFT
                    </Button>
                    <Button
                      variant={
                        personalInfo.imageConfig.position === 'right' ? 'default' : 'outline'
                      }
                      size="sm"
                      className="h-8 flex-1 text-[10px]"
                      onClick={() => setImageConfig({ position: 'right' })}
                    >
                      RIGHT
                    </Button>
                  </div>
                </div>
              </div>

              <div className="space-y-4 border-l pl-0 md:pl-6">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <Label className="text-[10px] font-bold uppercase">Zoom / Scale</Label>
                    <span className="font-mono text-[10px]">
                      {personalInfo.imageConfig.scale || 1}x
                    </span>
                  </div>
                  <Slider
                    value={[personalInfo.imageConfig.scale || 1]}
                    min={0.5}
                    max={3}
                    step={0.1}
                    onValueChange={([val]) => setImageConfig({ scale: val })}
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between">
                    <Label className="text-[10px] font-bold uppercase">X Position</Label>
                    <span className="font-mono text-[10px]">
                      {personalInfo.imageConfig.x || 0}px
                    </span>
                  </div>
                  <Slider
                    value={[personalInfo.imageConfig.x || 0]}
                    min={-100}
                    max={100}
                    step={1}
                    onValueChange={([val]) => setImageConfig({ x: val })}
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between">
                    <Label className="text-[10px] font-bold uppercase">Y Position</Label>
                    <span className="font-mono text-[10px]">
                      {personalInfo.imageConfig.y || 0}px
                    </span>
                  </div>
                  <Slider
                    value={[personalInfo.imageConfig.y || 0]}
                    min={-100}
                    max={100}
                    step={1}
                    onValueChange={([val]) => setImageConfig({ y: val })}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <Separator />

      {/* 2. Contact & Summary */}
      <section className="space-y-4">
        <h3 className="text-primary flex items-center gap-2 text-lg font-bold">
          <Globe className="h-5 w-5" /> Contact & Summary
        </h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-1">
            <Label className="text-[10px] font-bold uppercase">Full Name</Label>
            <Input
              value={personalInfo.fullName}
              onChange={(e) => setPersonalInfo({ fullName: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <Label className="text-[10px] font-bold uppercase">Email</Label>
            <Input
              value={personalInfo.email}
              onChange={(e) => setPersonalInfo({ email: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <Label className="text-[10px] font-bold uppercase">Phone</Label>
            <Input
              placeholder="+62..."
              value={personalInfo.phone}
              onChange={(e) => setPersonalInfo({ phone: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <Label className="text-[10px] font-bold uppercase">LinkedIn</Label>
            <Input
              value={personalInfo.links?.linkedin || ''}
              onChange={(e) =>
                setPersonalInfo({ links: { ...personalInfo.links, linkedin: e.target.value } })
              }
            />
          </div>
          <div className="col-span-full space-y-1">
            <Label className="text-[10px] font-bold uppercase">Github</Label>
            <Input
              value={personalInfo.links?.github || ''}
              onChange={(e) =>
                setPersonalInfo({ links: { ...personalInfo.links, github: e.target.value } })
              }
            />
          </div>
        </div>
        <div className="space-y-1">
          <Label className="text-[10px] font-bold uppercase">Professional Summary</Label>
          <Textarea
            className="min-h-[100px]"
            value={personalInfo.summary}
            onChange={(e) => setPersonalInfo({ summary: e.target.value })}
          />
        </div>
      </section>

      <Separator />

      {/* 3. Experience */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-primary flex items-center gap-2 text-lg font-bold">
            <Briefcase className="h-5 w-5" /> Experience
          </h3>
          <Button variant="outline" size="sm" onClick={addExperience}>
            <Plus className="mr-2 h-4 w-4" /> Add
          </Button>
        </div>
        <div className="space-y-4">
          {experiences.map((exp, index) => (
            <div
              key={exp.id}
              className="group bg-card/50 hover:border-primary/40 relative space-y-3 rounded-lg border p-4 transition-all"
            >
              <div className="absolute top-2 -right-3 flex flex-col gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                <Button
                  variant="secondary"
                  size="icon"
                  className="h-7 w-7 rounded-full shadow-md"
                  onClick={() => reorderExperience(exp.id, 'up')}
                  disabled={index === 0}
                >
                  <ChevronUp className="h-4 w-4" />
                </Button>
                <Button
                  variant="secondary"
                  size="icon"
                  className="h-7 w-7 rounded-full shadow-md"
                  onClick={() => reorderExperience(exp.id, 'down')}
                  disabled={index === experiences.length - 1}
                >
                  <ChevronDown className="h-4 w-4" />
                </Button>
                <Button
                  variant="destructive"
                  size="icon"
                  className="h-7 w-7 rounded-full shadow-md"
                  onClick={() => removeExperience(exp.id)}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Input
                  placeholder="Company"
                  value={exp.company}
                  onChange={(e) => updateExperience(exp.id, { company: e.target.value })}
                />
                <Input
                  placeholder="Location"
                  value={exp.location}
                  onChange={(e) => updateExperience(exp.id, { location: e.target.value })}
                />
                <Input
                  placeholder="Position"
                  value={exp.position}
                  onChange={(e) => updateExperience(exp.id, { position: e.target.value })}
                />
                <Input
                  placeholder="Period"
                  value={exp.startDate}
                  onChange={(e) => updateExperience(exp.id, { startDate: e.target.value })}
                />
                <div className="col-span-full">
                  <Input
                    placeholder="Link"
                    value={exp.link || ''}
                    onChange={(e) => updateExperience(exp.id, { link: e.target.value })}
                  />
                </div>
              </div>
              <Textarea
                placeholder="Job Desc"
                value={exp.description}
                onChange={(e) => updateExperience(exp.id, { description: e.target.value })}
              />
            </div>
          ))}
        </div>
      </section>

      <Separator />

      {/* 4. Projects */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-primary flex items-center gap-2 text-lg font-bold">
            <FolderGit2 className="h-5 w-5" /> Projects
          </h3>
          <Button variant="outline" size="sm" onClick={addProject}>
            <Plus className="mr-2 h-4 w-4" /> Add
          </Button>
        </div>
        <div className="space-y-4">
          {projects.map((proj, index) => (
            <div
              key={proj.id}
              className="group bg-card/50 hover:border-primary/40 relative space-y-3 rounded-lg border p-4 transition-all"
            >
              <div className="absolute top-2 -right-3 flex flex-col gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                <Button
                  variant="secondary"
                  size="icon"
                  className="h-7 w-7 rounded-full shadow-md"
                  onClick={() => reorderProject(proj.id, 'up')}
                  disabled={index === 0}
                >
                  <ChevronUp className="h-4 w-4" />
                </Button>
                <Button
                  variant="secondary"
                  size="icon"
                  className="h-7 w-7 rounded-full shadow-md"
                  onClick={() => reorderProject(proj.id, 'down')}
                  disabled={index === projects.length - 1}
                >
                  <ChevronDown className="h-4 w-4" />
                </Button>
                <Button
                  variant="destructive"
                  size="icon"
                  className="h-7 w-7 rounded-full shadow-md"
                  onClick={() => removeProject(proj.id)}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Input
                  placeholder="Project Name"
                  value={proj.name}
                  onChange={(e) => updateProject(proj.id, { name: e.target.value })}
                />
                <Input
                  placeholder="Link"
                  value={proj.link}
                  onChange={(e) => updateProject(proj.id, { link: e.target.value })}
                />
                <Input
                  placeholder="Role"
                  value={proj.role}
                  onChange={(e) => updateProject(proj.id, { role: e.target.value })}
                />
                <Input
                  placeholder="Period"
                  value={proj.startDate}
                  onChange={(e) => updateProject(proj.id, { startDate: e.target.value })}
                />
              </div>
              <Textarea
                placeholder="Project Details"
                value={proj.description}
                onChange={(e) => updateProject(proj.id, { description: e.target.value })}
              />
            </div>
          ))}
        </div>
      </section>

      <Separator />

      {/* 4.5 Organization (NEW) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-primary flex items-center gap-2 text-lg font-bold">
            <Users className="h-5 w-5" /> Organization
          </h3>
          <Button variant="outline" size="sm" onClick={addOrganization}>
            <Plus className="mr-2 h-4 w-4" /> Add
          </Button>
        </div>
        <div className="space-y-4">
          {organizations.map((org, index) => (
            <div
              key={org.id}
              className="group bg-card/50 hover:border-primary/40 relative space-y-3 rounded-lg border p-4 transition-all"
            >
              <div className="absolute top-2 -right-3 flex flex-col gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                <Button
                  variant="secondary"
                  size="icon"
                  className="h-7 w-7 rounded-full shadow-md"
                  onClick={() => reorderOrganization(org.id, 'up')}
                  disabled={index === 0}
                >
                  <ChevronUp className="h-4 w-4" />
                </Button>
                <Button
                  variant="secondary"
                  size="icon"
                  className="h-7 w-7 rounded-full shadow-md"
                  onClick={() => reorderOrganization(org.id, 'down')}
                  disabled={index === organizations.length - 1}
                >
                  <ChevronDown className="h-4 w-4" />
                </Button>
                <Button
                  variant="destructive"
                  size="icon"
                  className="h-7 w-7 rounded-full shadow-md"
                  onClick={() => removeOrganization(org.id)}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Input
                  placeholder="Organization Name"
                  value={org.name}
                  onChange={(e) => updateOrganization(org.id, { name: e.target.value })}
                />
                <Input
                  placeholder="Role"
                  value={org.role}
                  onChange={(e) => updateOrganization(org.id, { role: e.target.value })}
                />
                <div className="col-span-full">
                  <Input
                    placeholder="Period (e.g. 2022 - 2023)"
                    value={org.startDate}
                    onChange={(e) => updateOrganization(org.id, { startDate: e.target.value })}
                  />
                </div>
              </div>
              <Textarea
                placeholder="Description / Activities"
                value={org.description}
                onChange={(e) => updateOrganization(org.id, { description: e.target.value })}
              />
            </div>
          ))}
        </div>
      </section>

      <Separator />

      {/* 5. Education */}
      <section className="space-y-4">
        <h3 className="text-primary flex items-center gap-2 text-lg font-bold">
          <Globe className="h-5 w-5" /> Education
        </h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-1">
            <Label className="text-[10px] font-bold uppercase">School / University</Label>
            <Input
              placeholder="e.g. SMA Negeri 1 Bekasi"
              value={education.school}
              onChange={(e) => setEducation({ school: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <Label className="text-[10px] font-bold uppercase">Degree / Major</Label>
            <Input
              placeholder="e.g. MIPA / IPS"
              value={education.degree}
              onChange={(e) => setEducation({ degree: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <Label className="text-[10px] font-bold uppercase">Period</Label>
            <Input
              placeholder="e.g. 2021 - 2024"
              value={education.period}
              onChange={(e) => setEducation({ period: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <Label className="text-[10px] font-bold uppercase">GPA (Optional)</Label>
            <Input
              placeholder="e.g. 3.8/4.0"
              value={education.gpa}
              onChange={(e) => setEducation({ gpa: e.target.value })}
            />
          </div>
        </div>
      </section>

      <Separator />

      {/* 6. Skills */}
      <section className="space-y-4">
        <h3 className="text-primary flex items-center gap-2 text-lg font-bold">
          <Settings className="h-5 w-5" /> Skills
        </h3>
        <div className="grid grid-cols-1 gap-6">
          <div className="space-y-2">
            <Label className="text-muted-foreground text-[10px] font-bold uppercase">
              Hard Skills (Tools, Languages, Technical)
            </Label>
            <Textarea
              placeholder="e.g. Microsoft Excel (Pivot Tables), Google Sheets, TOEFL 500, Data Entry"
              value={skills.hard}
              onChange={(e) => setSkills({ hard: e.target.value })}
              className="min-h-[80px]"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-muted-foreground text-[10px] font-bold uppercase">
              Soft Skills (Personality, Communication)
            </Label>
            <Textarea
              placeholder="e.g. Detail Oriented, Fast Learner, Professional Communication"
              value={skills.soft}
              onChange={(e) => setSkills({ soft: e.target.value })}
              className="min-h-[80px]"
            />
          </div>
        </div>
      </section>

      <Separator />

      {/* 7. Custom Sections */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-primary flex items-center gap-2 text-lg font-bold">
            <Settings className="h-5 w-5" /> Custom Sections
          </h3>
          <Button variant="outline" size="sm" onClick={addCustomSection}>
            <Plus className="mr-2 h-4 w-4" /> Add Custom
          </Button>
        </div>
        <div className="space-y-6">
          {customSections.map((section) => (
            <div
              key={section.id}
              className="group bg-card/50 hover:border-primary/40 relative space-y-3 rounded-lg border p-4"
            >
              <div className="absolute top-2 -right-3 flex flex-col gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                <Button
                  variant="destructive"
                  size="icon"
                  className="h-7 w-7 rounded-full shadow-md"
                  onClick={() => removeCustomSection(section.id)}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
              <div className="space-y-1">
                <Label className="text-[10px] font-bold uppercase">Section Title</Label>
                <Input
                  placeholder="e.g. Certifications"
                  value={section.title}
                  onChange={(e) => updateCustomSection(section.id, { title: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <Label className="text-[10px] font-bold uppercase">
                  Content (new line for bullets)
                </Label>
                <Textarea
                  placeholder="Achievement details..."
                  value={section.content}
                  onChange={(e) => updateCustomSection(section.id, { content: e.target.value })}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
