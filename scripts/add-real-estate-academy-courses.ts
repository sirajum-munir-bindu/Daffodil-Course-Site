/**
 * Inserts/updates all 8 individual courses from the
 * "Skill.jobs – Real Estate, Design, Construction & Property Management Academy"
 * Professional Course Curriculum & Detailed Training Plan (31-page blueprint)
 * under the "Real Estate, Design & Construction" category.
 *
 * Each course includes its full module-wise curriculum, practical projects,
 * software/tools, capstone project, assessment summary, SEO metadata, hashtags,
 * and all 6 validated Career Value & Industry Opportunities sections.
 *
 * Guardrails preserved:
 * - Curriculum, durations, fees, and campus lab access are explicitly noted as
 *   proposed blueprint items requiring final approval before launch.
 * - `price` is kept `null` ("Contact for Fee") until proposed fees are
 *   formally approved; proposed blueprint fee amounts are noted in descriptions
 *   as unconfirmed planning figures where appropriate.
 * - Lead Industry Trainer Asma Ul Husna Afrin (Founder & CEO, ASTANA Property
 *   Advisory) is cited as proposed; final faculty confirmations remain pending.
 * - Course 02 clarifies government surveyor/Amin recruitment rules apply.
 * - Course 03 clarifies it does not license anyone to practice as a lawyer.
 * - Course 06 omits illustrative return figures as promises of yield.
 * - Course 07 clarifies specialized electrical/structural/HVAC repair requires
 *   qualified instructor supervision.
 * - Daffodil Group scope uses only approved organizational facts (28 Institutes
 *   and 50+ Practical Platforms) with no automatic access implied.
 * - No fabricated statistics, guaranteed jobs, academic credits, or licences.
 *
 * Usage: npx tsx scripts/add-real-estate-academy-courses.ts
 */
import { PrismaClient } from "@prisma/client";
import { validateCareerFrameworkForPublish } from "../src/lib/career-framework";
import { buildCareerFrameworkDbPayload } from "../src/lib/career-framework-db";
import { courseSchema } from "../src/lib/validations/course";
import type { CourseCareerFrameworkData } from "../src/types";

const prisma = new PrismaClient();
const NOW = new Date().toISOString();

const CATEGORY_NAME = "Real Estate, Design & Construction";
const CATEGORY_SLUG = "real-estate-design-construction";
const CATEGORY_THUMBNAIL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-27/d924222f-60ff-4a5b-8f03-dad051287aba.jpg";

type CurriculumModule = {
  title: string;
  duration: string;
  topics: string[];
};

type AcademyCourseSpec = {
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  thumbnail: string;
  instructorDesignation: string;
  instructorBio: string;
  duration: string;
  level: string;
  courseType: string;
  language: string;
  learningOutcomes: string[];
  requirements: string[];
  targetAudience: string[];
  curriculum: CurriculumModule[];
  careerFramework: CourseCareerFrameworkData;
};

function makeAssessmentNote(): string {
  return (
    "Common Assessment & Certification Framework (Proposed):\n" +
    "• Scoring: Attendance & Participation 10% | Theory Assessment 15% | Practical Assignments 30% | Final Capstone Project 35% | Viva & Presentation 10%\n" +
    "• Proposed criteria: ≥85% attendance, ≥70% overall score, ≥60% practical assessment, mandatory final project, professional portfolio, and final viva\n" +
    "• Credential: Competency-based Course Completion Certificate (proposed QR-based digital verification; subject to institutional approval)\n\n" +
    "Blueprint Status: Duration, proposed batch size, fee, faculty roster, software licences, and campus/lab access are proposed blueprint specifications pending formal approval before enrolment."
  );
}

