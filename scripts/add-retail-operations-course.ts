/**
 * Creates the "Retail Management & Supply Chain" category (if missing) and
 * inserts/updates:
 *   "Retail Operations & Store Management"
 * with its complete 8-week (64 guided hours) curriculum from the proposal PDF
 * and all 6 validated Career Value & Industry Opportunities sections + SEO
 * metadata.
 *
 * Keeps internal financial break-even assumptions and unreleased instructor
 * answer keys out of public-facing copy. Treats partner names and employer
 * examples strictly with the proposal's own non-endorsement disclaimers.
 *
 * Usage: npx tsx scripts/add-retail-operations-course.ts
 */
import { PrismaClient } from "@prisma/client";
import { validateCareerFrameworkForPublish } from "../src/lib/career-framework";
import { buildCareerFrameworkDbPayload } from "../src/lib/career-framework-db";
import { courseSchema } from "../src/lib/validations/course";
import type { CourseCareerFrameworkData } from "../src/types";

const prisma = new PrismaClient();
const NOW = new Date().toISOString();

const CATEGORY_NAME = "Retail Management & Supply Chain";
const CATEGORY_SLUG = "retail-management-supply-chain";
const COURSE_SLUG = "retail-operations-store-management";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/2c983e95-ab4d-4123-99de-f558a699012e.jpg";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Supermarkets, convenience stores, and department stores across Bangladesh need trained store associates, shift supervisors, and store managers who can manage daily operations, reconcile cash and stock accurately, and hand over a shift cleanly.",
    content:
      "A busy retail shift brings together customer service, merchandising, shelf replenishment, inventory control, POS billing, and cash reconciliation. Graduates and working retail staff who can close a trading shift using clear, verifiable records stand out for store-floor operations and supervisory pathways.\n\nEmployer research examples in Bangladesh's modern retail landscape include supermarkets, convenience stores, and department stores (such as Shwapno, Agora, and MR. D.I.Y. Bangladesh — cited solely as research examples; no vacancy, placement arrangement, or endorsement is implied). Role titles, authority, and reporting duties vary across companies, and learners should compare actual job requirements before applying.",
    bullets: [
      "Store Associate — Daily floor operations, customer handling, replenishment & SOP checklists",
      "Shift Supervisor — Team guidance, stock presentation, exception logging & cash/stock reconciliation",
      "Store Manager (progression pathway) — Closing handover, escalation, store KPIs & compliance",
      "Inventory & Stock Control Assistant — GRN basics, FIFO/FEFO rotation, expiry & shrinkage tracking",
      "POS & Billing Coordinator — Cash/card tender reconciliation, refunds, voids & accuracy checks",
      "Retail Customer Service & Service Recovery Associate",
      "Independent Convenience / Retail Store Operator (long-term pathway)",
    ],
    keywords: [
      "retail operations jobs Bangladesh",
      "store supervisor career Dhaka",
      "supermarket store manager roles",
      "retail shift management",
    ],
    status: "completed",
    sources: [
      {
        label: "MR. D.I.Y. Bangladesh — Store Supervisor Role Task Analysis (Proposal Reference)",
        date: "2026",
        note: "Single advertised role reference documenting team guidance, stock presentation, and customer service tasks; does not measure national vacancies or hiring growth.",
      },
      {
        label: "Retail Management & Supply Chain Academy Programme 01 Proposal (Internal)",
        date: "2026",
        note: "Planning-stage curriculum proposal; no confirmed vacancy, endorsement, or placement guarantee is implied.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  skillsOutcomes: {
    title: "What Skills and Expertise Will You Gain?",
    summary:
      "Develop 64 guided hours of observable store-supervision capability—from team mapping, shift checklists, service recovery, and planograms to GRN/FIFO/FEFO stock counts, POS till reconciliation, KPI scorecards, and closing handovers.",
    content:
      "Rather than stopping at single-topic lectures, this 8-week program requires every participant to produce traceable, individual work samples across all core store functions—using realistic mock tills, shelf labels, product cards, rosters, and shift logs.\n\nBy the final integrated store simulation, learners demonstrate competency across Guided, Independent, and Transfer levels: explaining cash difference and saleable stock directly from underlying records, responding to changed conditions, and documenting who must authorize the next action so another team can reopen the shift without spoken instructions.",
    bullets: [
      "Map supermarket/retail store structures, value chains, customer journeys, and role ownership across shifts",
      "Build opening and closing shift checklists with backup coverage, operational SOPs, housekeeping, and store reporting",
      "Resolve customer service and disputed-price cases using structured service recovery, upselling, and decision-authority logging",
      "Arrange shelf displays, planogram basics, pricing labels, promotional bays, SKU visibility, and replenishment checks",
      "Reconcile physical stock counts using GRN basics, FIFO/FEFO rotation, expiry control, and separation of saleable, damaged, and returned items",
      "Operate POS billing workflows—cash/card tenders, refunds, voids, digital inventory records—and close simulated tills accurately",
      "Calculate store KPIs (conversion, ATV, basket size, sales per labour hour), present shift scorecards, and lead compliant closing handovers with safety, food hygiene, and loss prevention",
    ],
    keywords: [
      "cash reconciliation and stock count",
      "FIFO FEFO GRN retail inventory",
      "POS billing and till closing",
      "planogram merchandising KPIs",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  daffodilEcosystem: {
    title: "Learn Beyond the Classroom with the Daffodil Ecosystem",
    summary:
      "Designed as a proposed Skill Jobs × IIC (Daffodil International University) retail academy program within Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms.",
    content:
      "Practical retail supervision demands realistic simulation—not just slides. Operating within Daffodil Group's broader applied learning ecosystem (28 Institutes and 50+ Practical Platforms), this program combines structured teaching with team-based store simulations using mock tills, shelf labels, product cards, rosters, and synthetic shift logs.\n\nNote on program governance: this proposal outlines a planned collaboration involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. cited as proposed industry-review context). Final partner roles, fees, facilities, credentials, and any site visits or guest demonstrations are subject to written confirmation before enrollment opens—no automatic access to every institute or platform is implied.",
    bullets: [
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Team-based store simulation model rotating roles across Store Associate, Shift Supervisor, and Store Manager",
      "Synthetic practice packs: mock till, shelf labels, product cards, roster, and numbered shift logs (no live customer data)",
      "Cross-team handover verification where receiving teams reopen a shift purely from written records",
      "Optional industry guest review or supervised demonstration subject to written partner confirmation",
    ],
    keywords: [
      "Daffodil Group ecosystem",
      "28 Institutes",
      "50+ Practical Platforms",
      "IIC Daffodil International University",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  placementService: {
    title: "Your Career Journey with Skill Jobs",
    summary:
      "Prepare confidently with Skill Jobs' portfolio review, CV honesty checks, structured store-supervision interview prompts, and 30/60/90-day alumni case discussions.",
    content:
      "Before program completion, learners complete a store-supervision portfolio review—bringing their final redacted work sample alongside a real target job description. A career adviser helps verify that CVs clearly distinguish supervised simulations from paid workplace experience.\n\nPost-program engagement includes monthly case discussions and optional 30/60/90-day check-ins to collect revised work samples, peer reviews, and verified career-application updates. Employer introductions remain subject to consent and available opportunities; no job or promotion is guaranteed.",
    bullets: [
      "Pre-completion store supervision portfolio review matched against real vacancy or internal role descriptions",
      "CV and resume guidance clearly distinguishing supervised simulations from paid employment experience",
      "Structured interview preparation on cash variance, separating drawer vs. stock records, escalation, and ownership",
      "Redacted work-sample guidance (suggested format: documenting cash difference, saleable stock, and next-action decisions)",
      "30/60/90-day alumni engagement with optional revised work samples and peer case discussions",
      "Employer introductions subject to participant consent and available openings (no job/promotion guarantee)",
    ],
    keywords: [
      "Skill Jobs retail career support",
      "store supervisor portfolio review",
      "retail interview preparation",
      "CV review Bangladesh",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  globalMarketSkillGap: {
    title: "Bridging Bangladesh's Skills Gap with Global Opportunities",
    summary:
      "Modern retail chains worldwide rely on disciplined shift handovers, accurate POS tender reconciliation, clean FIFO/FEFO stock tracking, and strict separation between cash variance and inventory adjustments.",
    content:
      "Whether managing a local neighborhood supermarket or an international multi-branch department store, the core operational test stays the same: 'Can the shift close if the cash and stock records disagree?' Building traceable, evidence-backed supervision habits prepares learners for scalable modern-trade operations.",
    bullets: [
      "Separating cash-drawer reports from stock-movement records prevents hidden shrinkage and distorted decisions",
      "Standardized FIFO/FEFO rotation, GRN logging, and expiry controls protect margin and food safety",
      "Traceable handovers naming accountable owners, deadlines, and trade-offs eliminate repeat shift errors",
      "KPI fluency (conversion, ATV, basket size, sales per labour hour) aligns daily floor work with store profitability",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Modern supermarkets, convenience chains, specialty retailers, and department stores worldwide standardize daily operations around POS reconciliation, inventory accuracy, planogram execution, food-hygiene compliance, and shift-scorecard KPIs—skills that transfer smoothly across multi-format retail employers.",
        bullets: [
          "Store associate, shift lead, department supervisor, and store-operations roles across modern retail chains",
          "Universally understood workflows: opening/closing SOPs, GRN, FIFO/FEFO, tender reconciliation, and shrinkage reporting",
          "Growing integration of digital POS, barcode inventory systems, and data-backed labour scheduling",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "As organized modern trade grows in Bangladesh, supervisors are routinely challenged by mismatched cash and stock records—including the critical risk of posting a cash shortage as an inventory adjustment, incomplete shift handovers, or inconsistent separation of saleable, damaged, and returned stock.",
        bullets: [
          "Difficulty explaining cash difference vs. saleable stock directly from traceable source records",
          "Risk of masking cash discrepancies inside inventory adjustments instead of escalating separately",
          "Need for consistent handover logs naming who is authorized to resolve open issues and by when",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "This 8-week (64 guided hours) academy program replaces passive observation with individual, evidence-checked tasks and a closing-handover simulation where instructors intentionally change an input to test real supervisory judgement.",
        bullets: [
          "Individual traceable submissions across all 8 weeks—even inside 3-person team simulations",
          "Independent competency threshold: a correct number without traceable inputs requires revision",
          "Bridges single-topic lectures and workplace observation with real exception-handling practice",
        ],
      },
    ],
    sources: [
      {
        label: "MR. D.I.Y. Bangladesh — Store Supervisor Role Description (Task Benchmark)",
        date: "2026",
        note: "Used strictly as one advertised role task example; no national vacancy, growth, or skill-shortage percentages claimed.",
      },
      {
        label: "ACI PLC / Shwapno Retail Context (Proposal Reference)",
        date: "2026",
        note: "Industry context reference only; does not imply confirmed partnership, hiring commitment, or endorsement.",
      },
    ],
    keywords: [
      "retail skill gap Bangladesh",
      "modern retail supervision standards",
      "cash difference vs stock reconciliation",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Progress from Store Associate to Shift Supervisor and Store Manager through structured responsibility milestones, a 90-day development plan, and further study in retail management, service operations, or supply chain.",
    content:
      "Advancement in modern retail depends on workplace responsibility, documented consistency, experience, and employer criteria. Learners can apply the program's 90-day professional development plan—repeating core tasks with fresh inputs, requesting manager feedback by Day 60, and comparing before-and-after results at Day 90.\n\nTo expand cross-functional breadth, participants can explore Skill Jobs' 'Technical Procurement, Parts Sourcing & Supply Chain Engineering' or 'Industrial Engineering, Lean Manufacturing & Productivity' courses, or compare published entry criteria for formal retail-management and business programs. No academic credit, admission preference, professional licence, or automatic exemption is included.",
    bullets: [
      "Stage 1 (Supported Practice): Map a supermarket team and follow defined retail SOPs with reviewer verification",
      "Stage 2 (Independent Work): Reconcile stock counts independently, documenting corrected exceptions",
      "Stage 3 (Supervisory Review): Compare cash difference across operating periods, assign actions, and verify closure",
      "Stage 4 (Management Responsibility): Defend resource/risk recommendations and run a 90-day before-and-after review",
      "Related Skill Jobs Courses: 'Technical Procurement, Parts Sourcing & Supply Chain Engineering' & 'Industrial Engineering, Lean Manufacturing & Productivity'",
      "Further Study: Explore formal Retail Management, Service Operations, Supply Chain, or BBA/MBA programs (compare entry criteria, cost & recognition before applying)",
    ],
    keywords: [
      "retail management career progression",
      "store supervisor to store manager",
      "supply chain further study",
    ],
    status: "completed",
    sources: [
      {
        label: "Retail Academy Programme 01 — Career Progression Framework (Internal)",
        date: "2026",
        note: "Advisory progression guide; no academic credit, admission preference, professional licence, or automatic exemption is included.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  seo: {
    primaryKeyword: "Retail Operations and Store Management Course in Bangladesh",
    secondaryKeywords: [
      "Store Supervisor Training Dhaka",
      "Modern Retail Management Course Bangladesh",
      "POS Billing & Retail Inventory Training",
      "Supermarket Store Operations Course",
    ],
    relatedKeywords: [
      "Cash Reconciliation and Till Closing",
      "FIFO FEFO GRN Stock Management",
      "Product Merchandising and Planogram Basics",
      "Retail Customer Service and Recovery",
      "Store KPIs ATV Conversion Basket Size",
      "Shift Handover and Retail Compliance",
    ],
    longTailKeywords: [
      "2 months retail operations and store management course Bangladesh",
      "practical supermarket shift supervisor and POS billing training Dhaka",
      "how to reconcile cash difference and saleable stock in retail store",
      "store operations SOP merchandising and inventory course by Skill Jobs",
    ],
    hashtags: [
      "#SkillJobs",
      "#RetailOperations",
      "#StoreManagement",
      "#ModernRetailBD",
      "#ShiftSupervisor",
      "#RetailInventory",
      "#POSOperations",
      "#VisualMerchandising",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Retail Operations & Store Management Course | Skill Jobs",
    seoMetaDescription:
      "Master modern retail operations, shift checklists, customer service, planograms, GRN/FIFO/FEFO inventory, POS till closing, KPIs & closing handovers in Bangladesh.",
  },
  completedSectionsCount: 6,
  needsReviewCount: 0,
};

async function main() {
  const category = await prisma.category.upsert({
    where: { slug: CATEGORY_SLUG },
    create: {
      name: CATEGORY_NAME,
      slug: CATEGORY_SLUG,
      description:
        "Practical training in modern retail operations, store supervision, merchandising, POS reconciliation, inventory accuracy, and compliance.",
      icon: "Briefcase",
      image: POSTER_URL,
    },
    update: {},
    select: { id: true, name: true, slug: true },
  });

  const coursePayload = {
    title: "Retail Operations & Store Management",
    slug: COURSE_SLUG,
    shortDescription:
      "2-month (64 guided hours) practical program mastering store SOPs, service recovery, merchandising, FIFO/FEFO stock counts, POS till closing, KPIs & closing handovers.",
    description:
      "Retail Management & Supply Chain Academy — Programme 01\nDuration: 2 Months (64 Guided Hours | 8 Weeks × 8 Hours/Week) | Pilot Cohort: 25–30 Participants\n\nCan the shift close if the cash and stock records disagree? A busy shift combines customer service, replenishment, and cash handling. Without a common handover, the next supervisor may repeat an adjustment or leave a customer case unresolved.\n\nProgramme Objective:\nManage a complete trading shift from opening checks to cash reconciliation and handover. The final integrated store simulation asks participants to explain their decision clearly using traceable records that another team can verify independently.\n\nHow You Learn:\nEach week pairs structured theory and practical exercises (split into two 4-hour sessions per week) with an individual traceable submission — using mock tills, shelf labels, product cards, rosters, and synthetic shift logs inside 3-person team rotations (Store Associate, Shift Supervisor, Store Manager). No live company or customer data is used.\n\nAssessment & Completion Overview:\n• Weighting (100%): Attendance & participation (10%), retail knowledge assessment (10%), store operations checklist (10%), customer service role-play (10%), merchandising practical (15%), inventory & stock exercise (15%), POS & billing practical (10%), and final integrated store simulation (20%).\n• Completion threshold: At least 80% attendance, 60% overall marks, completion of all mandatory practical assignments, and passing the critical evidence check (explaining cash difference and saleable stock from underlying records).\n\nProgramme Note:\nPlanning proposal status — proposed collaboration context involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. referenced in draft planning). Final partner roles, fees, credentials, facilities, and schedules are subject to written confirmation prior to cohort launch.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Lead Retail Operations Instructor & Industry Reviewer (Proposed)",
    instructorBio:
      "Delivered by retail operations instructors supported by lab facilitators, programme officers, and proposed industry-review sessions (to be confirmed before launch).",
    instructorPhoto: "",
    duration: "2 Months (64 Hours)",
    level: "Beginner",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Map a supermarket team, store structure, value chain, and role ownership",
      "Build opening/closing shift checklists with backup cover and operational SOPs",
      "Resolve customer service and disputed-price cases with documented recovery steps",
      "Set up shelf displays, planogram basics, pricing labels, and promotional bays",
      "Reconcile physical stock counts separating saleable, damaged, and returned stock (GRN, FIFO/FEFO)",
      "Close a simulated POS till reconciling cash, card tenders, refunds, and voids separately",
      "Present a shift scorecard using conversion, ATV, basket size, and sales per labour hour",
      "Lead a compliant closing handover combining incident logs, cash reports, and stock counts",
    ],
    requirements: [
      "Interest in modern retail operations, store supervision, merchandising, inventory accuracy, or POS management",
      "No prior management title required; entry diagnostic adapts guidance for newcomers and experienced staff",
    ],
    targetAudience: [
      "Graduates seeking store associate roles in modern retail",
      "Working retail staff preparing for shift supervisor responsibilities",
      "Supervisors who oversee store supervision, handovers, and stock/cash control",
    ],
    curriculum: [
      {
        title: "Introduction to Modern Retail Management",
        duration: "Week 01",
        topics: [
          "Retail industry overview, formats, supermarket business models, store structure, terminology, customer journey & value chain",
          "Practical task: Trace one shopping basket from receiving to checkout and identify role ownership",
          "Individual submission: Map a supermarket team",
        ],
      },
      {
        title: "Store Operations & Daily Management",
        duration: "Week 02",
        topics: [
          "Store opening/closing, daily checklists, store layout, department management, housekeeping, staff allocation, SOPs & store reporting",
          "Practical task: Assign opening/closing checks to named roles with backup for an absent cashier",
          "Individual submission: Build a shift checklist",
        ],
      },
      {
        title: "Retail Sales & Customer Service Excellence",
        duration: "Week 03",
        topics: [
          "Customer handling, engagement, sales techniques, upselling, cross-selling, complaint handling, retention & service recovery",
          "Practical task: Role-play a disputed shelf price; record promise, decision authority & next contact time",
          "Individual submission: Resolve a service case",
        ],
      },
      {
        title: "Product Merchandising & Shelf Management",
        duration: "Week 04",
        topics: [
          "Product display, shelf arrangement, planogram basics, visibility, pricing labels, promotional displays, SKU management & replenishment",
          "Practical task: Arrange six products within a measured bay and compare labels against the price file",
          "Individual submission: Set up a shelf display",
        ],
      },
      {
        title: "Inventory & Stock Management",
        duration: "Week 05",
        topics: [
          "Stock receiving, GRN basics, checking, transfers, counting, FIFO, FEFO, stock rotation, expiry control, shrinkage & discrepancy reporting",
          "Practical task: Count two locations independently and separate saleable, damaged & returned stock",
          "Individual submission: Reconcile a stock count",
        ],
      },
      {
        title: "POS, Billing & Retail Technology",
        duration: "Week 06",
        topics: [
          "POS operations, barcode scanning, billing, payment methods, refunds, returns, transaction accuracy, digital inventory & basic retail reporting",
          "Practical task: Enter cash and card sales, void an incorrect line, and reconcile each tender separately",
          "Individual submission: Close a simulated till",
        ],
      },
      {
        title: "Store Performance & Team Supervision",
        duration: "Week 07",
        topics: [
          "Sales targets, daily sales reports, conversion, average transaction value (ATV), basket size, staff supervision, shift management & store KPIs",
          "Practical task: Calculate basket value and sales per labour hour; explain which hour needs extra cover",
          "Individual submission: Present a shift scorecard",
        ],
      },
      {
        title: "Retail Compliance, Safety & Final Store Simulation",
        duration: "Week 08",
        topics: [
          "Customer & employee safety, food hygiene awareness, loss prevention, emergency response, operational compliance & integrated store simulation",
          "Practical task: Combine incident log, cash report & stock count so another team can reopen the shift from the record",
          "Individual submission: Lead the closing handover (final assessment)",
        ],
      },
    ],
    enrollmentUrl: "",
    isFeatured: true,
    isPublished: true,
    careerFramework,
  };

  const parsedCourse = courseSchema.safeParse(coursePayload);
  if (!parsedCourse.success) {
    throw new Error(
      `Course validation failed: ${parsedCourse.error.issues
        .map((i) => `${i.path.join(".")}: ${i.message}`)
        .join(" | ")}`
    );
  }

  const fwValidation = validateCareerFrameworkForPublish(careerFramework);
  if (!fwValidation.valid) {
    throw new Error(
      `Career Framework validation failed: ${fwValidation.errors.join(" | ")}`
    );
  }

  const fwPayload = buildCareerFrameworkDbPayload(careerFramework);
  const data = parsedCourse.data;

  const savedCourse = await prisma.course.upsert({
    where: { slug: data.slug },
    create: {
      title: data.title,
      slug: data.slug,
      shortDescription: data.shortDescription,
      description: data.description,
      thumbnail: data.thumbnail,
      categoryId: data.categoryId,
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
      categoryId: data.categoryId,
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
      isPublished: true,
      isFeatured: true,
      category: { select: { name: true, slug: true } },
      careerFramework: {
        select: { completedSectionsCount: true, needsReviewCount: true },
      },
    },
  });

  console.log("Course saved successfully:");
  console.log(JSON.stringify(savedCourse, null, 2));
}

main()
  .catch((err) => {
    console.error("Failed to add Retail Operations course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
