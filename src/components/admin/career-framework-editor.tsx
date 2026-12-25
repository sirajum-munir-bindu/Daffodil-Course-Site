"use client";

import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Eye,
  Hash,
  Info,
  Loader2,
  Plus,
  RefreshCw,
  Save,
  Search,
  Sparkles,
  Trash2,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { TagListInput } from "@/components/admin/tag-list-input";
import { CareerSectionIcon } from "@/components/shared/career-icon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  CAREER_SECTION_DEFINITIONS,
  CAREER_SECTION_STATUS_META,
  getCareerCompletionSummary,
  getSectionDefinition,
  validateSectionForPublish,
} from "@/lib/career-framework";
import type {
  CareerSectionData,
  CareerSectionKey,
  CareerSectionSource,
  CareerSectionStatus,
  CareerSubSection,
  CourseCareerFrameworkData,
  CourseSeoData,
  CurriculumModule,
} from "@/types";

interface CourseContextPayload {
  title: string;
  shortDescription: string;
  description: string;
  categoryName: string;
  duration: string;
  level: string;
  courseType: string;
  language: string;
  learningOutcomes: string[];
  requirements: string[];
  targetAudience: string[];
  curriculum: CurriculumModule[];
}

interface AiStatus {
  configured: boolean;
  provider: string | null;
  model: string | null;
  message: string;
}

interface CareerFrameworkEditorProps {
  courseId?: string;
  value: CourseCareerFrameworkData;
  onChange: (next: CourseCareerFrameworkData) => void;
  courseContext: CourseContextPayload;
  isCoursePublished?: boolean;
}

