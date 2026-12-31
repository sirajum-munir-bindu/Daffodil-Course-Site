/**
 * Inserts/updates Courses 31–32 from the
 * "Skill Jobs | Polymers & Plastics — Curriculum Proposal (PP-31 to PP-32)"
 * (Plastics for Automobiles & Electric Vehicles (EVs)) under the existing
 * "Plastic & Polymer Manufacturing" category (`plastic-polymer-manufacturing`).
 *
 * Completes the full 32-course Polymers & Plastics proposal (PP-01 to PP-32).
 *
 * Usage: npx tsx scripts/add-polymers-plastics-31-32-courses.ts
 */
import { PrismaClient } from "@prisma/client";
import {
  sanitizeHashtag,
  validateCareerFrameworkForPublish,
} from "../src/lib/career-framework";
import { buildCareerFrameworkDbPayload } from "../src/lib/career-framework-db";
import { courseSchema } from "../src/lib/validations/course";
import type { CourseCareerFrameworkData } from "../src/types";

const prisma = new PrismaClient();
const NOW = new Date().toISOString();

const CATEGORY_NAME = "Plastic & Polymer Manufacturing";
const CATEGORY_SLUG = "plastic-polymer-manufacturing";

interface PolymerCourseSpec {
  num: string;
  code: string;
  trackLabel: string;
  title: string;
  slug: string;
  poster: string;
  workplaceDecision: string;
  role: string;
  settings: string;
  deliverable: string;
  prereq: string;
  entryClaim: string;
  outcomes: [string, string, string, string];
  materials: string;
  sessionFocuses: [string, string, string, string];
  practiceQuestion: string;
  practiceAnswer: string;
  compareCriteria: string;
  nextCourse: string;
  studyField: string;
  hashtags: string[];
  secondaryKeywords: string[];
}

