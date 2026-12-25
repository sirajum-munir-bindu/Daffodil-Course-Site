import {
  CAREER_SECTION_KEYS,
  getSectionDefinition,
  normalizeHashtagList,
  normalizeKeywordList,
  normalizeSectionData,
} from "@/lib/career-framework";
import type { AiGenerateRequestInput } from "@/lib/validations/career-framework";
import type { CareerSectionData, CareerSectionKey, CourseSeoData } from "@/types";

export type AiProviderId = "openai" | "gemini" | "anthropic";

export interface AiProviderStatus {
  configured: boolean;
  provider: AiProviderId | null;
  model: string | null;
  message: string;
}

const DEFAULT_MODELS: Record<AiProviderId, string> = {
  openai: "gpt-4o-mini",
  gemini: "gemini-2.5-flash",
  anthropic: "claude-3-5-sonnet-latest",
};

export function getAiProviderStatus(): AiProviderStatus {
  const preferred = process.env.AI_PROVIDER?.trim().toLowerCase();
  const hasOpenAi = Boolean(process.env.OPENAI_API_KEY?.trim());
  const hasGemini = Boolean(process.env.GEMINI_API_KEY?.trim());
  const hasAnthropic = Boolean(process.env.ANTHROPIC_API_KEY?.trim());

  let provider: AiProviderId | null = null;
  if (preferred === "openai" && hasOpenAi) provider = "openai";
  else if (preferred === "gemini" && hasGemini) provider = "gemini";
  else if (preferred === "anthropic" && hasAnthropic) provider = "anthropic";
  else if (!preferred) {
    if (hasOpenAi) provider = "openai";
    else if (hasGemini) provider = "gemini";
    else if (hasAnthropic) provider = "anthropic";
  }

  if (!provider) {
    return {
      configured: false,
      provider: null,
      model: null,
      message:
        "No AI provider is configured on the server. Set OPENAI_API_KEY, GEMINI_API_KEY, or ANTHROPIC_API_KEY (and optional AI_PROVIDER / AI_MODEL) in server environment variables to enable AI generation. You can still write and edit all sections manually.",
    };
  }

  const model = process.env.AI_MODEL?.trim() || DEFAULT_MODELS[provider];
  return {
    configured: true,
    provider,
    model,
    message: `AI provider connected (${provider} · ${model}).`,
  };
}

const SYSTEM_POLICY = `You are a senior career strategist, curriculum writer, and SEO specialist for Skill Jobs (a training platform within the Daffodil Group ecosystem in Bangladesh).

MANDATORY ACCURACY & SAFETY RULES:
1. Write course-specific, practical, professional, student-friendly English tailored strictly to the provided course details. Never write generic filler.
2. NEVER guarantee employment, job placement, university admission, or certification eligibility.
3. NEVER fabricate market statistics, salary numbers, job demand percentages, or employment projections. If referencing a trend or statistic that needs external verification, omit unverified numbers or explicitly flag needsVerification=true and explain what needs verification in verificationNotes.
4. For Section 03 (Daffodil Ecosystem): Only reference the approved organizational facts: "28 Institutes" and "50+ Practical Platforms". Do NOT invent institute names, platform names, specific partnerships, or guaranteed facilities. Do NOT imply every student automatically receives access to all 28 institutes or 50+ platforms.
5. For Section 04 (Skill Jobs Placement Service): Only describe standard realistic career support services (job opportunity discovery, career guidance, CV/resume support, interview preparation, employer connections, job application guidance, career resources, placement assistance). Never promise guaranteed employment.
6. For Section 05 (Global Market Scope, Bangladesh Skill Gap & Value Proposition): Always populate all three subSections ("Global Market Scope", "Bangladesh Skill Gap", "Skill Jobs Value Proposition"). When citing any external organization/report, include it in sources with label, date, and url ONLY if it is a real well-known report you are confident about; otherwise leave url empty and set needsVerification=true.
7. Output STRICT valid JSON only (no markdown code fences, no commentary outside JSON).`;

