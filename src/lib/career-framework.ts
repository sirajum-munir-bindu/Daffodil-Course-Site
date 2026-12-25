import type {
  CareerCompletionSummary,
  CareerSectionData,
  CareerSectionKey,
  CareerSectionSource,
  CareerSectionStatus,
  CareerSubSection,
  CourseCareerFrameworkData,
  CourseSeoData,
} from "@/types";
import { toStringArray } from "@/lib/utils";

export interface CareerSectionDefinition {
  key: CareerSectionKey;
  number: string;
  shortLabel: string;
  label: string;
  suggestedHeading: string;
  icon:
    | "BriefcaseBusiness"
    | "Brain"
    | "Building2"
    | "Handshake"
    | "Globe"
    | "GraduationCap";
  description: string;
  guidance: string;
  policyReminder: string;
  bulletsLabel: string;
  bulletsPlaceholder: string;
  hasSubSections?: boolean;
  defaultSubSections?: { heading: string; placeholder: string }[];
  supportsSources?: boolean;
}

export const CAREER_SECTION_KEYS: CareerSectionKey[] = [
  "jobMarket",
  "skillsOutcomes",
  "daffodilEcosystem",
  "placementService",
  "globalMarketSkillGap",
  "higherStudies",
];

export const CAREER_SECTION_STATUS_META: Record<
  CareerSectionStatus,
  {
    label: string;
    variant: "secondary" | "default" | "success" | "warning";
  }
> = {
  not_started: { label: "Not Started", variant: "secondary" },
  in_progress: { label: "In Progress", variant: "default" },
  completed: { label: "Completed", variant: "success" },
  needs_review: { label: "Needs Review", variant: "warning" },
};

export const CAREER_SECTION_DEFINITIONS: CareerSectionDefinition[] = [
  {
    key: "jobMarket",
    number: "01",
    shortLabel: "Job Market",
    label: "Job Market and Industry Placement",
    suggestedHeading: "Where Can This Course Take Your Career?",
    icon: "BriefcaseBusiness",
    description:
      "Career opportunities, relevant job roles, target industries, Bangladesh & global relevance, and freelancing/remote pathways.",
    guidance:
      "Explain entry-level openings, growth trajectories, Bangladesh industry relevance, and applicable international/remote work opportunities for this exact course.",
    policyReminder:
      "Do not guarantee employment or placement. Keep job roles realistic for the course level.",
    bulletsLabel: "Relevant Job Titles & Industry Sectors",
    bulletsPlaceholder: "e.g., Junior Frontend Developer — Software & IT Services",
    supportsSources: true,
  },
  {
    key: "skillsOutcomes",
    number: "02",
    shortLabel: "Skills & Outcomes",
    label: "Skills, Expertise and Learning Outcomes",
    suggestedHeading: "What Skills and Expertise Will You Gain?",
    icon: "Brain",
    description:
      "Technical skills, professional capabilities, tools & technologies, hands-on projects, and measurable outcomes.",
    guidance:
      "Focus on what learners will concretely build, analyze, or deliver after completing the course.",
    policyReminder:
      "Use measurable, practical outcomes aligned with the actual course curriculum and duration.",
    bulletsLabel: "Core Skills, Tools & Practical Outcomes",
    bulletsPlaceholder: "e.g., Build and deploy responsive full-stack web apps with Next.js",
  },
  {
    key: "daffodilEcosystem",
    number: "03",
    shortLabel: "Daffodil Ecosystem",
    label: "Daffodil Group – 28 Institutes & 50+ Practical Platforms",
    suggestedHeading: "Learn Beyond the Classroom with the Daffodil Ecosystem",
    icon: "Building2",
    description:
      "Applied learning, industry exposure, project environments, and ecosystem connections across Daffodil Group (28 Institutes & 50+ Practical Platforms).",
    guidance:
      "Explain how Daffodil Group's broader ecosystem (28 Institutes and 50+ Practical Platforms) can support relevant applied learning and exposure for this specific course.",
    policyReminder:
      "Do NOT imply every student automatically receives access to all 28 institutes or 50+ platforms. Do NOT invent institute names, platform names, partnerships, or guaranteed facilities.",
    bulletsLabel: "Ecosystem Support & Applied Learning Highlights",
    bulletsPlaceholder: "e.g., Exposure to industry-oriented seminars and collaborative project showcases",
  },
  {
    key: "placementService",
    number: "04",
    shortLabel: "Placement Service",
    label: "Skill Jobs Placement Service",
    suggestedHeading: "Your Career Journey with Skill Jobs",
    icon: "Handshake",
    description:
      "Job opportunity discovery, career guidance, CV/resume support, interview preparation, employer connections, and application guidance.",
    guidance:
      "Describe the confirmed career support services Skill Jobs offers to help learners prepare for and connect with opportunities relevant to this course.",
    policyReminder:
      "Only describe actually available career support services. Do NOT promise guaranteed employment.",
    bulletsLabel: "Career Support Services Available",
    bulletsPlaceholder: "e.g., CV and resume review sessions tailored to target roles",
  },
  {
    key: "globalMarketSkillGap",
    number: "05",
    shortLabel: "Global & Skill Gap",
    label: "Global Market Scope, Bangladesh Skill Gap & Value Proposition",
    suggestedHeading: "Bridging Bangladesh's Skills Gap with Global Opportunities",
    icon: "Globe",
    description:
      "A. Global Market Scope, B. Bangladesh Skill Gap, and C. Skill Jobs Value Proposition with reliable research references.",
    guidance:
      "Structure into global opportunities, local Bangladesh skill shortages, and how this course's practical training bridges the gap.",
    policyReminder:
      "Never fabricate statistics, salaries, or job demand projections. Include source names, dates, and URLs whenever statistics are referenced.",
    bulletsLabel: "Key Takeaways & Emerging Industry Trends",
    bulletsPlaceholder: "e.g., Employers increasingly prioritize hands-on project portfolios over theory alone",
    hasSubSections: true,
    defaultSubSections: [
      {
        heading: "Global Market Scope",
        placeholder:
          "Describe international industry opportunities, global job roles, remote employment, freelancing, and emerging trends.",
      },
      {
        heading: "Bangladesh Skill Gap",
        placeholder:
          "Describe local skill shortages, employer-required competencies, practical gaps, and professional growth opportunities.",
      },
      {
        heading: "Skill Jobs Value Proposition",
        placeholder:
          "Explain how this course addresses relevant skill gaps, strengthens employability through practice, and builds globally relevant competencies.",
      },
    ],
    supportsSources: true,
  },
  {
    key: "higherStudies",
    number: "06",
    shortLabel: "Higher Studies",
    label: "Future Higher Studies & Progression Route",
    suggestedHeading: "Your Next Step: Higher Studies & Professional Growth",
    icon: "GraduationCap",
    description:
      "Advanced courses, professional certifications, academic progression, specialization paths, and further learning with Skill Jobs.",
    guidance:
      "Map out a realistic step-by-step progression route after completing this course, including advanced specializations and relevant education pathways.",
    policyReminder:
      "Do NOT imply that completing a short course automatically guarantees university admission or certification eligibility.",
    bulletsLabel: "Recommended Progression Route & Next Steps",
    bulletsPlaceholder: "e.g., Step 1: Build portfolio projects -> Step 2: Pursue specialized certification",
    supportsSources: true,
  },
];

