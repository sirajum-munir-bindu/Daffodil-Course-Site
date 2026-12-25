/**
 * Safe, idempotent backfill script to ensure every existing Course has a
 * corresponding CourseCareerFramework record without altering or unpublishing
 * any existing course data.
 *
 * Usage: npx tsx scripts/backfill-career-framework.ts
 */
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const courses = await prisma.course.findMany({
    select: {
      id: true,
      title: true,
      careerFramework: { select: { id: true } },
    },
  });

  let created = 0;
  let skipped = 0;

  for (const course of courses) {
    if (course.careerFramework) {
      skipped++;
      continue;
    }

    await prisma.courseCareerFramework.create({
      data: {
        courseId: course.id,
        completedSectionsCount: 0,
        needsReviewCount: 0,
      },
    });
    created++;
    console.log(`Created empty career framework for: ${course.title}`);
  }

  console.log(
    `Backfill complete. Total courses: ${courses.length}, Created: ${created}, Already existed: ${skipped}.`
  );
}

main()
  .catch((err) => {
    console.error("Backfill failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