function buildCourseContextBlock(ctx: AiGenerateRequestInput["courseContext"]): string {
  const curriculumSummary = ctx.curriculum
    .slice(0, 12)
    .map((m, i) => `  ${i + 1}. ${m.title}${m.duration ? ` (${m.duration})` : ""}: ${m.topics.slice(0, 8).join(", ")}`)
    .join("\n");

  return [
    `Course Title: ${ctx.title}`,
    ctx.categoryName ? `Category: ${ctx.categoryName}` : "",
    ctx.shortDescription ? `Short Description: ${ctx.shortDescription}` : "",
    ctx.description ? `Full Description: ${ctx.description.slice(0, 2500)}` : "",
    ctx.duration ? `Duration: ${ctx.duration}` : "",
    ctx.level ? `Level: ${ctx.level}` : "",
    ctx.courseType ? `Format: ${ctx.courseType}` : "",
    ctx.language ? `Language: ${ctx.language}` : "",
    ctx.technologies.length ? `Technologies / Tools: ${ctx.technologies.join(", ")}` : "",
    ctx.learningOutcomes.length
      ? `Learning Objectives:\n${ctx.learningOutcomes.map((o) => `  - ${o}`).join("\n")}`
      : "",
    ctx.requirements.length
      ? `Requirements:\n${ctx.requirements.map((r) => `  - ${r}`).join("\n")}`
      : "",
    ctx.targetAudience.length
      ? `Target Audience:\n${ctx.targetAudience.map((a) => `  - ${a}`).join("\n")}`
      : "",
    curriculumSummary ? `Curriculum Modules:\n${curriculumSummary}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

function sectionSchemaHint(key: CareerSectionKey): string {
  const def = getSectionDefinition(key);
  const base = `{
  "title": "${def.suggestedHeading} (or tailored version)",
  "summary": "2-3 sentence engaging summary specific to this course",
  "content": "2-3 clear paragraphs tailored to this course (plain text with blank lines between paragraphs)",
  "bullets": ["5-7 specific, actionable bullet points"],
  "keywords": ["4-6 relevant keywords"],
  "needsVerification": false,
  "verificationNotes": "Optional brief note listing any claims admins should verify before publishing"`;

  if (def.hasSubSections) {
    return `${base},
  "subSections": [
    { "heading": "Global Market Scope", "content": "...", "bullets": ["..."] },
    { "heading": "Bangladesh Skill Gap", "content": "...", "bullets": ["..."] },
    { "heading": "Skill Jobs Value Proposition", "content": "...", "bullets": ["..."] }
  ],
  "sources": [
    { "label": "Source/Report name (real only, or leave array empty)", "url": "", "date": "YYYY", "note": "Verify current edition/figures before publishing" }
  ]
}`;
  }
  if (def.supportsSources) {
    return `${base},
  "sources": []
}`;
  }
  return `${base}
}`;
}

function buildUserPrompt(input: AiGenerateRequestInput): string {
  const context = buildCourseContextBlock(input.courseContext);
  const instruction = input.customInstruction?.trim()
    ? `\nAdditional Admin Guidance: ${input.customInstruction.trim()}`
    : "";

  switch (input.action) {
    case "single_section":
    case "regenerate_section": {
      if (!input.sectionKey) {
        throw new Error("sectionKey is required for single_section/regenerate_section.");
      }
      const def = getSectionDefinition(input.sectionKey);
      return `Generate Section ${def.number}: "${def.label}" for this course.
Guidance: ${def.guidance}
Policy: ${def.policyReminder}
${input.action === "regenerate_section" ? "Provide a fresh, distinct angle and improved clarity compared to a typical draft." : ""}${instruction}

Course Context:
${context}

Return JSON with this exact shape:
${sectionSchemaHint(input.sectionKey)}`;
    }

    case "all_sections": {
      const shapes = CAREER_SECTION_KEYS.map((key) => {
        const def = getSectionDefinition(key);
        return `"${key}" (${def.number} - ${def.label}): ${sectionSchemaHint(key)}`;
      }).join(",\n");

      return `Generate all six unique, course-specific Career Value & Industry Opportunities sections for the course below. Do NOT repeat boilerplate across sections; each section must address its own purpose specifically for this course.${instruction}

Course Context:
${context}

Return JSON with all six keys:
{
${shapes}
}`;
    }

    case "seo_keywords": {
      return `Generate high-relevance, non-stuffed SEO keywords tailored to this course for both Bangladesh and global search intent.${instruction}

Course Context:
${context}

Return JSON with this exact shape:
{
  "primaryKeyword": "One clear primary search phrase (e.g. '... Course in Bangladesh')",
  "secondaryKeywords": ["4-6 secondary phrases"],
  "relatedKeywords": ["5-8 related skill/topic phrases"],
  "longTailKeywords": ["4-6 long-tail career/learning search phrases"]
}`;
    }

    case "hashtags": {
      return `Generate 8-12 concise, relevant, course-specific hashtags (always include #SkillJobs and avoid irrelevant trending spam).${instruction}

Course Context:
${context}

Return JSON with this exact shape:
{
  "hashtags": ["#SkillJobs", "#CourseTopic", "..."]
}`;
    }

    case "meta": {
      return `Generate an engaging, natural SEO meta title (50-65 characters) and meta description (135-160 characters) for this course page. Do not guarantee placement.${instruction}

Course Context:
${context}

Return JSON with this exact shape:
{
  "seoMetaTitle": "...",
  "seoMetaDescription": "..."
}`;
    }
  }
}

async function callOpenAi(prompt: string, model: string): Promise<string> {
  const apiKey = process.env.OPENAI_API_KEY?.trim();
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.5,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: SYSTEM_POLICY },
        { role: "user", content: prompt },
      ],
    }),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`OpenAI request failed (${res.status}): ${text.slice(0, 240)}`);
  }
  const data = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const content = data.choices?.[0]?.message?.content;
  if (!content) throw new Error("OpenAI returned an empty response.");
  return content;
}

async function callGemini(prompt: string, model: string): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(apiKey || "")}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: SYSTEM_POLICY }] },
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.5,
        responseMimeType: "application/json",
      },
    }),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Gemini request failed (${res.status}): ${text.slice(0, 240)}`);
  }
  const data = (await res.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  const content = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!content) throw new Error("Gemini returned an empty response.");
  return content;
}

