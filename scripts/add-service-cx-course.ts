/**
 * Inserts/updates:
 *   "Service Management & Customer Experience (CX)"
 * under the "Retail Management & Supply Chain" category with its exact
 * 6-week (48 guided hours) curriculum from the Programme 06 proposal PDF
 * and all 6 validated Career Value & Industry Opportunities sections + SEO
 * metadata.
 *
 * Keeps internal financial break-even assumptions (illustrative test fee
 * BDT 10,700) and unreleased instructor answer keys strictly out of
 * public-facing copy. Preserves all planning-draft and non-endorsement
 * disclaimers for partner names and employer examples.
 *
 * Usage: npx tsx scripts/add-service-cx-course.ts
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
const COURSE_SLUG = "service-management-customer-experience-cx";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/22018dac-caa4-4f5a-a830-e24d70b1448d.jpg";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Grocery chains, e-commerce fulfilment teams, and customer contact centres in Bangladesh need customer care associates, service desk officers, and CX coordinators who can resolve routine complaints within authority and hand over complex cases without forcing customers to repeat themselves.",
    content:
      "An online order may be collected in store and disputed by phone. When frontline teams fail to record ownership, consent, and the next promised action, customers must repeat their story and cases stall. Staff trained in structured CRM logging, authorised remedies, FCR auditing, and clean cross-channel handovers stand out across modern retail and service environments.\n\nEmployer research examples cited in the proposal include Shwapno, Chaldal, and Shohokari—listed strictly as outreach and research examples; no vacancy, placement arrangement, or endorsement is implied. Role titles, refund limits, and reporting duties vary across firms, so learners should verify actual job specifications before applying.",
    bullets: [
      "Customer Care Associate — Omni-channel ticket logging, Bangla/English frontline dialogue & promised follow-ups",
      "Service Desk Officer — Routine complaint resolution, replacement authority checks & receipt verification",
      "CX Coordinator — Customer journey mapping, friction tracking & cross-channel handover quality",
      "Contact Centre / CRM Support Agent — Separate status tracking across request, approval, payment & confirmation",
      "Retail Shift Lead / Duty Supervisor (progression pathway) — Escalation ownership, refund authorisation & FCR audits",
      "Service Quality & Feedback Analyst — Closed-ticket audits, reopened-case review & promise-reliability tracking",
    ],
    keywords: [
      "customer experience CX jobs Bangladesh",
      "customer care associate retail Dhaka",
      "service desk officer e-commerce",
      "complaint handling CRM training",
    ],
    status: "completed",
    sources: [
      {
        label: "Shohokari — Customer Service Role Task Analysis (Proposal Reference)",
        date: "2026",
        note: "Single advertised role reference documenting CRM tracking of calls, messages, and promised follow-ups; does not measure national vacancies or hiring growth.",
      },
      {
        label: "Retail Management & Supply Chain Academy Programme 06 Proposal (Internal)",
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
      "Build 48 guided hours of observable customer-experience and service-management skills—from journey mapping and Bangla service exchanges to complete CRM ticketing, authorised remedy selection, closed-ticket auditing, and cross-channel supervisor handovers.",
    content:
      "Across 6 weeks (each week combining 2 hours of instruction, 4 hours of supervised application, and 2 hours of feedback and assessment), every participant submits individual traceable work using an anonymised ticket queue, response deadlines, and a sample refund authority matrix.\n\nLearners progress through Guided, Independent, and Transfer competency levels—ensuring that a second agent can continue a disputed case directly from the written record without asking the customer to repeat the facts, and explaining how changed conditions affect first-contact resolution.",
    bullets: [
      "Map customer journeys across discovery, purchase, collection, and returns—marking at least three verifiable friction points",
      "Deliver clear, accessible Bangla frontline service exchanges using active listening and structured clarification",
      "Open complete service tickets capturing minimum required information, customer consent, named ownership, and deadlines",
      "Select authorised remedies against refund limits, replacement rules, and escalation matrices without promising unapproved payments",
      "Track separate ticket statuses for request, approval, payment, and customer confirmation—never closing prematurely",
      "Audit closed tickets for resolution time, reopened cases, customer feedback, first-contact resolution (FCR), and promise reliability",
      "Resolve and document cross-channel cases spanning counter, phone, and supervisor handovers with full continuity",
    ],
    keywords: [
      "customer journey mapping training",
      "CRM ticket ownership handover",
      "first-contact resolution FCR audit",
      "retail complaint recovery SOP",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  daffodilEcosystem: {
    title: "Learn Beyond the Classroom with the Daffodil Ecosystem",
    summary:
      "Proposed as a Skill Jobs × IIC (Daffodil International University) customer-experience academy programme within Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms.",
    content:
      "Real service continuity cannot be built through slides alone. Operating within Daffodil Group's broader educational and practical ecosystem (28 Institutes and 50+ Practical Platforms), this proposal uses mock counters, headsets, ticket templates, order histories, and a sample refund authority matrix inside eight rotating teams of three.\n\nGovernance note: this programme is a planning draft outlining proposed collaboration involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. cited as proposed industry-review context). Final partner roles, fees, credentials, facilities, site visits, and workplace access require written approval before enrolment—no automatic access to all institutes or platforms is implied.",
    bullets: [
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Eight-team simulation model (24 pilot participants; 3 per team) rotating Customer, Service Agent, and Duty Supervisor roles",
      "Synthetic practice packs: mock counter, headsets, anonymised ticket queue, order histories & sample authority matrix (no live customer data)",
      "Peer-reviewed digital evidence portfolio workflow (ePortfolio design reference; restricted campus folder supported)",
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
      "Prepare for retail CX, service-desk, and contact-centre interviews through Skill Jobs' ticket quality review, CV honesty verification, FCR & escalation interview prompts, and 30/60/90-day alumni check-ins.",
    content:
      "Before completion, learners join a ticket quality review—bringing their redacted final case-handover note alongside one real vacancy or internal role description. A career adviser helps verify that CVs accurately distinguish supervised simulations from paid customer-service experience.\n\nAfter completion, graduates are invited to monthly case discussions with optional 30-day revised work samples, 60-day peer reviews, and 90-day verified outcome check-ins. Employer introductions remain subject to participant consent and available openings; no job or promotion is guaranteed.",
    bullets: [
      "Pre-completion ticket quality review matched against real customer-care or CX role descriptions",
      "CV review ensuring supervised simulations are clearly separated from paid workplace experience",
      "Structured interview prep on cross-channel continuity, spotting premature ticket closure, FCR accuracy, and escalation ownership",
      "Redacted work-sample guidance demonstrating FCR, promise reliability, and documented next actions",
      "30/60/90-day alumni engagement with monthly case discussions and optional peer reviews",
      "Employer introductions subject to consent and available openings (no job or promotion guarantee)",
    ],
    keywords: [
      "Skill Jobs CX career support",
      "customer service interview prep",
      "ticket quality portfolio review",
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
      "Modern retailers, e-commerce teams, and contact centres worldwide share one frontline test: 'Can the next agent resolve the case without asking twice?' Clean ticket ownership and honest status tracking protect both customer trust and FCR metrics.",
    content:
      "Closing a ticket the moment a refund is requested—before approval, payment, and customer confirmation are complete—creates hidden rework and distorted KPIs. Building disciplined, traceable complaint-ownership habits prepares learners for omni-channel retail and remote/global customer-support environments.",
    bullets: [
      "Separate statuses for request, approval, payment, and customer confirmation stop premature ticket closures",
      "Recording named owners, deadlines, and promised updates eliminates repeat explanations across phone and store teams",
      "Auditing reopened cases alongside FCR and promise reliability reveals true service quality rather than surface volume",
      "Accessible, empathetic Bangla/English communication paired with clear authority boundaries prevents unauthorised promises",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global grocery chains, omni-channel retailers, e-commerce fulfilment networks, and customer contact centres rely on standardized CRM ticketing, SLA deadlines, authority matrices, journey mapping, FCR auditing, and promise-reliability tracking.",
        bullets: [
          "Customer care, service desk, CRM support, e-commerce resolution, and CX coordinator pathways",
          "Transferable operational metrics: first-contact resolution (FCR), reopened-case rate, resolution time, and promise reliability",
          "Strong applicability across both in-store/phone retail teams and digital omni-channel service desks",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "In Bangladesh's growing grocery, e-commerce, and contact-centre operations, a critical service risk is closing a ticket when a refund is merely requested—distorting FCR scores, triggering repeat contacts, and breaking continuity between phone and store staff.",
        bullets: [
          "Need to distinguish refund request, approval, disbursement, and final customer confirmation in CRM logs",
          "Gaps in handover records when an online/store order shifts between counter agents, phone agents, and supervisors",
          "Risk of frontline agents verbally promising remedies outside their delegated authority matrix",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Replacing passive lectures with live changed-condition simulations, this 6-week (48-hour) programme tests whether a second agent can pick up every learner's written case note and resolve it without making the customer repeat a single fact.",
        bullets: [
          "Individual traceable submissions across all 6 units—even inside 3-person rotating teams",
          "Explicit critical evidence check: pass requires ≥80% attendance, ≥60/100 overall, ≥20/40 on the applied case & handover continuity",
          "Connects journey mapping, Bangla dialogue, CRM logging, recovery authority, ticket auditing, and cross-channel handover",
        ],
      },
    ],
    sources: [
      {
        label: "Shohokari — Customer Service Role Description (Task Benchmark)",
        date: "2026",
        note: "Used solely as one advertised role task example; no national vacancy counts, hiring growth, or skill-shortage percentages claimed.",
      },
      {
        label: "ACI PLC / Shwapno Retail Context (Proposal Reference)",
        date: "2026",
        note: "Industry context reference only; does not imply confirmed partnership, hiring commitment, or endorsement.",
      },
    ],
    keywords: [
      "customer experience skill gap Bangladesh",
      "premature ticket closure FCR risk",
      "omni-channel retail complaint handover",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Advance from frontline service associate or agent to service quality supervision, and explore further study in services marketing, hospitality management, or customer-experience strategy.",
    content:
      "Advancement in service management and CX depends on workplace responsibility, documented quality consistency, experience, and employer requirements. Learners are encouraged to apply the programme's 90-day professional development plan—repeating core tasks with fresh inputs, requesting manager/mentor review by Day 60, and presenting a before-and-after comparison at Day 90.\n\nParticipants can also strengthen their retail operations foundation with Skill Jobs' 'Retail Operations & Store Management' or compare published entry criteria, recognition, cost, and assessment methods for formal Services Marketing, Hospitality Management, or Business programs. No academic credit, admission preference, professional licence, or automatic exemption is included.",
    bullets: [
      "Stage 1 (Supported Practice): Follow defined journey-mapping procedures and record who verified the friction points",
      "Stage 2 (Independent Work): Handle recovery decisions with minimal supervision, including documented exceptions",
      "Stage 3 (Supervisory Review): Compare first-contact resolution across two operating periods, assign actions & verify closure",
      "Stage 4 (Management Responsibility): Decide which service risk warrants resources and identify the cost of delaying it",
      "Related Academy Course: 'Retail Operations & Store Management' (plus SPO, Dealer/Distributor, Inventory & Supply Chain tracks)",
      "Further Study: Compare formal Services Marketing, Hospitality Management, or CX/Business programmes before applying",
    ],
    keywords: [
      "service quality supervisor progression",
      "services marketing further study",
      "hospitality customer experience career",
    ],
    status: "completed",
    sources: [
      {
        label: "Retail Academy Programme 06 — Career Progression Framework (Internal)",
        date: "2026",
        note: "Advisory progression guide; no academic credit, admission preference, professional licence, or automatic exemption is included.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  seo: {
    primaryKeyword:
      "Service Management and Customer Experience Course in Bangladesh",
    secondaryKeywords: [
      "Customer Experience CX Training Dhaka",
      "Customer Service & Complaint Handling Course",
      "Retail CRM Ticketing & FCR Training BD",
      "Contact Centre Service Quality Course",
    ],
    relatedKeywords: [
      "Customer Journey Mapping Practical Workshop",
      "First-Contact Resolution and Promise Reliability",
      "Cross-Channel Complaint Handover SOP",
      "Refund Authority Matrix and Escalation",
      "Bangla Frontline Service Communication",
      "Closed Ticket Audit and CX KPIs",
    ],
    longTailKeywords: [
      "1.5 months service management and customer experience course Bangladesh",
      "practical retail customer care and CRM ticketing training Dhaka",
      "how to prevent premature ticket closure and improve FCR",
      "journey mapping recovery decisions and handover course by Skill Jobs",
    ],
    hashtags: [
      "#SkillJobs",
      "#CustomerExperience",
      "#ServiceManagement",
      "#CXBangladesh",
      "#CustomerCare",
      "#CRM",
      "#RetailService",
      "#FirstContactResolution",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Service Management & CX Course in BD | Skill Jobs",
    seoMetaDescription:
      "1.5-month (48h) Service Management & CX course in Bangladesh: journey mapping, Bangla dialogue, CRM ticketing, recovery, FCR auditing & handovers.",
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
    title: "Service Management & Customer Experience (CX)",
    slug: COURSE_SLUG,
    shortDescription:
      "1.5-month (48 guided hours) practical program covering customer journey mapping, Bangla frontline dialogue, CRM case logging, authorised recovery, FCR auditing & cross-channel handovers.",
    description:
      "Retail Management & Supply Chain Academy — Programme 06\nDuration: 1.5 Months (48 Guided Hours | 6 Weeks × 8 Hours/Week) | Pilot Cohort: 24 Participants (8 Teams of 3)\n\nCan the next agent resolve the case without asking twice? An online order may be collected in store and disputed by phone. Customers repeat their story when teams fail to record ownership and the next promised action.\n\nProgramme Objective:\nResolve a routine complaint within authority and transfer a complex case with a complete record. The final assessment asks participants to explain their decision to a duty supervisor using a record another person can verify independently.\n\nDelivery Structure (48 Guided Hours):\n• Each week includes 2 hours of instruction, 4 hours of supervised application, and 2 hours of feedback and assessment (split into two 4-hour sessions per week).\n• Eight teams of three rotate Customer, Service Agent, and Duty Supervisor roles using mock counters, headsets, anonymised ticket queues, order histories, and a sample refund authority matrix.\n• All exercises use synthetic records and demonstration materials (no live customer information or production transactions).\n\nAssessment & Completion Overview:\n• Scoring (100 marks): Initial task — mark three points of friction (15), practical test — choose an authorised remedy (25), applied case — interpret baseline, calculate change, justify decision & record ownership (40), and individual defence — explain FCR & defend under challenge (20).\n• Pass & attendance rules: At least 80% attendance, 60/100 marks overall, at least 20/40 on the applied case, and passing the critical evidence check (a second agent can continue the case without asking the customer to repeat the facts).\n\nProgramme Note:\nPlanning draft status — proposed collaboration context involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. referenced in draft planning). Final partner roles, fees, credentials, facilities, and workplace access require written approval prior to cohort launch.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Lead CX & Service Management Instructor & Industry Reviewer (Proposed)",
    instructorBio:
      "Delivered by customer-experience and service-management instructors supported by lab facilitators, programme officers, and proposed customer-care team-leader reviews (subject to confirmation before launch).",
    instructorPhoto: "",
    duration: "1.5 Months (48 Hours)",
    level: "Beginner",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Map discovery, purchase, collection, and return journeys while identifying three verifiable points of friction",
      "Practise clear, accessible Bangla frontline service exchanges built on listening and structured clarification",
      "Open complete CRM service tickets with minimum required information, consent, named ownership, and deadlines",
      "Select authorised remedies against refund limits, replacement rules, and escalation matrices without unauthorised promises",
      "Track separate statuses for request, approval, payment, and customer confirmation to avoid premature ticket closure",
      "Audit closed tickets for resolution time, reopened cases, customer feedback, first-contact resolution (FCR), and promise reliability",
      "Resolve and hand over cross-channel cases spanning counter, phone, and duty supervisor without customers repeating facts",
    ],
    requirements: [
      "Interest in retail customer care, e-commerce service desks, contact centres, or frontline team supervision",
      "No prior management title required; entry diagnostic adapts guidance for newcomers and experienced staff",
    ],
    targetAudience: [
      "Service associates and retail cashiers handling daily customer interactions",
      "Contact centre and e-commerce customer support staff",
      "Shift leads supervising complaints, escalations, and ticket handovers",
    ],
    curriculum: [
      {
        title: "Journey Mapping",
        duration: "Week 01",
        topics: [
          "Discovery, purchase, collection and returns across customer touchpoints",
          "Practical output: Mark three points of friction using a sample record",
          "Individual evidence: Annotate one source record and keep initial attempt for review",
        ],
      },
      {
        title: "Frontline Dialogue",
        duration: "Week 02",
        topics: [
          "Listening, clarification and accessible language for frontline service",
          "Practical output: Practise a Bangla service exchange",
          "Feedback focus: Verify accuracy of facts captured before proposing next steps",
        ],
      },
      {
        title: "Case Logging",
        duration: "Week 03",
        topics: [
          "Minimum information, consent and ownership in CRM ticketing",
          "Practical output: Open a complete service ticket with named owner and deadline",
          "Continuity standard: Separate request, approval, payment and confirmation statuses",
        ],
      },
      {
        title: "Recovery Decisions",
        duration: "Week 04",
        topics: [
          "Refund limits, replacements and escalation using an authority matrix",
          "Practical output: Choose an authorised remedy without promising unapproved payments",
          "Midpoint review: Compare team decisions and align inconsistent definitions",
        ],
      },
      {
        title: "Service Measurement",
        duration: "Week 05",
        topics: [
          "Resolution time, reopened cases, customer feedback, FCR and promise reliability",
          "Practical output: Audit five closed tickets and flag premature closures",
          "Evidence check: Trace findings back to underlying ticket records",
        ],
      },
      {
        title: "Cross-Channel Recovery",
        duration: "Week 06",
        topics: [
          "Counter, phone and supervisor handover continuity across channels",
          "Practical output: Resolve and document a case under changed conditions",
          "Final assessment: Individual defence showing a second agent can continue without asking twice",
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
    console.error("Failed to add Service Management & CX course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