export function getSectionDefinition(key: CareerSectionKey): CareerSectionDefinition {
  const def = CAREER_SECTION_DEFINITIONS.find((s) => s.key === key);
  if (!def) {
    throw new Error(`Unknown career section key: ${key}`);
  }
  return def;
}

export function createEmptySection(key: CareerSectionKey): CareerSectionData {
  const def = getSectionDefinition(key);
  return {
    title: def.suggestedHeading,
    summary: "",
    content: "",
    bullets: [],
    keywords: [],
    status: "not_started",
    subSections: def.hasSubSections
      ? (def.defaultSubSections || []).map((sub) => ({
          heading: sub.heading,
          content: "",
          bullets: [],
        }))
      : undefined,
    sources: def.supportsSources ? [] : undefined,
    needsVerification: false,
    verificationNotes: "",
    aiGenerated: false,
  };
}

export function createEmptySeoData(): CourseSeoData {
  return {
    primaryKeyword: "",
    secondaryKeywords: [],
    relatedKeywords: [],
    longTailKeywords: [],
    hashtags: [],
    seoMetaTitle: "",
    seoMetaDescription: "",
  };
}

export function createEmptyCareerFramework(): CourseCareerFrameworkData {
  return {
    jobMarket: createEmptySection("jobMarket"),
    skillsOutcomes: createEmptySection("skillsOutcomes"),
    daffodilEcosystem: createEmptySection("daffodilEcosystem"),
    placementService: createEmptySection("placementService"),
    globalMarketSkillGap: createEmptySection("globalMarketSkillGap"),
    higherStudies: createEmptySection("higherStudies"),
    seo: createEmptySeoData(),
    completedSectionsCount: 0,
    needsReviewCount: 0,
  };
}

const VALID_STATUSES = new Set<CareerSectionStatus>([
  "not_started",
  "in_progress",
  "completed",
  "needs_review",
]);