export function CareerFrameworkEditor({
  courseId,
  value,
  onChange,
  courseContext,
  isCoursePublished = false,
}: CareerFrameworkEditorProps) {
  const [activeTab, setActiveTab] = useState<string>("jobMarket");
  const [aiStatus, setAiStatus] = useState<AiStatus | null>(null);
  const [aiBusy, setAiBusy] = useState<string | null>(null);
  const [savingKey, setSavingKey] = useState<string | null>(null);
  const [customInstruction, setCustomInstruction] = useState("");
  const [technologiesInput, setTechnologiesInput] = useState("");
  const [previewKey, setPreviewKey] = useState<CareerSectionKey | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/ai/career-generate")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data) setAiStatus(data);
      })
      .catch(() => {
        if (active) setAiStatus(null);
      });
    return () => {
      active = false;
    };
  }, []);

  const summary = getCareerCompletionSummary(value);
  const progressPct = Math.round((summary.completed / summary.total) * 100);

  function updateSection(key: CareerSectionKey, patch: Partial<CareerSectionData>) {
    const updatedSection: CareerSectionData = {
      ...value[key],
      ...patch,
    };
    const next: CourseCareerFrameworkData = {
      ...value,
      [key]: updatedSection,
    };
    const nextSummary = getCareerCompletionSummary(next);
    next.completedSectionsCount = nextSummary.completed;
    next.needsReviewCount = nextSummary.needsReview;
    onChange(next);
  }

  function updateSeo(patch: Partial<CourseSeoData>) {
    onChange({
      ...value,
      seo: {
        ...value.seo,
        ...patch,
      },
    });
  }

  function updateBullet(key: CareerSectionKey, idx: number, val: string) {
    const bullets = [...value[key].bullets];
    bullets[idx] = val;
    updateSection(key, { bullets });
  }

  function addBullet(key: CareerSectionKey) {
    updateSection(key, { bullets: [...value[key].bullets, ""] });
  }

  function removeBullet(key: CareerSectionKey, idx: number) {
    updateSection(key, {
      bullets: value[key].bullets.filter((_, i) => i !== idx),
    });
  }

  function updateSubSection(
    key: CareerSectionKey,
    subIdx: number,
    patch: Partial<CareerSubSection>
  ) {
    const list = [...(value[key].subSections || [])];
    list[subIdx] = { ...list[subIdx], ...patch };
    updateSection(key, { subSections: list });
  }

  function updateSource(
    key: CareerSectionKey,
    idx: number,
    patch: Partial<CareerSectionSource>
  ) {
    const sources = [...(value[key].sources || [])];
    sources[idx] = { ...sources[idx], ...patch };
    updateSection(key, { sources });
  }

  function addSource(key: CareerSectionKey) {
    updateSection(key, {
      sources: [...(value[key].sources || []), { label: "", url: "", date: "", note: "" }],
    });
  }

  function removeSource(key: CareerSectionKey, idx: number) {
    updateSection(key, {
      sources: (value[key].sources || []).filter((_, i) => i !== idx),
    });
  }

  async function saveSectionToServer(key: CareerSectionKey) {
    if (!courseId) {
      toast.info(
        "Section staged! Click 'Save Course' at the top to persist this new course and its Career Value sections."
      );
      return;
    }

    setSavingKey(key);
    try {
      const cleanedSection: CareerSectionData = {
        ...value[key],
        bullets: value[key].bullets.map((b) => b.trim()).filter(Boolean),
        sources: value[key].sources?.filter((s) => s.label.trim().length > 0),
        subSections: value[key].subSections?.map((sub) => ({
          ...sub,
          bullets: sub.bullets.map((b) => b.trim()).filter(Boolean),
        })),
      };

      const res = await fetch(`/api/admin/courses/${courseId}/career-framework`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sectionKey: key, section: cleanedSection }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to save section.");
        return;
      }
      onChange(data.careerFramework);
      const def = getSectionDefinition(key);
      toast.success(`Section ${def.number} (${def.shortLabel}) saved.`);
    } catch {
      toast.error("Network error while saving section.");
    } finally {
      setSavingKey(null);
    }
  }

  async function saveSeoToServer() {
    if (!courseId) {
      toast.info("SEO settings staged! Click 'Save Course' to persist.");
      return;
    }
    setSavingKey("seo");
    try {
      const res = await fetch(`/api/admin/courses/${courseId}/career-framework`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ seo: value.seo }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to save SEO settings.");
        return;
      }
      onChange(data.careerFramework);
      toast.success("SEO keywords, hashtags, and metadata saved.");
    } catch {
      toast.error("Network error while saving SEO settings.");
    } finally {
      setSavingKey(null);
    }
  }

  async function runAiAction(
    action:
      | "all_sections"
      | "single_section"
      | "regenerate_section"
      | "seo_keywords"
      | "hashtags"
      | "meta",
    sectionKey?: CareerSectionKey
  ) {
    if (!courseContext.title.trim()) {
      toast.error("Enter a Course Title first so AI has context.");
      return;
    }
    if (aiStatus && !aiStatus.configured) {
      toast.error(aiStatus.message);
      return;
    }

    const busyTag = sectionKey ? `${action}:${sectionKey}` : action;
    setAiBusy(busyTag);

    try {
      const technologies = technologiesInput
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);

      const res = await fetch("/api/admin/ai/career-generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action,
          sectionKey,
          customInstruction: customInstruction.trim() || undefined,
          courseContext: {
            ...courseContext,
            technologies,
            learningOutcomes: courseContext.learningOutcomes.filter(Boolean),
            requirements: courseContext.requirements.filter(Boolean),
            targetAudience: courseContext.targetAudience.filter(Boolean),
            curriculum: courseContext.curriculum.filter(
              (m) => m.title.trim() && m.topics.some(Boolean)
            ),
          },
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "AI generation failed.");
        return;
      }

      if (data.action === "all_sections" && data.sections) {
        const next: CourseCareerFrameworkData = {
          ...value,
          ...data.sections,
        };
        const nextSummary = getCareerCompletionSummary(next);
        next.completedSectionsCount = nextSummary.completed;
        next.needsReviewCount = nextSummary.needsReview;
        onChange(next);
        toast.success(
          "Generated all six sections. Review each section and mark it Completed before publishing."
        );
      } else if (
        (data.action === "single_section" || data.action === "regenerate_section") &&
        data.sectionKey &&
        data.section
      ) {
        updateSection(data.sectionKey, data.section);
        const def = getSectionDefinition(data.sectionKey);
        toast.success(
          `Generated Section ${def.number} (${def.shortLabel}). Marked as Needs Review for your approval.`
        );
      } else if (data.action === "seo_keywords" && data.seo) {
        updateSeo(data.seo);
        toast.success("SEO keywords generated.");
      } else if (data.action === "hashtags" && Array.isArray(data.hashtags)) {
        updateSeo({ hashtags: data.hashtags });
        toast.success("Hashtags generated.");
      } else if (data.action === "meta") {
        updateSeo({
          seoMetaTitle: data.seoMetaTitle || value.seo.seoMetaTitle,
          seoMetaDescription:
            data.seoMetaDescription || value.seo.seoMetaDescription,
        });
        toast.success("Meta title and description generated.");
      }
    } catch {
      toast.error("Network error while contacting AI generator.");
    } finally {
      setAiBusy(null);
    }
  }

  const previewDef = previewKey ? getSectionDefinition(previewKey) : null;
  const previewSection = previewKey ? value[previewKey] : null;

  return (
    <section
      id="career-value-editor"
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
    >
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-slate-100 pb-5 lg:flex-row lg:items-start lg:justify-between">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg font-bold tracking-tight text-slate-950">
              Career Value &amp; Industry Opportunities
            </h2>
            <Badge
              variant={
                summary.isReadyToPublish
                  ? "success"
                  : summary.needsReview > 0
                  ? "warning"
                  : "default"
              }
            >
              {summary.completed}/{summary.total} Completed
            </Badge>
            {summary.needsReview > 0 && (
              <Badge variant="warning">{summary.needsReview} Needs Review</Badge>
            )}
          </div>
          <p className="text-sm text-slate-600">
            All six course-specific sections must be completed and reviewed before publishing
            a new or draft course. Incomplete courses can still be saved as drafts.
          </p>
        </div>

        <Button
          type="button"
          variant="soft"
          onClick={() => runAiAction("all_sections")}
          disabled={Boolean(aiBusy) || (aiStatus !== null && !aiStatus.configured)}
          className="shrink-0"
        >
          {aiBusy === "all_sections" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Generating All 6...
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              Generate All Six Sections
            </>
          )}
        </Button>
      </div>

      {/* Completion progress bar */}
      <div className="mt-4 space-y-2">
        <div className="flex items-center justify-between text-xs font-medium text-slate-600">
          <span>
            {summary.isReadyToPublish
              ? "All 6 sections validated and ready for publication."
              : `${summary.total - summary.completed} section(s) remaining before publish validation passes.`}
          </span>
          <span className="font-semibold text-slate-900">{progressPct}%</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              summary.isReadyToPublish
                ? "bg-emerald-500"
                : summary.completed > 0
                ? "bg-blue-600"
                : "bg-slate-300"
            }`}
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Published legacy warning */}
      {isCoursePublished && !summary.isReadyToPublish && (
        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-900">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
          <div>
            <strong className="font-semibold">
              Existing Published Course — Incomplete Career Value ({summary.completed}/6):
            </strong>{" "}
            This course stays live on the website so existing visitors are not disrupted, but
            you should complete and verify all six sections soon.
          </div>
        </div>
      )}

      {/* AI Provider Status & Context Bar */}
      <div className="mt-4 rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 space-y-3">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2 text-xs text-slate-700">
            {aiStatus?.configured ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
            ) : (
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
            )}
            <span>
              {aiStatus
                ? aiStatus.message
                : "Checking server-side AI configuration..."}
            </span>
          </div>
          {aiStatus?.configured && (
            <Badge variant="success" className="w-fit shrink-0">
              AI Connected
            </Badge>
          )}
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          <div className="space-y-1">
            <Label htmlFor="ai-tech-context" className="text-xs">
              Key Technologies / Tools (optional AI context)
            </Label>
            <Input
              id="ai-tech-context"
              value={technologiesInput}
              onChange={(e) => setTechnologiesInput(e.target.value)}
              placeholder="e.g., React, Next.js, TypeScript, PostgreSQL, Prisma"
              className="h-9 bg-white text-xs"
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="ai-custom-guidance" className="text-xs">
              Optional AI Guidance / Tone Note
            </Label>
            <Input
              id="ai-custom-guidance"
              value={customInstruction}
              onChange={(e) => setCustomInstruction(e.target.value)}
              placeholder="e.g., Emphasize Dhaka software agency roles and freelance portfolios"
              className="h-9 bg-white text-xs"
            />
          </div>
        </div>
      </div>

      {/* Tabs for 6 Sections + SEO */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-5">
        <div className="overflow-x-auto pb-1">
          <TabsList className="w-max min-w-full justify-start">
            {CAREER_SECTION_DEFINITIONS.map((def) => {
              const sec = value[def.key];
              const statusDot =
                sec.status === "completed"
                  ? "bg-emerald-500"
                  : sec.status === "needs_review"
                  ? "bg-amber-500"
                  : sec.status === "in_progress"
                  ? "bg-blue-500"
                  : "bg-slate-300";
              return (
                <TabsTrigger key={def.key} value={def.key}>
                  <span className={`h-2 w-2 rounded-full ${statusDot}`} />
                  <span className="font-mono text-[11px] opacity-70">{def.number}</span>
                  <span>{def.shortLabel}</span>
                </TabsTrigger>
              );
            })}
            <TabsTrigger value="seo">
              <Search className="h-3.5 w-3.5" />
              <span>SEO &amp; Hashtags</span>
            </TabsTrigger>
          </TabsList>
        </div>

        {/* Six Career Value Section Tabs */}
        {CAREER_SECTION_DEFINITIONS.map((def) => {
          const section = value[def.key];
          const statusMeta = CAREER_SECTION_STATUS_META[section.status];
          const sectionErr = validateSectionForPublish(def.key, section);
          const isGenerating =
            aiBusy === `single_section:${def.key}` ||
            aiBusy === `regenerate_section:${def.key}` ||
            aiBusy === "all_sections";

          return (
            <TabsContent key={def.key} value={def.key} className="space-y-5">
              {/* Section header & actions */}
              <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-3">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-700/10">
                      <CareerSectionIcon name={def.icon} className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-bold text-blue-700">
                          SECTION {def.number}
                        </span>
                        <Badge variant={statusMeta.variant}>{statusMeta.label}</Badge>
                        {section.aiGenerated && (
                          <Badge variant="outline">AI Draft</Badge>
                        )}
                      </div>
                      <h3 className="mt-0.5 text-sm font-bold text-slate-900">
                        {def.label}
                      </h3>
                      <p className="mt-0.5 text-xs text-slate-600">{def.description}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => setPreviewKey(def.key)}
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Preview
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      disabled={
                        Boolean(aiBusy) || (aiStatus !== null && !aiStatus.configured)
                      }
                      onClick={() => runAiAction("single_section", def.key)}
                    >
                      {aiBusy === `single_section:${def.key}` ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Sparkles className="h-3.5 w-3.5" />
                      )}
                      AI Generate
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      disabled={
                        Boolean(aiBusy) || (aiStatus !== null && !aiStatus.configured)
                      }
                      onClick={() => runAiAction("regenerate_section", def.key)}
                    >
                      {aiBusy === `regenerate_section:${def.key}` ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <RefreshCw className="h-3.5 w-3.5" />
                      )}
                      Regenerate
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      disabled={savingKey === def.key || isGenerating}
                      onClick={() => saveSectionToServer(def.key)}
                    >
                      {savingKey === def.key ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Save className="h-3.5 w-3.5" />
                      )}
                      Save Section
                    </Button>
                  </div>
                </div>

                <div className="rounded-lg border border-blue-100 bg-blue-50/60 px-3 py-2 text-[11px] leading-relaxed text-blue-900">
                  <strong>Accuracy Rule:</strong> {def.policyReminder}
                </div>
              </div>

              {/* Status & Verification controls */}
              <div className="grid gap-4 rounded-xl border border-slate-200 p-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor={`status-${def.key}`}>Completion Status</Label>
                  <select
                    id={`status-${def.key}`}
                    value={section.status}
                    onChange={(e) =>
                      updateSection(def.key, {
                        status: e.target.value as CareerSectionStatus,
                      })
                    }
                    className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  >
                    <option value="not_started">Not Started</option>
                    <option value="in_progress">In Progress</option>
                    <option value="needs_review">Needs Review</option>
                    <option value="completed">Completed</option>
                  </select>
                  {section.status === "completed" && sectionErr && (
                    <p className="text-xs text-red-600">{sectionErr}</p>
                  )}
                </div>

                <div className="flex items-center justify-between gap-3 rounded-lg bg-slate-50 px-3.5 py-2.5">
                  <div>
                    <p className="text-xs font-semibold text-slate-900">
                      Flag Claims for Verification
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Blocks publishing until verified and cleared.
                    </p>
                  </div>
                  <Switch
                    checked={Boolean(section.needsVerification)}
                    onCheckedChange={(checked) =>
                      updateSection(def.key, { needsVerification: checked })
                    }
                  />
                </div>

                {section.needsVerification && (
                  <div className="sm:col-span-2 space-y-1.5">
                    <Label htmlFor={`verify-${def.key}`} className="text-xs text-amber-800">
                      Verification Notes
                    </Label>
                    <Input
                      id={`verify-${def.key}`}
                      value={section.verificationNotes || ""}
                      onChange={(e) =>
                        updateSection(def.key, { verificationNotes: e.target.value })
                      }
                      placeholder="List which facts, reports, or claims need review before publishing..."
                      className="border-amber-200 bg-amber-50/40"
                    />
                  </div>
                )}
              </div>

              {/* Main Section Fields */}
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor={`title-${def.key}`}>Section Title *</Label>
                  <Input
                    id={`title-${def.key}`}
                    value={section.title}
                    onChange={(e) => updateSection(def.key, { title: e.target.value })}
                    placeholder={def.suggestedHeading}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor={`summary-${def.key}`}>Short Summary</Label>
                  <Textarea
                    id={`summary-${def.key}`}
                    rows={2}
                    value={section.summary}
                    onChange={(e) => updateSection(def.key, { summary: e.target.value })}
                    placeholder="Concise 1–2 sentence takeaway displayed at the top of this section."
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor={`content-${def.key}`}>
                    Detailed Content {def.hasSubSections ? "(Optional Intro)" : "*"}
                  </Label>
                  <Textarea
                    id={`content-${def.key}`}
                    rows={5}
                    value={section.content}
                    onChange={(e) => updateSection(def.key, { content: e.target.value })}
                    placeholder={def.guidance}
                  />
                </div>

                {/* Structured Sub-Sections (Section 05: A, B, C) */}
                {def.hasSubSections && (
                  <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/60 p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-700">
                      Structured Parts (Required for Publish)
                    </p>
                    {(section.subSections || []).map((sub, subIdx) => {
                      const placeholder =
                        def.defaultSubSections?.[subIdx]?.placeholder ||
                        "Write course-specific details...";
                      return (
                        <div
                          key={subIdx}
                          className="rounded-xl border border-slate-200 bg-white p-4 space-y-3"
                        >
                          <div className="flex items-center gap-2">
                            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-blue-50 text-xs font-bold text-blue-700">
                              {String.fromCharCode(65 + subIdx)}
                            </span>
                            <Input
                              value={sub.heading}
                              onChange={(e) =>
                                updateSubSection(def.key, subIdx, {
                                  heading: e.target.value,
                                })
                              }
                              className="h-8 font-semibold text-sm"
                            />
                          </div>
                          <Textarea
                            rows={3}
                            value={sub.content}
                            onChange={(e) =>
                              updateSubSection(def.key, subIdx, {
                                content: e.target.value,
                              })
                            }
                            placeholder={placeholder}
                          />
                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between">
                              <span className="text-[11px] font-semibold text-slate-500">
                                Bullet Highlights
                              </span>
                              <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                className="h-7 text-xs text-blue-700"
                                onClick={() =>
                                  updateSubSection(def.key, subIdx, {
                                    bullets: [...sub.bullets, ""],
                                  })
                                }
                              >
                                <Plus className="h-3 w-3" />
                                Add Point
                              </Button>
                            </div>
                            {sub.bullets.map((b, bIdx) => (
                              <div key={bIdx} className="flex gap-2">
                                <Input
                                  value={b}
                                  onChange={(e) => {
                                    const nextB = [...sub.bullets];
                                    nextB[bIdx] = e.target.value;
                                    updateSubSection(def.key, subIdx, { bullets: nextB });
                                  }}
                                  placeholder="Specific point..."
                                  className="h-8 text-xs"
                                />
                                <Button
                                  type="button"
                                  size="icon"
                                  variant="ghost"
                                  className="h-8 w-8 shrink-0"
                                  onClick={() =>
                                    updateSubSection(def.key, subIdx, {
                                      bullets: sub.bullets.filter((_, i) => i !== bIdx),
                                    })
                                  }
                                >
                                  <Trash2 className="h-3.5 w-3.5 text-slate-400 hover:text-red-600" />
                                </Button>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Bullet point editor */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label>{def.bulletsLabel}</Label>
                    <Button
                      type="button"
                      size="sm"
                      variant="soft"
                      onClick={() => addBullet(def.key)}
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Add Bullet
                    </Button>
                  </div>
                  {section.bullets.length === 0 ? (
                    <p className="rounded-lg border border-dashed border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-500">
                      No bullet points added yet. Click &ldquo;Add Bullet&rdquo; to list key
                      points for this section.
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {section.bullets.map((item, idx) => (
                        <div key={idx} className="flex gap-2">
                          <Input
                            value={item}
                            onChange={(e) => updateBullet(def.key, idx, e.target.value)}
                            placeholder={def.bulletsPlaceholder}
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={() => removeBullet(def.key, idx)}
                          >
                            <Trash2 className="h-4 w-4 text-slate-400 hover:text-red-600" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Research Sources (Section 01, 05, 06) */}
                {def.supportsSources && (
                  <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50/40 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <Label className="text-xs font-bold">
                          Research Sources &amp; References
                        </Label>
                        <p className="text-[11px] text-slate-500">
                          Required whenever citing market statistics, demand figures, or
                          industry reports.
                        </p>
                      </div>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => addSource(def.key)}
                      >
                        <Plus className="h-3.5 w-3.5" />
                        Add Source
                      </Button>
                    </div>
                    {(section.sources || []).map((src, sIdx) => (
                      <div
                        key={sIdx}
                        className="grid gap-2 rounded-lg border border-slate-200 bg-white p-3 sm:grid-cols-12"
                      >
                        <Input
                          value={src.label}
                          onChange={(e) =>
                            updateSource(def.key, sIdx, { label: e.target.value })
                          }
                          placeholder="Source / Report name"
                          className="h-8 text-xs sm:col-span-4"
                        />
                        <Input
                          value={src.date || ""}
                          onChange={(e) =>
                            updateSource(def.key, sIdx, { date: e.target.value })
                          }
                          placeholder="Year / Date"
                          className="h-8 text-xs sm:col-span-2"
                        />
                        <Input
                          value={src.url || ""}
                          onChange={(e) =>
                            updateSource(def.key, sIdx, { url: e.target.value })
                          }
                          placeholder="https://... (optional)"
                          className="h-8 text-xs sm:col-span-5"
                        />
                        <Button
                          type="button"
                          size="icon"
                          variant="ghost"
                          className="h-8 w-8 sm:col-span-1"
                          onClick={() => removeSource(def.key, sIdx)}
                        >
                          <Trash2 className="h-3.5 w-3.5 text-red-500" />
                        </Button>
                        <Input
                          value={src.note || ""}
                          onChange={(e) =>
                            updateSource(def.key, sIdx, { note: e.target.value })
                          }
                          placeholder="Context / citation note (optional)"
                          className="h-8 text-xs sm:col-span-12"
                        />
                      </div>
                    ))}
                  </div>
                )}

                {/* Section Keywords */}
                <div className="space-y-1.5">
                  <Label>Relevant Keywords (Section {def.number})</Label>
                  <TagListInput
                    values={section.keywords}
                    onChange={(keywords) => updateSection(def.key, { keywords })}
                    placeholder="Add keyword and press Enter..."
                  />
                </div>
              </div>
            </TabsContent>
          );
        })}

        {/* SEO Keywords, Hashtags & Meta Tab */}
        <TabsContent value="seo" className="space-y-5">
          <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50/60 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                SEO Keywords, Hashtags &amp; Metadata
              </h3>
              <p className="text-xs text-slate-600">
                Extends the course page&apos;s metadata, structured data, and discoverability.
                Keep terms relevant and avoid keyword stuffing.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={Boolean(aiBusy) || (aiStatus !== null && !aiStatus.configured)}
                onClick={() => runAiAction("seo_keywords")}
              >
                {aiBusy === "seo_keywords" ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Sparkles className="h-3.5 w-3.5" />
                )}
                Generate SEO Keywords
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={Boolean(aiBusy) || (aiStatus !== null && !aiStatus.configured)}
                onClick={() => runAiAction("hashtags")}
              >
                {aiBusy === "hashtags" ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Hash className="h-3.5 w-3.5" />
                )}
                Generate Hashtags
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={Boolean(aiBusy) || (aiStatus !== null && !aiStatus.configured)}
                onClick={() => runAiAction("meta")}
              >
                {aiBusy === "meta" ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Sparkles className="h-3.5 w-3.5" />
                )}
                Generate Meta Title &amp; Description
              </Button>
              <Button
                type="button"
                size="sm"
                disabled={savingKey === "seo"}
                onClick={saveSeoToServer}
              >
                {savingKey === "seo" ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Save className="h-3.5 w-3.5" />
                )}
                Save SEO
              </Button>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-1.5 md:col-span-2">
              <Label htmlFor="seo-primary-keyword">Primary Keyword</Label>
              <Input
                id="seo-primary-keyword"
                value={value.seo.primaryKeyword}
                onChange={(e) => updateSeo({ primaryKeyword: e.target.value })}
                placeholder="e.g., Web Development Course in Bangladesh"
              />
            </div>

            <div className="space-y-1.5">
              <Label>Secondary Keywords</Label>
              <TagListInput
                values={value.seo.secondaryKeywords}
                onChange={(secondaryKeywords) => updateSeo({ secondaryKeywords })}
                placeholder="e.g., Full Stack Development Training"
              />
            </div>

            <div className="space-y-1.5">
              <Label>Related Keywords</Label>
              <TagListInput
                values={value.seo.relatedKeywords}
                onChange={(relatedKeywords) => updateSeo({ relatedKeywords })}
                placeholder="e.g., Next.js Training, React Course"
              />
            </div>

            <div className="space-y-1.5">
              <Label>Long-tail Keywords</Label>
              <TagListInput
                values={value.seo.longTailKeywords}
                onChange={(longTailKeywords) => updateSeo({ longTailKeywords })}
                placeholder="e.g., best practical web development course in Dhaka"
              />
            </div>

            <div className="space-y-1.5">
              <Label>Course-specific Hashtags</Label>
              <TagListInput
                mode="hashtag"
                values={value.seo.hashtags}
                onChange={(hashtags) => updateSeo({ hashtags })}
                placeholder="e.g., #SkillJobs #WebDevelopment"
              />
            </div>

            <div className="space-y-1.5 md:col-span-2">
              <Label htmlFor="seo-meta-title">
                SEO Meta Title (recommended: 50–65 characters)
              </Label>
              <Input
                id="seo-meta-title"
                maxLength={160}
                value={value.seo.seoMetaTitle}
                onChange={(e) => updateSeo({ seoMetaTitle: e.target.value })}
                placeholder={courseContext.title || "Leave blank to use default course title"}
              />
              <p className="text-right text-xs text-slate-400">
                {value.seo.seoMetaTitle.length}/65 recommended
              </p>
            </div>

            <div className="space-y-1.5 md:col-span-2">
              <Label htmlFor="seo-meta-desc">
                SEO Meta Description (recommended: 135–160 characters)
              </Label>
              <Textarea
                id="seo-meta-desc"
                rows={3}
                maxLength={400}
                value={value.seo.seoMetaDescription}
                onChange={(e) => updateSeo({ seoMetaDescription: e.target.value })}
                placeholder={
                  courseContext.shortDescription ||
                  "Leave blank to use the course short description"
                }
              />
              <p className="text-right text-xs text-slate-400">
                {value.seo.seoMetaDescription.length}/160 recommended
              </p>
            </div>
          </div>

          {/* Search Snippet Preview */}
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Search Engine Preview
            </p>
            <p className="mt-2 truncate text-xs text-emerald-700">
              skilljobs.org › courses ›{" "}
              {courseContext.title
                ? courseContext.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")
                : "course-slug"}
            </p>
            <p className="mt-0.5 text-base font-semibold text-blue-800 hover:underline">
              {value.seo.seoMetaTitle || courseContext.title || "Course Title"} | Skill Jobs
            </p>
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">
              {value.seo.seoMetaDescription ||
                courseContext.shortDescription ||
                "Course meta description preview..."}
            </p>
          </div>
        </TabsContent>
      </Tabs>

      {/* Section Preview Dialog */}
      <Dialog open={Boolean(previewKey)} onOpenChange={(o) => !o && setPreviewKey(null)}>
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
          {previewDef && previewSection && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-blue-700">
                    SECTION {previewDef.number}
                  </span>
                  <Badge variant={CAREER_SECTION_STATUS_META[previewSection.status].variant}>
                    {CAREER_SECTION_STATUS_META[previewSection.status].label}
                  </Badge>
                </div>
                <DialogTitle className="mt-1">
                  {previewSection.title || previewDef.suggestedHeading}
                </DialogTitle>
                <DialogDescription>
                  Public Course Details Page preview for this section.
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4 text-sm text-slate-700">
                {previewSection.summary && (
                  <p className="rounded-xl bg-blue-50/70 p-3.5 text-sm font-medium text-slate-800">
                    {previewSection.summary}
                  </p>
                )}

                {previewSection.content && (
                  <div className="whitespace-pre-line leading-relaxed">
                    {previewSection.content}
                  </div>
                )}

                {previewSection.subSections && previewSection.subSections.length > 0 && (
                  <div className="grid gap-3">
                    {previewSection.subSections.map((sub, i) => (
                      <div
                        key={i}
                        className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-2"
                      >
                        <h4 className="font-bold text-slate-900">
                          {String.fromCharCode(65 + i)}. {sub.heading}
                        </h4>
                        {sub.content && (
                          <p className="text-xs leading-relaxed text-slate-700 whitespace-pre-line">
                            {sub.content}
                          </p>
                        )}
                        {sub.bullets.filter(Boolean).length > 0 && (
                          <ul className="space-y-1 text-xs">
                            {sub.bullets.filter(Boolean).map((b, bi) => (
                              <li key={bi} className="flex items-start gap-2">
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {previewSection.bullets.filter(Boolean).length > 0 && (
                  <ul className="space-y-2">
                    {previewSection.bullets.filter(Boolean).map((b, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {previewSection.sources &&
                  previewSection.sources.filter((s) => s.label.trim()).length > 0 && (
                    <div className="border-t border-slate-100 pt-3">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Sources &amp; References
                      </p>
                      <ul className="mt-2 space-y-1.5 text-xs text-slate-600">
                        {previewSection.sources
                          .filter((s) => s.label.trim())
                          .map((s, i) => (
                            <li key={i} className="flex flex-wrap items-center gap-1.5">
                              <span className="font-semibold text-slate-800">{s.label}</span>
                              {s.date && <span>({s.date})</span>}
                              {s.url && (
                                <a
                                  href={s.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-0.5 text-blue-700 hover:underline"
                                >
                                  Link <ExternalLink className="h-3 w-3" />
                                </a>
                              )}
                              {s.note && <span className="text-slate-500">— {s.note}</span>}
                            </li>
                          ))}
                      </ul>
                    </div>
                  )}

                {previewSection.keywords.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 border-t border-slate-100 pt-3">
                    {previewSection.keywords.map((kw, i) => (
                      <Badge key={i} variant="secondary">
                        {kw}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
