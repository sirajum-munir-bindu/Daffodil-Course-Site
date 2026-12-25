import type { Prisma } from "@prisma/client";
import {
  getCareerCompletionSummary,
  normalizeHashtagList,
  normalizeKeywordList,
  normalizeSectionData,
} from "@/lib/career-framework";
import type { CourseCareerFrameworkInput } from "@/lib/validations/career-framework";
import type { CourseCareerFrameworkData } from "@/types";

export function toNormalizedFrameworkData(
  input: CourseCareerFrameworkInput
): CourseCareerFrameworkData {
  const normalized: CourseCareerFrameworkData = {
    jobMarket: normalizeSectionData("jobMarket", input.jobMarket),
    skillsOutcomes: normalizeSectionData("skillsOutcomes", input.skillsOutcomes),
    daffodilEcosystem: normalizeSectionData("daffodilEcosystem", input.daffodilEcosystem),
    placementService: normalizeSectionData("placementService", input.placementService),
    globalMarketSkillGap: normalizeSectionData(
      "globalMarketSkillGap",
      input.globalMarketSkillGap
    ),
    higherStudies: normalizeSectionData("higherStudies", input.higherStudies),
    seo: {
      primaryKeyword: input.seo.primaryKeyword.trim(),
      secondaryKeywords: normalizeKeywordList(input.seo.secondaryKeywords),
      relatedKeywords: normalizeKeywordList(input.seo.relatedKeywords),
      longTailKeywords: normalizeKeywordList(input.seo.longTailKeywords),
      hashtags: normalizeHashtagList(input.seo.hashtags),
      seoMetaTitle: input.seo.seoMetaTitle.trim(),
      seoMetaDescription: input.seo.seoMetaDescription.trim(),
    },
    completedSectionsCount: 0,
    needsReviewCount: 0,
  };

  const summary = getCareerCompletionSummary(normalized);
  normalized.completedSectionsCount = summary.completed;
  normalized.needsReviewCount = summary.needsReview;
  return normalized;
}

export function buildCareerFrameworkDbPayload(
  framework: CourseCareerFrameworkData
): Omit<Prisma.CourseCareerFrameworkUncheckedCreateInput, "courseId"> {
  const summary = getCareerCompletionSummary(framework);
  return {
    jobMarket: framework.jobMarket as unknown as Prisma.InputJsonValue,
    skillsOutcomes: framework.skillsOutcomes as unknown as Prisma.InputJsonValue,
    daffodilEcosystem: framework.daffodilEcosystem as unknown as Prisma.InputJsonValue,
    placementService: framework.placementService as unknown as Prisma.InputJsonValue,
    globalMarketSkillGap: framework.globalMarketSkillGap as unknown as Prisma.InputJsonValue,
    higherStudies: framework.higherStudies as unknown as Prisma.InputJsonValue,
    primaryKeyword: framework.seo.primaryKeyword || null,
    secondaryKeywords: framework.seo.secondaryKeywords as unknown as Prisma.InputJsonValue,
    relatedKeywords: framework.seo.relatedKeywords as unknown as Prisma.InputJsonValue,
    longTailKeywords: framework.seo.longTailKeywords as unknown as Prisma.InputJsonValue,
    hashtags: framework.seo.hashtags as unknown as Prisma.InputJsonValue,
    seoMetaTitle: framework.seo.seoMetaTitle || null,
    seoMetaDescription: framework.seo.seoMetaDescription || null,
    completedSectionsCount: summary.completed,
    needsReviewCount: summary.needsReview,
  };
}
