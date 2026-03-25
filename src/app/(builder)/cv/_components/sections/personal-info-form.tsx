"use client";

import { useCVStore } from "@/ui/store/use-cv-store";
import { Input } from "@/ui/components/input";
import { Textarea } from "@/ui/components/textarea";
import { Label } from "@/ui/components/label";
import { User } from "lucide-react";

export function PersonalInfoForm() {
  // Selecting only what we need to avoid unnecessary re-renders
  const personalInfo = useCVStore((state) => state.personalInfo);
  const setPersonalInfo = useCVStore((state) => state.setPersonalInfo);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <User className="h-5 w-5 text-primary" />
        <h2 className="text-xl font-bold tracking-tight">Personal Details</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="fullName">Full Name</Label>
          <Input 
            id="fullName"
            value={personalInfo.fullName}
            onChange={(e) => setPersonalInfo({ fullName: e.target.value })}
            placeholder="Peter Sahanaya"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="jobTitle">Job Title</Label>
          <Input 
            id="jobTitle"
            value={personalInfo.jobTitle}
            onChange={(e) => setPersonalInfo({ jobTitle: e.target.value })}
            placeholder="Fullstack Developer"
          />
        </div>
        <div className="col-span-full space-y-2">
          <Label htmlFor="summary">Professional Summary</Label>
          <Textarea 
            id="summary"
            rows={4}
            value={personalInfo.summary}
            onChange={(e) => setPersonalInfo({ summary: e.target.value })}
            placeholder="Briefly describe your career background..."
          />
        </div>
      </div>
    </div>
  );
}
