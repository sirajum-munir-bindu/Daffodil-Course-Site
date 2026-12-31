"use client";

import {
  ArrowLeft,
  Eye,
  Loader2,
  Plus,
  Save,
  Trash2,
  Upload,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { toast } from "sonner";
import { CareerFrameworkEditor } from "@/components/admin/career-framework-editor";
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
import { Textarea } from "@/components/ui/textarea";
import {
  createEmptyCareerFramework,
  getCareerCompletionSummary,
  validateCareerFrameworkForPublish,
} from "@/lib/career-framework";
import { COURSE_LANGUAGES, COURSE_LEVELS, COURSE_TYPES } from "@/lib/constants";
import { formatPrice, slugify } from "@/lib/utils";
import type {
  CategoryWithCount,
  CourseCareerFrameworkData,
  CourseDetailData,
  CurriculumModule,
} from "@/types";

interface CourseFormProps {
  mode: "create" | "edit";
  categories: CategoryWithCount[];
  initialCourse?: CourseDetailData;
}

export function CourseForm({ mode, categories, initialCourse }: CourseFormProps) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [slugLocked, setSlugLocked] = useState(mode === "edit");

  const [title, setTitle] = useState(initialCourse?.title || "");
  const [slug, setSlug] = useState(initialCourse?.slug || "");
  const [categoryId, setCategoryId] = useState(
    initialCourse?.category.id || categories[0]?.id || ""
  );
  const [shortDescription, setShortDescription] = useState(
    initialCourse?.shortDescription || ""
  );
  const [description, setDescription] = useState(initialCourse?.description || "");
  const [thumbnail, setThumbnail] = useState(initialCourse?.thumbnail || "");
  const [instructorName, setInstructorName] = useState(
    initialCourse?.instructorName || ""
  );
  const [instructorDesignation, setInstructorDesignation] = useState(
    initialCourse?.instructorDesignation || ""
  );
  const [instructorBio, setInstructorBio] = useState(initialCourse?.instructorBio || "");
  const [instructorPhoto, setInstructorPhoto] = useState(
    initialCourse?.instructorPhoto || ""
  );
  const [uploadingInstructorPhoto, setUploadingInstructorPhoto] = useState(false);
  const [duration, setDuration] = useState(initialCourse?.duration || "");
  const [level, setLevel] = useState(initialCourse?.level || "Beginner");
  const [courseType, setCourseType] = useState(initialCourse?.courseType || "Online");
  const [price, setPrice] = useState(
    initialCourse?.price !== null && initialCourse?.price !== undefined
      ? String(initialCourse.price)
      : ""
  );
  const [language, setLanguage] = useState(initialCourse?.language || "English");
  const [enrollmentUrl, setEnrollmentUrl] = useState(initialCourse?.enrollmentUrl || "");
  const [isFeatured, setIsFeatured] = useState(initialCourse?.isFeatured ?? false);
  const [isPublished, setIsPublished] = useState(initialCourse?.isPublished ?? false);

  const [learningOutcomes, setLearningOutcomes] = useState<string[]>(
    initialCourse?.learningOutcomes?.length ? initialCourse.learningOutcomes : [""]
  );
  const [requirements, setRequirements] = useState<string[]>(
    initialCourse?.requirements?.length ? initialCourse.requirements : [""]
  );
  const [targetAudience, setTargetAudience] = useState<string[]>(
    initialCourse?.targetAudience?.length ? initialCourse.targetAudience : [""]
  );
  const [curriculum, setCurriculum] = useState<CurriculumModule[]>(
    initialCourse?.curriculum?.length
      ? initialCourse.curriculum
      : []
  );
  const [careerFramework, setCareerFramework] = useState<CourseCareerFrameworkData>(
    initialCourse?.careerFramework ?? createEmptyCareerFramework()
  );

  const careerSummary = getCareerCompletionSummary(careerFramework);
  const isPublishingNewOrDraft =
    isPublished && !(mode === "edit" && initialCourse?.isPublished);

  function handleTitleChange(val: string) {
    setTitle(val);
    if (!slugLocked) {
      setSlug(slugify(val));
    }
  }

  async function handleThumbnailUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to upload image.");
        return;
      }
      setThumbnail(data.url);
      toast.success("Thumbnail uploaded successfully.");
    } catch {
      toast.error("Image upload failed.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  async function handleInstructorPhotoUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingInstructorPhoto(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to upload instructor photo.");
        return;
      }
      setInstructorPhoto(data.url);
      toast.success("Instructor photo uploaded successfully.");
    } catch {
      toast.error("Instructor photo upload failed.");
    } finally {
      setUploadingInstructorPhoto(false);
      e.target.value = "";
    }
  }

  function updateListItem(
    list: string[],
    setter: (next: string[]) => void,
    index: number,
    value: string
  ) {
    const next = [...list];
    next[index] = value;
    setter(next);
  }

  function removeListItem(
    list: string[],
    setter: (next: string[]) => void,
    index: number
  ) {
    const next = list.filter((_, i) => i !== index);
    setter(next.length ? next : [""]);
  }

  function addModule() {
    setCurriculum((prev) => [...prev, { title: "", duration: "", topics: [""] }]);
  }

  function updateModule(index: number, patch: Partial<CurriculumModule>) {
    setCurriculum((prev) =>
      prev.map((mod, i) => (i === index ? { ...mod, ...patch } : mod))
    );
  }

  function removeModule(index: number) {
    setCurriculum((prev) => prev.filter((_, i) => i !== index));
  }

  function updateModuleTopic(modIndex: number, topicIndex: number, value: string) {
    setCurriculum((prev) =>
      prev.map((mod, i) => {
        if (i !== modIndex) return mod;
        const topics = [...mod.topics];
        topics[topicIndex] = value;
        return { ...mod, topics };
      })
    );
  }

  function addModuleTopic(modIndex: number) {
    setCurriculum((prev) =>
      prev.map((mod, i) =>
        i === modIndex ? { ...mod, topics: [...mod.topics, ""] } : mod
      )
    );
  }

  function removeModuleTopic(modIndex: number, topicIndex: number) {
    setCurriculum((prev) =>
      prev.map((mod, i) => {
        if (i !== modIndex) return mod;
        const topics = mod.topics.filter((_, idx) => idx !== topicIndex);
        return { ...mod, topics: topics.length ? topics : [""] };
      })
    );
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg(null);

    const cleanedCareerFramework: CourseCareerFrameworkData = {
      ...careerFramework,
      jobMarket: {
        ...careerFramework.jobMarket,
        bullets: careerFramework.jobMarket.bullets.map((b) => b.trim()).filter(Boolean),
        sources: careerFramework.jobMarket.sources?.filter((s) => s.label.trim().length > 0),
      },
      skillsOutcomes: {
        ...careerFramework.skillsOutcomes,
        bullets: careerFramework.skillsOutcomes.bullets.map((b) => b.trim()).filter(Boolean),
      },
      daffodilEcosystem: {
        ...careerFramework.daffodilEcosystem,
        bullets: careerFramework.daffodilEcosystem.bullets.map((b) => b.trim()).filter(Boolean),
      },
      placementService: {
        ...careerFramework.placementService,
        bullets: careerFramework.placementService.bullets.map((b) => b.trim()).filter(Boolean),
      },
      globalMarketSkillGap: {
        ...careerFramework.globalMarketSkillGap,
        bullets: careerFramework.globalMarketSkillGap.bullets
          .map((b) => b.trim())
          .filter(Boolean),
        subSections: careerFramework.globalMarketSkillGap.subSections?.map((sub) => ({
          ...sub,
          bullets: sub.bullets.map((b) => b.trim()).filter(Boolean),
        })),
        sources: careerFramework.globalMarketSkillGap.sources?.filter(
          (s) => s.label.trim().length > 0
        ),
      },
      higherStudies: {
        ...careerFramework.higherStudies,
        bullets: careerFramework.higherStudies.bullets.map((b) => b.trim()).filter(Boolean),
        sources: careerFramework.higherStudies.sources?.filter(
          (s) => s.label.trim().length > 0
        ),
      },
    };

    if (isPublishingNewOrDraft) {
      const validation = validateCareerFrameworkForPublish(cleanedCareerFramework);
      if (!validation.valid) {
        const message = validation.errors[0] || "Complete all six Career Value sections before publishing.";
        setErrorMsg(message);
        toast.error(message);
        document.getElementById("career-value-editor")?.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }

    setSubmitting(true);

    const payload = {
      title: title.trim(),
      slug: slug.trim(),
      categoryId,
      shortDescription: shortDescription.trim(),
      description: description.trim(),
      thumbnail: thumbnail.trim(),
      instructorName: instructorName.trim(),
      instructorDesignation: instructorDesignation.trim(),
      instructorBio: instructorBio.trim(),
      instructorPhoto: instructorPhoto.trim(),
      duration: duration.trim(),
      level,
      courseType,
      price: price.trim() === "" ? null : Number(price),
      language,
      learningOutcomes: learningOutcomes.map((s) => s.trim()).filter(Boolean),
      requirements: requirements.map((s) => s.trim()).filter(Boolean),
      targetAudience: targetAudience.map((s) => s.trim()).filter(Boolean),
      curriculum: curriculum
        .map((mod) => ({
          title: mod.title.trim(),
          duration: mod.duration?.trim() || "",
          topics: mod.topics.map((t) => t.trim()).filter(Boolean),
        }))
        .filter((mod) => mod.title && mod.topics.length > 0),
      enrollmentUrl: enrollmentUrl.trim(),
      isFeatured,
      isPublished,
      careerFramework: cleanedCareerFramework,
    };

    try {
      const endpoint =
        mode === "create"
          ? "/api/admin/courses"
          : `/api/admin/courses/${initialCourse?.id}`;
      const method = mode === "create" ? "POST" : "PATCH";

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        const message = data.error || "Failed to save course.";
        setErrorMsg(message);
        toast.error(message);
        setSubmitting(false);
        return;
      }

      toast.success(
        mode === "create"
          ? "Course created successfully!"
          : "Course updated successfully!"
      );
      router.push("/admin/courses");
      router.refresh();
    } catch {
      setErrorMsg("Network error while saving course.");
      toast.error("Network error while saving course.");
      setSubmitting(false);
    }
  }

  const selectedCategoryName =
    categories.find((c) => c.id === categoryId)?.name || "Category";

  return (
    <form onSubmit={handleSubmit} className="space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <Link
            href="/admin/courses"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Courses
          </Link>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950">
            {mode === "create" ? "Create New Course" : "Edit Course"}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button type="button" variant="outline" onClick={() => setPreviewOpen(true)}>
            <Eye className="h-4 w-4" />
            Preview
          </Button>
          <Button type="submit" disabled={submitting || categories.length === 0}>
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="h-4 w-4" />
                {mode === "create" ? "Save Course" : "Update Course"}
              </>
            )}
          </Button>
        </div>
      </div>

      {errorMsg && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {errorMsg}
        </div>
      )}

      {categories.length === 0 && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Please create at least one{" "}
          <Link href="/admin/categories" className="font-semibold underline">
            category
          </Link>{" "}
          before adding a course.
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Main form column */}
        <div className="space-y-6 lg:col-span-8">
          {/* Basic info */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-5">
            <h2 className="text-base font-bold text-slate-900">Basic Information</h2>

            <div className="space-y-1.5">
              <Label htmlFor="course-title">Course Title *</Label>
              <Input
                id="course-title"
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="e.g., Full-Stack Web Engineering with Next.js"
                required
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="course-slug">URL Slug *</Label>
                <Input
                  id="course-slug"
                  value={slug}
                  onChange={(e) => {
                    setSlugLocked(true);
                    setSlug(slugify(e.target.value));
                  }}
                  placeholder="full-stack-web-engineering"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="course-category">Category *</Label>
                <select
                  id="course-category"
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  required
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                >
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="course-short">Short Description * (max 280 chars)</Label>
              <Textarea
                id="course-short"
                rows={2}
                maxLength={280}
                value={shortDescription}
                onChange={(e) => setShortDescription(e.target.value)}
                placeholder="Concise summary displayed on course cards and SEO metadata."
                required
              />
              <p className="text-right text-xs text-slate-400">{shortDescription.length}/280</p>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="course-desc">Full Course Description *</Label>
              <Textarea
                id="course-desc"
                rows={6}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Provide a comprehensive overview of what the course covers, its methodology, and career value."
                required
              />
            </div>
          </section>

          {/* Learning outcomes, requirements, target audience */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-6">
            <div>
              <div className="flex items-center justify-between">
                <Label>Learning Outcomes *</Label>
                <Button
                  type="button"
                  size="sm"
                  variant="soft"
                  onClick={() => setLearningOutcomes((prev) => [...prev, ""])}
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Outcome
                </Button>
              </div>
              <div className="mt-3 space-y-2">
                {learningOutcomes.map((item, idx) => (
                  <div key={idx} className="flex gap-2">
                    <Input
                      value={item}
                      onChange={(e) =>
                        updateListItem(learningOutcomes, setLearningOutcomes, idx, e.target.value)
                      }
                      placeholder="e.g., Build and deploy full-stack apps with Next.js"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removeListItem(learningOutcomes, setLearningOutcomes, idx)}
                    >
                      <Trash2 className="h-4 w-4 text-slate-400 hover:text-red-600" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-slate-100 pt-5">
              <div className="flex items-center justify-between">
                <Label>Requirements</Label>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => setRequirements((prev) => [...prev, ""])}
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Requirement
                </Button>
              </div>
              <div className="mt-3 space-y-2">
                {requirements.map((item, idx) => (
                  <div key={idx} className="flex gap-2">
                    <Input
                      value={item}
                      onChange={(e) =>
                        updateListItem(requirements, setRequirements, idx, e.target.value)
                      }
                      placeholder="e.g., Basic knowledge of HTML and JavaScript"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removeListItem(requirements, setRequirements, idx)}
                    >
                      <Trash2 className="h-4 w-4 text-slate-400 hover:text-red-600" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-slate-100 pt-5">
              <div className="flex items-center justify-between">
                <Label>Target Audience</Label>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => setTargetAudience((prev) => [...prev, ""])}
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Audience
                </Button>
              </div>
              <div className="mt-3 space-y-2">
                {targetAudience.map((item, idx) => (
                  <div key={idx} className="flex gap-2">
                    <Input
                      value={item}
                      onChange={(e) =>
                        updateListItem(targetAudience, setTargetAudience, idx, e.target.value)
                      }
                      placeholder="e.g., Computer science students preparing for industry roles"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removeListItem(targetAudience, setTargetAudience, idx)}
                    >
                      <Trash2 className="h-4 w-4 text-slate-400 hover:text-red-600" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Curriculum builder */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Curriculum / Modules (optional)
                </h2>
                <p className="text-xs text-slate-500">
                  Break down the course syllabus into expandable modules.
                </p>
              </div>
              <Button type="button" size="sm" variant="outline" onClick={addModule}>
                <Plus className="h-3.5 w-3.5" />
                Add Module
              </Button>
            </div>

            {curriculum.length === 0 && (
              <p className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-5 text-center text-xs text-slate-500">
                No modules added yet. Click &ldquo;Add Module&rdquo; to include a curriculum
                breakdown.
              </p>
            )}

            <div className="space-y-4">
              {curriculum.map((mod, mIdx) => (
                <div
                  key={mIdx}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="grid flex-1 gap-3 sm:grid-cols-3">
                      <Input
                        value={mod.title}
                        onChange={(e) => updateModule(mIdx, { title: e.target.value })}
                        placeholder={`Module ${mIdx + 1} title`}
                        className="sm:col-span-2 bg-white"
                      />
                      <Input
                        value={mod.duration || ""}
                        onChange={(e) => updateModule(mIdx, { duration: e.target.value })}
                        placeholder="e.g., 2 Weeks"
                        className="bg-white"
                      />
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removeModule(mIdx)}
                    >
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                  </div>

                  <div className="space-y-2 pl-2">
                    {mod.topics.map((topic, tIdx) => (
                      <div key={tIdx} className="flex gap-2">
                        <Input
                          value={topic}
                          onChange={(e) => updateModuleTopic(mIdx, tIdx, e.target.value)}
                          placeholder="Topic covered in this module"
                          className="h-9 bg-white text-xs"
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeModuleTopic(mIdx, tIdx)}
                        >
                          Remove
                        </Button>
                      </div>
                    ))}
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      onClick={() => addModuleTopic(mIdx)}
                      className="text-blue-700"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Add Topic
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar column */}
        <div className="space-y-6 lg:col-span-4">
          {/* Publishing status */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
            <h2 className="text-base font-bold text-slate-900">Visibility &amp; Status</h2>

            <div className="flex items-center justify-between gap-4 rounded-xl bg-slate-50 p-3.5">
              <div>
                <p className="text-sm font-semibold text-slate-900">Published</p>
                <p className="text-xs text-slate-500">
                  {careerSummary.isReadyToPublish
                    ? "Visible on the public catalog (6/6 ready)"
                    : `Requires 6/6 Career Value sections (${careerSummary.completed}/6 done)`}
                </p>
              </div>
              <Switch checked={isPublished} onCheckedChange={setIsPublished} />
            </div>

            {isPublishingNewOrDraft && !careerSummary.isReadyToPublish && (
              <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800">
                Complete and validate all 6 Career Value sections below before publishing, or
                turn off &ldquo;Published&rdquo; to save as a draft.
              </p>
            )}

            <div className="flex items-center justify-between gap-4 rounded-xl bg-slate-50 p-3.5">
              <div>
                <p className="text-sm font-semibold text-slate-900">Featured Course</p>
                <p className="text-xs text-slate-500">Highlight on the homepage</p>
              </div>
              <Switch checked={isFeatured} onCheckedChange={setIsFeatured} />
            </div>
          </section>

          {/* Thumbnail */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-3">
            <Label htmlFor="course-thumbnail">Course Thumbnail (optional)</Label>
            <Input
              id="course-thumbnail"
              value={thumbnail}
              onChange={(e) => setThumbnail(e.target.value)}
              placeholder="https://images.unsplash.com/..."
            />
            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-slate-300 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-blue-400 hover:bg-blue-50/40">
              {uploading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-blue-700" />
                  Uploading...
                </>
              ) : (
                <>
                  <Upload className="h-4 w-4 text-blue-700" />
                  Upload Image (max 5 MB)
                </>
              )}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={handleThumbnailUpload}
                className="sr-only"
                disabled={uploading}
              />
            </label>

            {thumbnail && (
              <div className="space-y-2">
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={thumbnail}
                    alt="Thumbnail preview"
                    referrerPolicy="no-referrer"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setThumbnail("")}
                  className="text-xs font-medium text-red-600 hover:text-red-700"
                >
                  Remove thumbnail
                </button>
              </div>
            )}
          </section>

          {/* Logistics & Pricing */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
            <h2 className="text-base font-bold text-slate-900">Program Details</h2>

            <div className="space-y-1.5">
              <Label htmlFor="course-duration">Duration *</Label>
              <Input
                id="course-duration"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="e.g., 12 Weeks"
                required
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <div className="space-y-1.5">
                <Label htmlFor="course-level">Level *</Label>
                <select
                  id="course-level"
                  value={level}
                  onChange={(e) => setLevel(e.target.value)}
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm"
                >
                  {COURSE_LEVELS.map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="course-type">Course Type *</Label>
                <select
                  id="course-type"
                  value={courseType}
                  onChange={(e) => setCourseType(e.target.value)}
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm"
                >
                  {COURSE_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="course-price">Tuition Price (optional, 0 = Free)</Label>
              <Input
                id="course-price"
                type="number"
                min="0"
                step="any"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="Leave blank for 'Contact for Fee'"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="course-language">Language *</Label>
              <select
                id="course-language"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm"
              >
                {COURSE_LANGUAGES.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="course-enroll">Official Enrollment URL (optional)</Label>
              <Input
                id="course-enroll"
                type="url"
                value={enrollmentUrl}
                onChange={(e) => setEnrollmentUrl(e.target.value)}
                placeholder="https://skilljobs.org/register/..."
              />
            </div>
          </section>

          {/* Instructor */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
            <h2 className="text-base font-bold text-slate-900">Instructor</h2>

            <div className="space-y-1.5">
              <Label htmlFor="instructor-name">Instructor Name *</Label>
              <Input
                id="instructor-name"
                value={instructorName}
                onChange={(e) => setInstructorName(e.target.value)}
                placeholder="Full name"
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="instructor-designation">
                Instructor Designation (optional)
              </Label>
              <Input
                id="instructor-designation"
                value={instructorDesignation}
                onChange={(e) => setInstructorDesignation(e.target.value)}
                placeholder="e.g., Principal Software Engineer"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="instructor-bio">
                Instructor Description (optional)
              </Label>
              <Textarea
                id="instructor-bio"
                rows={3}
                value={instructorBio}
                onChange={(e) => setInstructorBio(e.target.value)}
                placeholder="Brief experience summary and credentials."
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="instructor-photo">Instructor Photo (optional)</Label>
              <Input
                id="instructor-photo"
                value={instructorPhoto}
                onChange={(e) => setInstructorPhoto(e.target.value)}
                placeholder="https://images.unsplash.com/... or /images/instructors/..."
              />
              <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-slate-300 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-blue-400 hover:bg-blue-50/40">
                {uploadingInstructorPhoto ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin text-blue-700" />
                    Uploading...
                  </>
                ) : (
                  <>
                    <Upload className="h-3.5 w-3.5 text-blue-700" />
                    Upload Photo (max 5 MB)
                  </>
                )}
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  onChange={handleInstructorPhotoUpload}
                  className="sr-only"
                  disabled={uploadingInstructorPhoto}
                />
              </label>

              {instructorPhoto && (
                <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-2.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={instructorPhoto}
                    alt={instructorName || "Instructor preview"}
                    referrerPolicy="no-referrer"
                    className="h-12 w-12 rounded-full object-cover object-top border border-white shadow-xs"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-semibold text-slate-900">
                      {instructorName || "Instructor preview"}
                    </p>
                    <button
                      type="button"
                      onClick={() => setInstructorPhoto("")}
                      className="text-[11px] font-medium text-red-600 hover:text-red-700"
                    >
                      Remove photo
                    </button>
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>

      {/* Mandatory Six Career Value Sections & SEO Editor */}
      <CareerFrameworkEditor
        courseId={mode === "edit" ? initialCourse?.id : undefined}
        value={careerFramework}
        onChange={setCareerFramework}
        isCoursePublished={mode === "edit" && Boolean(initialCourse?.isPublished)}
        courseContext={{
          title,
          shortDescription,
          description,
          categoryName: selectedCategoryName,
          duration,
          level,
          courseType,
          language,
          learningOutcomes,
          requirements,
          targetAudience,
          curriculum,
        }}
      />

      {/* Live Preview Dialog */}
      <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Course Preview</DialogTitle>
            <DialogDescription>
              How this course will appear on the Skill Jobs catalog before publishing.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            {thumbnail && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={thumbnail}
                alt={title || "Course preview"}
                referrerPolicy="no-referrer"
                className="aspect-[16/9] w-full rounded-xl object-cover border border-slate-200"
              />
            )}
            <div className="flex flex-wrap items-center gap-2">
              <Badge>{selectedCategoryName}</Badge>
              <Badge variant="secondary">{level}</Badge>
              <Badge variant="outline">{courseType}</Badge>
              {isFeatured && <Badge variant="dark">Featured</Badge>}
              <Badge variant={isPublished ? "success" : "warning"}>
                {isPublished ? "Published" : "Draft"}
              </Badge>
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              {title || "Untitled Course"}
            </h3>
            <p className="text-sm text-slate-600">
              {shortDescription || "Short description preview..."}
            </p>
            <div className="flex flex-wrap gap-4 text-xs text-slate-500 border-t border-slate-100 pt-3">
              <span>Instructor: {instructorName || "—"}</span>
              <span>Duration: {duration || "—"}</span>
              <span>Price: {formatPrice(price === "" ? null : Number(price))}</span>
            </div>
            {learningOutcomes.filter(Boolean).length > 0 && (
              <div className="border-t border-slate-100 pt-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Learning Outcomes
                </p>
                <ul className="mt-2 list-disc pl-5 text-sm text-slate-700 space-y-1">
                  {learningOutcomes.filter(Boolean).map((o, i) => (
                    <li key={i}>{o}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </form>
  );
}
