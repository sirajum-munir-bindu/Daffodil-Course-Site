import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { DEFAULT_SITE_SETTINGS } from "../src/lib/constants";
import { DEMO_CATEGORIES, DEMO_COURSES } from "../src/lib/demo-data";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding Skill Jobs database...");

  // 1. Admin account
  const adminEmail = (process.env.SEED_ADMIN_EMAIL || "admin@skilljobs.org").trim().toLowerCase();
  const adminName = (process.env.SEED_ADMIN_NAME || "Skill Jobs Admin").trim();
  const adminPassword = process.env.SEED_ADMIN_PASSWORD || "ChangeThisStrongPassword!123";
  const passwordHash = await bcrypt.hash(adminPassword, 12);

  await prisma.admin.upsert({
    where: { email: adminEmail },
    update: { name: adminName },
    create: {
      name: adminName,
      email: adminEmail,
      passwordHash,
      role: "ADMIN",
    },
  });
  console.log(`Admin ready: ${adminEmail}`);

  // 2. Site Settings
  await prisma.siteSetting.upsert({
    where: { key: "site_general" },
    update: {},
    create: {
      key: "site_general",
      value: DEFAULT_SITE_SETTINGS as unknown as object,
    },
  });

  // 3. Categories
  const categoryMap = new Map<string, string>();
  for (const cat of DEMO_CATEGORIES) {
    const record = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {
        name: cat.name,
        description: cat.description,
        icon: cat.icon,
        image: cat.image,
      },
      create: cat,
    });
    categoryMap.set(cat.slug, record.id);
  }
  console.log(`Seeded ${categoryMap.size} categories.`);

  // 4. Courses
  for (const item of DEMO_COURSES) {
    const categoryId = categoryMap.get(item.categorySlug);
    if (!categoryId) continue;

    await prisma.course.upsert({
      where: { slug: item.slug },
      update: {},
      create: {
        title: item.title,
        slug: item.slug,
        shortDescription: item.shortDescription,
        description: item.description,
        thumbnail: item.thumbnail,
        categoryId,
        instructorName: item.instructorName,
        instructorDesignation: item.instructorDesignation || null,
        instructorBio: item.instructorBio,
        instructorPhoto: item.instructorPhoto || null,
        duration: item.duration,
        level: item.level,
        courseType: item.courseType,
        price: item.price,
        language: item.language,
        learningOutcomes: item.learningOutcomes,
        requirements: item.requirements,
        targetAudience: item.targetAudience,
        curriculum: item.curriculum as unknown as object,
        enrollmentUrl: item.enrollmentUrl || null,
        isFeatured: item.isFeatured,
        isPublished: item.isPublished,
      },
    });
  }

  console.log(`Seeded ${DEMO_COURSES.length} courses.`);
  console.log("Database seed completed successfully.");
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
