-- CreateTable (safe, additive migration: preserves all existing tables and records)
CREATE TABLE "CourseCareerFramework" (
    "id" TEXT NOT NULL,
    "courseId" TEXT NOT NULL,
    "jobMarket" JSONB,
    "skillsOutcomes" JSONB,
    "daffodilEcosystem" JSONB,
    "placementService" JSONB,
    "globalMarketSkillGap" JSONB,
    "higherStudies" JSONB,
    "primaryKeyword" TEXT,
    "secondaryKeywords" JSONB,
    "relatedKeywords" JSONB,
    "longTailKeywords" JSONB,
    "hashtags" JSONB,
    "seoMetaTitle" TEXT,
    "seoMetaDescription" TEXT,
    "completedSectionsCount" INTEGER NOT NULL DEFAULT 0,
    "needsReviewCount" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "CourseCareerFramework_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "CourseCareerFramework_courseId_key" ON "CourseCareerFramework"("courseId");

-- CreateIndex
CREATE INDEX "CourseCareerFramework_completedSectionsCount_idx" ON "CourseCareerFramework"("completedSectionsCount");

-- CreateIndex
CREATE INDEX "CourseCareerFramework_needsReviewCount_idx" ON "CourseCareerFramework"("needsReviewCount");

-- AddForeignKey
ALTER TABLE "CourseCareerFramework" ADD CONSTRAINT "CourseCareerFramework_courseId_fkey" FOREIGN KEY ("courseId") REFERENCES "Course"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Backfill empty (Not Started) CourseCareerFramework records for all existing courses
-- Existing published courses remain published and unaffected.
INSERT INTO "CourseCareerFramework" (
    "id",
    "courseId",
    "completedSectionsCount",
    "needsReviewCount",
    "createdAt",
    "updatedAt"
)
SELECT
    gen_random_uuid()::text,
    c."id",
    0,
    0,
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
FROM "Course" c
LEFT JOIN "CourseCareerFramework" cf ON cf."courseId" = c."id"
WHERE cf."id" IS NULL
ON CONFLICT ("courseId") DO NOTHING;