function parseSources(value: unknown): CareerSectionSource[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is Record<string, unknown> => typeof item === "object" && item !== null)
    .map((item) => ({
      label: typeof item.label === "string" ? item.label.trim() : "",
      url: typeof item.url === "string" ? item.url.trim() : "",
      date: typeof item.date === "string" ? item.date.trim() : "",
      note: typeof item.note === "string" ? item.note.trim() : "",
    }))
    .filter((s) => s.label.length > 0);
}

function parseSubSections(
  value: unknown,
  key: CareerSectionKey
): CareerSubSection[] | undefined {
  const def = getSectionDefinition(key);
  if (!def.hasSubSections) return undefined;

  const defaults = (def.defaultSubSections || []).map((s) => ({
    heading: s.heading,
    content: "",
    bullets: [] as string[],
  }));

  if (!Array.isArray(value) || value.length === 0) {
    return defaults;
  }

  const parsed = value
    .filter((item): item is Record<string, unknown> => typeof item === "object" && item !== null)
    .map((item, idx) => ({
      heading:
        typeof item.heading === "string" && item.heading.trim()
          ? item.heading.trim()
          : defaults[idx]?.heading || `Part ${idx + 1}`,
      content: typeof item.content === "string" ? item.content : "",
      bullets: toStringArray(item.bullets),
    }));

  return parsed.length > 0 ? parsed : defaults;
}

export function normalizeSectionData(
  key: CareerSectionKey,
  raw: unknown
): CareerSectionData {
  const def = getSectionDefinition(key);
  if (!raw || typeof raw !== "object") {
    return createEmptySection(key);
  }
  const obj = raw as Record<string, unknown>;
  const rawStatus =
    typeof obj.status === "string" && VALID_STATUSES.has(obj.status as CareerSectionStatus)
      ? (obj.status as CareerSectionStatus)
      : "not_started";

  return {
    title:
      typeof obj.title === "string" && obj.title.trim()
        ? obj.title.trim()
        : def.suggestedHeading,
    summary: typeof obj.summary === "string" ? obj.summary : "",
    content: typeof obj.content === "string" ? obj.content : "",
    bullets: toStringArray(obj.bullets),
    keywords: toStringArray(obj.keywords),
    status: rawStatus,
    subSections: parseSubSections(obj.subSections, key),
    sources: def.supportsSources ? parseSources(obj.sources) : undefined,
    needsVerification: Boolean(obj.needsVerification),
    verificationNotes:
      typeof obj.verificationNotes === "string" ? obj.verificationNotes : "",
    aiGenerated: Boolean(obj.aiGenerated),
    updatedAt: typeof obj.updatedAt === "string" ? obj.updatedAt : undefined,
  };
}

export function sectionHasSubstantiveContent(section: CareerSectionData): boolean {
  const hasContent = section.content.trim().length >= 30;
  const hasSummary = section.summary.trim().length >= 15;
  const hasBullets = section.bullets.filter((b) => b.trim().length > 0).length >= 1;
  const hasSubContent =
    Array.isArray(section.subSections) &&
    section.subSections.some(
      (s) => s.content.trim().length >= 20 || s.bullets.some((b) => b.trim().length > 0)
    );
  return hasContent || hasSubContent || (hasSummary && hasBullets);
}

export function validateSectionForPublish(
  key: CareerSectionKey,
  section: CareerSectionData
): string | null {
  const def = getSectionDefinition(key);
  if (section.status === "needs_review") {
    return `Section ${def.number} (${def.shortLabel}) is marked as Needs Review. Please review and mark it Completed.`;
  }
  if (section.status !== "completed") {
    return `Section ${def.number} (${def.shortLabel}) must be marked Completed before publishing.`;
  }
  if (section.title.trim().length < 3) {
    return `Section ${def.number} (${def.shortLabel}) requires a title.`;
  }

  if (def.hasSubSections) {
    const subs = section.subSections || [];
    const filledSubs = subs.filter(
      (s) =>
        s.content.trim().length >= 20 ||
        s.bullets.filter((b) => b.trim().length > 0).length >= 1
    );
    if (filledSubs.length < 3) {
      return `Section ${def.number} (${def.shortLabel}) must include Global Market Scope, Bangladesh Skill Gap, and Skill Jobs Value Proposition content.`;
    }
  } else {
    const hasBody =
      section.content.trim().length >= 30 || section.summary.trim().length >= 20;
    const bulletCount = section.bullets.filter((b) => b.trim().length > 0).length;
    if (!hasBody) {
      return `Section ${def.number} (${def.shortLabel}) needs descriptive content (at least 30 characters).`;
    }
    if (bulletCount < 1) {
      return `Section ${def.number} (${def.shortLabel}) requires at least one bullet point.`;
    }
  }

  if (section.needsVerification) {
    return `Section ${def.number} (${def.shortLabel}) still has an unverified claim flag. Verify and clear the flag before publishing.`;
  }

  return null;
}

