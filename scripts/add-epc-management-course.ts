/**
 * Inserts (or updates if slug exists) the course:
 *   "Energy Project Development, EPC & Commercial Management"
 * under the "Renewable Energy & Solar" category with its complete 12-day
 * curriculum from the brochure and all 6 validated Career Value & Industry
 * Opportunities sections + SEO metadata.
 *
 * Usage: npx tsx scripts/add-epc-management-course.ts
 */
import { PrismaClient } from "@prisma/client";
import { validateCareerFrameworkForPublish } from "../src/lib/career-framework";
import { buildCareerFrameworkDbPayload } from "../src/lib/career-framework-db";
import { courseSchema } from "../src/lib/validations/course";
import type { CourseCareerFrameworkData } from "../src/types";

const prisma = new PrismaClient();
const NOW = new Date().toISOString();

const CATEGORY_NAME = "Renewable Energy & Solar";
const CATEGORY_SLUG = "renewable-energy-solar";
const COURSE_SLUG = "energy-project-development-epc-commercial-management";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/d30465c0-e36e-471e-8144-84ddde6b6c41.webp";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Power, solar, and infrastructure EPC contractors depend on project professionals who can align feasibility, design coordination, procurement, WBS scheduling, BOQ budgeting, EPC contracts, HSE, and commercial closeout.",
    content:
      "Large and mid-sized energy projects succeed or slip on the strength of their planning, procurement, contract administration, and commercial control. Graduates of this 12-day program prepare for foundational coordination and commercial-track roles across EPC companies, solar/renewable developers, power-sector contractors, infrastructure firms, and procurement/finance teams in Bangladesh.\n\nWith field experience, learners can progress toward Project Planning Engineer, Procurement/Contracts Coordinator, Cost Control & BOQ Executive, Commercial Manager Assistant, or independent energy-project development and contracting. Standardized EPC workflows—WBS, Gantt scheduling, vendor prequalification, variations/claims, HSE, and as-built closeout—also translate smoothly across regional and international infrastructure and energy sectors where employer criteria apply.",
    bullets: [
      "Energy Project Coordinator / Planning Engineer — EPC & Power-Sector Firms",
      "Procurement, Tendering & Vendor Evaluation Executive — Energy & Solar EPCs",
      "Contract Administration & Commercial Executive — Variations, Claims & Invoices",
      "Cost Estimation, Budgeting & BOQ Assistant — Infrastructure & Renewable Projects",
      "Site Supervision, QA/QC & HSE Coordination Officer",
      "Commissioning Documentation & Project Closeout Coordinator",
      "Energy Project Developer or EPC Entrepreneur (long-term pathway)",
    ],
    keywords: [
      "EPC project management jobs Bangladesh",
      "energy procurement contract roles",
      "solar EPC jobs Dhaka",
      "commercial management energy career",
    ],
    status: "completed",
    sources: [
      {
        label: "Energy Project EPC Brochure & Role Mapping (Internal)",
        date: "2026",
        note: "Qualitative mapping aligned to renewable, power, infrastructure, and EPC contracting teams; no salary or job demand statistics claimed.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  skillsOutcomes: {
    title: "What Skills and Expertise Will You Gain?",
    summary:
      "Build practical end-to-end EPC and commercial management capability—covering feasibility, design coordination, tendering/vendor prequalification, WBS & Gantt scheduling, BOQ/cash-flow control, EPC contracts, variations/claims, risk/HSE, and closeout.",
    content:
      "Through structured exercises built around project schedules, BOQs, cost estimates, and realistic commercial documents, participants learn how renewable energy and power-sector projects move from early opportunity screening to acceptance and warranty closeout.\n\nBy completing the Day 12 integrated project execution and commercial plan exercise (schedule, BOQ, cost, and project report), learners demonstrate applied readiness across both engineering coordination and commercial administration.",
    bullets: [
      "Map energy-sector stakeholders, project lifecycles, screening criteria, and technical/commercial/financial/regulatory feasibility inputs",
      "Coordinate conceptual designs, technical specifications, drawings, and document reviews across engineering teams",
      "Execute EPC procurement planning, tendering, bid evaluation, vendor prequalification, scope of supply, and purchase orders",
      "Build Work Breakdown Structures (WBS), milestones, Gantt charts, resource plans, and progress-tracking reports",
      "Prepare Bills of Quantities (BOQ), cost estimates, budgets, cash-flow summaries, and basic cost-control logs",
      "Interpret EPC contract structures, payment terms, variations, claims, commercial risks, invoices, and reporting workflows",
      "Coordinate risk mitigation, QA inspection, HSE fundamentals, testing/commissioning acceptance, as-built handovers, warranties, and closeout",
    ],
    keywords: [
      "EPC workflow and tendering",
      "WBS Gantt chart scheduling",
      "BOQ cost control cash flow",
      "EPC contracts variations claims",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  daffodilEcosystem: {
    title: "Learn Beyond the Classroom with the Daffodil Ecosystem",
    summary:
      "Jointly organized by Greenery Institute of Science and Technology (GIST), Skill.jobs, and Daffodil International University (DIU) within Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms.",
    content:
      "Delivering complex energy and infrastructure projects calls for seamless collaboration between technical engineers, procurement leads, contract specialists, and commercial planners. This program is jointly organized by Greenery Institute of Science and Technology (GIST), Skill.jobs, and Daffodil International University (DIU)—supported by Daffodil Group's broader applied education ecosystem of 28 Institutes and 50+ Practical Platforms.\n\nParticipants work through project schedules, BOQs, estimates, and execution plans alongside peers from Electrical, EEE, Mechanical, Civil, Industrial, Renewable Energy, procurement, finance, and contracting backgrounds. Specific campus, lab, or platform participation depends on batch schedule, program format, and eligibility rather than automatic access to every institute or platform.",
    bullets: [
      "Jointly organized by Greenery Institute of Science and Technology (GIST), Skill.jobs, and Daffodil International University (DIU)",
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Document-driven exercises using project schedules, BOQs, cost estimates, and execution plans",
      "Multidisciplinary networking across engineering, procurement, contracts, finance, and site teams",
      "Applied exposure connecting technical scope with commercial risk, QA, HSE, and handover closeout",
    ],
    keywords: [
      "Daffodil Group EPC ecosystem",
      "28 Institutes",
      "50+ Practical Platforms",
      "GIST Skill.jobs DIU EPC",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  placementService: {
    title: "Your Career Journey with Skill Jobs",
    summary:
      "Skill.jobs supports participants during and after course completion with career guidance, job-readiness resources, CV refinement, interview preparation, and opportunity discovery across EPC and power-sector employers.",
    content:
      "Consistent with the program's Career Support and Learning Support benefits, learners receive structured career guidance alongside ongoing support during and after the program. Skill.jobs helps participants frame their Day 12 integrated execution and commercial plan—schedule, BOQ, cost estimate, and contract awareness—into strong resumes and interview stories.\n\nSupport covers job opportunity discovery, CV/resume polishing, interview preparation on procurement/BOQ/WBS/EPC-contract scenarios, and application guidance. Employment outcomes depend on individual assessment, prior background, and employer hiring criteria—no placement is guaranteed automatically.",
    bullets: [
      "Career guidance and job-readiness support during and after the program",
      "Job opportunity discovery across EPC contractors, power/solar developers, procurement, and infrastructure firms",
      "CV and resume structuring spotlighting feasibility, WBS/Gantt, BOQ, tendering, EPC contracts, and HSE",
      "Interview preparation covering vendor comparison, variations/claims, cash flow, risk mitigation, and closeout",
      "Guidance for technical engineers transitioning into project planning, commercial, or contracts tracks",
      "Ongoing learning support and employer connection initiatives as scheduled by Skill.jobs",
    ],
    keywords: [
      "Skill Jobs EPC career support",
      "project engineer CV help",
      "procurement interview prep Bangladesh",
      "commercial management guidance",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  globalMarketSkillGap: {
    title: "Bridging Bangladesh's Skills Gap with Global Opportunities",
    summary:
      "As renewable and power infrastructure projects grow in scale and complexity, disciplined EPC coordination, contract clarity, cost control, and HSE closeout differentiate reliable contractors worldwide.",
    content:
      "Delayed schedules, unclear scopes of supply, cost overruns, and incomplete closeout documentation erode project value even when equipment quality is high. Structured EPC and commercial administration align engineering reality with financial and legal accountability across domestic and international builds.",
    bullets: [
      "Multi-dimensional feasibility (technical, commercial, financial, regulatory) filters weak projects early",
      "Vendor prequalification, clear scopes of supply, and bid comparison safeguard procurement integrity",
      "WBS milestones, cash-flow budgeting, and variation logs keep schedule and budget deviations visible",
      "Formal QA, HSE, commissioning acceptance, and as-built closeouts reduce post-handover disputes",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global power, renewable energy, industrial, and infrastructure EPC firms recruit project coordinators, planning engineers, procurement specialists, and contract administrators fluent in WBS scheduling, BOQ estimation, risk/HSE registers, and commercial claim documentation.",
        bullets: [
          "EPC project planning, procurement, contracts, and cost-control roles across international markets",
          "Standardized project documents (WBS, Gantt, BOQ, POs, variations, as-builts) recognized worldwide",
          "Strong cross-over between solar/renewable, utility power, civil/MEP, and industrial capital projects",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "Many energy and infrastructure contractors in Bangladesh manage projects with siloed technical and finance teams—leaving engineers unfamiliar with EPC contracts, cash flow, and variation claims, and leaving commercial staff disconnected from drawings, specs, and commissioning closeout.",
        bullets: [
          "Shortage of professionals fluent across both engineering coordination and commercial/contract controls",
          "Inconsistent bid evaluation, vendor prequalification, cash-flow tracking, and variation documentation",
          "Limited formal training in structured project closeout, warranty handover, and HSE reporting",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Jointly organized by GIST, Skill.jobs, and DIU, this 12-day program bridges that technical-commercial divide—walking learners through opportunity screening, feasibility, design coordination, procurement, WBS scheduling, BOQ budgeting, EPC contracts, risk/HSE, and closeout in one integrated curriculum.",
        bullets: [
          "Document-focused practice covering schedules, BOQs, cost estimates, and project execution plans",
          "Relevant equally to engineering graduates, site supervisors, procurement, finance, and contracts staff",
          "Concludes with an integrated execution & commercial plan assessment for a joint certificate",
        ],
      },
    ],
    sources: [
      {
        label: "Qualitative EPC & Infrastructure Observation & Brochure (Sample)",
        date: "2026",
        note: "Contains qualitative observations only. Add verified national energy/infrastructure or PMI/FIDIC publications when citing quantitative statistics.",
      },
    ],
    keywords: [
      "EPC skill gap Bangladesh",
      "global energy project management",
      "commercial contract administration",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Combine EPC and commercial management expertise with hands-on renewable, solar sales, or industrial energy courses—or progress into Project Management, MBA, Supply Chain, or Engineering Management studies.",
    content:
      "Earning the joint GIST, Skill.jobs, and DIU certificate on successful assessment creates a versatile project-delivery profile bridging engineering and business. Learners can pair it with Skill Jobs' 'Solar & Renewable Energy Sales Engineering' (customer acquisition, ROI/LCOE proposals & financing), 'Renewable Energy & Energy Storage Engineering' (technical system integration), or 'Industrial Energy Efficiency & EMS Technology' (plant-side optimization).\n\nFor broader academic and credential growth, practical EPC exposure complements Engineering Management, Supply Chain, Civil/Electrical/Mechanical/Renewable Energy degrees, or MBA pathways—as well as recognized project-management (e.g., scheduling tools, PMI/CAPM/PMP preparation) or contract-administration credentials. Admissions and exam eligibility always depend on the awarding body.",
    bullets: [
      "Step 1: Complete the Day 12 integrated schedule, BOQ, cost & project report exercise for the joint GIST, Skill.jobs & DIU certificate",
      "Step 2: Strengthen pre-sales & financial modeling via 'Solar & Renewable Energy Sales Engineering'",
      "Step 3: Deepen clean-energy technical breadth with 'Renewable Energy & Energy Storage Engineering'",
      "Step 4: Add plant-side optimization insight via 'Industrial Energy Efficiency & EMS Technology'",
      "Academic Route: Complement with Engineering Management, Supply Chain, MBA, or B.Sc./M.Sc. engineering studies (criteria apply)",
      "Certification Route: Prepare for scheduling tools (MS Project/Primavera), PMI, or FIDIC/contract-management learning tracks",
    ],
    keywords: [
      "EPC project management higher studies",
      "energy MBA and PMP pathway",
      "contracts and commercial progression",
    ],
    status: "completed",
    sources: [
      {
        label: "Skill Jobs Energy & EPC Learning Pathway (Internal)",
        date: "2026",
        note: "Advisory roadmap only; completing a short course does not automatically guarantee university admission or third-party certification eligibility.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  seo: {
    primaryKeyword: "Energy Project Development and EPC Course in Bangladesh",
    secondaryKeywords: [
      "EPC & Commercial Management Training Dhaka",
      "Energy Project Planning BOQ & Scheduling Course",
      "EPC Contracts Procurement & Tendering Training",
      "Power & Renewable Project Management Course",
    ],
    relatedKeywords: [
      "WBS and Gantt Chart Scheduling",
      "Vendor Prequalification and Bid Evaluation",
      "BOQ Budgeting and Cash Flow Control",
      "EPC Variations Claims and Invoices",
      "HSE Quality and Risk Management",
      "As-Built Handover and Project Closeout",
    ],
    longTailKeywords: [
      "12 days energy project development EPC and commercial management course Bangladesh",
      "practical EPC contract procurement BOQ and scheduling training Dhaka",
      "energy EPC project management certificate by GIST Skill Jobs and DIU",
      "project cost control and contract administration course for engineers",
    ],
    hashtags: [
      "#SkillJobs",
      "#EnergyEPC",
      "#ProjectDevelopment",
      "#CommercialManagement",
      "#EPCContracts",
      "#ProjectScheduling",
      "#RenewableEnergyBD",
      "#GIST",
      "#DIU",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Energy Project Development, EPC & Commercial | Skill Jobs",
    seoMetaDescription:
      "Master energy project lifecycle, feasibility, EPC procurement, vendor evaluation, WBS/Gantt scheduling, BOQ costing, EPC contracts, HSE & closeout with GIST, Skill.jobs & DIU.",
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
        "Practical training in solar PV systems, clean power design, commissioning, and renewable energy maintenance.",
      icon: "Lightbulb",
      image: POSTER_URL,
    },
    update: {},
    select: { id: true, name: true, slug: true },
  });

  const coursePayload = {
    title: "Energy Project Development, EPC & Commercial Management",
    slug: COURSE_SLUG,
    shortDescription:
      "12-day practical training covering energy project lifecycle, feasibility, design coordination, EPC procurement, WBS scheduling, BOQ costing, contracts, HSE & closeout.",
    description:
      "Organized By: Greenery Institute of Science and Technology (GIST), Skill.jobs and Daffodil International University (DIU)\nClass Mode: Theory & Practical / Workshop Hands-on | Duration: 12 Days\n\nEnergy projects require coordinated planning, engineering, procurement, construction and commercial management to achieve safe, timely and cost-effective delivery. This program introduces participants to the project lifecycle and the practical processes used in renewable energy and power-sector projects, from early opportunity assessment to handover.\n\nThe training covers project identification, feasibility, technical concept development, basic design coordination, procurement, vendor evaluation, EPC contracts, project scheduling, cost estimation, budgeting, risk management, quality, health and safety, commissioning, documentation and commercial reporting. Practical exercises help participants understand project workflows and key project documents.\n\nCourse Benefits:\n• Certificate: Joint GIST, Skill.jobs and DIU certificate on successful completion, subject to program assessment.\n• Practical Learning: Exercises using project schedules, BOQ, cost estimates and project documents.\n• Career Support: Career guidance and job-readiness support for participants.\n• Project Exposure: Practice in preparing a basic energy project development and execution plan.\n• Learning Support: Guidance and support during and after course completion.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Energy Project Development / EPC Engineer / Senior Instructor & Commercial, Contracts / Project Management Specialist",
    instructorBio:
      "Delivered by experienced trainers covering energy project development, EPC procurement, scheduling, cost estimation, contracts, commercial risk, QA/HSE, and project closeout.",
    instructorPhoto: "",
    duration: "12 Days",
    level: "Beginner",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Understanding of energy project development stages and EPC workflows",
      "Knowledge of feasibility, engineering coordination and procurement processes",
      "Foundational skills in project scheduling, cost estimation and BOQ preparation",
      "Awareness of EPC contracts, commercial administration, risk, quality and HSE",
      "Ability to prepare a basic project execution and commercial report",
    ],
    requirements: [
      "Interest in energy/power project development, EPC workflows, procurement, cost control, or contract administration",
      "Background in Electrical, EEE, Mechanical, Civil, Industrial, Renewable Energy, procurement, finance, or contracting is helpful",
    ],
    targetAudience: [
      "Diploma and engineering students (Electrical, EEE, Mechanical, Civil, Industrial and Renewable Energy)",
      "Professionals working in energy, power, solar and infrastructure projects",
      "Project engineers, site supervisors, coordinators and technical officers",
      "Procurement, supply chain, contracts, finance and commercial executives",
      "Entrepreneurs and business professionals interested in energy project development",
      "Job seekers aiming for careers in EPC companies and project management",
      "Professionals seeking foundational knowledge of project cost, schedule and contract administration",
    ],
    curriculum: [
      {
        title: "Energy Project Lifecycle & Industry Overview",
        duration: "Day 1",
        topics: [
          "Energy-sector project types and stakeholders",
          "Project lifecycle: concept, development, execution and handover",
        ],
      },
      {
        title: "Project Identification & Opportunity Assessment",
        duration: "Day 2",
        topics: [
          "Project needs, objectives, scope and stakeholder mapping",
          "Initial screening, site context and opportunity assessment",
        ],
      },
      {
        title: "Feasibility & Project Development",
        duration: "Day 3",
        topics: [
          "Technical, commercial, financial and regulatory feasibility overview",
          "Basic project assumptions, constraints and development milestones",
        ],
      },
      {
        title: "Engineering Basics & Design Coordination",
        duration: "Day 4",
        topics: [
          "Conceptual design, technical specifications and design inputs",
          "Engineering coordination, drawings and document review",
        ],
      },
      {
        title: "EPC Model & Procurement Strategy",
        duration: "Day 5",
        topics: [
          "Engineering, Procurement and Construction (EPC) workflow",
          "Procurement planning, tendering and bid evaluation basics",
        ],
      },
      {
        title: "Vendor, Supplier & Contract Management",
        duration: "Day 6",
        topics: [
          "Vendor prequalification, comparison and selection criteria",
          "Scope of supply, contract terms and purchase order basics",
        ],
      },
      {
        title: "Project Planning, Scheduling & Resources",
        duration: "Day 7",
        topics: [
          "Work Breakdown Structure (WBS), milestones and Gantt charts",
          "Resource planning, progress tracking and coordination",
        ],
      },
      {
        title: "Cost Estimation, Budgeting & BOQ",
        duration: "Day 8",
        topics: [
          "Cost components, Bill of Quantities (BOQ) and estimates",
          "Budget preparation, cash flow and cost control basics",
        ],
      },
      {
        title: "Commercial Management & EPC Contracts",
        duration: "Day 9",
        topics: [
          "Contract structure, payment terms, variations and claims overview",
          "Commercial risks, invoices, documentation and reporting",
        ],
      },
      {
        title: "Risk, Quality, HSE & Site Management",
        duration: "Day 10",
        topics: [
          "Risk identification, mitigation and issue management",
          "Quality assurance, inspection and Health, Safety & Environment (HSE)",
        ],
      },
      {
        title: "Commissioning, Handover & Project Closeout",
        duration: "Day 11",
        topics: [
          "Testing, commissioning coordination and acceptance basics",
          "As-built documents, handover, warranties and closeout",
        ],
      },
      {
        title: "Integrated Project Exercise & Assessment",
        duration: "Day 12",
        topics: [
          "Prepare a basic energy project execution and commercial plan",
          "Final assessment: schedule, BOQ, cost and project report exercise",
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
    console.error("Failed to add Energy Project EPC course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