const POLYMER_COURSES: PolymerCourseSpec[] = [
  {
    num: "31",
    code: "PP-31",
    trackLabel: "PLASTICS FOR AUTOMOBILES & ELECTRIC VEHICLES (EVS)",
    title:
      "Under-the-Hood Heat-Resistant Plastics & Fuel/Battery Component Durability",
    slug: "under-the-hood-heat-resistant-plastics-ev-durability",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-28/87da5cef-d838-4c3e-89aa-b2263c1af3ef.jpg",
    workplaceDecision:
      "Which housing material merits further ageing trials in two vehicle environments?",
    role: "Durability testing assistant",
    settings: "vehicle service engineering and parts qualification teams",
    deliverable: "two-environment durability test request",
    prereq:
      "materials fundamentals and the ability to read a component drawing",
    entryClaim: "short exposure establishes full service life",
    outcomes: [
      "Separate continuous exposure from brief temperature peaks in a service log.",
      "Compare oxidative cracking, swelling and creep using failure images.",
      "Calculate tensile retention and dimensional drift for matched aged specimens.",
      "Separate fuel-contact and battery-area evidence and specify missing conditions.",
    ],
    materials: "archived fuel and battery component qualification reports",
    sessionFocuses: [
      "Duty cycles",
      "Ageing mechanisms",
      "Retention metrics",
      "Durability review",
    ],
    practiceQuestion:
      "Initial strength is 80 MPa. After exposure A it is 64 MPa and after B it is 56 MPa. A case limit requires 75% retention.",
    practiceAnswer:
      "A retains 80% and B 70%. Only A meets the case limit. Keep exposure histories separate.",
    compareCriteria: "heat exposure, fluid compatibility and retained strength",
    nextCourse:
      "28 Thermal Management Polymers: EV Cooling Systems, Housings & HVAC Ducting",
    studyField: "automotive engineering or materials engineering",
    hashtags: [
      "#UnderTheHoodPlastics",
      "#AutomotiveDurability",
      "#HeatResistantPolymers",
      "#EVTesting",
    ],
    secondaryKeywords: [
      "under-the-hood heat-resistant plastics course",
      "fuel and battery component durability",
      "tensile retention aged polymer test",
      "automotive oxidative cracking creep",
    ],
  },
  {
    num: "32",
    code: "PP-32",
    trackLabel: "PLASTICS FOR AUTOMOBILES & ELECTRIC VEHICLES (EVS)",
    title:
      "End-of-Life Vehicle (ELV) Plastic Recycling & Automotive Sustainability Standards",
    slug: "elv-plastic-recycling-automotive-sustainability-standards",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-28/d8280ce1-8952-4aa0-be1f-b6852ffbf094.jpg",
    workplaceDecision:
      "Which dismantled plastic stream can support a traceable recycled part proposal?",
    role: "Circular materials coordinator",
    settings: "vehicle dismantlers, parts suppliers and recyclers",
    deliverable: "vehicle plastics recovery ledger and sourcing brief",
    prereq:
      "materials fundamentals and the ability to read a component drawing",
    entryClaim: "all collected plastic becomes usable recycled resin",
    outcomes: [
      "Map bumper, trim and housing materials using supplied part markings.",
      "Identify inserts, coatings and mixed assemblies that reduce recovery.",
      "Reconcile dismantled mass, sorted fractions, rejects and usable output.",
      "Separate buyer evidence from destination-specific ELV obligations requiring legal review.",
    ],
    materials: "component photographs, material codes and mock dismantling ledgers",
    sessionFocuses: [
      "Component inventory",
      "Separation barriers",
      "Mass accounting",
      "Standards mapping",
    ],
    practiceQuestion:
      "A 900 kg stream yields 630 kg sorted plastic and 504 kg accepted pellets. Find sorting and overall yields.",
    practiceAnswer:
      "Sorting yields 70%. Accepted output is 56% of input and 80% of sorted mass.",
    compareCriteria: "polymer identification, separation yield and buyer evidence",
    nextCourse:
      "15 Post-Consumer Recycled (PCR) Material Science & Upcycling Standards",
    studyField: "automotive engineering or materials engineering",
    hashtags: [
      "#ELVRecycling",
      "#AutomotiveSustainability",
      "#CircularMaterials",
      "#PlasticRecovery",
    ],
    secondaryKeywords: [
      "end-of-life vehicle ELV plastic recycling",
      "automotive sustainability standards course",
      "vehicle plastics recovery ledger",
      "sorting yield dismantling mass balance",
    ],
  },
];

function truncateTo(text: string, max: number): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return clean.slice(0, max - 1).trimEnd() + "…";
}

function buildCurriculum(spec: PolymerCourseSpec) {
  return [
    {
      title: `Session 1: ${spec.sessionFocuses[0]}`,
      duration: "3 hours (1h instruction + 2h applied)",
      topics: [`${spec.outcomes[0]} Submit an annotated example.`],
    },
    {
      title: `Session 2: ${spec.sessionFocuses[1]}`,
      duration: "3 hours (1h instruction + 2h applied)",
      topics: [`${spec.outcomes[1]} Submit a comparison sheet.`],
    },
    {
      title: `Session 3: ${spec.sessionFocuses[2]}`,
      duration: "3 hours (1h instruction + 2h applied)",
      topics: [`${spec.outcomes[2]} Submit a checked worksheet.`],
    },
    {
      title: `Session 4: ${spec.sessionFocuses[3]}`,
      duration: "3 hours (1h instruction + 2h applied)",
      topics: [`${spec.outcomes[3]} Submit a one-page finding.`],
    },
    {
      title: "Session 5: Case analysis",
      duration: "3 hours (1h instruction + 2h applied)",
      topics: [
        `Practice case: ${spec.practiceQuestion} Show the reasoning and identify one limitation.`,
      ],
    },
    {
      title: "Session 6: Alternative case",
      duration: "3 hours (1h instruction + 2h applied)",
      topics: [
        `Revisit ${spec.sessionFocuses[3].toLowerCase()} after the tutor changes one requirement. Record which conclusion changes.`,
      ],
    },
    {
      title: "Session 7: Project workshop",
      duration: "3 hours (1h instruction + 2h applied)",
      topics: [
        `Draft a ${spec.deliverable}. Link each recommendation to a record or a calculation.`,
      ],
    },
    {
      title: "Session 8: Review and defence",
      duration: "3 hours (1h instruction + 2h applied)",
      topics: [
        "Exchange files, reproduce one check and defend the revised recommendation individually.",
      ],
    },
  ];
}