export function validateCareerFrameworkForPublish(
  framework: CourseCareerFrameworkData | null | undefined
): { valid: boolean; errors: string[] } {
  if (!framework) {
    return {
      valid: false,
      errors: [
        "All six Career Value & Industry Opportunities sections must be completed before publishing.",
      ],
    };
  }
  const errors: string[] = [];
  for (const key of CAREER_SECTION_KEYS) {
    const err = validateSectionForPublish(key, framework[key]);
    if (err) errors.push(err);
  }
  return { valid: errors.length === 0, errors };
}

export function getCareerCompletionSummary(
  framework: CourseCareerFrameworkData | null | undefined
): CareerCompletionSummary {
  const total = CAREER_SECTION_KEYS.length;
  if (!framework) {
    return {
      completed: 0,
      total,
      needsReview: 0,
      inProgress: 0,
      notStarted: total,
      isReadyToPublish: false,
    };
  }

  let completed = 0;
  let needsReview = 0;
  let inProgress = 0;
  let notStarted = 0;

  for (const key of CAREER_SECTION_KEYS) {
    const status = framework[key]?.status || "not_started";
    if (status === "completed") completed++;
    else if (status === "needs_review") needsReview++;
    else if (status === "in_progress") inProgress++;
    else notStarted++;
  }

  const validation = validateCareerFrameworkForPublish(framework);
  return {
    completed,
    total,
    needsReview,
    inProgress,
    notStarted,
    isReadyToPublish: validation.valid,
  };
}

export function sanitizeHashtag(tag: string): string {
  const cleaned = tag
    .trim()
    .replace(/^#+/, "")
    .replace(/[^a-zA-Z0-9_]/g, "");
  return cleaned ? `#${cleaned}` : "";
}

export function normalizeKeywordList(list: string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of list) {
    const trimmed = item.trim();
    if (!trimmed) continue;
    const key = trimmed.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(trimmed);
  }
  return out;
}

export function normalizeHashtagList(list: string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of list) {
    const tag = sanitizeHashtag(item);
    if (!tag) continue;
    const key = tag.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(tag);
  }
  return out;
}

export function collectAllSeoKeywords(seo?: CourseSeoData | null): string[] {
  if (!seo) return [];
  return normalizeKeywordList([
    seo.primaryKeyword,
    ...seo.secondaryKeywords,
    ...seo.relatedKeywords,
    ...seo.longTailKeywords,
  ]).filter(Boolean);
}

export interface RawCareerFrameworkRow {
  jobMarket: unknown;
  skillsOutcomes: unknown;
  daffodilEcosystem: unknown;
  placementService: unknown;
  globalMarketSkillGap: unknown;
  higherStudies: unknown;
  primaryKeyword: string | null;
  secondaryKeywords: unknown;
  relatedKeywords: unknown;
  longTailKeywords: unknown;
  hashtags: unknown;
  seoMetaTitle: string | null;
  seoMetaDescription: string | null;
  completedSectionsCount: number;
  needsReviewCount: number;
  updatedAt: Date;
}

export function serializeCareerFramework(
  row: RawCareerFrameworkRow | null | undefined
): CourseCareerFrameworkData | null {
  if (!row) return null;
  const framework: CourseCareerFrameworkData = {
    jobMarket: normalizeSectionData("jobMarket", row.jobMarket),
    skillsOutcomes: normalizeSectionData("skillsOutcomes", row.skillsOutcomes),
    daffodilEcosystem: normalizeSectionData("daffodilEcosystem", row.daffodilEcosystem),
    placementService: normalizeSectionData("placementService", row.placementService),
    globalMarketSkillGap: normalizeSectionData(
      "globalMarketSkillGap",
      row.globalMarketSkillGap
    ),
    higherStudies: normalizeSectionData("higherStudies", row.higherStudies),
    seo: {
      primaryKeyword: row.primaryKeyword || "",
      secondaryKeywords: toStringArray(row.secondaryKeywords),
      relatedKeywords: toStringArray(row.relatedKeywords),
      longTailKeywords: toStringArray(row.longTailKeywords),
      hashtags: toStringArray(row.hashtags),
      seoMetaTitle: row.seoMetaTitle || "",
      seoMetaDescription: row.seoMetaDescription || "",
    },
    completedSectionsCount: row.completedSectionsCount,
    needsReviewCount: row.needsReviewCount,
    updatedAt: row.updatedAt.toISOString(),
  };

  // Recompute counts from live section states for consistency
  const summary = getCareerCompletionSummary(framework);
  framework.completedSectionsCount = summary.completed;
  framework.needsReviewCount = summary.needsReview;
  return framework;
}
