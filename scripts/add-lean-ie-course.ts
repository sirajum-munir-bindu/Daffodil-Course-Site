/**
 * Creates the "Industrial Engineering & Operations" category (if missing)
 * and inserts/updates:
 *   "Industrial Engineering, Lean Manufacturing & Productivity"
 * with its complete 12-day curriculum from the brochure and all 6 validated
 * Career Value & Industry Opportunities sections + SEO metadata.
 *
 * Usage: npx tsx scripts/add-lean-ie-course.ts
 */
import { PrismaClient } from "@prisma/client";
import { validateCareerFrameworkForPublish } from "../src/lib/career-framework";
import { buildCareerFrameworkDbPayload } from "../src/lib/career-framework-db";
import { courseSchema } from "../src/lib/validations/course";
import type { CourseCareerFrameworkData } from "../src/types";

const prisma = new PrismaClient();
const NOW = new Date().toISOString();

const CATEGORY_NAME = "Industrial Engineering & Operations";
const CATEGORY_SLUG = "industrial-engineering-operations";
const COURSE_SLUG = "industrial-engineering-lean-manufacturing-productivity";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/1b27ba8c-49bc-4f08-b069-fb084cd9f579.webp";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Manufacturing plants, RMG/textile lines, plastics/packaging factories, and service operations rely on industrial engineering and lean specialists who cut waste, balance production lines, lift OEE, and drive continuous improvement.",
    content:
      "Studying workflows objectively, setting standard times, eliminating the eight wastes, balancing lines, and tracking Overall Equipment Effectiveness (OEE) are foundational capabilities across both manufacturing and service operations. As highlighted in the program brochure, graduates prepare for entry-level industrial engineering, production, lean manufacturing, process improvement, supervision, and productivity-analysis roles across Bangladesh.\n\nWith applied workplace experience, learners can progress from IE or Productivity Assistant into Industrial Engineer, Production Planning Lead, Lean/Kaizen Coordinator, Operations Manager, or independent efficiency consulting. Standardized lean methods—5S, VSM, PDCA, standard work, takt time, and OEE—are also universally practiced across international manufacturing and operations teams.",
    bullets: [
      "Industrial Engineering Assistant — Manufacturing, RMG & Assembly Plants",
      "Production Officer — Capacity, Line Balancing & WIP Coordination",
      "Lean Manufacturing Assistant — 5S, Visual Management & Kaizen Teams",
      "Process Improvement Assistant — Value Stream Mapping & Bottleneck Analysis",
      "Operations Supervisor — Standard Work, Safety & Continuous Improvement",
      "Productivity Analyst (Entry Level) — Cycle Time, Downtime & OEE Reporting",
      "Workplace Efficiency / Operations Entrepreneur or Consultant (long-term pathway)",
    ],
    keywords: [
      "industrial engineering jobs Bangladesh",
      "lean manufacturing jobs Dhaka",
      "production officer IE career",
      "OEE productivity analyst roles",
    ],
    status: "completed",
    sources: [
      {
        label: "IE, Lean Manufacturing & Productivity Brochure (Potential Career Areas)",
        date: "2026",
        note: "Direct qualitative role mapping from the program brochure; no salary or job demand statistics claimed.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  skillsOutcomes: {
    title: "What Skills and Expertise Will You Gain?",
    summary:
      "Build practical IE and lean competence spanning work study & method engineering, time study & standard time, the 8 wastes, 5S & visual controls, Value Stream Mapping, Kaizen/PDCA, line balancing, root-cause quality tools, and OEE productivity tracking.",
    content:
      "This 12-day foundational program introduces core industrial engineering and lean manufacturing methods through guided discussions, demonstrations, process-analysis activities, and practical exercises adapted to cohort experience and available facilities.\n\nBy completing the Day 12 process-observation case study, lean-improvement proposal, presentation, and final assessment, learners demonstrate measurable capability to observe workflows, pinpoint losses, calculate standard time/cycle time/OEE basics, and communicate practical improvement ideas.",
    bullets: [
      "Apply industrial engineering systems thinking, process charts, operation analysis, method study, and workplace layout fundamentals",
      "Conduct time-study steps, performance rating, allowances, standard time estimation, and work sampling basics",
      "Identify customer value, value streams, and the eight wastes (TIMWOODS) using lean manufacturing fundamentals",
      "Implement 5S (sort, set in order, shine, standardize, sustain), visual controls, Kaizen/PDCA cycles, and standard work",
      "Map current- and future-state Value Stream Maps (VSM), pinpoint bottlenecks, and grasp takt time overview",
      "Analyze production capacity, line balancing, cycle time, work-in-process (WIP), Pareto/fishbone root-cause tools, and basic process control",
      "Track productivity indicators, efficiency, downtime, OEE, material flow, inventory basics, workplace safety, and operations coordination",
    ],
    keywords: [
      "work study and time study",
      "5S value stream mapping Kaizen",
      "line balancing takt time OEE",
      "eight wastes lean manufacturing",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  daffodilEcosystem: {
    title: "Learn Beyond the Classroom with the Daffodil Ecosystem",
    summary:
      "Jointly organized by Greenery Institute of Science & Technology (GIST), Skill.jobs, and Daffodil International University (DIU) within Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms.",
    content:
      "Industrial engineering connects people, machines, materials, quality, and safety into cohesive, productive systems. This program is jointly organized by Greenery Institute of Science & Technology (GIST), Skill.jobs, and Daffodil International University (DIU)—supported by Daffodil Group's broader applied education ecosystem of 28 Institutes and 50+ Practical Platforms.\n\nLearners benefit from structured discussions, process-analysis activities, and a practical final case study alongside peers from engineering, production, operations, QC, maintenance, and entrepreneurial backgrounds. As noted in the brochure, practical activities may be adapted to batch experience and available facilities rather than implying automatic access to every institute or platform.",
    bullets: [
      "Jointly organized by Greenery Institute of Science & Technology (GIST), Skill.jobs, and Daffodil International University (DIU)",
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Guided discussions, demonstrations, process-analysis exercises, and Day 12 case-study presentation",
      "Cross-role peer learning linking IE graduates, production supervisors, QC personnel, and maintenance teams",
      "Emphasis on standard work, workplace safety, operational discipline, and continuous improvement culture",
    ],
    keywords: [
      "Daffodil Group ecosystem",
      "28 Institutes",
      "50+ Practical Platforms",
      "GIST Skill.jobs DIU lean IE",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  placementService: {
    title: "Your Career Journey with Skill Jobs",
    summary:
      "Skill.jobs complements foundational IE and lean training with career guidance, CV/resume support, interview preparation, and opportunity discovery across production, operations, and continuous-improvement roles.",
    content:
      "Employers hiring Industrial Engineering Assistants, Production Officers, or Lean/Productivity Analysts look for candidates who can turn observations into clear charts, cycle-time tables, and practical waste-reduction ideas. Skill.jobs helps learners frame their Day 12 process-observation case study and improvement proposal cleanly on resumes and during interviews.\n\nSupport covers job opportunity discovery, CV structuring, interview prep on 5S, VSM, eight wastes, time study, line balancing, and OEE basics, plus ongoing career resources. Employment outcomes depend on individual performance, prior background, and employer hiring requirements—no placement is guaranteed automatically.",
    bullets: [
      "Job opportunity discovery across manufacturing, RMG, plastics, packaging, and service-operations employers",
      "CV and resume structuring highlighting work/time study, 5S, VSM, Kaizen, line balancing, Pareto/fishbone, and OEE",
      "Interview preparation covering standard time, bottleneck removal, WIP flow, PDCA, and eight-waste examples",
      "Career guidance for fresh engineering graduates and supervisors transitioning into IE/lean roles",
      "Application guidance and employer connection initiatives as scheduled by Skill.jobs",
    ],
    keywords: [
      "Skill Jobs IE career support",
      "lean manufacturing resume help",
      "production officer interview prep",
      "career guidance Bangladesh",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  globalMarketSkillGap: {
    title: "Bridging Bangladesh's Skills Gap with Global Opportunities",
    summary:
      "Across global manufacturing and service sectors, lean thinking, Value Stream Mapping, standard work, line balancing, and OEE tracking remain core pillars of competitive productivity.",
    content:
      "Rising wage, material, and energy costs leave little room for hidden bottlenecks, excess WIP, unplanned downtime, or disorganized workstations. Learning how to observe real workflows, quantify losses objectively, and run small-group PDCA improvements builds durable operational fluency anywhere in the world.",
    bullets: [
      "Method study, standard time, and line balancing create fair, predictable production capacity",
      "5S, visual controls, and standard work stabilize safety, quality, and repeatability across shifts",
      "Current- and future-state Value Stream Mapping exposes non-value-added waits and bottlenecks",
      "OEE (availability, performance, quality) turns downtime and defects into trackable improvement targets",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global automotive, apparel, electronics, food/pharma, logistics, and service enterprises embed industrial engineering and lean continuous-improvement teams to shorten lead times, cut defects, and raise equipment utilization. Fluency in VSM, Kaizen/PDCA, 5S, line balancing, and OEE transfers seamlessly across geographies.",
        bullets: [
          "IE, lean manufacturing, continuous improvement, planning, and productivity-analyst roles worldwide",
          "Universally understood toolkits: time/motion study, 8 wastes, 5S, VSM, PDCA, Pareto, fishbone, and OEE",
          "Applicable equally to factories, warehouses, hospitals, construction, and service operations",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "While Bangladesh hosts massive labor-intensive manufacturing (RMG, footwear, plastics, light engineering, food, pharma), many lines still rely on intuition rather than structured work/time studies, standard time allowances, line balancing, bottleneck VSMs, or accurate downtime/OEE tracking.",
        bullets: [
          "Shortage of entry-level staff trained in systematic time study, work sampling, and standard-time calculation",
          "Inconsistent 5S/visual control sustainment and limited small-group Kaizen/PDCA problem solving",
          "Gap between production firefighting and structured Pareto/fishbone root-cause and OEE reporting",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Jointly offered by GIST, Skill.jobs, and DIU, this 12-day foundational program introduces the essential IE and lean toolkit—work study, time study, 8 wastes, 5S, VSM, Kaizen, line balancing, quality tools, OEE, material flow, and a practical improvement presentation.",
        bullets: [
          "Clear 12-day progression from IE systems thinking to Day 12 process-observation case study",
          "Accessible for students, fresh graduates, production supervisors, QC, maintenance, and entrepreneurs",
          "Builds practical vocabulary and analytical habits ready for factory and service-operations teams",
        ],
      },
    ],
    sources: [
      {
        label: "Qualitative Industrial Engineering Observation & Brochure (Sample)",
        date: "2026",
        note: "Contains qualitative observations only. Add verified manufacturing productivity or lean industry reports when citing quantitative statistics.",
      },
    ],
    keywords: [
      "IE lean skill gap Bangladesh",
      "global lean manufacturing skills",
      "VSM OEE line balancing",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Extend foundational IE and lean skills into quality testing, CNC/precision manufacturing, or plant energy efficiency—or pursue Industrial & Production Engineering, Operations Management, or Lean Six Sigma pathways.",
    content:
      "Completing this foundational training strengthens readiness for production, operations, quality, and continuous-improvement tracks. Participants can broaden technical mastery via Skill Jobs' 'Materials Engineering, Testing & Quality Control' (SPC, AQL, 8D, ISO 9001/17025), 'Precision Engineering, CNC & CAD/CAM Technology' (cycle-time & shop-floor manufacturing), or 'Industrial Energy Efficiency & EMS Technology' (utility/OEE cost reduction).\n\nAcademically, applied IE and lean exposure complements Diploma, B.Sc., or M.Sc. studies in Industrial & Production Engineering (IPE), Mechanical Engineering, Supply Chain, or Operations Management/MBA—as well as recognized Lean Six Sigma Yellow/Green Belt or ISO 9001 quality credentials. Admission and exam eligibility always depend on the awarding institution.",
    bullets: [
      "Step 1: Complete the Day 12 process-observation case study, lean proposal & final assessment",
      "Step 2: Deepen SPC, AQL, 8D & ISO 9001/17025 skills via 'Materials Engineering, Testing & Quality Control'",
      "Step 3: Connect cycle times & shop-floor tooling via 'Precision Engineering, CNC & CAD/CAM Technology'",
      "Step 4: Target factory utility & energy waste via 'Industrial Energy Efficiency & EMS Technology'",
      "Academic Route: Complement with IPE, Mechanical, Supply Chain, or Operations Management/MBA studies (criteria apply)",
      "Certification Route: Prepare for recognized Lean Six Sigma (Yellow/Green Belt), Kaizen, or ISO 9001 quality credentials",
    ],
    keywords: [
      "industrial engineering higher studies",
      "Lean Six Sigma progression",
      "IPE and operations career path",
    ],
    status: "completed",
    sources: [
      {
        label: "Skill Jobs Operations & Engineering Pathway (Internal)",
        date: "2026",
        note: "Advisory roadmap only; completing a short course does not automatically guarantee university admission or third-party certification eligibility.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  seo: {
    primaryKeyword: "Industrial Engineering and Lean Manufacturing Course in Bangladesh",
    secondaryKeywords: [
      "Lean Manufacturing & Productivity Training Dhaka",
      "Work Study Time Study & Line Balancing Course",
      "5S Kaizen & Value Stream Mapping Training",
      "OEE & Process Improvement Course Bangladesh",
    ],
    relatedKeywords: [
      "Eight Wastes and Waste Identification",
      "Standard Time and Work Sampling",
      "Current and Future State VSM",
      "PDCA Cycle and Standard Work",
      "Pareto Chart and Fishbone Diagram",
      "Overall Equipment Effectiveness (OEE)",
    ],
    longTailKeywords: [
      "12 days industrial engineering lean manufacturing and productivity course Bangladesh",
      "practical work study time study and line balancing training Dhaka",
      "5S Kaizen value stream mapping and OEE course by GIST Skill Jobs and DIU",
      "foundational lean manufacturing training for production officers and IE assistants",
    ],
    hashtags: [
      "#SkillJobs",
      "#IndustrialEngineering",
      "#LeanManufacturing",
      "#Productivity",
      "#Kaizen",
      "#5S",
      "#ValueStreamMapping",
      "#OEE",
      "#LineBalancing",
      "#GIST",
      "#DIU",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Industrial Engineering, Lean & Productivity Course | Skill Jobs",
    seoMetaDescription:
      "Learn work study, time study, 8 wastes, 5S, VSM, Kaizen/PDCA, line balancing, Pareto/fishbone quality tools & OEE productivity with GIST, Skill.jobs & DIU.",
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
        "Practical training in industrial engineering, lean manufacturing, work/time study, Kaizen, VSM, line balancing, and OEE productivity.",
      icon: "BarChart3",
      image: POSTER_URL,
    },
    update: {},
    select: { id: true, name: true, slug: true },
  });

  const coursePayload = {
    title: "Industrial Engineering, Lean Manufacturing & Productivity",
    slug: COURSE_SLUG,
    shortDescription:
      "12-day practical training in work & time study, 8 wastes, 5S, Value Stream Mapping, Kaizen/PDCA, line balancing, quality tools, OEE & lean improvement.",
    description:
      "Organizer: Greenery Institute of Science & Technology (GIST) | Skill.jobs | Daffodil International University (DIU)\nDuration: 12 Days\n\nAbout the Program:\nThis practical training program introduces industrial engineering principles, lean manufacturing systems and productivity improvement methods. Participants will learn how to study workflows, identify waste, improve process flow, use basic performance measures and support continuous improvement in manufacturing and service operations.\n\nCourse Benefits:\n• Practical foundation in industrial engineering and lean manufacturing principles.\n• Improved understanding of process efficiency, workflow and workplace organization.\n• Exposure to commonly used productivity and problem-solving tools.\n• Skills applicable to production, operations, quality, process improvement and supervision roles.\n• Awareness of continuous improvement, standard work and operational discipline.\n\nAssessment & Participation:\nParticipants will take part in guided discussions, demonstrations or practical exercises where facilities permit, process-analysis activities and a final case study or assessment. Successful completion is subject to the organizer's attendance and assessment requirements.\n\nPotential Career Areas:\nIndustrial Engineering Assistant | Production Officer | Lean Manufacturing Assistant | Process Improvement Assistant | Operations Supervisor | Productivity Analyst (Entry Level)\n\nProgram Note:\nThis course provides foundational professional training. Practical activities and case studies may be adapted to the participants' experience level and the facilities available for the batch.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Industrial Engineering & Lean Manufacturing Instructor",
    instructorBio:
      "Delivered by trainers experienced in work study, time study, lean manufacturing systems, line balancing, quality tools, and productivity improvement.",
    instructorPhoto: "",
    duration: "12 Days",
    level: "Beginner",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Explain the role of industrial engineering in improving operational performance.",
      "Apply basic work-study and method-analysis concepts to understand work processes.",
      "Recognize the eight wastes and identify opportunities for lean improvement.",
      "Understand 5S, visual management, Kaizen and value stream mapping.",
      "Use basic productivity, cycle-time, line-balancing and OEE measures.",
      "Participate in structured problem-solving and continuous improvement activities.",
    ],
    requirements: [
      "Interest in industrial engineering, lean manufacturing, workflow improvement, or workplace productivity",
      "No advanced prior background required; foundational professional training adapted to batch experience",
    ],
    targetAudience: [
      "Engineering and diploma students and fresh graduates",
      "Production and operations staff and supervisors",
      "Quality-control personnel and maintenance teams",
      "Entrepreneurs and anyone interested in improving workplace efficiency and productivity",
    ],
    curriculum: [
      {
        title: "Introduction to Industrial Engineering",
        duration: "Day 01",
        topics: [
          "Role of industrial engineering; systems thinking; manufacturing operations and productivity.",
        ],
      },
      {
        title: "Work Study & Method Engineering",
        duration: "Day 02",
        topics: [
          "Process charts; operation analysis; method study; workplace layout fundamentals.",
        ],
      },
      {
        title: "Time Study & Work Measurement",
        duration: "Day 03",
        topics: [
          "Time-study steps; performance rating; allowances; standard time and work sampling.",
        ],
      },
      {
        title: "Lean Manufacturing Fundamentals",
        duration: "Day 04",
        topics: [
          "Lean principles; customer value; value stream; the eight wastes and waste identification.",
        ],
      },
      {
        title: "5S & Visual Management",
        duration: "Day 05",
        topics: [
          "Sort, set in order, shine, standardize and sustain; visual controls; workplace organization.",
        ],
      },
      {
        title: "Value Stream Mapping & Flow",
        duration: "Day 06",
        topics: [
          "Current- and future-state maps; process flow; bottleneck identification; takt time overview.",
        ],
      },
      {
        title: "Kaizen & Continuous Improvement",
        duration: "Day 07",
        topics: [
          "PDCA cycle; small-group improvement; problem identification; standard work.",
        ],
      },
      {
        title: "Production Planning & Line Balancing",
        duration: "Day 08",
        topics: [
          "Production capacity; line balancing; cycle time; work-in-process and production flow.",
        ],
      },
      {
        title: "Quality & Process Improvement Tools",
        duration: "Day 09",
        topics: [
          "Root-cause analysis; Pareto chart; fishbone diagram; basic process control concepts.",
        ],
      },
      {
        title: "Productivity Measurement & OEE",
        duration: "Day 10",
        topics: [
          "Productivity indicators; efficiency; downtime; Overall Equipment Effectiveness (OEE).",
        ],
      },
      {
        title: "Supply Chain & Operational Excellence",
        duration: "Day 11",
        topics: [
          "Material flow; inventory basics; workplace safety; coordination across operations.",
        ],
      },
      {
        title: "Practical Case Study & Assessment",
        duration: "Day 12",
        topics: [
          "Process observation; identify losses; propose lean improvements; presentation and final assessment.",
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
    console.error("Failed to add IE & Lean course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
