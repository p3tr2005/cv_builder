'use client';

import { Button } from '@/ui/components/button';
import { Input } from '@/ui/components/input';
import { Label } from '@/ui/components/label';
import { Separator } from '@/ui/components/separator';
import { Textarea } from '@/ui/components/textarea';
import { useCVStore } from '@/ui/store/use-cv-store';
import {
  Briefcase,
  ChevronDown,
  ChevronUp,
  FolderGit2,
  Globe,
  Plus,
  Settings,
  Trash2,
} from 'lucide-react';

export function CVForm() {
  const {
    personalInfo,
    setPersonalInfo,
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
    education,
    setEducation,
    skills,
    setSkills,
    customSections,
    addCustomSection,
    updateCustomSection,
    removeCustomSection,
  } = useCVStore();

  return (
    <div className="mx-auto max-w-2xl space-y-12 pb-24">
      {/* 1. Contact & Summary */}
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
              value={personalInfo.links.linkedin}
              onChange={(e) =>
                setPersonalInfo({ links: { ...personalInfo.links, linkedin: e.target.value } })
              }
            />
          </div>
          <div className="col-span-full space-y-1">
            <Label className="text-[10px] font-bold uppercase">Github</Label>
            <Input
              value={personalInfo.links.github}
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

      {/* 2. Experience */}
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

      {/* 3. Projects */}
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

      {/* 4. Custom Sections */}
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