const courses: AcademyCourseSpec[] = [
  // =========================================================================
  // COURSE 01: Interior & Exterior Design with 3D Visualization
  // =========================================================================
  {
    title: "Interior & Exterior Design with 3D Visualization",
    slug: "interior-exterior-design-3d-visualization",
    shortDescription:
      "4-month (120 hours, 70% practical) course covering space planning, AutoCAD 2D, SketchUp 3D, Revit/BIM basics, Lumion rendering, materials, BOQ costing & client presentations.",
    thumbnail:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/d924222f-60ff-4a5b-8f03-dad051287aba.jpg",
    instructorDesignation:
      "Lead Trainer + CAD/BIM Specialist (Proposed Panel)",
    instructorBio:
      "Proposed panel led by Lead Industry Trainer Asma Ul Husna Afrin (Founder & CEO, ASTANA Property Advisory) alongside a dedicated CAD/BIM specialist. Final instructor assignments are confirmed prior to cohort launch.",
    duration: "4 Months (120 Hours)",
    level: "Beginner",
    courseType: "In-Person",
    language: "English & Bengali",
    description:
      "Skill.jobs – Real Estate, Design, Construction & Property Management Academy (Course 01)\n" +
      "Tagline: Design Spaces. Visualize Concepts. Build a Professional Career.\n" +
      "Duration: 120 Hours (40 Sessions × 3 Hours | ~4 Months) | Theory: 36 hrs | Practical: 84 hrs (70%) | Proposed Batch Size: 20–25 Participants\n" +
      "Proposed Fee (Blueprint): BDT 25,000 (Contact for confirmed fee and schedule)\n\n" +
      "Course Objective:\n" +
      "Build practical competence in residential, office, showroom, restaurant, educational, and commercial interior and exterior design—covering 2D drafting, 3D modelling, photorealistic rendering, material selection, project budgeting, and client management.\n\n" +
      "Software & Tools:\n" +
      "AutoCAD, SketchUp, Revit, Lumion, Photoshop, Canva, Microsoft Excel, and AI Design Tools.\n\n" +
      "Practical Training Projects:\n" +
      "• Residential bedroom and living room design\n" +
      "• Modern office and commercial showroom design\n" +
      "• Restaurant or café interior concept\n" +
      "• Residential building exterior visualization\n" +
      "• Furniture layout and lighting design\n" +
      "• Material selection and mood board preparation\n" +
      "• Client quotation and interior project BOQ\n" +
      "• Complete professional design portfolio\n\n" +
      "Design-to-Delivery Workflow:\n" +
      "Client Brief & Site Measurement → Space Planning & 2D Drawing → 3D Modelling → Materials, Lighting & Rendering → Cost Estimation & Quotation → Client Presentation & Project Delivery.\n\n" +
      "Final Capstone Project:\n" +
      "Select a real or approved campus space and prepare a complete Design Proposal. Deliverables: Floor Plan, Elevation, 3D Model, Rendered Images, Material Board, BOQ, Cost Estimate, and Client Presentation.\n\n" +
      makeAssessmentNote(),
    learningOutcomes: [
      "Apply design principles, anthropometry, and zoning to functional residential and commercial layouts",
      "Draft accurate 2D floor plans, elevations, sections, and furniture layouts in AutoCAD",
      "Build interior and exterior 3D models with components and materials in SketchUp",
      "Create foundational BIM elements, schedules, and documentation in Revit",
      "Produce photorealistic renders and walkthrough presentations in Lumion",
      "Prepare material boards, BOQs, cost estimates, quotations, and client proposals",
    ],
    requirements: [
      "Basic computer literacy",
      "Interest in interior/exterior design, architecture, CAD drafting, or 3D visualization",
    ],
    targetAudience: [
      "Students and fresh graduates aspiring to interior design or 3D visualization roles",
      "Aspiring CAD draftspersons and freelance designers building a commercial portfolio",
      "Professionals seeking practical budgeting, BOQ, and client-presentation workflows",
    ],
    curriculum: [
      {
        title: "01. Design Fundamentals",
        duration: "8 Hours",
        topics: [
          "Elements of design and design principles",
          "Balance, proportion, rhythm, and harmony",
          "Overview of interior and exterior design styles",
        ],
      },
      {
        title: "02. Space Planning & Ergonomics",
        duration: "10 Hours",
        topics: [
          "Site measurement and functional zoning",
          "Furniture layout and circulation flow",
          "Functional planning and anthropometry",
        ],
      },
      {
        title: "03. AutoCAD 2D Design",
        duration: "16 Hours",
        topics: [
          "Drawing tools, layers, and dimensioning",
          "Floor plans, elevations, and sections",
          "Furniture layout and plotting standards",
        ],
      },
      {
        title: "04. SketchUp 3D Modelling",
        duration: "20 Hours",
        topics: [
          "3D modelling workflows, components, and groups",
          "Materials and custom furniture modelling",
          "Interior and exterior building modelling",
        ],
      },
      {
        title: "05. Revit & BIM Fundamentals",
        duration: "12 Hours",
        topics: [
          "Building information modelling concepts",
          "Walls, doors, windows, and floors",
          "Schedules and basic documentation",
        ],
      },
      {
        title: "06. Lumion & Visualization",
        duration: "16 Hours",
        topics: [
          "Materials, textures, lighting, and landscape setup",
          "Camera composition and settings",
          "Photorealistic rendering and walkthrough production",
        ],
      },
      {
        title: "07. Materials & Finishes",
        duration: "10 Hours",
        topics: [
          "Wood, glass, tiles, paint, and laminates",
          "Flooring, ceiling, furniture, and lighting options",
          "Practical material selection and mood boards",
        ],
      },
      {
        title: "08. Costing & Commercial Design",
        duration: "10 Hours",
        topics: [
          "BOQ preparation and material quantity takeoff",
          "Labour costs, budgeting, and quotations",
          "Profit margin and design service pricing",
        ],
      },
      {
        title: "09. Client & Business Management",
        duration: "6 Hours",
        topics: [
          "Client briefing, mood boards, and presentation",
          "Negotiation and scope-of-work agreements",
          "Basics of design consultancy operations",
        ],
      },
      {
        title: "10. Final Capstone Project",
        duration: "12 Hours",
        topics: [
          "Complete interior or exterior design proposal for an approved space",
          "Floor plan, elevation, 3D model, renders, material board, and BOQ",
          "Portfolio compilation, client presentation, and assessment",
        ],
      },
    ],
    careerFramework: {
      jobMarket: {
        title: "Where Can This Course Take Your Career?",
        summary:
          "Design studios, real estate developers, contractors, and commercial fit-out teams in Bangladesh hire junior designers, CAD draftspersons, and 3D visualizers who can move from site measurement to rendered client proposals and BOQs.",
        content:
          "With 84 practical hours across AutoCAD, SketchUp, Revit, and Lumion—plus costing and client briefing—learners assemble a tangible portfolio spanning residential, office, showroom, café, and exterior concepts. Roles vary across firms and freelancing platforms; graduates should compare employer briefs, software stacks, and experience expectations before applying.",
        bullets: [
          "Junior Interior Designer — Space planning, mood boards, furniture layouts & client support",
          "CAD Draftsperson — Accurate 2D floor plans, elevations, sections & plotting packages",
          "3D Visualizer — SketchUp modelling, Lumion rendering & walkthrough presentations",
          "Design Assistant & Interior Project Coordinator — Material schedules, BOQs & vendor coordination",
          "Freelance Designer / Interior Design Entrepreneur — End-to-end residential & commercial concepts",
        ],
        keywords: [
          "Interior Design Course Bangladesh",
          "3D Visualization Course Dhaka",
          "AutoCAD SketchUp Lumion Training",
          "CAD Draftsperson Career BD",
        ],
        status: "completed",
        sources: [
          {
            label: "Skill.jobs Real Estate, Design & Construction Academy Curriculum Blueprint (Course 01)",
            date: "2026",
            note: "Proposed 120-hour curriculum plan; no guaranteed employment, salary, or placement volume is implied.",
          },
        ],
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      skillsOutcomes: {
        title: "What Skills and Expertise Will You Gain?",
        summary:
          "Build 120 hours of studio competence (36h theory, 84h practical) producing 2D CAD sets, 3D models, BIM schedules, Lumion renders, material boards, BOQs, and client-ready design proposals.",
        content:
          "By course completion, learners can independently handle preliminary design planning, 2D drawing, 3D visualization, material selection, cost estimation, and professional design presentations across residential and commercial spaces.",
        bullets: [
          "Space planning, zoning, circulation, and ergonomic furniture layouts",
          "AutoCAD 2D drafting: layers, dimensions, plans, elevations, sections, and plots",
          "SketchUp 3D modelling for custom furniture, interiors, and building exteriors",
          "Revit & BIM fundamentals: walls, openings, floors, schedules, and documentation",
          "Lumion lighting, materials, camera framing, renders, and walkthroughs",
          "Material finishes, BOQ costing, budgeting, quotations, and client negotiation",
        ],
        keywords: [
          "AutoCAD 2D Drafting",
          "SketchUp 3D Modelling",
          "Revit BIM Fundamentals",
          "Lumion Rendering Walkthrough",
        ],
        status: "completed",
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      daffodilEcosystem: {
        title: "Learn Beyond the Classroom with the Daffodil Ecosystem",
        summary:
          "Proposed to operate within Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms—using approved campus spaces as a living design-project setting.",
        content:
          "The blueprint proposes using approved interior spaces—such as classrooms, offices, libraries, receptions, or cafeterias—for applied space-planning and capstone design briefs within Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms.\n\nImportant: campus space access, software licences, and lab schedules remain subject to formal written approval prior to launch; no automatic access to all institutes or platforms is implied.",
        bullets: [
          "Part of Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms",
          "Proposed live design briefs covering classrooms, offices, libraries, receptions & cafeterias (subject to approval)",
          "Computer lab and project-review sessions aligned with real design-to-delivery stages",
          "Final capstone portfolio reviewed against practical industry deliverables",
        ],
        keywords: [
          "Daffodil Group ecosystem",
          "28 Institutes",
          "50+ Practical Platforms",
          "Campus Design Capstone",
        ],
        status: "completed",
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      placementService: {
        title: "Your Career Journey with Skill Jobs",
        summary:
          "Receive structured career profiling, CV/LinkedIn/Skill.jobs profile support, portfolio reviews, job matching, freelancing guidance, and 3/6/12-month follow-ups through Skill Jobs.",
        content:
          "Skill Jobs supports learners before and after completion with portfolio development, employer referral pathways, freelancing client-acquisition guidance, entrepreneurship mentoring, and alumni expert sessions. All referrals and opportunities depend on consent, portfolio readiness, and open market vacancies; employment is not guaranteed.",
        bullets: [
          "Career profiling and competency development during the 4-month training",
          "CV, LinkedIn, and Skill.jobs profile optimization before completion",
          "Design portfolio review showcasing floor plans, renders, material boards & BOQs",
          "Job matching, employer referral, and internship/industry networking (no guaranteed job)",
          "Freelancing client-acquisition guidance & design-consultancy business mentoring",
          "Alumni refresher sessions and 3-, 6-, and 12-month career tracking",
        ],
        keywords: [
          "Skill Jobs Career Support",
          "Interior Design Portfolio Review",
          "Freelance Designer Guidance",
          "CV LinkedIn Optimization BD",
        ],
        status: "completed",
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      globalMarketSkillGap: {
        title: "Bridging Bangladesh's Skills Gap with Global Opportunities",
        summary:
          "Both local fit-out firms and global freelance clients demand designers who combine visual storytelling (SketchUp, Lumion, AI tools) with buildable 2D documentation and realistic BOQs.",
        content:
          "Many entry-level designers produce attractive visuals that cannot be built or priced accurately. Integrating AutoCAD drawings, BIM schedules, local material choices, and cost estimates bridges the gap between aesthetic concept and project delivery.",
        bullets: [
          "Complete workflow from client brief and site measurement to BOQ and presentation",
          "Multi-tool fluency across AutoCAD, SketchUp, Revit, Lumion, Photoshop, Excel & AI design tools",
          "Commercial readiness covering budgeting, quotations, and scope-of-work clarity",
        ],
        subSections: [
          {
            heading: "Global Market Scope",
            content:
              "Remote architectural visualization, interior rendering, CAD drafting, and BIM documentation create opportunities alongside studio roles worldwide.",
            bullets: [
              "Junior Interior Designer, 3D Visualizer, CAD Draftsperson & Freelance Visualization",
              "Strong fit for remote deliverables: 2D sets, 3D models, mood boards & rendered walkthroughs",
            ],
          },
          {
            heading: "Bangladesh Skill Gap",
            content:
              "Urban residential, commercial showroom, office, and hospitality projects need designers who pair visual software with accurate local measurements, materials, and BOQs.",
            bullets: [
              "Gap in linking 3D concepts directly to buildable AutoCAD drawings and cost sheets",
              "Need for structured client briefing, scope control, and professional presentations",
            ],
          },
          {
            heading: "Skill Jobs Value Proposition",
            content:
              "70% practical training (84 of 120 hours) culminating in a real-space capstone portfolio reviewed through industry-aligned deliverables.",
            bullets: [
              "8 structured practical projects plus an end-to-end capstone Design Proposal",
              "Can be combined with Construction Management & QS (100h) into the proposed 220-hour Design & Construction track",
            ],
          },
        ],
        sources: [
          {
            label: "Skill.jobs Real Estate Academy Blueprint (Course 01)",
            date: "2026",
            note: "Qualitative industry-alignment summary; no fabricated salary, vacancy, or growth statistics claimed.",
          },
        ],
        keywords: [
          "3D visualization freelance market",
          "interior design skill gap Bangladesh",
          "BOQ and AutoCAD integration",
        ],
        status: "completed",
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      higherStudies: {
        title: "Your Next Step: Higher Studies & Professional Growth",
        summary:
          "Build toward Advanced BIM, Diploma in Architecture, Interior Design, B.Arch, Construction Management, or Architectural Visualization pathways.",
        content:
          "Learners seeking deeper technical mastery can explore the proposed 220-hour Design & Construction track (combining this course with Construction Project Management & QS) or formal degree/diploma programmes. Credit transfer and academic progression always require formal institutional approval and published entry criteria—no automatic credit or admission is implied.",
        bullets: [
          "Specialized tracks: Advanced BIM & Architectural Visualization",
          "Formal education pathways: Diploma in Architecture, Interior Design, B.Arch & Construction Management",
          "Academy pairing: Combine with Course 05 (QS) for the proposed 220-hour Design & Construction certificate",
          "Advisory note: Academic credit or admission requires separate institutional approval",
        ],
        keywords: [
          "Advanced BIM Course",
          "B.Arch Progression Pathway",
          "Architectural Visualization Study",
        ],
        status: "completed",
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      seo: {
        primaryKeyword: "Interior Design Course Bangladesh",
        secondaryKeywords: [
          "AutoCAD Training",
          "SketchUp Course",
          "Lumion Rendering",
          "3D Visualization Course Dhaka",
        ],
        relatedKeywords: [
          "Exterior Design & 3D Modelling",
          "Revit & BIM Fundamentals",
          "Interior BOQ & Cost Estimation",
          "Space Planning & Ergonomics",
          "Materials & Finishes Mood Board",
          "Commercial Showroom & Office Design",
        ],
        longTailKeywords: [
          "4 month interior and exterior design with 3D visualization course Bangladesh",
          "AutoCAD SketchUp Revit Lumion practical training Dhaka",
          "interior design BOQ costing and portfolio course Skill Jobs",
        ],
        hashtags: [
          "#InteriorDesign",
          "#ExteriorDesign",
          "#AutoCAD",
          "#SketchUp",
          "#Lumion",
          "#BIM",
          "#3DVisualization",
          "#SkillJobs",
        ],
        seoMetaTitle: "Interior & Exterior 3D Design | Skill Jobs",
        seoMetaDescription:
          "4-month (120h) Interior & Exterior Design with 3D Visualization course in Bangladesh: AutoCAD, SketchUp, Revit, Lumion, BOQ & portfolio.",
      },
      completedSectionsCount: 6,
      needsReviewCount: 0,
    },
  },

  // =========================================================================
  // COURSE 02: Digital Land Surveying & Aminship
  // =========================================================================
  {
    title: "Digital Land Surveying & Aminship",
    slug: "digital-land-surveying-aminship",
    shortDescription:
      "3-month (100 hours, 75% practical) field-ready course blending traditional Aminship with Auto Level, Total Station, GPS/GNSS/RTK, AutoCAD drawings, QGIS mapping & mouza records.",
    thumbnail:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/3925bf84-76f9-417d-9fd9-4d2bf3388182.jpg",
    instructorDesignation:
      "Professional Surveyor + GIS Expert (Proposed Panel)",
    instructorBio:
      "Proposed panel featuring a professional land surveyor and a GIS specialist, aligned with the academy's proposed Lead Industry Trainer Asma Ul Husna Afrin (Founder & CEO, ASTANA Property Advisory). Final faculty confirmation pending before launch.",
    duration: "3 Months (100 Hours)",
    level: "Beginner",
    courseType: "In-Person",
    language: "English & Bengali",
    description:
      "Skill.jobs – Real Estate, Design, Construction & Property Management Academy (Course 02)\n" +
      "Tagline: From Traditional Aminship to Modern Digital Surveying.\n" +
      "Duration: 100 Hours (25 Sessions × 4 Hours | ~3 Months) | Theory: 25 hrs | Practical: 75 hrs (75%) | Proposed Batch Size: 15–20 Participants\n" +
      "Proposed Fee (Blueprint): BDT 22,000 (Contact for confirmed fee and schedule)\n\n" +
      "Course Objective:\n" +
      "Combine traditional land measurement methods with modern digital surveying and mapping using Total Station, Auto Level, GPS/GNSS/RTK, AutoCAD, and QGIS.\n\n" +
      "Equipment, Software & Facilities (Proposed):\n" +
      "Total Station, Auto Level, GPS/GNSS Receiver, and AutoCAD & QGIS Lab.\n\n" +
      "Practical Training Projects:\n" +
      "• Traditional land measurement and area calculation\n" +
      "• Irregular land measurement exercises\n" +
      "• Auto Level field exercise\n" +
      "• Total Station field survey\n" +
      "• GPS/GNSS data collection\n" +
      "• Mouza map interpretation\n" +
      "• Digital plot and boundary mapping\n" +
      "• Survey report preparation\n\n" +
      "Final Capstone Project:\n" +
      "Survey an assigned plot at Daffodil Smart City or another approved campus area to deliver a complete Field Book, Coordinate Data, Digital Map, Area Calculation, and Survey Report.\n\n" +
      "Important Regulatory Note:\n" +
      "Recruitment to government surveyor or Amin positions remains subject to applicable government recruitment rules and formal educational qualifications.\n\n" +
      makeAssessmentNote(),
    learningOutcomes: [
      "Convert land area units accurately across decimal, katha, bigha, acre, and hectare including irregular plots",
      "Execute traditional chain, tape, offset, compass surveys, and clear field sketching",
      "Operate Auto Level equipment for benchmarks, reduced levels, contours, and levelling logs",
      "Perform Total Station setup, traversing, coordinate capture, angle and distance measurement",
      "Collect GPS, GNSS, and RTK positioning data and import survey records into AutoCAD",
      "Prepare digitized plots, georeferenced maps in QGIS, and interpret dag, khatian, and mouza maps",
    ],
    requirements: [
      "Basic mathematics and computer literacy",
      "Willingness to participate in supervised outdoor field surveys",
    ],
    targetAudience: [
      "Aspiring surveyors, digital Amins, and site survey technicians",
      "Civil, construction, and real estate staff working with plot boundaries and area calculations",
      "Individuals seeking practical Total Station, GNSS, AutoCAD, and QGIS field skills",
    ],
    curriculum: [
      {
        title: "01. Surveying Fundamentals",
        duration: "8 Hours",
        topics: [
          "Types of survey and core surveying principles",
          "Measurement accuracy, sources of error, and field book discipline",
          "Outdoor field safety procedures",
        ],
      },
      {
        title: "02. Land Measurement & Mathematics",
        duration: "8 Hours",
        topics: [
          "Decimal, katha, bigha, acre, and hectare conversions",
          "Area calculation for regular and irregular land plots",
          "Verification checks for field calculations",
        ],
      },
      {
        title: "03. Traditional Aminship",
        duration: "8 Hours",
        topics: [
          "Chain survey and tape measurement techniques",
          "Offsets and compass surveying",
          "Field sketching and boundary documentation",
        ],
      },
      {
        title: "04. Auto Level & Levelling",
        duration: "10 Hours",
        topics: [
          "Benchmarks, reduced levels, and height differences",
          "Contour basics and levelling records",
          "Hands-on Auto Level field exercise",
        ],
      },
      {
        title: "05. Total Station Survey",
        duration: "18 Hours",
        topics: [
          "Equipment setup and stationing",
          "Coordinates, distance, and angle measurements",
          "Traversing and structured data recording",
        ],
      },
      {
        title: "06. GPS, GNSS & RTK",
        duration: "12 Hours",
        topics: [
          "Satellite positioning and coordinate systems",
          "GNSS equipment operation and RTK basics",
          "Accuracy checks and field data collection",
        ],
      },
      {
        title: "07. AutoCAD Survey Drawing",
        duration: "12 Hours",
        topics: [
          "Importing survey data into AutoCAD",
          "Plot drawing and boundary mapping",
          "Area calculation and site plan preparation",
        ],
      },
      {
        title: "08. GIS & Digital Mapping",
        duration: "8 Hours",
        topics: [
          "QGIS fundamentals, layers, and georeferencing",
          "Digitization and spatial data workflows",
          "Digital map preparation and presentation",
        ],
      },
      {
        title: "09. Land Records & Mouza Maps",
        duration: "6 Hours",
        topics: [
          "Dag number, khatian, and mouza map basics",
          "Cadastral map interpretation",
          "Boundary verification principles",
        ],
      },
      {
        title: "10. Final Field Survey Project",
        duration: "10 Hours",
        topics: [
          "Field data collection on an approved campus site",
          "Digital mapping and area calculation",
          "Complete survey report and assessment",
        ],
      },
    ],
    careerFramework: {
      jobMarket: {
        title: "Where Can This Course Take Your Career?",
        summary:
          "Construction firms, real estate developers, land consultancies, and engineering teams in Bangladesh need technicians skilled in both traditional Aminship calculations and modern Total Station, GNSS, AutoCAD, and QGIS workflows.",
        content:
          "Combining 75 hours of practical field and lab training with cadastral record literacy prepares learners for entry-level surveying support roles or independent survey service work. Recruitment to government surveyor or Amin positions remains strictly governed by applicable government recruitment rules and educational qualifications.",
        bullets: [
          "Assistant Surveyor & Site Survey Technician — Field measurements, levelling & data logging",
          "Digital Amin — Irregular plot area calculation, mouza interpretation & boundary verification support",
          "Total Station Operator — Traversing, coordinate capture & site stakeout assistance",
          "GIS Assistant & Survey Draftsperson — AutoCAD plot drawings & QGIS digitization",
          "Independent Survey Service Provider — Private plot measurement & mapping documentation",
        ],
        keywords: [
          "Digital Land Survey Course Bangladesh",
          "Aminship Training",
          "Total Station Course",
          "GIS Mapping Training BD",
        ],
        status: "completed",
        sources: [
          {
            label: "Skill.jobs Real Estate, Design & Construction Academy Curriculum Blueprint (Course 02)",
            date: "2026",
            note: "Proposed 100-hour curriculum plan; government surveyor/Amin recruitment requires relevant rules and educational qualifications.",
          },
        ],
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      skillsOutcomes: {
        title: "What Skills and Expertise Will You Gain?",
        summary:
          "Complete 100 guided hours (25h theory, 75h practical) spanning chain/tape Aminship, Auto Level, Total Station, GPS/GNSS/RTK, AutoCAD survey drafting, QGIS mapping, and mouza map interpretation.",
        content:
          "Graduates gain foundational professional capability to operate traditional and digital surveying instruments, calculate land areas accurately, prepare digital maps, and assemble structured survey reports.",
        bullets: [
          "Unit conversions (decimal, katha, bigha, acre, hectare) & irregular land calculations",
          "Traditional chain, tape, offset, compass surveying & field books",
          "Auto Level benchmarking, reduced levels, contours & levelling logs",
          "Total Station traversing, coordinate collection & angle/distance surveying",
          "GPS/GNSS/RTK satellite positioning & spatial data checks",
          "AutoCAD plot/boundary drafting, QGIS georeferencing & mouza/dag/khatian reading",
        ],
        keywords: [
          "Total Station Survey",
          "GPS GNSS RTK Training",
          "AutoCAD Survey Drawing",
          "Mouza Map Khatian Interpretation",
        ],
        status: "completed",
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      daffodilEcosystem: {
        title: "Learn Beyond the Classroom with the Daffodil Ecosystem",
        summary:
          "Proposed to leverage Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms for supervised campus land, road, and site surveying exercises.",
        content:
          "The blueprint proposes field survey capstone work at Daffodil Smart City or another approved campus area—giving learners realistic road, boundary, and terrain datasets within Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms.\n\nImportant: field site access, survey hardware (Total Station, Auto Level, GNSS), and GIS lab licences require formal approval prior to launch; no automatic access to all institutes or platforms is implied.",
        bullets: [
          "Part of Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms",
          "Proposed campus land, road, and site measurement exercises (subject to approval)",
          "Dedicated lab workflow connecting outdoor instrument data to AutoCAD and QGIS",
          "Deliverables include Field Book, Coordinate Data, Digital Map & Survey Report",
        ],
        keywords: [
          "Daffodil Group ecosystem",
          "28 Institutes",
          "50+ Practical Platforms",
          "Campus Field Survey",
        ],
        status: "completed",
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      placementService: {
        title: "Your Career Journey with Skill Jobs",
        summary:
          "Prepare for field-surveying and GIS roles through Skill Jobs' career profiling, CV/LinkedIn/Skill.jobs optimization, capstone portfolio review, job matching, and alumni check-ins.",
        content:
          "Before and after completion, learners receive guidance on presenting real field-book and digital-map deliverables, employer referral pathways, independent service business planning, and 3/6/12-month follow-ups. Opportunities depend on consent and active market openings; no job or government appointment is guaranteed.",
        bullets: [
          "Career profiling and practical competency development during the 3-month programme",
          "CV, LinkedIn, and Skill.jobs profile setup showcasing instrument & GIS skills",
          "Portfolio packaging with sample AutoCAD plots, QGIS maps & survey reports",
          "Job matching, employer referral, and industry networking (no job guarantee)",
          "Guidance for independent survey service providers & entrepreneurship mentoring",
          "Alumni refresher sessions and 3-, 6-, and 12-month career tracking",
        ],
        keywords: [
          "Skill Jobs Career Support",
          "Survey Technician Portfolio",
          "GIS Assistant CV Support",
          "Surveyor Job Prep BD",
        ],
        status: "completed",
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      globalMarketSkillGap: {
        title: "Bridging Bangladesh's Skills Gap with Global Opportunities",
        summary:
          "Modern land disputes, infrastructure projects, and urban plots require technicians who can bridge traditional Aminship calculations with digital coordinates, CAD boundaries, and GIS layers.",
        content:
          "Relying solely on manual tape sketches leaves boundary work error-prone and hard to verify, while operating digital instruments without khatian/mouza literacy misses legal record context. Combining both disciplines addresses an acute operational need.",
        bullets: [
          "Seamless bridge from chain/tape Aminship to Total Station & GNSS/RTK workflows",
          "Digital deliverables in AutoCAD and QGIS backed by structured field books",
          "Practical literacy in dag numbers, khatians, and mouza map interpretation",
        ],
        subSections: [
          {
            heading: "Global Market Scope",
            content:
              "Geomatics, GIS digitization, remote-sensing prep, and CAD survey drafting underpin construction and infrastructure sectors globally.",
            bullets: [
              "Total Station Operator, Site Survey Technician, GIS Assistant & Survey Draftsperson",
              "Transferable digital workflow: field coordinates → AutoCAD → QGIS layers",
            ],
          },
          {
            heading: "Bangladesh Skill Gap",
            content:
              "Local plot measurements and real estate developments frequently need technicians comfortable with both katha/bigha/decimal conversions and digital boundary mapping.",
            bullets: [
              "Gap between traditional Aminship practices and modern Total Station/GNSS accuracy",
              "Need for verifiable digital survey reports alongside mouza map checks",
            ],
          },
          {
            heading: "Skill Jobs Value Proposition",
            content:
              "75% practical hands-on ratio (75 of 100 hours) linking outdoor equipment practice directly to AutoCAD/QGIS labs and a full capstone Survey Report.",
            bullets: [
              "Can be paired with Course 03 (Land Management & Property Law) in the proposed 148-hour Land & Property Management track",
              "Transparent assessment weighting practical assignments (30%) and capstone field project (35%)",
            ],
          },
        ],
        sources: [
          {
            label: "Skill.jobs Real Estate Academy Blueprint (Course 02)",
            date: "2026",
            note: "Qualitative industry-alignment summary; no fabricated salary, vacancy, or growth statistics claimed.",
          },
        ],
        keywords: [
          "digital surveying skill gap Bangladesh",
          "Total Station and Aminship integration",
          "QGIS land mapping",
        ],
        status: "completed",
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      higherStudies: {
        title: "Your Next Step: Higher Studies & Professional Growth",
        summary:
          "Progress toward Diploma in Surveying, Civil Engineering, Geomatics, GIS, Remote Sensing, or Advanced Land Surveying programmes.",
        content:
          "Learners can combine this course with Land Management, Documentation & Property Law (48h) under the proposed 148-hour Land & Property Management track, or pursue formal surveying/engineering education. Government surveyor/Amin employment depends on applicable recruitment rules and formal qualifications, and credit transfer requires institutional approval.",
        bullets: [
          "Formal pathways: Diploma in Surveying, Civil Engineering & Geomatics",
          "Technical specializations: GIS, Remote Sensing & Advanced Land Surveying",
          "Academy pairing: Combine with Course 03 for the proposed 148-hour Land & Property Management certificate",
          "Regulatory note: Government surveyor/Amin posts follow official recruitment rules & educational criteria",
        ],
        keywords: [
          "Diploma in Surveying Bangladesh",
          "Geomatics GIS Remote Sensing",
          "Civil Engineering Progression",
        ],
        status: "completed",
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      seo: {
        primaryKeyword: "Digital Land Survey Course Bangladesh",
        secondaryKeywords: [
          "Aminship Training",
          "Total Station Course",
          "GIS Mapping",
          "Land Measurement Training",
        ],
        relatedKeywords: [
          "GPS GNSS RTK Survey Training",
          "Auto Level & Levelling Course",
          "AutoCAD Survey Drawing",
          "QGIS Digital Mapping",
          "Mouza Map & Khatian Interpretation",
          "Decimal Katha Bigha Calculation",
        ],
        longTailKeywords: [
          "3 month digital land surveying and aminship course Bangladesh",
          "Total Station Auto Level GPS GNSS and QGIS practical training Dhaka",
          "traditional aminship to digital surveying course Skill Jobs",
        ],
        hashtags: [
          "#LandSurveying",
          "#Aminship",
          "#TotalStation",
          "#GNSS",
          "#GIS",
          "#QGIS",
          "#DigitalMapping",
          "#SkillJobs",
        ],
        seoMetaTitle: "Digital Land Surveying & Aminship | Skill Jobs",
        seoMetaDescription:
          "3-month (100h) Digital Land Surveying & Aminship course in Bangladesh: Total Station, Auto Level, GPS/GNSS, AutoCAD, QGIS & mouza maps.",
      },
      completedSectionsCount: 6,
      needsReviewCount: 0,
    },
  },

  // =========================================================================
  // COURSE 03: Land Management, Documentation & Property Law
  // =========================================================================
  {
    title: "Land Management, Documentation & Property Law",
    slug: "land-management-documentation-property-law",
    shortDescription:
      "2-month (48 hours) practical course covering CS/SA/RS/BS khatians, dag & mouza maps, deeds, e-mutation, Bangladesh property laws & due-diligence checklists.",
    thumbnail:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/a7a34da9-991b-465a-a11f-f314e0eb1687.jpg",
    instructorDesignation:
      "Land Law Advocate + Land Administration Expert (Proposed Panel)",
    instructorBio:
      "Proposed panel pairing a qualified Land Law Advocate with a Land Administration Expert to keep legal modules aligned with current Bangladesh legislation. Final instructor confirmations pending prior to launch.",
    duration: "2 Months (48 Hours)",
    level: "Beginner",
    courseType: "In-Person",
    language: "English & Bengali",
    description:
      "Skill.jobs – Real Estate, Design, Construction & Property Management Academy (Course 03)\n" +
      "Tagline: Understand Ownership. Verify Documents. Minimize Property Risks.\n" +
      "Duration: 48 Hours (16 Sessions × 3 Hours | ~2 Months) | Theory: 20 hrs | Practical: 28 hrs (~58%) | Proposed Batch Size: 25–30 Participants\n" +
      "Proposed Fee (Blueprint): BDT 12,000 (Contact for confirmed fee and schedule)\n\n" +
      "Course Objective:\n" +
      "Build practical understanding of Bangladesh land administration, ownership records, deeds, khatians, mutation (namjari), inheritance principles, property transfers, and legal risk identification.\n\n" +
      "Relevant Digital Platforms & Tools:\n" +
      "Ministry of Land (digital land services), RAJUK (building & development regulations), Bangladesh Laws (relevant legislation), Microsoft Excel (property records tracking), and Digital Document Management workflows.\n\n" +
      "Practical Training Projects:\n" +
      "• Deed and khatian record analysis\n" +
      "• Dag number and mouza map comparison\n" +
      "• Constructing an ownership chain/timeline\n" +
      "• E-mutation application workflow practice\n" +
      "• Pre-purchase property verification checklist\n" +
      "• Identifying potential legal risks and inconsistencies\n" +
      "• Assembling a complete Property Documentation File\n\n" +
      "Property Verification Framework:\n" +
      "Seller & Ownership Identification → Deed & Ownership Chain Review → Khatian & Mouza Map Review → Mutation, Tax & Possession Review → Encumbrance & Dispute Assessment → Qualified Legal Review → Property Transaction Decision.\n\n" +
      "Final Capstone Project:\n" +
      "Review a complete sample property file to deliver an Ownership Timeline, Document Verification Checklist, Risk Register, and Property Due Diligence Report.\n\n" +
      "Important Legal Disclaimer:\n" +
      "This course does NOT authorize or license anyone to practice as a lawyer or advocate. Legal modules must be taught and kept updated through a qualified advocate in accordance with current law.\n\n" +
      makeAssessmentNote(),
    learningOutcomes: [
      "Navigate Bangladesh's land administration hierarchy, offices, record authorities, and registration system",
      "Compare CS, SA, RS, and BS/BRS khatians alongside dag numbers and mouza maps",
      "Trace ownership chains across sale, gift, lease, partition deeds, and power of attorney documents",
      "Outline e-mutation, land development tax, and digital land record application steps",
      "Recognize key principles of property transfer, registration, tenancy, and inheritance laws",
      "Build structured property documentation files, verification checklists, and due-diligence risk registers",
    ],
    requirements: [
      "Open to landowners, property professionals, entrepreneurs, and law or business students",
      "Basic computer literacy recommended for digital land services practice",
    ],
    targetAudience: [
      "Landowners and entrepreneurs verifying property records before buying or developing",
      "Property administration, acquisition, and estate management staff",
      "Law and business students seeking practical Bangladesh land-documentation workflows",
    ],
    curriculum: [
      {
        title: "01. Land Administration",
        duration: "4 Hours",
        topics: [
          "Bangladesh land administration structure",
          "Land offices and record authorities",
          "Overview of the registration system",
        ],
      },
      {
        title: "02. Land Ownership",
        duration: "4 Hours",
        topics: [
          "Types of ownership and possession",
          "Private land, government land, and leasehold",
          "Jointly owned property fundamentals",
        ],
      },
      {
        title: "03. Land Records",
        duration: "6 Hours",
        topics: [
          "CS, SA, RS, and BS/BRS khatian overview",
          "Dag numbers and mouza maps",
          "Cross-period record comparison",
        ],
      },
      {
        title: "04. Deed & Registration",
        duration: "6 Hours",
        topics: [
          "Sale, gift, lease, and partition deeds",
          "Power of attorney fundamentals",
          "Tracing a complete ownership chain",
        ],
      },
      {
        title: "05. Mutation & Digital Services",
        duration: "6 Hours",
        topics: [
          "E-mutation and land development tax",
          "Digital land records portals",
          "Online application process walkthrough",
        ],
      },
      {
        title: "06. Property Law",
        duration: "6 Hours",
        topics: [
          "Transfer of Property Act & Registration Act overview",
          "State Acquisition and Tenancy Act basics",
          "Inheritance principles (reviewed by qualified counsel)",
        ],
      },
      {
        title: "07. Property Due Diligence",
        duration: "6 Hours",
        topics: [
          "Ownership verification and document inconsistencies",
          "Encumbrances and common dispute triggers",
          "Recognizing fraud indicators",
        ],
      },
      {
        title: "08. Acquisition & Agreements",
        duration: "4 Hours",
        topics: [
          "Land acquisition fundamentals",
          "Lease and developer-landowner agreements",
          "Essential transaction documentation",
        ],
      },
      {
        title: "09. Documentation Workshop",
        duration: "4 Hours",
        topics: [
          "Sample document analysis and ownership timeline",
          "Verification checklist practice",
          "Applied case study review",
        ],
      },
      {
        title: "10. Final Assessment",
        duration: "2 Hours",
        topics: [
          "Property documentation & due-diligence report",
          "Risk register and presentation",
        ],
      },
    ],
    careerFramework: {
      jobMarket: {
        title: "Where Can This Course Take Your Career?",
        summary:
          "Real estate developers, corporate estate teams, property advisory firms, and landowners in Bangladesh need organized documentation staff who can check khatians, trace deeds, flag risk indicators, and prepare files for formal legal review.",
        content:
          "Structured land documentation reduces transaction errors and saves time before engaging qualified advocates for final legal opinion. This course prepares administrative and advisory support roles—it does not authorize anyone to practice as a lawyer or issue binding legal opinions.",
        bullets: [
          "Land Documentation Assistant — Organizing deeds, khatians, timelines & digital files",
          "Property Administration Executive — Tracking mutations, land development tax & compliance logs",
          "Land Acquisition Assistant — Pre-purchase checklists, mouza checks & agreement files",
          "Estate Management Officer — Maintaining lease, ownership & possession records",
          "Property Advisory Support Executive — Preliminary verification before qualified legal review",
        ],
        keywords: [
          "Land Management Course Bangladesh",
          "Property Law Training",
          "Land Documentation Course",
          "Mutation Training BD",
        ],
        status: "completed",
        sources: [
          {
            label: "Skill.jobs Real Estate, Design & Construction Academy Curriculum Blueprint (Course 03)",
            date: "2026",
            note: "Proposed 48-hour curriculum plan; does not license legal practice or guarantee employment.",
          },
        ],
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      skillsOutcomes: {
        title: "What Skills and Expertise Will You Gain?",
        summary:
          "Complete 48 practical hours (20h theory, 28h practical) covering CS/SA/RS/BS khatians, deeds, e-mutation, Bangladesh property law awareness, and end-to-end due-diligence files.",
        content:
          "Learners build capability to read land records accurately, run structured preliminary verifications, flag potential legal/fraud risks early, and maintain disciplined property documentation systems ready for qualified advocate review.",
        bullets: [
          "Compare CS, SA, RS, and BS/BRS khatians with dag numbers and mouza maps",
          "Review sale, gift, lease, partition deeds, and power of attorney chains",
          "Navigate digital land portals (Ministry of Land, RAJUK, Bangladesh Laws)",
          "Walk through e-mutation and land development tax verification steps",
          "Identify document inconsistencies, encumbrances, disputes, and fraud indicators",
          "Compile Ownership Timelines, Verification Checklists, Risk Registers & Due Diligence Reports",
        ],
        keywords: [
          "CS SA RS BS Khatian",
          "E-Mutation Namjari Training",
          "Property Due Diligence Checklist",
          "Deed Ownership Chain Review",
        ],
        status: "completed",
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      daffodilEcosystem: {
        title: "Learn Beyond the Classroom with the Daffodil Ecosystem",
        summary:
          "Proposed within Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms using anonymized property documentation cases.",
        content:
          "Documentation workshops use anonymized sample files and structured verification checklists so learners practice spotting inconsistencies safely without handling live private records.\n\nImportant: all case files, lab access, and proposed collaboration arrangements within Daffodil Group's 28 Institutes and 50+ Practical Platforms require written approval before launch; no automatic access is implied.",
        bullets: [
          "Part of Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms",
          "Proposed anonymized property documentation case workshops (subject to approval)",
          "Digital tracking templates using Microsoft Excel & document-management workflows",
          "Structured capstone review producing a complete Property Due Diligence Report",
        ],
        keywords: [
          "Daffodil Group ecosystem",
          "28 Institutes",
          "50+ Practical Platforms",
          "Property Documentation Workshop",
        ],
        status: "completed",
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      placementService: {
        title: "Your Career Journey with Skill Jobs",
        summary:
          "Prepare for property administration, acquisition, and documentation support roles through Skill Jobs' career profiling, CV/LinkedIn/Skill.jobs reviews, portfolio packaging, and alumni follow-ups.",
        content:
          "Skill Jobs guides learners on presenting anonymized sample documentation checklists, distinguishing administrative training from licensed legal practice, and connecting with relevant openings through consent-based referrals. No job or promotion is guaranteed.",
        bullets: [
          "Career profiling & competency alignment during the 2-month training",
          "CV, LinkedIn, and Skill.jobs profile development prior to completion",
          "Portfolio packaging with sample Ownership Timeline & Due Diligence Checklist",
          "Job matching, employer referral, and networking (subject to consent & open roles)",
          "Advisory support for landowners & property-service entrepreneurs",
          "Alumni refresher sessions and 3-, 6-, and 12-month career tracking",
        ],
        keywords: [
          "Skill Jobs Career Support",
          "Land Documentation Portfolio",
          "Property Admin Job Prep",
          "CV Review Bangladesh",
        ],
        status: "completed",
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      globalMarketSkillGap: {
        title: "Bridging Bangladesh's Skills Gap with Global Opportunities",
        summary:
          "Transparent, auditable property documentation reduces land disputes and speeds up real estate transactions—both in local developments and diaspora-owned asset management.",
        content:
          "Skipping ownership-chain verification or relying on incomplete khatian records exposes buyers and developers to costly disputes. Structured checklists bridge preliminary verification with formal legal review by qualified advocates.",
        bullets: [
          "7-step Property Verification Framework from seller ID to qualified legal review",
          "Hands-on familiarity with digital land services (Ministry of Land, RAJUK, Bangladesh Laws)",
          "Clear boundary between administrative due diligence and licensed legal advocacy",
        ],
        subSections: [
          {
            heading: "Global Market Scope",
            content:
              "Standardized title-support, estate administration, and due-diligence documentation practices apply across real estate firms and cross-border property management.",
            bullets: [
              "Property administration, land acquisition support & compliance coordination tracks",
              "High value for diaspora landowners seeking organized Bangladesh documentation files",
            ],
          },
          {
            heading: "Bangladesh Skill Gap",
            content:
              "Buyers, developers, and SME teams frequently lack trained staff who can compare CS/SA/RS/BS khatians against deeds, mutations, and tax receipts before closing.",
            bullets: [
              "Need for consistent ownership-chain timelines and risk registers",
              "Gap in operational familiarity with e-mutation and digital land record systems",
            ],
          },
          {
            heading: "Skill Jobs Value Proposition",
            content:
              "Concise 48-hour applied workshop (~58% practical) anchored by a Land Law Advocate + Land Administration Expert panel (proposed).",
            bullets: [
              "Pairs cleanly with Course 02 (Digital Land Surveying) in the proposed 148-hour Land & Property Management track",
              "Capstone produces a reusable Property Due Diligence Report template",
            ],
          },
        ],
        sources: [
          {
            label: "Skill.jobs Real Estate Academy Blueprint (Course 03)",
            date: "2026",
            note: "Qualitative industry-alignment summary; no fabricated legal rulings, vacancy counts, or dispute statistics claimed.",
          },
        ],
        keywords: [
          "property due diligence skill gap Bangladesh",
          "khatian and deed verification",
          "digital land records training",
        ],
        status: "completed",
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      higherStudies: {
        title: "Your Next Step: Higher Studies & Professional Growth",
        summary:
          "Explore formal pathways in LLB, Land Administration, Real Estate Management, Corporate Compliance, or Business Law after building practical documentation literacy.",
        content:
          "This certificate is strictly non-licensing—it does not authorize practice as an advocate/lawyer. Learners pursuing legal credentials must meet published entry criteria for formal LLB and bar requirements. No automatic academic credit, admission preference, or exemption is included.",
        bullets: [
          "Formal study pathways: LLB, Land Administration & Real Estate Management",
          "Related fields: Corporate Compliance & Business Law",
          "Academy pairing: Combine with Course 02 (Surveying) for the proposed 148-hour Land & Property Management certificate",
          "Legal disclaimer: Does not authorize practicing as a lawyer; legal updates require a qualified advocate",
        ],
        keywords: [
          "LLB Progression Bangladesh",
          "Land Administration Study",
          "Corporate Compliance Property Law",
        ],
        status: "completed",
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      seo: {
        primaryKeyword: "Land Management Course Bangladesh",
        secondaryKeywords: [
          "Property Law Training",
          "Land Documentation",
          "Mutation Training",
          "Property Due Diligence",
        ],
        relatedKeywords: [
          "CS SA RS BS Khatian Verification",
          "Deed & Ownership Chain Analysis",
          "E-Mutation & Land Development Tax",
          "Dag Number & Mouza Map Review",
          "Developer Landowner Agreement Basics",
          "Bangladesh Land Administration",
        ],
        longTailKeywords: [
          "2 month land management documentation and property law course Bangladesh",
          "practical khatian deed e-mutation and due diligence training Dhaka",
          "property verification checklist and risk register course Skill Jobs",
        ],
        hashtags: [
          "#LandManagement",
          "#PropertyLaw",
          "#LandDocumentation",
          "#Khatian",
          "#Mutation",
          "#PropertyVerification",
          "#SkillJobs",
        ],
        seoMetaTitle: "Land Management & Property Law | Skill Jobs",
        seoMetaDescription:
          "2-month (48h) Land Management, Documentation & Property Law course in Bangladesh: CS/SA/RS/BS khatians, deeds, e-mutation & due diligence.",
      },
      completedSectionsCount: 6,
      needsReviewCount: 0,
    },
  },

  // =========================================================================
  // COURSE 04: Real Estate Brokerage & Realtor Mastery
  // =========================================================================
  {
    title: "Real Estate Brokerage & Realtor Mastery",
    slug: "real-estate-brokerage-realtor-mastery",
    shortDescription:
      "2-month (48 hours, ~71% practical) sales & brokerage course covering listings, pricing, prospecting, site visits, negotiation, Odoo/HubSpot CRM pipelines & agency ethics.",
    thumbnail:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/2ba9197d-b209-4cdb-8070-411082900797.jpg",
    instructorDesignation:
      "Lead Trainer + Real Estate Sales Expert (Proposed Panel)",
    instructorBio:
      "Proposed panel led by Lead Industry Trainer Asma Ul Husna Afrin (Founder & CEO, ASTANA Property Advisory) alongside a Real Estate Sales Expert. Final faculty assignments confirmed prior to cohort launch.",
    duration: "2 Months (48 Hours)",
    level: "Beginner",
    courseType: "In-Person",
    language: "English & Bengali",
    description:
      "Skill.jobs – Real Estate, Design, Construction & Property Management Academy (Course 04)\n" +
      "Tagline: Become a Professional Property Advisor, Sales Expert & Negotiator.\n" +
      "Duration: 48 Hours (16 Sessions × 3 Hours | ~2 Months) | Theory: 14 hrs | Practical: 34 hrs (~71%) | Proposed Batch Size: 25–30 Participants\n" +
      "Proposed Fee (Blueprint): BDT 12,000 (Contact for confirmed fee and schedule)\n\n" +
      "Course Objective:\n" +
      "Develop practical skills in real estate sales, property listing, client acquisition, consultative negotiation, CRM pipeline management, commission-based operations, and ethical brokerage management.\n\n" +
      "Software & Tools:\n" +
      "Odoo CRM, HubSpot CRM, Microsoft Excel, Canva, WhatsApp Business, Property Listing Platforms, and AI-assisted Sales Tools.\n\n" +
      "Practical Training Projects:\n" +
      "• Property Listing Profile creation\n" +
      "• Customer Needs Assessment\n" +
      "• Buyer-Seller Matching Exercise\n" +
      "• Property Sales Presentation\n" +
      "• Mock Site Visit\n" +
      "• Negotiation Role-play\n" +
      "• CRM Sales Pipeline build\n" +
      "• Brokerage Business Plan\n\n" +
      "Conceptual Real Estate Sales Process:\n" +
      "Lead Generation → Customer Qualification → Property Matching → Site Visit → Negotiation → Deal Closing → After-sales & Referral.\n" +
      "(Note: conceptual workflow only; does not represent measured market conversion rates.)\n\n" +
      "Final Capstone Project:\n" +
      "Prepare a complete Listing, Market Comparison, Sales Pitch, Customer Qualification, Negotiation Simulation, CRM Pipeline, and Brokerage Proposal for a sample property.\n\n" +
      makeAssessmentNote(),
    learningOutcomes: [
      "Structure property listings with comparative pricing, photography basics, and presentation decks",
      "Prospect, profile buyer personas, qualify leads, and build referral networks systematically",
      "Conduct professional site visits, property demonstrations, and consultative client briefings",
      "Handle buyer/seller objections, negotiate terms ethically, and structure closing steps",
      "Manage lead stages, follow-ups, forecasting, and conversion reporting in Odoo or HubSpot CRM",
      "Draft commission structures, brokerage agreements, disclosures, and agency setup plans",
    ],
    requirements: [
      "Basic communication skills",
      "Interest in property advisory, real estate sales, leasing, or brokerage entrepreneurship",
    ],
    targetAudience: [
      "Aspiring real estate sales executives, property consultants, and leasing officers",
      "Independent brokers seeking structured CRM, pricing, and disclosure practices",
      "Business development professionals transitioning into property sales and negotiation",
    ],
    curriculum: [
      {
        title: "01. Real Estate Industry",
        duration: "4 Hours",
        topics: [
          "Property market structure and key stakeholders",
          "Developers, brokers, buyers, and sellers",
          "Brokerage business models",
        ],
      },
      {
        title: "02. Property Knowledge",
        duration: "4 Hours",
        topics: [
          "Residential, commercial, industrial, and rental categories",
          "Amenities and location evaluation",
          "Mapping buyer requirements to property specs",
        ],
      },
      {
        title: "03. Listing & Pricing",
        duration: "6 Hours",
        topics: [
          "Property listing structure and market comparison",
          "Pricing strategy fundamentals",
          "Listing photography and presentation design",
        ],
      },
      {
        title: "04. Customer Acquisition",
        duration: "4 Hours",
        topics: [
          "Prospecting and buyer persona building",
          "Lead qualification and customer databases",
          "Referral generation systems",
        ],
      },
      {
        title: "05. Property Presentation",
        duration: "4 Hours",
        topics: [
          "Site visit planning and walkthrough flow",
          "Property demonstration techniques",
          "Client briefing and presentation skills",
        ],
      },
      {
        title: "06. Sales Psychology",
        duration: "6 Hours",
        topics: [
          "Customer behaviour and consultative selling",
          "Trust building and ethical sales communication",
          "Structured follow-up cadence",
        ],
      },
      {
        title: "07. Negotiation Mastery",
        duration: "6 Hours",
        topics: [
          "Negotiation preparation and objection handling",
          "Price negotiation and deal structuring",
          "Closing techniques",
        ],
      },
      {
        title: "08. CRM & Sales Pipeline",
        duration: "6 Hours",
        topics: [
          "Lead stages and CRM activities (Odoo/HubSpot)",
          "Follow-up scheduling and sales forecasting",
          "Conversion reporting",
        ],
      },
      {
        title: "09. Brokerage Business",
        duration: "4 Hours",
        topics: [
          "Commission structures and brokerage agreements",
          "Business ethics and transparent disclosures",
          "Basics of agency setup",
        ],
      },
      {
        title: "10. Final Sales Simulation",
        duration: "4 Hours",
        topics: [
          "Property pitch and negotiation role-play",
          "CRM pipeline report and transaction coordination",
          "Capstone brokerage proposal presentation",
        ],
      },
    ],
    careerFramework: {
      jobMarket: {
        title: "Where Can This Course Take Your Career?",
        summary:
          "Developers, brokerage agencies, leasing firms, and property platforms in Bangladesh seek structured sales executives, property consultants, and client relationship managers trained in CRM pipelines and ethical negotiation.",
        content:
          "Moving beyond informal word-of-mouth selling, modern property advisory demands documented market comparisons, disciplined follow-up in CRM tools, transparent commission disclosures, and consultative site visits. Actual compensation and commissions vary by employer and market conditions.",
        bullets: [
          "Real Estate Sales Executive — Prospecting, qualification, site visits & closing support",
          "Property Consultant — Needs assessment, buyer-seller matching & comparative pricing",
          "Leasing Executive — Residential & commercial rental listings and client coordination",
          "Business Development Officer & Client Relationship Manager — Pipeline management & referrals",
          "Independent Property Broker — Ethical commission agreements & brokerage agency setup",
        ],
        keywords: [
          "Real Estate Brokerage Course Bangladesh",
          "Realtor Training Dhaka",
          "Property Sales Course",
          "Real Estate CRM Training",
        ],
        status: "completed",
        sources: [
          {
            label: "Skill.jobs Real Estate, Design & Construction Academy Curriculum Blueprint (Course 04)",
            date: "2026",
            note: "Proposed 48-hour curriculum plan; no commission, income, or placement guarantee is implied.",
          },
        ],
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      skillsOutcomes: {
        title: "What Skills and Expertise Will You Gain?",
        summary:
          "Complete 48 practical hours (14h theory, 34h practical) building skills in listing creation, consultative selling, mock site visits, negotiation role-play, Odoo/HubSpot CRM pipelines, and brokerage planning.",
        content:
          "Graduates gain foundational skills to present properties professionally, manage client acquisition, run structured negotiations, track deals in CRM software, and operate commission-based brokerage workflows ethically.",
        bullets: [
          "Property listing profiles, comparative pricing & presentation decks",
          "Buyer personas, lead qualification & referral database management",
          "Site visit planning, consultative selling & objection handling",
          "Price negotiation, deal structuring & closing role-plays",
          "Odoo CRM & HubSpot CRM pipelines, forecasting & conversion tracking",
          "Commission structures, agreements, disclosures & brokerage business plans",
        ],
        keywords: [
          "Odoo HubSpot Real Estate CRM",
          "Property Negotiation Role-Play",
          "Brokerage Business Plan",
          "Consultative Property Selling",
        ],
        status: "completed",
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      daffodilEcosystem: {
        title: "Learn Beyond the Classroom with the Daffodil Ecosystem",
        summary:
          "Proposed within Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms using role-play property presentation and sales simulation labs.",
        content:
          "Hands-on role-plays—covering mock site visits, buyer-seller matching, and negotiation simulations—give learners safe rehearsal before advising real clients.\n\nImportant: campus room access, site visits, and CRM lab environments within Daffodil Group's 28 Institutes and 50+ Practical Platforms require written approval before launch; no automatic access is implied.",
        bullets: [
          "Part of Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms",
          "Proposed property presentation & sales simulation exercises (subject to approval)",
          "CRM lab practice with Odoo CRM, HubSpot CRM, WhatsApp Business & Canva",
          "Capstone brokerage proposal reviewed against real sales-process stages",
        ],
        keywords: [
          "Daffodil Group ecosystem",
          "28 Institutes",
          "50+ Practical Platforms",
          "Real Estate Sales Simulation",
        ],
        status: "completed",
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      placementService: {
        title: "Your Career Journey with Skill Jobs",
        summary:
          "Prepare for real estate sales and brokerage roles through Skill Jobs' career profiling, CV/LinkedIn/Skill.jobs setup, portfolio reviews, employer referrals, and entrepreneurship mentoring.",
        content:
          "Learners build a tangible brokerage capstone portfolio alongside CV/LinkedIn positioning and receive mentorship options for independent brokerage or agency careers. Referrals depend on consent and available opportunities; employment or deal volume is not guaranteed.",
        bullets: [
          "Career profiling & competency development during the 2-month course",
          "CV, LinkedIn, and Skill.jobs profile creation highlighting CRM & negotiation work",
          "Capstone portfolio packaging: Listing, Market Comparison, Pitch & CRM Pipeline",
          "Job matching, employer referral, and industry networking (no job guarantee)",
          "Entrepreneurship mentoring for independent property brokers & agencies",
          "Alumni expert sessions and 3-, 6-, and 12-month career tracking",
        ],
        keywords: [
          "Skill Jobs Career Support",
          "Property Consultant Portfolio",
          "Brokerage Mentoring BD",
          "Sales Executive Job Prep",
        ],
        status: "completed",
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      globalMarketSkillGap: {
        title: "Bridging Bangladesh's Skills Gap with Global Opportunities",
        summary:
          "Property buyers expect transparent pricing comparisons, professional digital presentations, clear disclosures, and responsive CRM follow-up—standards shared across local and international brokerages.",
        content:
          "Informal, high-pressure selling erodes buyer trust and loses leads after initial inquiry. Teaching structured qualification, consultative selling, CRM pipelines, and ethical disclosures upgrades real estate advisory professionalism.",
        bullets: [
          "Structured 7-stage conceptual sales process from lead capture to referral",
          "Hands-on fluency with Odoo CRM, HubSpot CRM, WhatsApp Business & AI sales tools",
          "Clear emphasis on brokerage ethics, agreements, and transparent disclosures",
        ],
        subSections: [
          {
            heading: "Global Market Scope",
            content:
              "Structured brokerage, leasing advisory, and CRM-driven property sales pipelines are core roles across residential and commercial markets globally.",
            bullets: [
              "Property Consultant, Leasing Executive, Sales Executive & CRM Coordinator",
              "Strong foundation for international property-management or remote CRM support roles",
            ],
          },
          {
            heading: "Bangladesh Skill Gap",
            content:
              "Urban apartment, land, and commercial sales teams often rely on unsystematic follow-ups rather than documented qualification and CRM forecasting.",
            bullets: [
              "Need for comparable market analysis, professional listing decks & disclosure discipline",
              "Gap in disciplined lead nurturing across WhatsApp Business and CRM pipelines",
            ],
          },
          {
            heading: "Skill Jobs Value Proposition",
            content:
              "~71% practical hands-on ratio (34 of 48 hours) featuring role-plays, mock site visits, CRM pipeline builds, and a brokerage business plan.",
            bullets: [
              "Pairs with Courses 06 (Property Investment) and 08 (Digital Marketing) in the proposed 140-hour Real Estate Business track",
              "Balanced assessment weighing practical work (30%) and live sales capstone (35%)",
            ],
          },
        ],
        sources: [
          {
            label: "Skill.jobs Real Estate Academy Blueprint (Course 04)",
            date: "2026",
            note: "Qualitative industry-alignment summary; sales stages are conceptual and do not represent actual conversion rates.",
          },
        ],
        keywords: [
          "real estate brokerage skill gap Bangladesh",
          "property sales CRM workflow",
          "ethical realtor practices",
        ],
        status: "completed",
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      higherStudies: {
        title: "Your Next Step: Higher Studies & Professional Growth",
        summary:
          "Progress toward BBA, MBA in Marketing, Real Estate Management, Sales Leadership, or Entrepreneurship programmes alongside brokerage experience.",
        content:
          "Learners may combine this course with Property Investment (32h) and Real Estate Digital Marketing (60h) under the proposed 140-hour Real Estate Business certificate track. Formal academic credit, admission, or exemptions always require institutional approval.",
        bullets: [
          "Academic pathways: BBA, MBA in Marketing & Real Estate Management",
          "Leadership & business tracks: Sales Leadership & Entrepreneurship",
          "Academy pairing: Combine with Courses 06 & 08 for the proposed 140-hour Real Estate Business track",
          "Advisory note: Academic credit or admission preference requires separate institutional approval",
        ],
        keywords: [
          "MBA Marketing Real Estate",
          "Sales Leadership Career Path",
          "Real Estate Entrepreneurship BD",
        ],
        status: "completed",
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      seo: {
        primaryKeyword: "Real Estate Brokerage Course Bangladesh",
        secondaryKeywords: [
          "Realtor Training",
          "Property Sales Course",
          "Negotiation Training",
          "Real Estate Consultant",
        ],
        relatedKeywords: [
          "Property Listing & Pricing Strategy",
          "Buyer-Seller Matching & Site Visits",
          "Odoo & HubSpot CRM Pipeline",
          "Consultative Property Selling",
          "Brokerage Agreements & Ethics",
          "Independent Property Broker Setup",
        ],
        longTailKeywords: [
          "2 month real estate brokerage and realtor mastery course Bangladesh",
          "property sales negotiation and CRM pipeline training Dhaka",
          "realtor listing pricing and mock site visit course Skill Jobs",
        ],
        hashtags: [
          "#RealEstateBrokerage",
          "#Realtor",
          "#PropertySales",
          "#Negotiation",
          "#CRM",
          "#RealEstateBusiness",
          "#SkillJobs",
        ],
        seoMetaTitle: "Real Estate Brokerage & Realtor | Skill Jobs",
        seoMetaDescription:
          "2-month (48h) Real Estate Brokerage & Realtor Mastery course in Bangladesh: listings, pricing, site visits, negotiation & Odoo/HubSpot CRM.",
      },
      completedSectionsCount: 6,
      needsReviewCount: 0,
    },
  },

  // =========================================================================
  // COURSE 05: Construction Project Management & Cost Estimation (QS)
  // =========================================================================
  {
    title: "Construction Project Management & Cost Estimation (QS)",
    slug: "construction-project-management-cost-estimation-qs",
    shortDescription:
      "3-month (100 hours, 70% practical) engineering course covering drawings, quantity take-off, BOQ, rate analysis, tendering, MS Project scheduling, Revit BIM & Power BI dashboards.",
    thumbnail:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/fef636ce-1454-4c62-858e-08c1eb303ab6.jpg",
    instructorDesignation:
      "Civil Engineer + Quantity Surveyor (Proposed Panel)",
    instructorBio:
      "Proposed panel pairing a Civil Engineer with an experienced Quantity Surveyor, aligned with the academy's proposed Lead Industry Trainer Asma Ul Husna Afrin (Founder & CEO, ASTANA Property Advisory). Final faculty confirmation pending before launch.",
    duration: "3 Months (100 Hours)",
    level: "Intermediate",
    courseType: "In-Person",
    language: "English & Bengali",
    description:
      "Skill.jobs – Real Estate, Design, Construction & Property Management Academy (Course 05)\n" +
      "Tagline: Master Quantity Surveying, Cost Control & Construction Project Delivery.\n" +
      "Duration: 100 Hours (25 Sessions × 4 Hours | ~3 Months) | Theory: 30 hrs | Practical: 70 hrs (70%) | Proposed Batch Size: 20–25 Participants\n" +
      "Proposed Fee (Blueprint): BDT 25,000 (Contact for confirmed fee and schedule)\n\n" +
      "Course Objective:\n" +
      "Build hands-on skills across construction drawing interpretation, quantity take-off, BOQ preparation, rate analysis, tendering, budgeting, project scheduling, and cost control.\n\n" +
      "Software & Tools:\n" +
      "AutoCAD (drawing interpretation), Microsoft Excel (quantity take-off, BOQ & estimation), Microsoft Project (planning & scheduling), Revit (introductory BIM quantity extraction), Power BI (reporting & cost dashboards), and ERP Project Module (cost & procurement tracking).\n\n" +
      "Practical Training Projects:\n" +
      "• Foundation and excavation quantity estimation\n" +
      "• RCC concrete quantity calculation\n" +
      "• Reinforcement quantity & bar bending schedule fundamentals\n" +
      "• Brickwork, plaster, and painting estimation\n" +
      "• Flooring and finishing cost calculation\n" +
      "• Complete residential building BOQ\n" +
      "• Contractor quotation comparison\n" +
      "• Project scheduling and progress reporting\n" +
      "• Budget variance analysis\n\n" +
      "Construction Project Management Framework:\n" +
      "Project Scope & Engineering Drawings → Quantity Take-off → BOQ & Rate Analysis → Cost Estimate & Budget → Tendering & Procurement → Project Schedule & Execution → Cost, Quality & Progress Monitoring → Project Completion & Reporting.\n\n" +
      "Final Capstone Project:\n" +
      "For a small residential building or campus renovation project, deliver a full Quantity Take-off, BOQ, Rate Analysis, Cost Estimate, Procurement Plan, Gantt Chart, and Project Monitoring Dashboard.\n\n" +
      makeAssessmentNote(),
    learningOutcomes: [
      "Interpret architectural, structural, section, elevation, and basic MEP construction drawings",
      "Perform quantity take-offs for excavation, concrete, reinforcement, brickwork, plaster, flooring & painting",
      "Prepare structured BOQ schedules, measurement sheets, and detailed rate analyses",
      "Build preliminary and detailed cost estimates, budgets, and variance checks in Excel",
      "Develop WBS, Gantt charts, critical-path schedules, and resource plans in MS Project",
      "Compare contractor quotations, review tender documents, and track site quality, safety & risk logs",
    ],
    requirements: [
      "Preferred background: Civil Engineering, Architecture, or Construction",
      "Basic spreadsheet (Excel) and computer literacy recommended",
    ],
    targetAudience: [
      "Civil engineering, architecture, and construction graduates entering QS or planning roles",
      "Junior site engineers moving into BOQ, tendering, budgeting, or cost control",
      "Project coordinators seeking MS Project, Power BI, and introductory BIM quantity skills",
    ],
    curriculum: [
      {
        title: "01. Construction Management",
        duration: "6 Hours",
        topics: [
          "Project lifecycle, stakeholders, and scope",
          "Construction methods overview",
          "Project documentation standards",
        ],
      },
      {
        title: "02. Engineering Drawings",
        duration: "10 Hours",
        topics: [
          "Architectural plans and structural drawings",
          "Sections and elevations in AutoCAD",
          "MEP drawing awareness",
        ],
      },
      {
        title: "03. Quantity Surveying",
        duration: "16 Hours",
        topics: [
          "Measurement principles for excavation & concrete",
          "Reinforcement and bar bending schedule basics",
          "Brickwork, plaster, flooring, and painting take-offs",
        ],
      },
      {
        title: "04. BOQ Preparation",
        duration: "12 Hours",
        topics: [
          "Item descriptions and measurement sheets",
          "Structured quantity take-off & BOQ format",
          "Work breakdown alignment",
        ],
      },
      {
        title: "05. Rate Analysis",
        duration: "12 Hours",
        topics: [
          "Material rates, labour productivity, and equipment costs",
          "Wastage allowances and overheads",
          "Contractor margin calculations",
        ],
      },
      {
        title: "06. Cost Estimation",
        duration: "10 Hours",
        topics: [
          "Preliminary vs detailed estimates",
          "Excel templates and cost comparisons",
          "Project budget preparation",
        ],
      },
      {
        title: "07. Project Planning",
        duration: "10 Hours",
        topics: [
          "WBS, Gantt charts, and critical path fundamentals",
          "Microsoft Project scheduling & resource allocation",
          "Progress monitoring",
        ],
      },
      {
        title: "08. Tender & Procurement",
        duration: "8 Hours",
        topics: [
          "Tender documents and contractor quotations",
          "Bid comparison matrices",
          "Procurement planning and contract fundamentals",
        ],
      },
      {
        title: "09. Quality, Safety & Risk",
        duration: "6 Hours",
        topics: [
          "Inspection checklists and construction quality",
          "Site safety fundamentals",
          "Risk register and cost variance analysis",
        ],
      },
      {
        title: "10. Integrated Project",
        duration: "10 Hours",
        topics: [
          "Complete quantity take-off, BOQ, and costing",
          "Project scheduling & Power BI dashboard",
          "Final capstone presentation and assessment",
        ],
      },
    ],
    careerFramework: {
      jobMarket: {
        title: "Where Can This Course Take Your Career?",
        summary:
          "Contractors, real estate developers, consultancies, and infrastructure teams in Bangladesh actively recruit assistant quantity surveyors, cost estimators, BOQ executives, and planning assistants who connect drawings directly to budgets and schedules.",
        content:
          "With 70 practical hours spanning AutoCAD drawing interpretation, Excel BOQ take-offs, MS Project scheduling, Revit BIM extraction basics, and Power BI dashboards, learners build an end-to-end project delivery portfolio. Actual job titles and responsibilities vary by organization.",
        bullets: [
          "Assistant Quantity Surveyor — Take-offs, measurement sheets & variation logs",
          "Cost Estimator & BOQ Executive — Rate analysis, residential/commercial BOQs & bid comparisons",
          "Project Coordinator & Planning Assistant — WBS, Gantt charts, MS Project & progress tracking",
          "Procurement Executive — Tender packages, vendor comparisons & cost tracking",
          "Construction Cost Controller — Budget variance monitoring & Power BI reporting",
        ],
        keywords: [
          "Quantity Surveying Course Bangladesh",
          "Construction Cost Estimation",
          "BOQ Training Dhaka",
          "MS Project Training BD",
        ],
        status: "completed",
        sources: [
          {
            label: "Skill.jobs Real Estate, Design & Construction Academy Curriculum Blueprint (Course 05)",
            date: "2026",
            note: "Proposed 100-hour curriculum plan; no guaranteed placement, salary, or professional credential is implied.",
          },
        ],
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      skillsOutcomes: {
        title: "What Skills and Expertise Will You Gain?",
        summary:
          "Complete 100 practical hours (30h theory, 70h practical) mastering quantity take-offs, BOQs, rate analysis, tendering, MS Project scheduling, Revit BIM basics, and Power BI dashboards.",
        content:
          "Graduates can extract material quantities from construction drawings, prepare BOQs, estimate construction costs, build project schedules, compare bids, and monitor budget variances.",
        bullets: [
          "Drawing interpretation across architectural, structural, and basic MEP sheets",
          "Quantity take-off for earthwork, RCC concrete, steel/BBS basics & finishes",
          "Structured BOQs, rate analysis (materials, labour, equipment, wastage, overhead)",
          "Excel budgeting, contractor bid comparisons & cost variance reporting",
          "MS Project WBS, Gantt charts, critical-path basics & resource allocation",
          "Introductory Revit BIM quantity extraction & Power BI cost dashboards",
        ],
        keywords: [
          "Quantity Take-Off BOQ Excel",
          "Rate Analysis Construction",
          "MS Project Critical Path",
          "Power BI Cost Dashboard",
        ],
        status: "completed",
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      daffodilEcosystem: {
        title: "Learn Beyond the Classroom with the Daffodil Ecosystem",
        summary:
          "Proposed within Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms using approved construction or renovation estimation cases.",
        content:
          "The blueprint proposes residential building or campus renovation projects so learners apply take-offs, BOQs, schedules, and dashboards to realistic scope packages within Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms.\n\nImportant: campus site access, software licences (AutoCAD, MS Project, Revit, Power BI, ERP), and lab schedules require written approval before launch; no automatic access is implied.",
        bullets: [
          "Part of Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms",
          "Proposed construction & renovation estimation case projects (subject to approval)",
          "Multi-tool engineering lab workflow: AutoCAD → Excel → MS Project → Power BI",
          "Integrated capstone spanning BOQ, procurement plan, Gantt chart & dashboard",
        ],
        keywords: [
          "Daffodil Group ecosystem",
          "28 Institutes",
          "50+ Practical Platforms",
          "Construction Estimation Lab",
        ],
        status: "completed",
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      placementService: {
        title: "Your Career Journey with Skill Jobs",
        summary:
          "Prepare for QS, estimation, planning, and cost-control roles through Skill Jobs' career profiling, CV/LinkedIn/Skill.jobs reviews, capstone portfolio packaging, and alumni tracking.",
        content:
          "Learners assemble an auditable portfolio showing BOQ sheets, rate analyses, Gantt charts, and monitoring dashboards—supported by employer referral channels and 3/6/12-month follow-ups. Referrals depend on consent and active openings; employment is not guaranteed.",
        bullets: [
          "Career profiling & competency development during the 3-month programme",
          "CV, LinkedIn, and Skill.jobs optimization highlighting QS & planning software",
          "Portfolio packaging: Take-off, BOQ, Rate Analysis, Schedule & Cost Dashboard",
          "Job matching, employer referral & industry networking (no job guarantee)",
          "Entrepreneurship guidance for freelance estimation & consultancy",
          "Alumni refresher sessions and 3-, 6-, and 12-month career tracking",
        ],
        keywords: [
          "Skill Jobs Career Support",
          "Quantity Surveyor Portfolio",
          "BOQ Estimator CV Review",
          "Construction Job Prep BD",
        ],
        status: "completed",
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      globalMarketSkillGap: {
        title: "Bridging Bangladesh's Skills Gap with Global Opportunities",
        summary:
          "Budget overruns and schedule slips drive demand worldwide for quantity surveyors and project planners who combine solid measurement fundamentals with digital BIM and dashboard tools.",
        content:
          "Many junior site engineers handle execution without structured training in rate analysis, bid comparison, or earned-progress dashboards. Bridging measurement sheets with MS Project and Power BI prepares learners for modern cost control.",
        bullets: [
          "End-to-end 8-stage construction management workflow from drawings to completion",
          "Practical combination of Excel BOQs, MS Project scheduling, Revit BIM & Power BI",
          "Transparent risk registers, site quality/safety checklists & variance reporting",
        ],
        subSections: [
          {
            heading: "Global Market Scope",
            content:
              "Quantity surveying, cost estimation, BIM take-offs, and project controls are core functions across global real estate, EPC, and remote estimation services.",
            bullets: [
              "Assistant QS, Cost Estimator, Planning Assistant & Construction Cost Controller",
              "Strong remote-work potential for drawing take-offs, BOQs, and scheduling support",
            ],
          },
          {
            heading: "Bangladesh Skill Gap",
            content:
              "Developers and contractors frequently report delays caused by incomplete BOQs, unverified wastage allowances, and disconnected progress tracking.",
            bullets: [
              "Need for consistent measurement sheets linked to real rate analyses",
              "Gap in using MS Project & Power BI dashboards for budget variance tracking",
            ],
          },
          {
            heading: "Skill Jobs Value Proposition",
            content:
              "70% practical training (70 of 100 hours) with 9 applied projects plus an integrated capstone reviewed by Civil Engineer + QS faculty (proposed).",
            bullets: [
              "Can be paired with Course 01 (Interior & Exterior Design) in the proposed 220-hour Design & Construction track",
              "Equips learners with a verifiable BOQ + Schedule + Dashboard capstone portfolio",
            ],
          },
        ],
        sources: [
          {
            label: "Skill.jobs Real Estate Academy Blueprint (Course 05)",
            date: "2026",
            note: "Qualitative industry-alignment summary; no fabricated salary, vacancy, or project-overrun statistics claimed.",
          },
        ],
        keywords: [
          "quantity surveying skill gap Bangladesh",
          "construction cost control training",
          "BIM quantity extraction",
        ],
        status: "completed",
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      higherStudies: {
        title: "Your Next Step: Higher Studies & Professional Growth",
        summary:
          "Build toward Civil Engineering, Quantity Surveying, Construction Management, Project Management, Advanced BIM, and preparation for RICS/PMI/AACE-related credentials.",
        content:
          "This certificate introduces foundational competencies—it does not grant RICS, PMI, or AACE memberships, licences, or exam exemptions. Candidates must verify official eligibility criteria independently. Credit transfer requires separate institutional approval.",
        bullets: [
          "Academic pathways: Civil Engineering, Quantity Surveying & Construction Management",
          "Further tracks: Project Management & Advanced BIM",
          "Credential preparation awareness: RICS / PMI / AACE pathways (no exemption included)",
          "Academy pairing: Combine with Course 01 (Design) for the proposed 220-hour Design & Construction certificate",
        ],
        keywords: [
          "RICS PMI AACE Preparation",
          "Construction Management Pathway",
          "Advanced BIM Quantity Surveying",
        ],
        status: "completed",
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      seo: {
        primaryKeyword: "Quantity Surveying Course Bangladesh",
        secondaryKeywords: [
          "Construction Cost Estimation",
          "BOQ Training",
          "Civil Engineering Professional Course",
          "MS Project Training",
        ],
        relatedKeywords: [
          "Rate Analysis & Material Takeoff",
          "Bar Bending Schedule Fundamentals",
          "Tender & Bid Comparison",
          "Revit BIM Quantity Extraction",
          "Power BI Construction Dashboard",
          "Budget Variance & Cost Control",
        ],
        longTailKeywords: [
          "3 month construction project management and cost estimation QS course Bangladesh",
          "practical quantity surveying BOQ rate analysis and MS Project training Dhaka",
          "civil engineering AutoCAD Excel BOQ and Power BI course Skill Jobs",
        ],
        hashtags: [
          "#QuantitySurveying",
          "#ConstructionManagement",
          "#BOQ",
          "#CostEstimation",
          "#CivilEngineering",
          "#ProjectPlanning",
          "#SkillJobs",
        ],
        seoMetaTitle: "Construction PM & QS Estimation | Skill Jobs",
        seoMetaDescription:
          "3-month (100h) Construction Project Management & Cost Estimation (QS) course in Bangladesh: BOQ, rate analysis, tendering, MS Project & BIM.",
      },
      completedSectionsCount: 6,
      needsReviewCount: 0,
    },
  },

  // =========================================================================
  // COURSE 06: Property Investment & Land/Flat Buy-Sale Strategy
  // =========================================================================
  {
    title: "Property Investment & Land/Flat Buy-Sale Strategy",
    slug: "property-investment-land-flat-buy-sale-strategy",
    shortDescription:
      "1-month (32 hours, ~63% practical) executive workshop covering property valuation, market research, ROI/NPV/IRR financial modelling, due diligence & buy-hold-exit strategy.",
    thumbnail:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/21519668-9046-45a2-baf6-2520ef42baac.jpg",
    instructorDesignation:
      "Property Advisor + Financial Modelling Specialist (Proposed Panel)",
    instructorBio:
      "Proposed panel pairing a Property Advisor with a Financial Modelling Specialist, aligned with proposed Lead Industry Trainer Asma Ul Husna Afrin (Founder & CEO, ASTANA Property Advisory). Final faculty confirmation pending before launch.",
    duration: "1 Month (32 Hours)",
    level: "Advanced",
    courseType: "In-Person",
    language: "English & Bengali",
    description:
      "Skill.jobs – Real Estate, Design, Construction & Property Management Academy (Course 06)\n" +
      "Tagline: Evaluate Opportunities. Understand Returns. Manage Investment Risks.\n" +
      "Duration: 32 Hours (8 Sessions × 4 Hours | ~1 Month) | Theory: 12 hrs | Practical: 20 hrs (~63%) | Proposed Batch Size: 25–30 Participants\n" +
      "Proposed Fee (Blueprint): BDT 10,000 (Contact for confirmed fee and schedule)\n\n" +
      "Course Objective:\n" +
      "Develop evidence-based skills in land, apartment, and commercial property market analysis, valuation comparisons, return/cash-flow modelling, risk assessment, and buy-sell strategy.\n\n" +
      "Software & Tools:\n" +
      "Microsoft Excel, Google Sheets, Google Maps, Property Listing Platforms, Financial Calculators, and AI-assisted Market Research Tools.\n\n" +
      "Practical Training Projects:\n" +
      "• Three-property market comparison\n" +
      "• Location attractiveness analysis\n" +
      "• Apartment rental yield calculation\n" +
      "• Property cash flow model\n" +
      "• Best-case, base-case, and worst-case scenarios\n" +
      "• Property acquisition risk assessment\n" +
      "• Buy, hold, rent, and resale strategy comparison\n\n" +
      "Final Capstone Project:\n" +
      "Evaluate three candidate properties to deliver Market Research, Price Comparison, Cash Flow Model, ROI Analysis, Risk Assessment, and an Investment Feasibility Report.\n\n" +
      "Educational Disclaimer:\n" +
      "Financial modelling exercises use hypothetical educational assumptions only (excluding financing, income tax, appreciation, and rent changes unless explicitly modelled). This course is educational training—not personalized financial, tax, or investment advice.\n\n" +
      makeAssessmentNote(),
    learningOutcomes: [
      "Frame property investment objectives, asset types, lifecycles, and return-versus-risk trade-offs",
      "Conduct primary and secondary market research with comparable property analyses",
      "Evaluate location accessibility, infrastructure, neighbourhood profile, and development risks",
      "Apply market comparison, cost, and income valuation approaches including price per sq ft",
      "Build Excel/Sheets models for rental yield, ROI, cash flow, payback period, NPV, IRR & scenarios",
      "Integrate legal due diligence, financing/registration costs, taxes, vacancy & exit planning into feasibility reports",
    ],
    requirements: [
      "Designed for investors, entrepreneurs, landowners, and business professionals",
      "Basic spreadsheet comfort (Excel or Google Sheets) recommended",
    ],
    targetAudience: [
      "Individual investors and landowners comparing land, flat, or commercial options",
      "Entrepreneurs and business professionals evaluating real estate cash flows & risks",
      "Junior analysts and property advisors building structured investment feasibility models",
    ],
    curriculum: [
      {
        title: "01. Property Investment Fundamentals",
        duration: "3 Hours",
        topics: [
          "Investment objectives and property types",
          "Investment lifecycle fundamentals",
          "Return versus risk trade-offs",
        ],
      },
      {
        title: "02. Property Market Research",
        duration: "4 Hours",
        topics: [
          "Market trends, supply, and demand",
          "Comparable property analysis",
          "Primary and secondary data sources",
        ],
      },
      {
        title: "03. Location Intelligence",
        duration: "4 Hours",
        topics: [
          "Accessibility, infrastructure, and neighbourhood profile",
          "Development potential assessment",
          "Identifying location-specific risks",
        ],
      },
      {
        title: "04. Property Valuation",
        duration: "4 Hours",
        topics: [
          "Market comparison approach",
          "Cost approach and income approach",
          "Price per square foot benchmarking",
        ],
      },
      {
        title: "05. Financial Modelling",
        duration: "5 Hours",
        topics: [
          "Rental yield, ROI, cash flow, and payback period",
          "NPV and IRR fundamentals",
          "Best-, base-, and worst-case scenario analysis",
        ],
      },
      {
        title: "06. Property Due Diligence",
        duration: "4 Hours",
        topics: [
          "Ownership, documentation, and legal risk checks",
          "Physical condition inspection basics",
          "Developer credibility evaluation",
        ],
      },
      {
        title: "07. Financing & Transaction Costs",
        duration: "3 Hours",
        topics: [
          "Home loans and financing cost structures",
          "Registration expenses and applicable taxes",
          "Maintenance and vacancy allowances",
        ],
      },
      {
        title: "08. Buy-Sale Strategy",
        duration: "3 Hours",
        topics: [
          "Buy-and-hold vs rental vs resale strategies",
          "Negotiation and liquidity planning",
          "Exit strategy design",
        ],
      },
      {
        title: "09. Final Investment Case",
        duration: "2 Hours",
        topics: [
          "Comparative three-property analysis",
          "Investment feasibility presentation and assessment",
        ],
      },
    ],
    careerFramework: {
      jobMarket: {
        title: "Where Can This Course Take Your Career?",
        summary:
          "Real estate developers, investment advisory teams, asset managers, and family offices need analysts who test assumptions across cash-flow models, transaction costs, and due-diligence checklists before committing capital.",
        content:
          "Combining valuation methods, Excel/Sheets financial modelling, and acquisition risk checks equips both executives making personal/business decisions and professionals targeting research or asset-management support roles. This training is educational and does not guarantee investment returns or job placement.",
        bullets: [
          "Property Research Assistant — Comparable sales, supply-demand briefs & location maps",
          "Real Estate Analyst — Cash-flow, rental yield, ROI, NPV/IRR & scenario modelling",
          "Asset Management Assistant — Vacancy, maintenance & portfolio performance tracking",
          "Property Acquisition Executive — Transaction-cost modelling & due-diligence checklists",
          "Property Advisory Professional — Objective multi-option investment feasibility reports",
        ],
        keywords: [
          "Property Investment Course Bangladesh",
          "Real Estate Financial Modelling",
          "Land Investment Training Dhaka",
          "Property Valuation Course BD",
        ],
        status: "completed",
        sources: [
          {
            label: "Skill.jobs Real Estate, Design & Construction Academy Curriculum Blueprint (Course 06)",
            date: "2026",
            note: "Proposed 32-hour executive workshop; educational modelling only—no guaranteed investment returns or employment.",
          },
        ],
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      skillsOutcomes: {
        title: "What Skills and Expertise Will You Gain?",
        summary:
          "Complete 32 intensive hours (12h theory, 20h practical) building comparable market studies, valuation models, Excel cash-flow sheets, scenario tests, and investment feasibility reports.",
        content:
          "Graduates can evaluate properties using evidence rather than assumptions, estimate net returns after expenses/vacancy, assess acquisition risks, and present structured three-property comparison reports.",
        bullets: [
          "Comparable market analysis using primary/secondary data & Google Maps",
          "Market, cost, and income valuation methods including price per sq ft",
          "Excel/Sheets models for rental yield, ROI, payback, NPV & IRR",
          "Best-, base-, and worst-case sensitivity/scenario modelling",
          "Due-diligence checks on ownership, condition & developer credibility",
          "Financing, registration, tax, vacancy & buy/hold/rent/resale exit planning",
        ],
        keywords: [
          "Rental Yield ROI NPV IRR",
          "Property Cash Flow Model Excel",
          "Flat Buy Sale Strategy BD",
          "Scenario Analysis Real Estate",
        ],
        status: "completed",
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      daffodilEcosystem: {
        title: "Learn Beyond the Classroom with the Daffodil Ecosystem",
        summary:
          "Proposed within Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms using institutional property and investment case studies.",
        content:
          "Workshop sessions examine institutional and market-based investment case studies with spreadsheet modelling templates and structured risk matrices.\n\nImportant: campus facilities, case materials, and proposed arrangements within Daffodil Group's 28 Institutes and 50+ Practical Platforms require written approval before launch; no automatic access is implied.",
        bullets: [
          "Part of Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms",
          "Proposed institutional property & investment case studies (subject to approval)",
          "Spreadsheet-lab modelling in Excel, Google Sheets & AI-assisted research tools",
          "Capstone feasibility report comparing three candidate properties",
        ],
        keywords: [
          "Daffodil Group ecosystem",
          "28 Institutes",
          "50+ Practical Platforms",
          "Property Investment Case Study",
        ],
        status: "completed",
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      placementService: {
        title: "Your Career Journey with Skill Jobs",
        summary:
          "Support your growth as an analyst, advisor, or investor-entrepreneur through Skill Jobs' career profiling, CV/LinkedIn/Skill.jobs reviews, portfolio packaging, and alumni networking.",
        content:
          "Learners package their three-property Investment Feasibility Report as a concrete work sample and benefit from optional career referrals, entrepreneurship mentoring, and 3/6/12-month follow-ups. No job, deal, or financial return is guaranteed.",
        bullets: [
          "Career profiling & competency alignment for advisory and analyst roles",
          "CV, LinkedIn & Skill.jobs profile refinement highlighting modelling work",
          "Capstone portfolio packaging: Comparative Market Study, Model & Feasibility Report",
          "Job matching, employer referral & networking (subject to consent & open roles)",
          "Business planning & mentoring for property investors and entrepreneurs",
          "Alumni expert sessions and 3-, 6-, and 12-month career tracking",
        ],
        keywords: [
          "Skill Jobs Career Support",
          "Real Estate Analyst Portfolio",
          "Property Feasibility Report",
          "Investor Workshop BD",
        ],
        status: "completed",
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      globalMarketSkillGap: {
        title: "Bridging Bangladesh's Skills Gap with Global Opportunities",
        summary:
          "Global real estate investing relies on disciplined cash-flow underwriting, sensitivity testing, and due diligence—protecting buyers from headline-yield illusions.",
        content:
          "Many land and flat transactions in Bangladesh rely solely on informal price rumors, omitting vacancy periods, maintenance, registration costs, and legal due diligence. Structured financial modelling closes that decision gap.",
        bullets: [
          "Include acquisition costs, registration, taxes, maintenance & vacancy in return models",
          "Stress-test deals across best-, base-, and worst-case assumptions",
          "Pair financial feasibility with documentation & developer credibility checks",
        ],
        subSections: [
          {
            heading: "Global Market Scope",
            content:
              "Real estate financial modelling, asset underwriting, and valuation analysis underpin investment firms, REIT teams, and independent property advisories worldwide.",
            bullets: [
              "Real Estate Analyst, Research Assistant, Asset Management & Acquisition tracks",
              "Transferable spreadsheet discipline: NOI, yield, ROI, NPV, IRR & exit scenarios",
            ],
          },
          {
            heading: "Bangladesh Skill Gap",
            content:
              "Buyers and SMEs frequently evaluate apartments or plots without factoring transaction expenses, liquidity horizons, or downside scenarios.",
            bullets: [
              "Need for transparent comparable-property data and realistic net-yield modelling",
              "Gap in integrating physical/legal due diligence directly into investment memos",
            ],
          },
          {
            heading: "Skill Jobs Value Proposition",
            content:
              "Compact 1-month (32h) executive format (~63% practical) designed for busy investors, landowners, and working professionals.",
            bullets: [
              "Pairs with Courses 04 (Brokerage) and 08 (Digital Marketing) in the proposed 140-hour Real Estate Business track",
              "Hypothetical exercises strictly labeled educational—never promised returns",
            ],
          },
        ],
        sources: [
          {
            label: "Skill.jobs Real Estate Academy Blueprint (Course 06)",
            date: "2026",
            note: "Qualitative framework summary; hypothetical teaching figures are excluded as promises of return.",
          },
        ],
        keywords: [
          "property valuation skill gap Bangladesh",
          "net rental yield vs gross yield",
          "real estate underwriting Excel",
        ],
        status: "completed",
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      higherStudies: {
        title: "Your Next Step: Higher Studies & Professional Growth",
        summary:
          "Build toward formal study in Finance, MBA, Real Estate Finance, Investment Management, Financial Modelling, or Property Valuation.",
        content:
          "Learners may combine this course with Brokerage (48h) and Digital Marketing (60h) under the proposed 140-hour Real Estate Business track. Academic credit, admission preference, or professional certification exemptions always require separate institutional approval.",
        bullets: [
          "Formal pathways: Finance, MBA & Real Estate Finance",
          "Specializations: Investment Management, Financial Modelling & Property Valuation",
          "Academy pairing: Combine with Courses 04 & 08 for the proposed 140-hour Real Estate Business track",
          "Disclaimer: Educational workshop only; not personalized financial/tax advice or licensed accreditation",
        ],
        keywords: [
          "Real Estate Finance Study",
          "Property Valuation Pathway",
          "Investment Management MBA BD",
        ],
        status: "completed",
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      seo: {
        primaryKeyword: "Property Investment Course Bangladesh",
        secondaryKeywords: [
          "Land Investment Training",
          "Real Estate Financial Modelling",
          "Flat Buy Sale Strategy",
          "Property Valuation",
        ],
        relatedKeywords: [
          "Rental Yield & ROI Calculation",
          "Property Cash Flow Model Excel",
          "NPV IRR Scenario Analysis",
          "Comparable Property Research",
          "Developer Credibility Due Diligence",
          "Buy Hold Rent Resale Exit Strategy",
        ],
        longTailKeywords: [
          "1 month property investment and land flat buy sale strategy course Bangladesh",
          "real estate financial modelling ROI NPV IRR workshop Dhaka",
          "property valuation and investment feasibility report course Skill Jobs",
        ],
        hashtags: [
          "#PropertyInvestment",
          "#RealEstateFinance",
          "#LandInvestment",
          "#ROI",
          "#PropertyValuation",
          "#AssetManagement",
          "#SkillJobs",
        ],
        seoMetaTitle: "Property Investment Strategy | Skill Jobs",
        seoMetaDescription:
          "1-month (32h) Property Investment & Land/Flat Buy-Sale Strategy course in Bangladesh: valuation, ROI/NPV/IRR modelling, risk & exit planning.",
      },
      completedSectionsCount: 6,
      needsReviewCount: 0,
    },
  },

  // =========================================================================
  // COURSE 07: Building Maintenance, Repair & Facility Management
  // =========================================================================
  {
    title: "Building Maintenance, Repair & Facility Management",
    slug: "building-maintenance-repair-facility-management",
    shortDescription:
      "3-month (72 hours, 75% practical) technical course covering condition audits, electrical/plumbing/HVAC maintenance, fire safety, asset registers, AMC/SLA & CMMS workflows.",
    thumbnail:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/eeee3bb4-de61-4102-8c1e-22ef43fe9725.jpg",
    instructorDesignation:
      "Facility Manager + MEP Engineer (Proposed Panel)",
    instructorBio:
      "Proposed panel pairing a Facility Manager with an MEP Engineer, aligned with proposed Lead Industry Trainer Asma Ul Husna Afrin (Founder & CEO, ASTANA Property Advisory). Final faculty confirmation pending before launch.",
    duration: "3 Months (72 Hours)",
    level: "Intermediate",
    courseType: "In-Person",
    language: "English & Bengali",
    description:
      "Skill.jobs – Real Estate, Design, Construction & Property Management Academy (Course 07)\n" +
      "Tagline: Maintain Buildings. Protect Assets. Improve Operational Efficiency.\n" +
      "Duration: 72 Hours (24 Sessions × 3 Hours | ~3 Months) | Theory: 18 hrs | Practical: 54 hrs (75%) | Proposed Batch Size: 20 Participants\n" +
      "Proposed Fee (Blueprint): BDT 18,000 (Contact for confirmed fee and schedule)\n\n" +
      "Course Objective:\n" +
      "Build applied competence across building systems, preventive maintenance planning, defect identification, safety compliance, asset management, AMC/SLA vendor control, and operating-cost management.\n\n" +
      "Practical Lab & Equipment (Proposed):\n" +
      "Electrical Demonstration Lab, Plumbing Training Setup, HVAC Demonstration Unit, Building Inspection Tools, Fire Safety Equipment, Asset Tagging System, CMMS/ERP Lab, and supervised PPE field practice.\n\n" +
      "Practical Training Projects:\n" +
      "• Building Condition Assessment\n" +
      "• Electrical and Plumbing Inspection Checklist\n" +
      "• HVAC Maintenance Schedule\n" +
      "• Building Asset Register\n" +
      "• Preventive Maintenance Calendar\n" +
      "• Annual Maintenance Budget\n" +
      "• AMC Proposal and Vendor Evaluation\n" +
      "• Energy Consumption Analysis\n" +
      "• Facility Management Dashboard\n\n" +
      "Final Capstone Project:\n" +
      "For an approved Daffodil Group building, prepare a complete Facility Audit, Asset Register, Maintenance Schedule, Risk Assessment, AMC Plan, and Annual Maintenance Budget.\n\n" +
      "Important Safety Note:\n" +
      "Specialized electrical, structural, or HVAC repair work must always be performed under the supervision of appropriately qualified instructors and licensed personnel.\n\n" +
      makeAssessmentNote(),
    learningOutcomes: [
      "Differentiate hard and soft facility services, building lifecycles, and team responsibilities",
      "Conduct building condition assessments spotting cracks, dampness, leakage, and warning signs",
      "Perform awareness-level inspections of electrical, plumbing, pump, and HVAC/ventilation records",
      "Schedule preventive, corrective, predictive, and emergency maintenance work orders",
      "Maintain digital asset registers, tagging, fire-safety checks, and AMC/SLA vendor evaluations",
      "Track energy/water efficiency and manage CMMS/ERP maintenance tickets and budgets",
    ],
    requirements: [
      "Suitable for engineers, technicians, maintenance staff, administration, and facility officers",
      "Adherence to PPE and supervised lab/site safety rules is mandatory",
    ],
    targetAudience: [
      "Building maintenance technicians and supervisors upgrading to digital FM workflows",
      "Engineers and administration officers managing AMC contracts, SLAs & vendor budgets",
      "Property operations staff seeking asset registers, CMMS, and green-building audit skills",
    ],
    curriculum: [
      {
        title: "01. Facility Management",
        duration: "6 Hours",
        topics: [
          "Building lifecycle and facility operations",
          "Hard and soft services overview",
          "Facility team roles and responsibilities",
        ],
      },
      {
        title: "02. Building Condition Assessment",
        duration: "8 Hours",
        topics: [
          "Cracks, dampness, leakage, and deterioration",
          "Structural warning sign awareness",
          "Structured inspection checklists",
        ],
      },
      {
        title: "03. Electrical & Plumbing",
        duration: "8 Hours",
        topics: [
          "Electrical distribution and lighting awareness",
          "Water supply, drainage, and pumps",
          "Basic fault identification under supervision",
        ],
      },
      {
        title: "04. HVAC & Mechanical Systems",
        duration: "8 Hours",
        topics: [
          "Air conditioning, ventilation, and mechanical equipment",
          "Filters and routine maintenance requirements",
          "Equipment record keeping",
        ],
      },
      {
        title: "05. Maintenance Management",
        duration: "8 Hours",
        topics: [
          "Preventive, corrective, predictive & emergency maintenance",
          "Maintenance scheduling fundamentals",
          "Work order workflows",
        ],
      },
      {
        title: "06. Fire Safety & Compliance",
        duration: "6 Hours",
        topics: [
          "Fire safety equipment awareness",
          "Evacuation and emergency planning",
          "Occupational safety basics",
        ],
      },
      {
        title: "07. Asset Management",
        duration: "8 Hours",
        topics: [
          "Asset identification, registers, and tagging",
          "Maintenance history tracking",
          "Asset lifecycle planning",
        ],
      },
      {
        title: "08. AMC & Vendor Management",
        duration: "6 Hours",
        topics: [
          "Annual maintenance contracts (AMC) and SLAs",
          "Vendor evaluation matrices",
          "Service costing and maintenance budgeting",
        ],
      },
      {
        title: "09. Energy & Sustainability",
        duration: "6 Hours",
        topics: [
          "Energy consumption and water efficiency",
          "Waste management basics",
          "Green building & energy audit fundamentals",
        ],
      },
      {
        title: "10. Digital Facility Management",
        duration: "8 Hours",
        topics: [
          "CMMS, maintenance tickets, and ERP basics",
          "Facility audit compilation & dashboard",
          "Final capstone project and presentation",
        ],
      },
    ],
    careerFramework: {
      jobMarket: {
        title: "Where Can This Course Take Your Career?",
        summary:
          "Corporate offices, commercial towers, universities, hospitals, retail chains, and residential complexes in Bangladesh need trained facility executives, maintenance supervisors, and AMC coordinators who prevent costly breakdowns.",
        content:
          "With 54 practical hours across condition audits, MEP/HVAC awareness, fire safety, asset tagging, AMC/SLA evaluation, and CMMS ticketing, graduates step into structured operations roles. Specialized electrical, structural, or HVAC repair requires qualified supervision and applicable trade credentials.",
        bullets: [
          "Facility Management Executive — Hard/soft services, asset registers & CMMS tickets",
          "Building Maintenance Supervisor — Preventive calendars, work orders & safety checks",
          "Maintenance Coordinator & Property Operations Executive — Vendor coordination & budget control",
          "AMC Coordinator — SLA monitoring, AMC proposals & vendor evaluations",
          "Facility Service Entrepreneur — Building audit & preventive-maintenance service offerings",
        ],
        keywords: [
          "Facility Management Course Bangladesh",
          "Building Maintenance Training Dhaka",
          "AMC Management Course",
          "CMMS Training BD",
        ],
        status: "completed",
        sources: [
          {
            label: "Skill.jobs Real Estate, Design & Construction Academy Curriculum Blueprint (Course 07)",
            date: "2026",
            note: "Proposed 72-hour curriculum plan; specialized repairs require qualified supervision; no guaranteed employment.",
          },
        ],
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      skillsOutcomes: {
        title: "What Skills and Expertise Will You Gain?",
        summary:
          "Complete 72 practical hours (18h theory, 54h practical) building skills in condition assessments, MEP/HVAC inspection planning, fire safety, asset tagging, AMC/SLA budgeting, and CMMS/ERP workflows.",
        content:
          "Graduates gain practical competence to inspect building conditions, plan preventive maintenance, manage asset registers, control AMC/vendor costs, and run digital maintenance-tracking dashboards.",
        bullets: [
          "Building condition audits: cracks, dampness, leaks & warning-sign checklists",
          "Electrical, plumbing, pump & HVAC maintenance-record awareness",
          "Preventive, corrective, predictive & emergency work-order calendars",
          "Fire-safety equipment awareness, evacuation & occupational safety",
          "Digital asset registers, tagging, lifecycle planning & AMC/SLA evaluation",
          "Energy/water efficiency audits, CMMS ticketing & FM dashboards",
        ],
        keywords: [
          "HVAC Facility Management",
          "Building Asset Register Tagging",
          "AMC SLA Vendor Management",
          "CMMS Maintenance Tickets",
        ],
        status: "completed",
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      daffodilEcosystem: {
        title: "Learn Beyond the Classroom with the Daffodil Ecosystem",
        summary:
          "Proposed within Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms using approved buildings for live condition audits and asset registers.",
        content:
          "The blueprint proposes building inspection, asset audit, and maintenance planning exercises on approved Daffodil Group buildings—giving learners realistic MEP, safety, and budgeting exposure within Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms.\n\nImportant: building access, lab setups, PPE, and CMMS/ERP licences require written approval prior to launch; no automatic access to all institutes or platforms is implied.",
        bullets: [
          "Part of Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms",
          "Proposed approved-building Facility Audit, Asset Register & AMC capstone (subject to approval)",
          "Lab setups covering electrical, plumbing, HVAC, fire safety, tagging & CMMS/ERP",
          "All field practice conducted strictly under PPE and qualified instructor supervision",
        ],
        keywords: [
          "Daffodil Group ecosystem",
          "28 Institutes",
          "50+ Practical Platforms",
          "Building Facility Audit Lab",
        ],
        status: "completed",
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      placementService: {
        title: "Your Career Journey with Skill Jobs",
        summary:
          "Prepare for facility, maintenance, and property-operations roles through Skill Jobs' career profiling, CV/LinkedIn/Skill.jobs reviews, capstone portfolio packaging, and alumni check-ins.",
        content:
          "Learners build a concrete Facility Audit, Asset Register, Maintenance Schedule, and Annual Maintenance Budget portfolio, backed by consent-based employer referrals and 3/6/12-month follow-ups. No job or promotion is guaranteed.",
        bullets: [
          "Career profiling & competency development during the 3-month programme",
          "CV, LinkedIn & Skill.jobs optimization highlighting CMMS, AMC & MEP planning",
          "Portfolio packaging: Condition Audit, Asset Register, PM Calendar & AMC Plan",
          "Job matching, employer referral & industry networking (no job guarantee)",
          "Entrepreneurship mentoring for facility-service providers",
          "Alumni refresher sessions and 3-, 6-, and 12-month career tracking",
        ],
        keywords: [
          "Skill Jobs Career Support",
          "Facility Manager Portfolio",
          "Maintenance Supervisor CV",
          "FM Job Prep Bangladesh",
        ],
        status: "completed",
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      globalMarketSkillGap: {
        title: "Bridging Bangladesh's Skills Gap with Global Opportunities",
        summary:
          "Rising commercial buildings, hospitals, campuses, and mixed-use towers demand preventive, digitally tracked facility management instead of reactive emergency repairs.",
        content:
          "Reactive firefighting increases downtime, energy bills, and vendor disputes. Building structured asset registers, preventive calendars, SLA-backed AMCs, and CMMS dashboards improves operational reliability and asset life.",
        bullets: [
          "Shift from reactive repairs to continuous asset management & preventive cycles",
          "Integrated view of MEP awareness, fire safety, energy efficiency & vendor SLAs",
          "Digital ticketing and dashboards through CMMS/ERP workflows",
        ],
        subSections: [
          {
            heading: "Global Market Scope",
            content:
              "Integrated facility management, green-building maintenance, and CMMS-driven asset operations are core disciplines across corporate campuses and hospitality globally.",
            bullets: [
              "FM Executive, Maintenance Supervisor, AMC Coordinator & Property Ops roles",
              "Strong alignment with energy-audit and sustainability-compliance careers",
            ],
          },
          {
            heading: "Bangladesh Skill Gap",
            content:
              "Many commercial properties operate without tagged asset registers, documented preventive schedules, or measurable vendor SLAs.",
            bullets: [
              "Need for condition-assessment checklists paired with annual maintenance budgets",
              "Gap in using CMMS/ERP logs to track recurring MEP faults and energy usage",
            ],
          },
          {
            heading: "Skill Jobs Value Proposition",
            content:
              "75% practical training (54 of 72 hours) forming the proposed standalone 72-hour Facility & Asset Management certificate track.",
            bullets: [
              "9 applied projects plus an approved-building capstone audit",
              "Strict safety protocol: specialized repairs performed only under qualified supervision",
            ],
          },
        ],
        sources: [
          {
            label: "Skill.jobs Real Estate Academy Blueprint (Course 07)",
            date: "2026",
            note: "Qualitative industry-alignment summary; no fabricated salary, energy-savings, or vacancy statistics claimed.",
          },
        ],
        keywords: [
          "facility management skill gap Bangladesh",
          "preventive maintenance vs reactive",
          "green building CMMS operations",
        ],
        status: "completed",
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      higherStudies: {
        title: "Your Next Step: Higher Studies & Professional Growth",
        summary:
          "Build toward Facility Management, Building Services Engineering, Mechanical/Electrical Engineering, Energy Management, or IFMA-related professional training.",
        content:
          "This standalone 72-hour certificate (Track D: Facility & Asset Management in the blueprint) prepares applied operations fundamentals. IFMA credentials, engineering licences, or academic credit transfers require separate eligibility checks and formal institutional approval.",
        bullets: [
          "Engineering pathways: Building Services, Mechanical & Electrical Engineering",
          "Management pathways: Facility Management & Energy Management",
          "Professional training awareness: IFMA-related programmes (no exemption included)",
          "Safety reminder: Specialized electrical, structural & HVAC repairs require qualified supervision",
        ],
        keywords: [
          "IFMA Professional Training",
          "Building Services Engineering",
          "Energy Management Study BD",
        ],
        status: "completed",
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      seo: {
        primaryKeyword: "Facility Management Course Bangladesh",
        secondaryKeywords: [
          "Building Maintenance Training",
          "AMC Management",
          "HVAC Facility Management",
          "CMMS Training",
        ],
        relatedKeywords: [
          "Building Condition Assessment",
          "Preventive Maintenance Calendar",
          "Asset Register & Tagging",
          "Vendor SLA Evaluation",
          "Fire Safety & Building Compliance",
          "Green Building & Energy Audit",
        ],
        longTailKeywords: [
          "3 month building maintenance repair and facility management course Bangladesh",
          "practical HVAC AMC CMMS and building audit training Dhaka",
          "facility management asset register and annual budget course Skill Jobs",
        ],
        hashtags: [
          "#FacilityManagement",
          "#BuildingMaintenance",
          "#HVAC",
          "#AMC",
          "#AssetManagement",
          "#CMMS",
          "#GreenBuilding",
          "#SkillJobs",
        ],
        seoMetaTitle: "Building Maintenance & FM | Skill Jobs",
        seoMetaDescription:
          "3-month (72h) Building Maintenance, Repair & Facility Management course in Bangladesh: condition audits, MEP/HVAC, fire safety, AMC & CMMS.",
      },
      completedSectionsCount: 6,
      needsReviewCount: 0,
    },
  },

  // =========================================================================
  // COURSE 08: Real Estate Digital Marketing & Lead Generation
  // =========================================================================
  {
    title: "Real Estate Digital Marketing & Lead Generation",
    slug: "real-estate-digital-marketing-lead-generation",
    shortDescription:
      "2.5-month (60 hours, 75% practical) course covering Meta Ads, Google Ads, real estate SEO, video reels, WordPress landing pages, Odoo CRM automation & GA4 analytics.",
    thumbnail:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/c891ead0-0031-4433-933f-cff6fe0c76d9.jpg",
    instructorDesignation:
      "Performance Marketing + CRM Specialist (Proposed Panel)",
    instructorBio:
      "Proposed panel pairing a Performance Marketing Specialist with a CRM Specialist, aligned with proposed Lead Industry Trainer Asma Ul Husna Afrin (Founder & CEO, ASTANA Property Advisory). Final faculty confirmation pending before launch.",
    duration: "2.5 Months (60 Hours)",
    level: "Beginner",
    courseType: "In-Person",
    language: "English & Bengali",
    description:
      "Skill.jobs – Real Estate, Design, Construction & Property Management Academy (Course 08)\n" +
      "Tagline: Generate Qualified Leads. Automate Marketing. Increase Property Sales.\n" +
      "Duration: 60 Hours (20 Sessions × 3 Hours | ~2.5 Months) | Theory: 15 hrs | Practical: 45 hrs (75%) | Proposed Batch Size: 20–25 Participants\n" +
      "Proposed Fee (Blueprint): BDT 15,000 (Contact for confirmed fee and schedule)\n\n" +
      "Course Objective:\n" +
      "Build practical skills for real estate brands in digital branding, social media marketing, paid advertising, SEO, qualified lead generation, CRM automation, and sales-conversion analytics.\n\n" +
      "Software & Digital Platforms:\n" +
      "Meta Ads, Google Ads, Google Analytics (GA4), Canva, CapCut, WordPress, Odoo CRM, WhatsApp Business, and AI Marketing Tools.\n\n" +
      "Practical Training Projects:\n" +
      "• Real estate buyer persona development\n" +
      "• Property competitor analysis\n" +
      "• 30-day content calendar\n" +
      "• Property photography and video campaign\n" +
      "• Meta lead generation campaign\n" +
      "• Google Search Ads campaign\n" +
      "• SEO-optimized property landing page\n" +
      "• CRM lead qualification and automation\n" +
      "• Marketing analytics dashboard\n\n" +
      "Real Estate Marketing Funnel:\n" +
      "Awareness (SEO, Social, Video & Branding) → Interest (Content & Engagement) → Lead Generation (Meta, Google & Landing Page) → Qualified Leads (Budget, Location & Intent) → Site Visit (CRM Follow-up) → Sales Conversion (Negotiation & Closing).\n\n" +
      "Key Performance Indicators Covered:\n" +
      "CTR, CPC, CPL, Qualified Lead Rate, Site Visit Conversion, Sales Conversion, CAC, and ROAS.\n\n" +
      "Final Capstone Project:\n" +
      "Build a complete Digital Marketing Strategy, Content Plan, Ad Campaign, Landing Page, CRM Pipeline, Lead Nurturing Workflow, and Performance Dashboard for a residential or commercial property.\n\n" +
      makeAssessmentNote(),
    learningOutcomes: [
      "Build real estate buyer personas, competitor audits, positioning, and 30-day content calendars",
      "Plan property photography, mobile walkthrough videos, reels, and Canva/CapCut creatives",
      "Launch and optimize Meta Ads lead forms and Google Search Ads campaigns with conversion tracking",
      "Execute real estate keyword research, local SEO, on-page listing SEO, and WordPress landing pages",
      "Configure Odoo CRM lead scoring, pipelines, WhatsApp follow-ups, and email nurturing workflows",
      "Measure CTR, CPC, CPL, Qualified Lead Rate, Site Visit Conversion, CAC & ROAS in GA4 dashboards",
    ],
    requirements: [
      "Basic computer and internet literacy",
      "Interest in digital marketing, performance ads, SEO, or real estate growth roles",
    ],
    targetAudience: [
      "Graduates and junior marketers targeting real estate digital marketing roles",
      "Property developers' sales/marketing teams automating lead capture & follow-ups",
      "Freelancers building Meta/Google Ads, SEO, and CRM services for property clients",
    ],
    curriculum: [
      {
        title: "01. Real Estate Marketing",
        duration: "4 Hours",
        topics: [
          "Industry fundamentals and customer segmentation",
          "Buyer personas and marketing objectives",
          "Competitor analysis",
        ],
      },
      {
        title: "02. Branding & Content",
        duration: "6 Hours",
        topics: [
          "Property positioning and 30-day content calendars",
          "Copywriting and Canva promotional design",
          "AI-assisted content generation workflows",
        ],
      },
      {
        title: "03. Property Photography & Video",
        duration: "6 Hours",
        topics: [
          "Property photography and mobile videography",
          "Walkthrough videos, reels, and CapCut editing",
          "Virtual tour concepts",
        ],
      },
      {
        title: "04. Meta Advertising",
        duration: "10 Hours",
        topics: [
          "Business portfolio, campaign objectives & lead forms",
          "Audience strategy, budgeting & creative testing",
          "Ad policy compliance",
        ],
      },
      {
        title: "05. Google Advertising",
        duration: "8 Hours",
        topics: [
          "Search campaigns, keywords, and ad copy",
          "Conversion tracking setup",
          "Campaign optimization",
        ],
      },
      {
        title: "06. Real Estate SEO",
        duration: "6 Hours",
        topics: [
          "Keyword research and on-page SEO",
          "Local SEO and property listing optimization",
          "Content strategy",
        ],
      },
      {
        title: "07. Landing Page & Lead Capture",
        duration: "4 Hours",
        topics: [
          "Landing page structure in WordPress",
          "Lead forms, CTAs, and event tracking",
          "Conversion rate optimization",
        ],
      },
      {
        title: "08. CRM & Automation",
        duration: "6 Hours",
        topics: [
          "Lead scoring and pipeline management (Odoo CRM)",
          "WhatsApp Business follow-up & email nurturing",
          "Marketing-sales integration",
        ],
      },
      {
        title: "09. AI & Marketing Analytics",
        duration: "4 Hours",
        topics: [
          "AI-assisted research and GA4 setup",
          "CPL, conversion rate, CAC, and ROAS tracking",
          "Performance reporting dashboards",
        ],
      },
      {
        title: "10. Final Campaign Project",
        duration: "6 Hours",
        topics: [
          "Complete property marketing campaign & landing page",
          "CRM nurturing workflow & performance dashboard",
          "Final capstone presentation and assessment",
        ],
      },
    ],
    careerFramework: {
      jobMarket: {
        title: "Where Can This Course Take Your Career?",
        summary:
          "Real estate developers, brokerage agencies, proptech platforms, and digital agencies in Bangladesh hire marketers who connect Meta/Google Ads and SEO directly to qualified site visits and CRM pipelines.",
        content:
          "Boosting vanity likes does not sell apartments or commercial spaces. Combining ad buying, local SEO, walkthrough reels, WordPress landing pages, Odoo CRM automation, and CPL/CAC/ROAS tracking addresses the full revenue funnel.",
        bullets: [
          "Real Estate Digital Marketing Executive — Full-funnel property campaigns & content calendars",
          "Lead Generation Specialist & Performance Marketer — Meta/Google Ads, CPL & ROAS optimization",
          "SEO Executive — Local SEO, property-listing optimization & organic search traffic",
          "CRM Executive & Marketing Automation Assistant — Lead scoring, WhatsApp & email nurturing",
          "Freelance Digital Marketer — Campaign & lead-capture services for property clients",
        ],
        keywords: [
          "Real Estate Digital Marketing Course Bangladesh",
          "Property Lead Generation Training",
          "Facebook Google Ads Real Estate",
          "Real Estate CRM Automation BD",
        ],
        status: "completed",
        sources: [
          {
            label: "Skill.jobs Real Estate, Design & Construction Academy Curriculum Blueprint (Course 08)",
            date: "2026",
            note: "Proposed 60-hour curriculum plan; no guaranteed ad ROAS, sales volume, or employment is implied.",
          },
        ],
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      skillsOutcomes: {
        title: "What Skills and Expertise Will You Gain?",
        summary:
          "Complete 60 practical hours (15h theory, 45h practical) spanning Meta/Google Ads, local SEO, walkthrough reels, WordPress landing pages, Odoo CRM automation, and GA4 KPI reporting.",
        content:
          "Graduates can plan complete digital marketing campaigns for real estate brands, operate paid ads, capture and qualify leads, automate CRM follow-ups, and measure marketing performance using CTR, CPC, CPL, CAC, and ROAS.",
        bullets: [
          "Buyer personas, competitor audits & 30-day Canva/AI content calendars",
          "Mobile walkthrough videos, reels, CapCut editing & virtual-tour concepts",
          "Meta lead-gen campaigns & Google Search Ads with conversion tracking",
          "Real estate keyword research, local SEO & WordPress landing pages",
          "Odoo CRM lead scoring, WhatsApp follow-ups & email nurturing flows",
          "GA4 dashboards tracking CTR, CPC, CPL, Site Visit Rate, CAC & ROAS",
        ],
        keywords: [
          "Meta Ads Google Ads Property",
          "WordPress Property Landing Page",
          "Odoo CRM WhatsApp Automation",
          "GA4 CPL CAC ROAS Dashboard",
        ],
        status: "completed",
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      daffodilEcosystem: {
        title: "Learn Beyond the Classroom with the Daffodil Ecosystem",
        summary:
          "Proposed within Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms using live campaign, CRM, and lead-generation lab exercises.",
        content:
          "Campaign workshops connect computer-lab execution (Meta Ads, Google Ads, WordPress, GA4, Odoo CRM) with structured real-estate funnel assignments within Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms.\n\nImportant: lab facilities, ad-sandbox accounts, and software access require written approval prior to launch; no automatic access to all institutes or platforms is implied.",
        bullets: [
          "Part of Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms",
          "Proposed marketing campaign, CRM & lead-generation lab projects (subject to approval)",
          "Full-stack platform practice: Meta, Google, GA4, Canva, CapCut, WordPress & Odoo CRM",
          "Capstone delivers an end-to-end strategy, landing page, CRM flow & dashboard",
        ],
        keywords: [
          "Daffodil Group ecosystem",
          "28 Institutes",
          "50+ Practical Platforms",
          "Digital Marketing Lab",
        ],
        status: "completed",
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      placementService: {
        title: "Your Career Journey with Skill Jobs",
        summary:
          "Prepare for digital marketing, performance-ads, SEO, and CRM roles through Skill Jobs' career profiling, CV/LinkedIn/Skill.jobs setup, portfolio reviews, freelancing guidance, and alumni tracking.",
        content:
          "Learners finish with a full property campaign portfolio—landing page, ad plans, CRM nurturing workflow, and KPI dashboard—plus freelancing client-acquisition guidance and 3/6/12-month follow-ups. Referrals depend on consent and open roles; employment is not guaranteed.",
        bullets: [
          "Career profiling & competency development during the 2.5-month training",
          "CV, LinkedIn & Skill.jobs optimization highlighting paid ads, SEO & CRM automation",
          "Portfolio packaging: Content Plan, Ad Campaigns, Landing Page, CRM & GA4 Dashboard",
          "Job matching, employer referral & networking (no job guarantee)",
          "Freelancing portfolio & client-acquisition guidance plus business mentoring",
          "Alumni expert sessions and 3-, 6-, and 12-month career tracking",
        ],
        keywords: [
          "Skill Jobs Career Support",
          "Digital Marketing Portfolio",
          "Freelance Lead Gen Guidance",
          "CRM Marketer Job Prep BD",
        ],
        status: "completed",
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      globalMarketSkillGap: {
        title: "Bridging Bangladesh's Skills Gap with Global Opportunities",
        summary:
          "High-ticket real estate decisions depend on trust, local search visibility, video storytelling, and fast CRM follow-up—disciplines valued by developers and agencies worldwide.",
        content:
          "Running unsegmented boost posts generates low-intent inquiries that overwhelm sales teams. Pairing targeted Search/Meta ads with structured landing pages, lead scoring, and WhatsApp/CRM automation measures true site-visit conversion.",
        bullets: [
          "Full 6-stage real estate marketing funnel from awareness to sales conversion",
          "Strict KPI discipline: CTR, CPC, CPL, Qualified Lead Rate, Site Visit Rate, CAC & ROAS",
          "Tight marketing-sales handoff via Odoo CRM and WhatsApp Business workflows",
        ],
        subSections: [
          {
            heading: "Global Market Scope",
            content:
              "Performance marketing, local SEO, short-form property video, and CRM automation are widely hired both in-house and remotely for real estate agencies globally.",
            bullets: [
              "Performance Marketer, Lead Gen Specialist, SEO Executive & CRM Automation roles",
              "Strong freelance potential managing Meta/Google Ads and landing pages remotely",
            ],
          },
          {
            heading: "Bangladesh Skill Gap",
            content:
              "Developers and brokerages frequently track ad reach or raw message counts instead of qualified leads, site-visit conversion, and customer acquisition cost.",
            bullets: [
              "Need for conversion-tracked WordPress landing pages and proper GA4 setup",
              "Gap in integrating Meta/Google lead forms directly into CRM nurturing pipelines",
            ],
          },
          {
            heading: "Skill Jobs Value Proposition",
            content:
              "75% practical hands-on ratio (45 of 60 hours) with 9 applied projects and an end-to-end capstone property campaign.",
            bullets: [
              "Pairs with Courses 04 (Brokerage) and 06 (Property Investment) in the proposed 140-hour Real Estate Business track",
              "Focuses on measurable business KPIs rather than vanity engagement metrics",
            ],
          },
        ],
        sources: [
          {
            label: "Skill.jobs Real Estate Academy Blueprint (Course 08)",
            date: "2026",
            note: "Qualitative industry-alignment summary; no fabricated CPC, CPL, ROAS, or vacancy statistics claimed.",
          },
        ],
        keywords: [
          "real estate lead generation skill gap",
          "property marketing funnel KPI",
          "CRM marketing sales integration",
        ],
        status: "completed",
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      higherStudies: {
        title: "Your Next Step: Higher Studies & Professional Growth",
        summary:
          "Progress toward BBA/MBA in Marketing, Digital Marketing, Business Analytics, Marketing Automation, or platform training from Google, Meta, and HubSpot.",
        content:
          "Learners may combine this course with Brokerage (48h) and Property Investment (32h) under the proposed 140-hour Real Estate Business track. Official Google, Meta, or HubSpot certifications and university credits require separate assessments and institutional approval.",
        bullets: [
          "Academic pathways: BBA/MBA in Marketing, Digital Marketing & Business Analytics",
          "Specializations: Marketing Automation & Performance Analytics",
          "Vendor ecosystems: Google, Meta & HubSpot-related training (no vendor voucher/exemption included)",
          "Academy pairing: Combine with Courses 04 & 06 for the proposed 140-hour Real Estate Business track",
        ],
        keywords: [
          "Digital Marketing Analytics Study",
          "Google Meta HubSpot Training",
          "MBA Marketing Bangladesh",
        ],
        status: "completed",
        needsVerification: false,
        aiGenerated: false,
        updatedAt: NOW,
      },
      seo: {
        primaryKeyword: "Real Estate Digital Marketing Course Bangladesh",
        secondaryKeywords: [
          "Property Lead Generation",
          "Facebook Ads Training",
          "Google Ads Course",
          "Real Estate CRM",
        ],
        relatedKeywords: [
          "Meta Lead Forms & Audience Strategy",
          "Real Estate Local SEO & Listings",
          "WordPress Property Landing Page",
          "Property Reels & Walkthrough Video",
          "Odoo CRM & WhatsApp Automation",
          "GA4 CPL CAC ROAS Analytics",
        ],
        longTailKeywords: [
          "2.5 month real estate digital marketing and lead generation course Bangladesh",
          "Meta Ads Google Ads SEO and Odoo CRM automation training Dhaka",
          "property marketing funnel CPL and ROAS course Skill Jobs",
        ],
        hashtags: [
          "#RealEstateMarketing",
          "#DigitalMarketing",
          "#LeadGeneration",
          "#MetaAds",
          "#GoogleAds",
          "#CRM",
          "#MarketingAutomation",
          "#SkillJobs",
        ],
        seoMetaTitle: "Real Estate Digital Marketing | Skill Jobs",
        seoMetaDescription:
          "2.5-month (60h) Real Estate Digital Marketing & Lead Generation course in Bangladesh: Meta/Google Ads, SEO, landing pages, CRM & GA4.",
      },
      completedSectionsCount: 6,
      needsReviewCount: 0,
    },
  },
];

async function main() {
  const category = await prisma.category.upsert({
    where: { slug: CATEGORY_SLUG },
    create: {
      name: CATEGORY_NAME,
      slug: CATEGORY_SLUG,
      description:
        "Practical training in interior and exterior 3D design, digital land surveying, property documentation and law, real estate brokerage, construction cost estimation (QS), property investment, facility management, and real estate digital marketing.",
      icon: "Layers",
      image: CATEGORY_THUMBNAIL,
    },
    update: {},
    select: { id: true, name: true, slug: true },
  });

  console.log(`Category ready: ${category.name} (${category.slug})`);
  const results = [];

  for (const spec of courses) {
    const coursePayload = {
      title: spec.title,
      slug: spec.slug,
      shortDescription: spec.shortDescription,
      description: spec.description,
      thumbnail: spec.thumbnail,
      categoryId: category.id,
      instructorName: "To Be Announced",
      instructorDesignation: spec.instructorDesignation,
      instructorBio: spec.instructorBio,
      instructorPhoto: "",
      duration: spec.duration,
      level: spec.level,
      courseType: spec.courseType,
      price: null,
      language: spec.language,
      learningOutcomes: spec.learningOutcomes,
      requirements: spec.requirements,
      targetAudience: spec.targetAudience,
      curriculum: spec.curriculum,
      enrollmentUrl: "",
      isFeatured: true,
      isPublished: true,
      careerFramework: spec.careerFramework,
    };

    const parsedCourse = courseSchema.safeParse(coursePayload);
    if (!parsedCourse.success) {
      throw new Error(
        `Course validation failed for "${spec.slug}": ${parsedCourse.error.issues
          .map((i) => `${i.path.join(".")}: ${i.message}`)
          .join(" | ")}`
      );
    }

    const fwValidation = validateCareerFrameworkForPublish(spec.careerFramework);
    if (!fwValidation.valid) {
      throw new Error(
        `Career Framework validation failed for "${spec.slug}": ${fwValidation.errors.join(" | ")}`
      );
    }

    const fwPayload = buildCareerFrameworkDbPayload(spec.careerFramework);
    const data = parsedCourse.data;

    const saved = await prisma.course.upsert({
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
        duration: true,
        isPublished: true,
        careerFramework: {
          select: { completedSectionsCount: true, needsReviewCount: true },
        },
      },
    });

    results.push(saved);
    console.log(`Saved [${results.length}/${courses.length}]: ${saved.title} (${saved.slug})`);
  }

  console.log("\nAll 8 courses saved successfully:");
  console.log(JSON.stringify(results, null, 2));
}

main()
  .catch((err) => {
    console.error("Failed to add Real Estate Academy courses:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
