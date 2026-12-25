/**
 * Inserts (or updates if slug exists) the course:
 *   "Automotive & Industrial Product Design, Prototyping & Modification Engineering"
 * under the "Automotive & EV Engineering" category with its complete 12-day
 * curriculum from the brochure and all 6 validated Career Value & Industry
 * Opportunities sections + SEO metadata.
 *
 * Usage: npx tsx scripts/add-product-design-prototyping-course.ts
 */
import { PrismaClient } from "@prisma/client";
import { validateCareerFrameworkForPublish } from "../src/lib/career-framework";
import { buildCareerFrameworkDbPayload } from "../src/lib/career-framework-db";
import { courseSchema } from "../src/lib/validations/course";
import type { CourseCareerFrameworkData } from "../src/types";

const prisma = new PrismaClient();
const NOW = new Date().toISOString();

const CATEGORY_SLUG = "automotive-ev-engineering";
const COURSE_SLUG =
  "automotive-industrial-product-design-prototyping-modification-engineering";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/56199871-8dd8-442d-b11d-d6893304da31.webp";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Automotive/industrial R&D teams, product-design studios, fabrication workshops, and vehicle customization hubs rely on designers who connect 3D CAD, DFMA, FEA simulation, 3D printing, fabrication, and compliance into workable prototypes.",
    content:
      "A strong product idea or vehicle modification succeeds only when it is modelled accurately, engineered for real manufacturing processes, prototyped quickly, and validated for safety and durability before production. Graduates of this 12-day offline workshop program prepare for junior product-design, CAD/surface modelling, 3D printing/prototyping, reverse-engineering, fabrication, and vehicle-modification roles across Bangladesh.\n\nWith portfolio projects and workshop experience, learners can progress into R&D Design Engineer, Prototyping & Additive Manufacturing Lead, Customization Studio Supervisor, or launch an engineering product startup or specialized modification workshop. Portfolio-ready skills in parametric/surface CAD, DFMA, FEA validation, reverse engineering, and BOM costing also support international and remote CAD/product-design opportunities.",
    bullets: [
      "Junior Product Design / CAD Engineer — Automotive, Appliance & Industrial R&D",
      "Reverse Engineering & 3D Scanning Assistant — Tool Rooms & Design Studios",
      "Rapid Prototyping / 3D Printing Technician — FDM, SLA & SLS Labs",
      "Surface Modelling & DFMA Support Executive — Plastic, Sheet Metal & Body Design",
      "Fabrication, Composite & Vehicle Modification Specialist — Customization Workshops",
      "Prototype Testing, Validation & Compliance Assistant",
      "Hardware Product Startup Founder or Modification Workshop Entrepreneur (long-term pathway)",
    ],
    keywords: [
      "product design jobs Bangladesh",
      "CAD prototyping career Dhaka",
      "3D printing engineer jobs",
      "vehicle modification engineering roles",
    ],
    status: "completed",
    sources: [
      {
        label: "Product Design & Prototyping Brochure & Role Mapping (Internal)",
        date: "2026",
        note: "Qualitative mapping aligned to R&D, CAD design, prototyping, fabrication, and customization roles; no salary or job demand statistics claimed.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  skillsOutcomes: {
    title: "What Skills and Expertise Will You Gain?",
    summary:
      "Master the sketch-to-prototype engineering workflow—covering design thinking, 3D scanning & reverse engineering, parametric/assembly/surface CAD, DFMA & tolerance stacks, FEA validation, FDM/SLA/SLS 3D printing, vehicle/EV modification, fabrication, compliance, BOM costing, and IP basics.",
    content:
      "This 12-day offline hands-on batch walks participants through real product development and vehicle modification workflows—linking conceptual design briefs directly to physical prototypes, durability checks, and product-launch costing.\n\nBy passing the Day 12 practical CAD model, prototype plan, and modification proposal assessment (and viva), learners demonstrate applied capability to design manufacturable parts, choose materials/processes wisely, prototype rapidly, and document compliance and costing cleanly.",
    bullets: [
      "Structure product-development cycles, design briefs, sketching, GD&T basics, 3D scanning, and reverse-engineering workflows",
      "Build 3D parametric parts, assemblies, technical drawings, BOMs, design revisions, and automotive surface models",
      "Apply Design for Manufacturing & Assembly (DFMA), tolerance-stack basics, and material/process selection (metals, plastics, composites, casting, molding, machining)",
      "Run foundational FEA checks (stress, load, thermal, motion) for design review, optimization, and risk assessment",
      "Plan and post-process FDM, SLA, and SLS 3D-printed functional prototypes",
      "Design body, interior, suspension, engine, electrical, and EV-conversion modifications within safety limits and regulatory considerations",
      "Execute sheet-metal/composite fabrication, welding, finishing, fitment/durability/road-worthiness testing, BOM costing, IP/design-registration basics, and launch plans",
    ],
    keywords: [
      "parametric and surface CAD",
      "3D scanning reverse engineering",
      "FDM SLA SLS 3D printing",
      "FEA validation and DFMA",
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
      "Bringing a new engineering product or vehicle modification to life takes design thinking, CAD fluency, materials sense, additive/fabrication craft, and safety compliance working together. This offline workshop is jointly organized by Greenery Institute of Science and Technology (GIST), Skill.jobs, and Daffodil International University (DIU)—supported by Daffodil Group's broader applied education ecosystem of 28 Institutes and 50+ Practical Platforms.\n\nParticipants work hands-on with CAD models, 3D-printed prototypes, and modification projects alongside peers from R&D, mechanical/automobile engineering, body shops, welding/fabrication, and startup-founder backgrounds. Specific campus, lab, or platform participation depends on batch schedule, program structure, and eligibility rather than automatic access to every institute or platform.",
    bullets: [
      "Jointly organized by Greenery Institute of Science and Technology (GIST), Skill.jobs, and Daffodil International University (DIU)",
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Offline workshop hands-on practice with CAD models, 3D-printed prototypes, and modification projects",
      "Cross-disciplinary collaboration uniting industrial designers, engineers, fabricators, and startup builders",
      "Emphasis on safety limits, road-worthiness compliance, IP/design registration, and manufacturable design",
    ],
    keywords: [
      "Daffodil Group prototyping ecosystem",
      "28 Institutes",
      "50+ Practical Platforms",
      "GIST Skill.jobs DIU product design",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  placementService: {
    title: "Your Career Journey with Skill Jobs",
    summary:
      "Benefit from structured career readiness through Skill.jobs—including internship opportunity pathways, job placement support, CV refinement, interview preparation, and full post-course guidance.",
    content:
      "As highlighted in the program benefits, participants receive internship opportunity pathways, job placement support for candidates, and full post-course support. Skill.jobs helps learners turn their Day 12 CAD model, prototype plan, FEA review, and modification proposal into a compelling portfolio, resume, and interview pitch.\n\nSupport covers job opportunity discovery across automotive/industrial R&D teams, design studios, 3D-printing labs, and customization workshops, CV polishing, interview prep on DFMA, GD&T, FEA, and road-worthiness compliance, plus application guidance. Internship and employment outcomes depend on candidate assessment, prior experience, and employer criteria—no placement is guaranteed automatically.",
    bullets: [
      "Internship opportunity pathways after completing the course (subject to availability & candidate readiness)",
      "Job placement support and job opportunity discovery across R&D, product-design, prototyping, and customization firms",
      "CV and portfolio structuring spotlighting CAD parts/surfaces, reverse engineering, FEA basics, 3D prints, and fabrication",
      "Interview preparation covering DFMA/tolerance stacks, process selection, EV-conversion safety, and BOM costing",
      "Career guidance for fabricators/CAD operators stepping into full design-to-prototype engineering and startup launches",
      "Full post-course support and employer connection initiatives as scheduled by Skill.jobs",
    ],
    keywords: [
      "Skill Jobs design placement",
      "prototyping internship Bangladesh",
      "CAD portfolio guidance",
      "product design interview prep",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  globalMarketSkillGap: {
    title: "Bridging Bangladesh's Skills Gap with Global Opportunities",
    summary:
      "Global hardware startups, automotive R&D teams, and freelance engineering marketplaces seek designers who bridge 3D CAD/DFMA, FEA validation, rapid prototyping, and practical fabrication.",
    content:
      "Pretty renders fail on the factory floor when they ignore draft angles, tolerances, material selection, structural loads, or road-legal safety. Uniting digital design validation with hands-on prototyping and BOM costing sharply reduces expensive mistakes and unlocks both local and remote global opportunities.",
    bullets: [
      "3D scanning and reverse engineering accelerate spare-part replacement and custom retrofit design",
      "DFMA, tolerance stacks, and early FEA simulation catch costly flaws before tooling investment",
      "FDM, SLA, and SLS rapid prototyping compresses design-test-iterate cycles",
      "Design-registration/IP awareness and compliance testing prepare hardware ideas for market launch",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "International automotive, consumer-product, appliance, EV, and industrial hardware companies rely on product-design engineers and freelancers proficient in parametric/surface CAD, reverse engineering, DFMA, FEA basics, and additive-manufacturing preparation.",
        bullets: [
          "Product design, CAD/surface modelling, rapid prototyping, and R&D roles across global engineering teams",
          "Remote and freelance-friendly deliverables: 3D CAD models, assemblies, drawings, BOMs, and prototype plans",
          "Transferable understanding of additive manufacturing (FDM/SLA/SLS), DFMA, and validation testing",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "Many designers and customization shops in Bangladesh either create CAD models without understanding machining/molding/sheet-metal limits, or build vehicle modifications by trial and error without FEA validation, reverse engineering, road-worthiness compliance, or BOM costing.",
        bullets: [
          "Shortage of CAD operators versed in surface modelling, DFMA, tolerance stacks, and real process selection",
          "Limited workshop integration of 3D scanning, FDM/SLA/SLS prototyping, and structured fitment/durability testing",
          "Gap in EV-conversion safety awareness, regulatory road-worthiness, and IP/design-registration literacy",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Jointly offered by GIST, Skill.jobs, and DIU, this 12-day offline workshop bridges the entire design-to-prototype journey—sketch/GD&T, reverse engineering, CAD I & II, DFMA, materials, FEA, 3D printing, vehicle/EV modification, fabrication, testing/compliance, BOM costing, and IP basics.",
        bullets: [
          "Hands-on workshop practice with CAD models, 3D-printed prototypes, and modification projects",
          "Connects R&D engineers, CAD operators, body-shop owners, fabricators, and hardware founders",
          "Concludes with a practical CAD model, prototype plan, and modification proposal assessment with viva for a joint certificate",
        ],
      },
    ],
    sources: [
      {
        label: "Qualitative Product Design & Prototyping Observation & Brochure (Sample)",
        date: "2026",
        note: "Contains qualitative observations only. Add verified light-engineering, additive-manufacturing, or R&D reports when quoting quantitative figures.",
      },
    ],
    keywords: [
      "product design skill gap Bangladesh",
      "global CAD prototyping remote work",
      "3D printing reverse engineering",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Connect product design and prototyping mastery with CNC manufacturing, body/modification craft, or EV systems—or progress into Industrial Design, Mechanical, Automobile, or Product Engineering studies.",
    content:
      "Earning the joint GIST, Skill.jobs, and DIU certificate on passing the practical assessment and viva demonstrates applied readiness across CAD design, rapid prototyping, and compliant vehicle modification. Participants can extend hands-on machining via Skill Jobs' 'Precision Engineering, CNC & CAD/CAM Technology', expand paint/panel/parts mastery via 'Automotive Parts, Modification & Body Engineering', or deepen electric-drivetrain safety via 'Electric Vehicle (EV) Technology & Maintenance Engineer'.\n\nAcademically, practical design-to-prototype work strengthens portfolios for Diploma, B.Sc., or M.Sc. programs in Industrial Design, Mechanical, Automobile, Manufacturing, or Mechatronics Engineering, plus specialized SolidWorks/CATIA/Fusion 360 or FEA credentials. Admission and exam eligibility always depend on the awarding body.",
    bullets: [
      "Step 1: Pass the Day 12 CAD model, prototype plan & modification proposal assessment and viva for the joint GIST, Skill.jobs & DIU certificate",
      "Step 2: Move from CAD to shop-floor parts via 'Precision Engineering, CNC & CAD/CAM Technology'",
      "Step 3: Deepen panel beating, painting & sourcing via 'Automotive Parts, Modification & Body Engineering'",
      "Step 4: Strengthen EV-conversion safety & battery knowledge via 'Electric Vehicle (EV) Technology & Maintenance Engineer'",
      "Academic Route: Complement with Industrial Design, Mechanical, Automobile, or Mechatronics Engineering degrees (criteria apply)",
      "Certification Route: Prepare for specialized CAD (SolidWorks/Fusion 360/CATIA), FEA simulation, or GD&T credentials",
    ],
    keywords: [
      "product design higher studies",
      "industrial design CAD progression",
      "EV conversion prototyping pathway",
    ],
    status: "completed",
    sources: [
      {
        label: "Skill Jobs Design & Automotive Pathway (Internal)",
        date: "2026",
        note: "Advisory roadmap only; completing a short course does not automatically guarantee university admission or third-party certification eligibility.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  seo: {
    primaryKeyword: "Product Design and Prototyping Course in Bangladesh",
    secondaryKeywords: [
      "Automotive Modification Engineering Training Dhaka",
      "CAD Modelling & 3D Printing Course Bangladesh",
      "Reverse Engineering & DFMA Training",
      "FEA Simulation & Rapid Prototyping Course",
    ],
    relatedKeywords: [
      "Parametric and Surface CAD Modelling",
      "3D Scanning and Reverse Engineering",
      "FDM SLA and SLS 3D Printing",
      "Sheet Metal and Composite Fabrication",
      "EV Conversion Safety and Compliance",
      "BOM Costing and IP Design Registration",
    ],
    longTailKeywords: [
      "12 days automotive and industrial product design prototyping course Bangladesh",
      "practical CAD modelling 3D printing and vehicle modification training Dhaka",
      "product design and modification certificate by GIST Skill Jobs and DIU",
      "hands-on reverse engineering FEA and DFMA course for hardware startups",
    ],
    hashtags: [
      "#SkillJobs",
      "#ProductDesign",
      "#Prototyping",
      "#3DPrinting",
      "#CADModelling",
      "#ReverseEngineering",
      "#VehicleModification",
      "#AutomotiveDesign",
      "#GIST",
      "#DIU",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Product Design, Prototyping & Modification Course | Skill Jobs",
    seoMetaDescription:
      "Master reverse engineering, 3D/surface CAD, DFMA, FEA validation, FDM/SLA/SLS 3D printing, fabrication, vehicle/EV modification & BOM/IP with GIST, Skill.jobs & DIU.",
  },
  completedSectionsCount: 6,
  needsReviewCount: 0,
};

async function main() {
  const category = await prisma.category.findUnique({
    where: { slug: CATEGORY_SLUG },
    select: { id: true, name: true, slug: true },
  });

  if (!category) {
    throw new Error(`Category not found for slug: ${CATEGORY_SLUG}`);
  }

  const coursePayload = {
    title:
      "Automotive & Industrial Product Design, Prototyping & Modification Engineering",
    slug: COURSE_SLUG,
    shortDescription:
      "12-day offline training from design brief to tested prototype: reverse engineering, 3D/surface CAD, DFMA, FEA, 3D printing, fabrication, vehicle/EV mods & IP.",
    description:
      "Organized By: Greenery Institute of Science and Technology (GIST), Skill.jobs and Daffodil International University (DIU)\nClass Mode: Offline (Theory & Practical / Workshop Hands-on) | Duration: 12 Days\n\nA new product or a vehicle modification begins as an idea and succeeds only if it is designed properly, built as a prototype, tested and made practical to produce. Designers and modification workshops that combine CAD skills, material and process knowledge, rapid prototyping and fabrication, and sound testing deliver better products with fewer expensive mistakes. This package is a practical, hands-on training that follows the real product development workflow, from design brief to tested prototype and modified vehicle, through case studies, live exercises and real design projects.\n\nThe package covers the product development process, reverse engineering and measurement, CAD modelling, design for manufacturing, material and process selection, simulation and validation, rapid prototyping and 3D printing, automotive modification engineering, fabrication and finishing, testing and compliance, and costing and project management, from the first sketch to a finished prototype.\n\nCourse Benefits:\n• Certificate: Joint GIST, Skill.jobs and DIU certificate on passing the practical assessment and viva.\n• Internship: Internship opportunity after completing the course.\n• Job Placement: Job placement support for candidates.\n• Full Support: Full support after course completion.\n• Workshop Practice: Hands-on practice with CAD models, 3D printed prototypes and modification projects.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Automotive & Industrial Product Design Expert / Senior Instructor & Prototyping, Fabrication / Vehicle Modification Specialist",
    instructorBio:
      "Delivered by experienced trainers covering CAD/surface modelling, reverse engineering, DFMA, FEA basics, rapid prototyping/3D printing, fabrication, and compliant vehicle modification.",
    instructorPhoto: "",
    duration: "12 Days",
    level: "Beginner",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Product Design & CAD Modelling Skills",
      "Material, Process & Design for Manufacturing Knowledge",
      "Rapid Prototyping & Fabrication Practice",
      "Vehicle Modification Engineering & Compliance",
      "Career & Job Readiness",
    ],
    requirements: [
      "Interest in product design, 3D CAD, rapid prototyping/3D printing, fabrication, or compliant vehicle modification",
      "Diploma/engineering study or workshop/CAD/fabrication experience is helpful",
    ],
    targetAudience: [
      "Product design, R&D and development engineers of automotive and industrial companies",
      "Mechanical and automobile engineers who want hands-on design and prototyping skills",
      "Vehicle modification, body shop and customization workshop owners and staff",
      "Fabricators, welders and workshop technicians who want to move into design and prototype work",
      "Industrial designers and CAD operators who want to connect design with manufacturing",
      "Diploma and engineering students and job seekers aiming for design and development careers",
      "Entrepreneurs and start-up founders planning to develop and launch a new engineering product",
    ],
    curriculum: [
      {
        title: "Product Design & Development Fundamentals",
        duration: "Day 1",
        topics: [
          "Product development cycle, design brief and customer requirements",
          "Design thinking, concept generation and project workflow",
        ],
      },
      {
        title: "Drawing, Reverse Engineering & Measurement",
        duration: "Day 2",
        topics: [
          "Sketching, engineering drawing standards and GD&T basics",
          "Measuring existing parts, 3D scanning and reverse engineering",
        ],
      },
      {
        title: "CAD Modelling I: Parts & Assemblies",
        duration: "Day 3",
        topics: [
          "3D part modelling, parametric design and assemblies",
          "Technical drawings, bill of materials and design revisions",
        ],
      },
      {
        title: "CAD Modelling II: Surface & Design for Manufacturing",
        duration: "Day 4",
        topics: [
          "Surface modelling for automotive and product shapes",
          "Design for manufacturing and assembly, tolerance stack basics",
        ],
      },
      {
        title: "Materials & Manufacturing Process Selection",
        duration: "Day 5",
        topics: [
          "Metals, plastics, composites and material selection criteria",
          "Sheet metal, casting, machining, molding and welding processes",
        ],
      },
      {
        title: "Simulation & Design Validation",
        duration: "Day 6",
        topics: [
          "FEA basics: stress, load, thermal and motion simulation",
          "Design review, optimization and risk assessment",
        ],
      },
      {
        title: "Rapid Prototyping & 3D Printing",
        duration: "Day 7",
        topics: [
          "FDM, SLA and SLS printing, material choice and print settings",
          "Prototype planning, post-processing and functional prototype practice",
        ],
      },
      {
        title: "Automotive Modification Engineering",
        duration: "Day 8",
        topics: [
          "Body, interior, suspension, engine and electrical modification concepts",
          "EV conversion basics, safety limits and regulatory considerations",
        ],
      },
      {
        title: "Fabrication, Welding & Finishing",
        duration: "Day 9",
        topics: [
          "Sheet metal fabrication, welding, composite work and fitting",
          "Surface preparation, painting, finishing and final assembly",
        ],
      },
      {
        title: "Testing, Validation & Compliance",
        duration: "Day 10",
        topics: [
          "Prototype testing, fitment, durability and safety checks",
          "Applicable standards, road-worthiness and approval requirements",
        ],
      },
      {
        title: "Costing, Project Management & IP",
        duration: "Day 11",
        topics: [
          "BOM costing, supplier sourcing, project planning and documentation",
          "Design registration, intellectual property and product launch basics",
        ],
      },
      {
        title: "Project Presentation & Final Assessment",
        duration: "Day 12",
        topics: [
          "Project development case study and design presentation",
          "Final assessment: practical CAD model, prototype plan and modification proposal",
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
    console.error("Failed to add Product Design & Prototyping course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