async function callAnthropic(prompt: string, model: string): Promise<string> {
  const apiKey = process.env.ANTHROPIC_API_KEY?.trim();
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey || "",
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model,
      max_tokens: 4096,
      temperature: 0.5,
      system: SYSTEM_POLICY,
      messages: [{ role: "user", content: prompt }],
    }),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Anthropic request failed (${res.status}): ${text.slice(0, 240)}`);
  }
  const data = (await res.json()) as {
    content?: Array<{ type?: string; text?: string }>;
  };
  const content = data.content?.find((c) => c.type === "text")?.text;
  if (!content) throw new Error("Anthropic returned an empty response.");
  return content;
}

function parseJsonObject(raw: string): Record<string, unknown> {
  const trimmed = raw.trim();
  const cleaned = trimmed
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
  const parsed = JSON.parse(cleaned);
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error("AI response did not contain a valid JSON object.");
  }
  return parsed as Record<string, unknown>;
}

function markForAdminReview(key: CareerSectionKey, raw: unknown): CareerSectionData {
  const normalized = normalizeSectionData(key, raw);
  return {
    ...normalized,
    // Always require admin review before publishing AI-generated content
    status: "needs_review",
    aiGenerated: true,
    updatedAt: new Date().toISOString(),
  };
}

export type AiGenerationResult =
  | {
      action: "all_sections";
      provider: AiProviderId;
      model: string;
      sections: Record<CareerSectionKey, CareerSectionData>;
    }
  | {
      action: "single_section" | "regenerate_section";
      provider: AiProviderId;
      model: string;
      sectionKey: CareerSectionKey;
      section: CareerSectionData;
    }
  | {
      action: "seo_keywords";
      provider: AiProviderId;
      model: string;
      seo: Pick<
        CourseSeoData,
        "primaryKeyword" | "secondaryKeywords" | "relatedKeywords" | "longTailKeywords"
      >;
    }
  | {
      action: "hashtags";
      provider: AiProviderId;
      model: string;
      hashtags: string[];
    }
  | {
      action: "meta";
      provider: AiProviderId;
      model: string;
      seoMetaTitle: string;
      seoMetaDescription: string;
    };

export async function generateCareerContent(
  input: AiGenerateRequestInput
): Promise<AiGenerationResult> {
  const status = getAiProviderStatus();
  if (!status.configured || !status.provider || !status.model) {
    throw new Error("AI_NOT_CONFIGURED");
  }

  const prompt = buildUserPrompt(input);
  let rawText = "";
  if (status.provider === "openai") {
    rawText = await callOpenAi(prompt, status.model);
  } else if (status.provider === "gemini") {
    rawText = await callGemini(prompt, status.model);
  } else {
    rawText = await callAnthropic(prompt, status.model);
  }

  const parsed = parseJsonObject(rawText);

  if (input.action === "all_sections") {
    const sections = {} as Record<CareerSectionKey, CareerSectionData>;
    for (const key of CAREER_SECTION_KEYS) {
      sections[key] = markForAdminReview(key, parsed[key]);
    }
    return {
      action: "all_sections",
      provider: status.provider,
      model: status.model,
      sections,
    };
  }

  if (input.action === "single_section" || input.action === "regenerate_section") {
    const key = input.sectionKey!;
    return {
      action: input.action,
      provider: status.provider,
      model: status.model,
      sectionKey: key,
      section: markForAdminReview(key, parsed),
    };
  }

  if (input.action === "seo_keywords") {
    const asStrArr = (v: unknown) =>
      Array.isArray(v) ? normalizeKeywordList(v.filter((i): i is string => typeof i === "string")) : [];
    return {
      action: "seo_keywords",
      provider: status.provider,
      model: status.model,
      seo: {
        primaryKeyword:
          typeof parsed.primaryKeyword === "string" ? parsed.primaryKeyword.trim() : "",
        secondaryKeywords: asStrArr(parsed.secondaryKeywords),
        relatedKeywords: asStrArr(parsed.relatedKeywords),
        longTailKeywords: asStrArr(parsed.longTailKeywords),
      },
    };
  }

  if (input.action === "hashtags") {
    const list = Array.isArray(parsed.hashtags)
      ? normalizeHashtagList(parsed.hashtags.filter((i): i is string => typeof i === "string"))
      : [];
    return {
      action: "hashtags",
      provider: status.provider,
      model: status.model,
      hashtags: list,
    };
  }

  return {
    action: "meta",
    provider: status.provider,
    model: status.model,
    seoMetaTitle:
      typeof parsed.seoMetaTitle === "string" ? parsed.seoMetaTitle.trim() : "",
    seoMetaDescription:
      typeof parsed.seoMetaDescription === "string"
        ? parsed.seoMetaDescription.trim()
        : "",
  };
}