function buildShortDescription(spec: PolymerCourseSpec): string {
  return truncateTo(
    `${spec.code} (4 weeks, 24 hrs): ${spec.workplaceDecision} Build a ${spec.deliverable} for ${spec.role.toLowerCase()} work in ${spec.settings}.`,
    275
  );
}

function buildDescription(spec: PolymerCourseSpec): string {
  return (
    `Skill Jobs | Polymers & Plastics — Course ${spec.num} / 32 (${spec.code} · ${spec.trackLabel})\n` +
    `Proposed Period: 4 weeks | Guided Study: 24 hours | Applied Work: 16 of 24 hours | Delivery: 8 × 3 hours\n` +
    `Schedule: Two three-hour sessions each week (Sessions 1–6: 1 hour instruction + 2 hours applied work; Sessions 7–8: same split for project preparation and review).\n\n` +
    `The Workplace Decision:\n` +
    `${spec.workplaceDecision}\n` +
    `In Bangladesh, ${spec.settings} are potential settings for this work. A ${spec.role.toLowerCase()} needs to connect ${spec.compareCriteria}. The course tests that skill through a ${spec.deliverable}.\n\n` +
    `Who Should Join:\n` +
    `For students, early-career staff and working professionals with ${spec.prereq}. Learners should be able to read technical English and record measurements with units.\n\n` +
    `Entry Diagnostic:\n` +
    `Ask learners to challenge the claim that ${spec.entryClaim}. Give them ten minutes to name the missing evidence and one possible consequence of accepting the claim. If they cannot identify a check, model a comparison using two labelled records.\n\n` +
    `Practical Advantage:\n` +
    `Learners work with ${spec.materials}. They submit a ${spec.deliverable}, then exchange files with a peer who must reproduce the decision from the recorded evidence.\n\n` +
    `Session 5 — Practice Case:\n` +
    `${spec.practiceQuestion}\n` +
    `Tutor's Answer Guide: ${spec.practiceAnswer}\n\n` +
    `Classroom and Lab Preparation:\n` +
    `Provide ${spec.materials}, a spreadsheet and a blank decision log. Prepare two comparable records and one incomplete record. Label each with a source, sample ID and date. Use simulated data where factory records are unavailable.\n\n` +
    `Individual Capstone Assignment (${spec.workplaceDecision}):\n` +
    `Act as the ${spec.role.toLowerCase()}. Prepare a ${spec.deliverable} for a technical supervisor. Compare two options against ${spec.compareCriteria}. Include the source records, identify an unresolved question and recommend a next step. Explain why the alternative was set aside.\n` +
    `Oral Defence (5 minutes): The reviewer will ask whether ${spec.entryClaim}. Refer to the evidence and state what would reverse your decision.\n\n` +
    `Assessment Rubric (100 Marks):\n` +
    `• Concept check (15 marks): Explain three relevant concepts and give an example of each (5 each).\n` +
    `• Applied portfolio (30 marks): Four session records (5 each), worked case (5) and revised case (5).\n` +
    `• Capstone (40 marks): Traceable inputs, correct analysis, comparison and justified action (10 each).\n` +
    `• Oral defence (15 marks): Explain reasoning, challenge an assumption and respond to a changed condition (5 each).\n` +
    `Proposed pass rule: At least 60/100 overall and 24/40 on the capstone. Resubmit missing evidence with a correction log before reassessment.\n\n` +
    `Further Study:\n` +
    `Next course: ${spec.nextCourse}\n` +
    `Explore diploma or degree options in ${spec.studyField}. Admission and credit decisions rest with the receiving institution.\n\n` +
    `Safety & Planning Status:\n` +
    `• Use desk exercises, prepared samples and recorded demonstrations only. No live synthesis, machinery operation, energized systems, combustion or chemical exposure is required. Numerical limits in exercises are illustrative.\n` +
    `• Planning status: Proposed delivery only. Equipment access, instructors, credentials, employer participation and fees require confirmation.`
  );
}

