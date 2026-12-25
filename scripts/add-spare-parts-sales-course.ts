/**
 * Inserts (or updates if slug exists) the course:
 *   "Automotive, EV & Industrial Spare Parts Sales Engineering"
 * under the "Industrial Sales & Engineering" category with its complete 12-day
 * offline curriculum from the provided screenshots and all 6 validated Career
 * Value & Industry Opportunities sections + SEO metadata.
 *
 * Usage: npx tsx scripts/add-spare-parts-sales-course.ts
 */
import { PrismaClient } from "@prisma/client";
import { validateCareerFrameworkForPublish } from "../src/lib/career-framework";
import { buildCareerFrameworkDbPayload } from "../src/lib/career-framework-db";
import { courseSchema } from "../src/lib/validations/course";
import type { CourseCareerFrameworkData } from "../src/types";

const prisma = new PrismaClient();
const NOW = new Date().toISOString();

const CATEGORY_NAME = "Industrial Sales & Engineering";
const CATEGORY_SLUG = "industrial-sales-engineering";
const COURSE_SLUG = "automotive-ev-industrial-spare-parts-sales-engineering";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/899de3d5-41d0-462a-8d66-0bd5be75d206.jpg";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Authorized vehicle dealerships, EV service hubs, parts importers, and industrial suppliers need trained sales engineers who can look up part numbers accurately, detect counterfeits, control stock, calculate landed costs, and manage key accounts.",
    content:
      "Spare parts keep cars, trucks, electric two-/three-wheelers, and factory machinery running—making accurate identification, sourcing, inventory control, and technical selling vital across automotive, EV, and industrial markets. Graduates of this 12-day offline program prepare for spare-parts sales, catalog lookup, procurement/sourcing, warehouse inventory, quotation/tender, and dealer-management roles across dealerships, distributors, importers, garages, and industrial supply companies in Bangladesh.\n\nWith field experience, participants can advance into Spare Parts Manager, EV Components Sales Lead, Procurement & Import Coordinator, Key Account Executive, or independent automotive/EV/industrial parts trading and distribution entrepreneurship. Core competencies in VIN lookup, cross-referencing, ABC/FSN inventory analysis, LC/landed costing, and warranty handling also translate well across regional and international aftermarket sectors.",
    bullets: [
      "Spare Parts Sales Engineer / Counter & B2B Executive — Dealerships & Distributors",
      "Parts Identification & VIN / Catalog Specialist — Automotive & Multi-Brand Workshops",
      "EV Components & High-Voltage Parts Sales Executive — Two-/Three-Wheeler & EV Hubs",
      "Industrial Spare Parts Executive — Bearings, Seals, Pumps, Valves & Pneumatics Suppliers",
      "Sourcing, RFQ & Import / Landed Cost Assistant — Parts Importers & Traders",
      "Inventory & Warehouse Coordinator — ABC/FSN Stock Control & Reorder Management",
      "Independent Spare Parts Trading, Online Selling, or Distribution Entrepreneur (long-term pathway)",
    ],
    keywords: [
      "spare parts sales jobs Bangladesh",
      "automotive parts catalog career",
      "EV spare parts sales Dhaka",
      "industrial spares B2B roles",
    ],
    status: "completed",
    sources: [
      {
        label: "Spare Parts Sales Curriculum & Role Mapping (Internal)",
        date: "2026",
        note: "Qualitative mapping aligned to automotive, EV, and industrial spare-parts trading, dealership, and supply roles; no salary or job demand statistics claimed.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  skillsOutcomes: {
    title: "What Skills and Expertise Will You Gain?",
    summary:
      "Develop complete spare-parts commercial and technical competence—spanning automotive engine/chassis/electrical parts, EV HV components, industrial spares, VIN lookup, counterfeit detection, LC/landed costing, ABC/FSN inventory, tendering, CRM, and mock client pitching.",
    content:
      "This 12-day offline program moves systematically from recognizing vehicle, EV, and industrial spare parts to reading technical catalogues, sourcing from suppliers, managing warehouse stock safely, preparing VAT/margin quotations, negotiating deals, and retaining dealers through warranty and digital channels.\n\nBy completing the Day 12 practical parts-identification and quotation exercise, mock client pitch, and viva, learners demonstrate measurable readiness to reduce ordering errors, spot counterfeit parts, price quotes accurately, and close repeat B2B/B2C sales.",
    bullets: [
      "Identify engine, cooling, clutch, transmission, filter/belt/lubricant, brake, suspension, steering, tyre, body, battery, lighting, sensor, and ECU parts",
      "Recognize EV & high-voltage components (battery packs, BMS, motors, controllers, chargers, two-/three-wheeler parts) with HV safety awareness",
      "Classify industrial spares including bearings, seals, belts, gears, couplings, pumps, valves, pneumatics, and electrical spares",
      "Perform part-number lookup, VIN lookup, catalogue/datasheet reading, cross-referencing, and counterfeit detection",
      "Manage supplier selection, RFQ, LC/customs basics, lead times, landed-cost calculations, and quality checks",
      "Apply stock codes, ABC/FSN analysis, reorder levels, battery-handling storage, and dead-stock control alongside VAT/margin quotations and tender documents",
      "Execute fault-based and cross-selling, negotiation/closing, CRM lead tracking, online selling, dealer management, warranty/returns, and key accounts",
    ],
    keywords: [
      "VIN lookup and cross reference",
      "ABC FSN inventory analysis",
      "counterfeit parts detection",
      "landed cost and quotation pricing",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  daffodilEcosystem: {
    title: "Learn Beyond the Classroom with the Daffodil Ecosystem",
    summary:
      "Connect practical spare-parts technical sales learning with Skill Jobs inside Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms.",
    content:
      "Modern spare-parts businesses combine deep product literacy, disciplined supply-chain control, and customer-trusted advisory. Operating within the Daffodil Group ecosystem (28 Institutes and 50+ Practical Platforms), Skill Jobs promotes hands-on, workflow-oriented training designed to connect classroom concepts with real market and workshop demands.\n\nLearners benefit from peer collaboration across automotive, EV, industrial supply, warehouse, and sales backgrounds—building practical perspective on technical accuracy, counterfeit prevention, and ethical trading. Specific campus, lab, or platform participation depends on course structure, schedule, and eligibility rather than automatic access to every institute or platform.",
    bullets: [
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Offline hands-on curriculum structured around realistic parts lookup, inventory, quotation, and pitch exercises",
      "Cross-sector networking connecting automotive, EV, industrial spares, and trading/warehouse learners",
      "Emphasis on genuine-part verification, high-voltage battery storage safety, and transparent pricing",
      "Exposure to scheduled seminars or industry-orientation opportunities where offered for the cohort",
    ],
    keywords: [
      "Daffodil Group ecosystem",
      "28 Institutes",
      "50+ Practical Platforms",
      "hands-on spare parts training",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  placementService: {
    title: "Your Career Journey with Skill Jobs",
    summary:
      "Skill Jobs complements practical spare-parts sales training with career guidance, CV/resume support, interview preparation, and job opportunity discovery across automotive, EV, and industrial suppliers.",
    content:
      "Employers across dealerships, parts importers, and industrial distributors value candidates who combine catalog accuracy with confident selling, inventory discipline, and commercial costing. Skill Jobs helps learners showcase their Day 12 parts-identification exercise, quotation build-up, and mock client pitch effectively on resumes and in interviews.\n\nSupport covers job opportunity discovery, CV structuring, interview readiness covering VIN lookup, counterfeit checks, ABC/FSN stock planning, and fault-based selling, plus ongoing career guidance. Employment outcomes depend on individual performance, prior background, and employer hiring criteria—no placement is guaranteed automatically.",
    bullets: [
      "Job opportunity discovery across dealerships, EV hubs, parts importers, and industrial supply companies",
      "CV and resume support spotlighting VIN lookup, EV/HV awareness, ABC/FSN inventory, landed costing, and CRM",
      "Interview preparation featuring mock client pitch, cross-selling, objection handling, and quotation scenarios",
      "Career guidance for workshop mechanics, storekeepers, and graduates moving into spare-parts sales engineering",
      "Application guidance and employer connection initiatives as scheduled by Skill Jobs",
    ],
    keywords: [
      "Skill Jobs placement support",
      "spare parts CV guidance",
      "sales engineer interview prep",
      "career support Bangladesh",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  globalMarketSkillGap: {
    title: "Bridging Bangladesh's Skills Gap with Global Opportunities",
    summary:
      "Expanding passenger/EV fleets and factory automation require accurate cross-referencing, counterfeit detection, safe battery storage, and disciplined landed-cost pricing across global and local parts supply chains.",
    content:
      "A single mismatched part number, counterfeit component, or poorly stored lithium-ion battery creates costly downtime, warranty claims, and safety hazards. Blending technical component fluency with import/inventory/CRM discipline positions learners strongly in modern aftermarket ecosystems.",
    bullets: [
      "VIN lookup, datasheet cross-referencing, and counterfeit detection protect workshops and brand trust",
      "ABC/FSN inventory classification and reorder planning curb both stockouts and dead stock",
      "Proper landed-cost build-up (RFQ, LC, customs, VAT, margin) safeguards healthy trading profitability",
      "Digital/online selling, dealer retention, and CRM follow-ups turn one-time buyers into repeat accounts",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global automotive OEMs, EV component distributors, and industrial MRO (maintenance, repair, and operations) suppliers rely on parts specialists trained in electronic catalogues, cross-referencing, counterfeit screening, landed-cost pricing, and omnichannel B2B/digital sales.",
        bullets: [
          "Dealership parts, EV aftermarket, industrial MRO, and import/export supply-chain roles globally",
          "Transferable workflows covering VIN/part-number lookup, RFQ/LC basics, ABC/FSN stock, and CRM",
          "Growing relevance of EV high-voltage component handling and online B2B spare-parts commerce",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "Bangladesh's spare-parts trade spans traditional cars, fast-growing electric two-/three-wheelers, and factory machinery—yet many counters still operate with informal memory instead of VIN/catalogue lookup, counterfeit checks, ABC/FSN inventory tracking, safe EV battery storage, or structured VAT/margin quoting.",
        bullets: [
          "Shortage of sales professionals covering automotive, EV HV components, and industrial spares together",
          "Limited formal skills in VIN lookup, cross-referencing, counterfeit detection, and landed-cost build-up",
          "Gap in ABC/FSN warehouse control, dead-stock reduction, warranty/returns handling, and CRM follow-up",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "This focused 12-day offline course integrates product knowledge across all three parts sectors with identification/documents, import/LC basics, warehouse ABC/FSN control, quotation/tendering, negotiation, CRM/digital sales, and a live mock client pitch.",
        bullets: [
          "Covers ICE automotive, EV high-voltage, and industrial MRO spare parts in one cohesive curriculum",
          "Combines technical lookup/counterfeit checks with commercial costing, tenders, and inventory discipline",
          "Concludes with a practical parts-identification & quotation exercise, mock client pitch, and viva",
        ],
      },
    ],
    sources: [
      {
        label: "Qualitative Aftermarket & MRO Industry Observation (Sample)",
        date: "2026",
        note: "Contains qualitative observations only. Add verified automotive/EV aftermarket or trade reports when citing quantitative statistics.",
      },
    ],
    keywords: [
      "spare parts skill gap Bangladesh",
      "global aftermarket MRO skills",
      "EV components sales training",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Expand from spare-parts sales into broader industrial equipment sales, body/modification engineering, or EV maintenance—or pursue Supply Chain, Logistics, MBA, or Automobile Engineering studies.",
    content:
      "With practical mastery across automotive, EV, and industrial spare-parts sales, learners can expand horizontally into full B2B machinery and equipment selling through Skill Jobs' 'Engineering Products & Industrial Equipment Sales Engineering', deepen workshop craft via 'Automotive Parts, Modification & Body Engineering', or strengthen EV technical depth with 'Electric Vehicle (EV) Technology & Maintenance Engineer'.\n\nAcademically, these skills complement Supply Chain Management, Logistics/International Trade, BBA/MBA, or Automobile/Mechanical Engineering programs, alongside warehouse/inventory or procurement certifications. Admission and exam eligibility are always governed by the respective institutions.",
    bullets: [
      "Step 1: Complete the Day 12 parts identification, quotation, mock client pitch & viva assessment",
      "Step 2: Expand into full B2B machinery & SLD/P&ID sales via 'Engineering Products & Industrial Equipment Sales Engineering'",
      "Step 3: Deepen vehicle parts, body & finishing knowledge with 'Automotive Parts, Modification & Body Engineering'",
      "Step 4: Strengthen high-voltage systems understanding via 'Electric Vehicle (EV) Technology & Maintenance Engineer'",
      "Academic Route: Complement with Supply Chain, International Trade, BBA/MBA, or Automobile/Mechanical Engineering degrees (criteria apply)",
      "Certification Route: Prepare for inventory/warehouse management, procurement/CIPS awareness, or EV safety credentials",
    ],
    keywords: [
      "spare parts career progression",
      "supply chain MRO higher studies",
      "automotive parts MBA pathway",
    ],
    status: "completed",
    sources: [
      {
        label: "Skill Jobs Sales & Automotive Progression Route (Internal)",
        date: "2026",
        note: "Advisory roadmap only; completing a short course does not automatically guarantee university admission or third-party certification eligibility.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  seo: {
    primaryKeyword: "Spare Parts Sales Engineering Course in Bangladesh",
    secondaryKeywords: [
      "Automotive & EV Spare Parts Training Dhaka",
      "Industrial Spare Parts Sales Course Bangladesh",
      "Parts Inventory & VIN Lookup Training",
      "Auto Parts Import Sourcing & Quotation Course",
    ],
    relatedKeywords: [
      "VIN Lookup and Part Cross-Reference",
      "Counterfeit Parts Detection Training",
      "ABC FSN Warehouse Inventory Analysis",
      "EV Battery BMS Spare Parts Safety",
      "Landed Cost LC and RFQ Sourcing",
      "Fault-Based and Cross-Selling Skills",
    ],
    longTailKeywords: [
      "12 days automotive EV and industrial spare parts sales course Bangladesh",
      "practical spare parts identification VIN lookup and quotation training Dhaka",
      "ABC FSN inventory and counterfeit detection training for auto parts dealers",
      "how to sell EV and industrial spare parts with CRM and landed costing",
    ],
    hashtags: [
      "#SkillJobs",
      "#SparePartsSales",
      "#AutomotiveParts",
      "#EVParts",
      "#IndustrialSpares",
      "#SalesEngineering",
      "#SupplyChainBD",
      "#InventoryManagement",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Automotive, EV & Industrial Spare Parts Sales | Skill Jobs",
    seoMetaDescription:
      "Master automotive, EV & industrial spare parts identification, VIN lookup, counterfeit checks, sourcing/LC, ABC/FSN inventory, costing, tendering, CRM & pitching with Skill Jobs.",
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
        "Practical training in technical B2B sales, industrial equipment selection, tendering, quotations, and client management.",
      icon: "Briefcase",
      image: POSTER_URL,
    },
    update: {},
    select: { id: true, name: true, slug: true },
  });

  const coursePayload = {
    title: "Automotive, EV & Industrial Spare Parts Sales Engineering",
    slug: COURSE_SLUG,
    shortDescription:
      "12-day offline training covering automotive, EV & industrial spare parts, VIN lookup, counterfeit checks, sourcing/LC, ABC/FSN inventory, costing, CRM & pitching.",
    description:
      "Class Mode: Offline (12 Days)\n\nAutomotive, EV & Industrial Spare Parts Sales Engineering is a 12-day practical offline program designed around real spare-parts trading, dealership, workshop, and industrial supply workflows.\n\nParticipants learn to recognize engine, drivetrain, chassis, body, electrical, EV high-voltage, and industrial spare parts; use part numbers, VIN lookup, catalogues, datasheets, and cross-references to detect counterfeit items; manage supplier RFQs, LC/customs basics, landed costs, and ABC/FSN warehouse stock (including battery handling and dead stock); prepare VAT/margin quotations and tender documents; and close repeat accounts using fault-based selling, negotiation, CRM, digital sales, warranty handling, and key-account management.\n\nThe program concludes on Day 12 with a practical parts-identification and quotation exercise, followed by a mock client pitch and viva.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Spare Parts Sales Engineering & Technical Supply Specialist",
    instructorBio:
      "Delivered by experienced trainers covering automotive, EV, and industrial spare parts identification, sourcing/import, inventory control, quotation costing, and technical B2B selling.",
    instructorPhoto: "",
    duration: "12 Days",
    level: "Beginner",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Identify automotive, EV high-voltage, and industrial spare parts accurately",
      "Perform part-number/VIN lookup, cross-referencing, and counterfeit detection",
      "Manage supplier sourcing, RFQ, LC/customs basics, landed costing, and ABC/FSN inventory",
      "Prepare VAT/margin quotations, tender documents, and negotiation strategies",
      "Apply CRM, digital sales, dealer management, warranty handling, and client pitching",
    ],
    requirements: [
      "Interest in automotive, EV, or industrial spare-parts sales, cataloging, sourcing, or warehouse control",
      "Diploma/engineering background or experience in garages, dealerships, parts shops, or stores is helpful",
    ],
    targetAudience: [
      "Spare parts sales executives and counter staff of dealerships, garages, and distributors",
      "Automotive, EV, and industrial parts importers, traders, dealers, and shop owners",
      "Storekeepers, inventory controllers, and warehouse supervisors",
      "Diploma and engineering students and job seekers aiming for spare-parts sales engineering careers",
      "Technicians and mechanics transitioning into technical sales, sourcing, or parts management",
      "Entrepreneurs planning to launch an automotive, EV, or industrial spare-parts business",
    ],
    curriculum: [
      {
        title: "Spare Parts Sales & Market Fundamentals",
        duration: "Day 1",
        topics: ["Role of the sales engineer and customer types"],
      },
      {
        title: "Automotive Parts I: Engine & Drivetrain",
        duration: "Day 2",
        topics: [
          "Engine, cooling, clutch and transmission parts",
          "Filters, belts, lubricants and replacement",
        ],
      },
      {
        title: "Automotive Parts II: Chassis, Body & Electrical",
        duration: "Day 3",
        topics: [
          "Brake, suspension, steering, tyre and body parts",
          "Battery, lighting, sensors and ECU",
        ],
      },
      {
        title: "EV Parts & High-Voltage Components",
        duration: "Day 4",
        topics: [
          "Battery pack, BMS, motor, controller and charger",
          "Two/three-wheeler parts and high-voltage safety",
        ],
      },
      {
        title: "Industrial Spare Parts",
        duration: "Day 5",
        topics: [
          "Bearings, seals, belts, gears and couplings",
          "Pumps, valves, pneumatics and electrical spares",
        ],
      },
      {
        title: "Parts Identification & Technical Document",
        duration: "Day 6",
        topics: [
          "Part numbers, VIN lookup, catalogues and datasheets",
          "Cross-reference and counterfeit detection",
        ],
      },
      {
        title: "Sourcing, Import & Suppliers",
        duration: "Day 7",
        topics: [
          "Supplier selection, RFQ, LC and customs basics",
          "Lead time, landed cost and quality checks",
        ],
      },
      {
        title: "Inventory & Warehouse Management",
        duration: "Day 8",
        topics: [
          "Stock codes, ABC/FSN analysis and reorder levels",
          "Storage, battery handling and dead stock",
        ],
      },
      {
        title: "Costing, Quotation & Tendering",
        duration: "Day 9",
        topics: [
          "Cost build-up, margin, VAT and discounts",
          "Payment terms, quotations and tender documents",
        ],
      },
      {
        title: "Technical Selling & Negotiation",
        duration: "Day 10",
        topics: [
          "Customer needs, fault-based and cross-selling",
          "Objection handling, negotiation and closing",
        ],
      },
      {
        title: "CRM, Digital Sales & After Sales",
        duration: "Day 11",
        topics: [
          "Lead tracking, online selling and dealers",
          "Warranty, returns and key accounts",
        ],
      },
      {
        title: "Practical Project & Final Assessment",
        duration: "Day 12",
        topics: [
          "Parts identification and quotation exercise",
          "Final assessment: mock client pitch and viva",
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
    console.error("Failed to add Spare Parts Sales Engineering course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