function buildCareerFramework(
  spec: PolymerCourseSpec
): CourseCareerFrameworkData {
  const sourceNote = [
    {
      label: `Skill Jobs — Polymers & Plastics Curriculum Proposal (${spec.code})`,
      date: "2026",
      note: "Proposed delivery only; equipment access, instructors, credentials, employer participation and fees require confirmation. No salary or guaranteed job statistics claimed.",
    },
  ];

  const cleanHashtags = Array.from(
    new Set(
      [
        ...spec.hashtags,
        "#PolymersAndPlastics",
        "#SkillJobs",
        "#BangladeshIndustry",
      ].map(sanitizeHashtag)
    )
  ).filter(Boolean);

  return {
    jobMarket: {
      title: "Where Can This Course Take Your Career?",
      summary: `Prepares learners for ${spec.role.toLowerCase()} pathways in ${spec.settings} across Bangladesh and export-oriented automotive/EV supply chains.`,
      content:
        `Target role: ${spec.role} in ${spec.settings}.\n\n` +
        `This course centers on a real workplace decision ("${spec.workplaceDecision}") and builds evidence-based judgement around ${spec.compareCriteria}. Completing a ${spec.deliverable} and five-minute peer/reviewer defence demonstrates practical readiness for technical support roles across Bangladesh's automotive, EV, and polymer recycling ecosystem.`,
      bullets: [
        `${spec.role} — ${spec.settings}`,
        `Evidence-based ${spec.deliverable} documentation for technical supervisors`,
        "Traceable input checking, unit verification, and structured decision logs",
        "Export supplier readiness: adapting reports to buyer units and acceptance criteria",
      ],
      keywords: [
        `${spec.role.toLowerCase()} Bangladesh`,
        `${spec.title.split(":")[0].toLowerCase()} jobs`,
        "polymers and plastics career BD",
      ],
      status: "completed",
      sources: sourceNote,
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    skillsOutcomes: {
      title: "What Skills and Expertise Will You Gain?",
      summary: `16 applied hours out of 24 guided hours focused on ${spec.compareCriteria}, culminating in a reproducible ${spec.deliverable} and 5-minute oral defence.`,
      content:
        `Every session pairs 1 hour of instruction with 2 hours of applied desk/sample work using ${spec.materials}, spreadsheets, and blank decision logs. Learners practice challenging unverified claims ("${spec.entryClaim}"), quantifying tradeoffs, handling changed requirements in Session 6, and defending recommendations with traceable records.`,
      bullets: [
        ...spec.outcomes,
        `Prepare a reproducible ${spec.deliverable} comparing two options with source records`,
        "Complete a 5-minute oral defence addressing changed conditions and evidence limits",
      ],
      keywords: spec.secondaryKeywords,
      status: "completed",
      sources: sourceNote,
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    daffodilEcosystem: {
      title: "Learn Beyond the Classroom with the Daffodil Ecosystem",
      summary:
        "Developed under Skill Jobs within Daffodil Group's broader applied education ecosystem of 28 Institutes and 50+ Practical Platforms.",
      content:
        `As part of Skill Jobs' Polymers & Plastics curriculum series (${spec.code} / 32), this proposal sits alongside Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms. Learners work through peer-reviewed desk exercises, prepared samples, and recorded demonstrations without requiring live synthesis, machinery operation, energized systems, combustion, or chemical exposure.\n\nEquipment access, instructors, credentials, employer participation, and platform access depend on confirmed batch design and institutional approval rather than automatic access.`,
      bullets: [
        `Structured ${spec.code} module within the 32-course Polymers & Plastics proposal`,
        "Supported by Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms (subject to confirmation)",
        "Peer-exchange verification workflow where classmates reproduce decisions from recorded evidence",
        "Safe classroom format using prepared samples, spreadsheets, and recorded demonstrations",
      ],
      keywords: [
        "Daffodil Group ecosystem",
        "Skill Jobs Polymers and Plastics",
        "28 Institutes",
        "50+ Practical Platforms",
      ],
      status: "completed",
      sources: sourceNote,
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    placementService: {
      title: "Your Career Journey with Skill Jobs",
      summary: `Proposed support includes a CV review, a mock interview for a ${spec.role.toLowerCase()} role, and an alumni portfolio review after 30 days.`,
      content:
        `Proposed Skill Jobs and alumni support for ${spec.code} includes:\n` +
        `• CV review highlighting applied records, calculations, and the ${spec.deliverable}\n` +
        `• Mock interview focused on a ${spec.role.toLowerCase()} role\n` +
        `• Alumni portfolio review after 30 days\n\n` +
        `Learners may share a redacted version of their capstone project with prospective employers. Placement is subject to vacancies and selection—no job placement is guaranteed.`,
      bullets: [
        `CV review aligned to ${spec.role.toLowerCase()} requirements`,
        `Mock interview simulating technical questions for ${spec.role.toLowerCase()} roles`,
        "Alumni portfolio review 30 days after course completion (proposed)",
        "Redacted capstone project shareable with prospective employers (placement subject to vacancies and selection)",
      ],
      keywords: [
        "Skill Jobs career support",
        "automotive polymer portfolio review",
        "EV materials mock interview BD",
      ],
      status: "completed",
      sources: sourceNote,
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    globalMarketSkillGap: {
      title: "International Career Routes & Industry Skill Alignment",
      summary: `For export or international supplier work, learners practice adapting the ${spec.deliverable} to buyer units, reporting language, and acceptance criteria.`,
      content:
        `Export-facing ${spec.settings} routinely compare supplier data sheets across different standards, units, and reporting formats. This course addresses the practical gap between memorizing theory and verifying traceable evidence before making technical decisions.\n\nFor export or international supplier work, adapt the ${spec.deliverable} to a buyer's units, reporting language, and acceptance criteria. Always confirm the current specification before using it at work.`,
      subSections: [
        {
          heading: "Global Market Scope",
          content: `Export and international supplier teams working with ${spec.settings} require ${spec.deliverable} documentation adapted to buyer units, reporting language, and current acceptance criteria.`,
          bullets: [
            `Adapt the ${spec.deliverable} to international buyer units and reporting languages`,
            "Confirm current specifications before applying course exercises in production or export audits",
          ],
        },
        {
          heading: "Bangladesh Skill Gap",
          content: `Early-career staff and trainees in Bangladesh's ${spec.settings} benefit from structured practice challenging unverified claims ("${spec.entryClaim}") and checking ${spec.compareCriteria} against traceable sample records.`,
          bullets: [
            "Verify matching test conditions, sample IDs, dates, and acceptance criteria before ranking options",
            "Flag missing or incomplete evidence instead of relying on unverified claims",
          ],
        },
        {
          heading: "Skill Jobs Value Proposition",
          content: `Through ${spec.code} (${spec.title}), Skill Jobs delivers 16 applied hours inside a 24-hour, 8-session plan built around a real workplace decision ("${spec.workplaceDecision}"), peer verification, and a 5-minute oral defence.`,
          bullets: [
            `Hands-on ${spec.deliverable} portfolio artifact reviewed by peers and instructors`,
            "Safe classroom format with prepared samples, spreadsheets, and simulated factory records",
          ],
        },
      ],
      bullets: [
        `Adapt the ${spec.deliverable} to international buyer units and reporting languages`,
        "Verify matching test conditions, sample IDs, dates, and acceptance criteria before ranking options",
        "Flag missing or incomplete evidence instead of relying on unverified claims",
        "Always confirm current industry specifications before applying exercise values at work",
      ],
      keywords: [
        "EV polymer international specs",
        "ELV automotive recycling compliance",
        "polymer skill gap Bangladesh",
      ],
      status: "completed",
      sources: sourceNote,
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    higherStudies: {
      title: "Further Study & Progression Pathway",
      summary: `Recommended next course: ${spec.nextCourse}. Further diploma or degree options lie in ${spec.studyField}.`,
      content:
        `Recommended next course in the Skill Jobs Polymers & Plastics track:\n${spec.nextCourse}\n\n` +
        `Academic progression: Explore diploma or degree options in ${spec.studyField}. Admission and credit decisions rest with the receiving institution.`,
      bullets: [
        `Next course: ${spec.nextCourse}`,
        `Explore diploma or degree options in ${spec.studyField}`,
        "Admission and credit decisions rest solely with the receiving institution",
      ],
      keywords: [
        `${spec.studyField} pathway`,
        "polymer curriculum progression",
        "Skill Jobs further study",
      ],
      status: "completed",
      sources: sourceNote,
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    seo: {
      primaryKeyword: truncateTo(
        `${spec.title.split(":")[0]} course Bangladesh`,
        120
      ),
      secondaryKeywords: spec.secondaryKeywords,
      relatedKeywords: [
        spec.trackLabel,
        spec.role,
        spec.deliverable,
        "Polymers & Plastics Skill Jobs",
        "Plastic & Polymer Manufacturing",
      ],
      longTailKeywords: [
        `${spec.title.split(":")[0]} 4 week practical course Bangladesh`,
        `how to prepare a ${spec.deliverable} for ${spec.settings}`,
      ],
      hashtags: cleanHashtags,
      seoMetaTitle: truncateTo(
        `${spec.title.split(":")[0]} (${spec.code}) | Skill Jobs`,
        70
      ),
      seoMetaDescription: truncateTo(
        `Proposed 4-week (24-hr) ${spec.trackLabel} course: ${spec.workplaceDecision} Build a ${spec.deliverable} for ${spec.role.toLowerCase()} roles.`,
        160
      ),
    },
    completedSectionsCount: 6,
    needsReviewCount: 0,
  };
}

async function main() {
  if (POLYMER_COURSES.length !== 2) {
    throw new Error(`Expected 2 courses, found ${POLYMER_COURSES.length}`);
  }

  // 1. Validate both courses before touching the database
  const prepared = POLYMER_COURSES.map((spec) => {
    const careerFramework = buildCareerFramework(spec);
    const fwValidation = validateCareerFrameworkForPublish(careerFramework);
    if (!fwValidation.valid) {
      throw new Error(
        `Career Framework validation failed for [${spec.code}] "${spec.slug}": ${fwValidation.errors.join(" | ")}`
      );
    }

    const payload = {
      title: spec.title,
      slug: spec.slug,
      shortDescription: buildShortDescription(spec),
      description: buildDescription(spec),
      thumbnail: spec.poster,
      categoryId: "00000000-0000-0000-0000-000000000000", // replaced after category lookup
      instructorName: "To Be Announced",
      instructorDesignation: "Automotive & EV Polymers Specialist (Proposed)",
      instructorBio:
        "Instructor assignment is pending confirmation prior to cohort launch. Equipment access, credentials, employer participation, and fees require confirmation under the proposed delivery plan.",
      instructorPhoto: "",
      duration: "4 Weeks (24 Hours)",
      level: "Intermediate",
      courseType: "In-Person",
      price: null,
      language: "English & Bengali",
      learningOutcomes: [...spec.outcomes],
      requirements: [
        `Prerequisite knowledge: ${spec.prereq}`,
        "Ability to read technical English and record measurements with units",
        "Desk-based format using prepared samples, spreadsheets, and recorded demonstrations (no live synthesis or machinery operation required)",
      ],
      targetAudience: [
        "Students building applied EV materials durability and recycling decision skills",
        `Early-career staff preparing for ${spec.role.toLowerCase()} roles`,
        `Working professionals in ${spec.settings}`,
      ],
      curriculum: buildCurriculum(spec),
      enrollmentUrl: "",
      isFeatured: true,
      isPublished: true,
      careerFramework,
    };

    const parsed = courseSchema.safeParse(payload);
    if (!parsed.success) {
      throw new Error(
        `Course validation failed for [${spec.code}] "${spec.slug}": ${parsed.error.issues
          .map((i) => `${i.path.join(".")}: ${i.message}`)
          .join(" | ")}`
      );
    }

    return { spec, data: parsed.data, careerFramework };
  });

  console.log(
    `All ${prepared.length} courses passed schema & career-framework validation.`
  );

  // 2. Ensure target category exists (preserve existing metadata)
  const category = await prisma.category.upsert({
    where: { slug: CATEGORY_SLUG },
    create: {
      name: CATEGORY_NAME,
      slug: CATEGORY_SLUG,
      description:
        "Practical training in polymer materials, plastic processing, injection molding, extrusion, quality control, and sustainable manufacturing.",
      icon: "Layers",
      image: POLYMER_COURSES[0].poster,
    },
    update: {},
    select: { id: true, name: true, slug: true },
  });
  console.log(`Category ready: ${category.name} (${category.slug})`);

  // 3. Upsert both courses
  for (const { spec, data, careerFramework } of prepared) {
    const fwPayload = buildCareerFrameworkDbPayload(careerFramework);

    const saved = await prisma.course.upsert({
      where: { slug: data.slug },
      create: {
        title: data.title,
        slug: data.slug,
        shortDescription: data.shortDescription,
        description: data.description,
        thumbnail: data.thumbnail,
        categoryId: category.id,
        instructorName: data.instructorName,
        instructorDesignation: data.instructorDesignation || null,
        instructorBio: data.instructorBio || null,
        instructorPhoto: data.instructorPhoto || null,
        duration: data.duration,
        level: data.level,
        courseType: data.courseType,
        price: data.price,
        language: data.language,
        learningOutcomes: data.learningOutcomes,
        requirements: data.requirements,
        targetAudience: data.targetAudience,
        curriculum: data.curriculum,
        enrollmentUrl: data.enrollmentUrl || null,
        isFeatured: data.isFeatured,
        isPublished: data.isPublished,
        careerFramework: {
          create: fwPayload,
        },
      },
      update: {
        title: data.title,
        shortDescription: data.shortDescription,
        description: data.description,
        thumbnail: data.thumbnail,
        categoryId: category.id,
        instructorName: data.instructorName,
        instructorDesignation: data.instructorDesignation || null,
        instructorBio: data.instructorBio || null,
        instructorPhoto: data.instructorPhoto || null,
        duration: data.duration,
        level: data.level,
        courseType: data.courseType,
        price: data.price,
        language: data.language,
        learningOutcomes: data.learningOutcomes,
        requirements: data.requirements,
        targetAudience: data.targetAudience,
        curriculum: data.curriculum,
        enrollmentUrl: data.enrollmentUrl || null,
        isFeatured: data.isFeatured,
        isPublished: data.isPublished,
        careerFramework: {
          upsert: {
            create: fwPayload,
            update: fwPayload,
          },
        },
      },
      select: {
        id: true,
        title: true,
        slug: true,
        thumbnail: true,
        level: true,
        duration: true,
        isPublished: true,
        careerFramework: {
          select: { completedSectionsCount: true, needsReviewCount: true },
        },
      },
    });

    console.log(
      `Saved [${spec.code} | ${spec.num}/32]: ${saved.title} (${saved.level})`
    );
  }

  console.log(
    `\nSuccessfully saved PP-31 & PP-32 into "${category.name}"!`
  );
}

main()
  .catch((err) => {
    console.error("Failed to add Polymers & Plastics courses (31–32):", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
