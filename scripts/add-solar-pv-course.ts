/**
 * Creates the "Renewable Energy & Solar" category (if missing) and inserts/updates:
 *   "Solar PV Design, Installation & Maintenance Technician"
 * with its complete 12-day curriculum from the brochure and all 6 validated
 * Career Value & Industry Opportunities sections + SEO metadata.
 *
 * Usage: npx tsx scripts/add-solar-pv-course.ts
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
const COURSE_SLUG = "solar-pv-design-installation-maintenance-technician";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/be27a31c-8fee-4f71-a789-e0e7c4694059.webp";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Growing solar adoption across homes, factories, farms, and commercial buildings opens hands-on roles in solar PV system design, rooftop/ground installation, net metering commissioning, and preventive maintenance.",
    content:
      "Every solar PV installation—whether a residential backup system, agricultural solar pump/off-grid setup, or commercial rooftop array—depends on technicians who can assess loads accurately, design safe DC/AC wiring and earthing, install mounting structures properly, and troubleshoot faults reliably. Graduates of this 12-day offline practical program prepare for roles with solar EPC companies, rooftop developers, renewable energy contractors, and building/factory maintenance teams across Bangladesh.\n\nWith field experience, technicians can progress into site supervision, solar survey/sales engineering, O&M (operations and maintenance) lead roles, or independent solar installation and service contracting. Strong grounding in Voc/Isc testing, SPD/earthing protection, and net metering basics also supports regional and international renewable energy opportunities where local licensing and employer criteria apply.",
    bullets: [
      "Solar PV Installation Technician — Solar EPC & Rooftop Contracting Firms",
      "Solar Site Survey & System Sizing Assistant — Residential & Commercial Projects",
      "Solar O&M (Operations & Maintenance) & Troubleshooting Technician",
      "DC/AC Wiring, Combiner Box & Inverter Commissioning Assistant",
      "Solar Sales & Technical Support Executive — Equipment Suppliers & Distributors",
      "Factory, Farm & Building Solar Maintenance Technician",
      "Independent Solar Installation or Service Entrepreneur (long-term pathway)",
    ],
    keywords: [
      "solar PV technician jobs Bangladesh",
      "renewable energy careers Dhaka",
      "solar installation engineer roles",
      "net metering technician jobs",
    ],
    status: "completed",
    sources: [
      {
        label: "Solar PV Program Brochure & Role Mapping (Internal)",
        date: "2026",
        note: "Qualitative mapping aligned to residential, commercial, industrial, and agricultural solar projects; no salary or job demand statistics claimed.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  skillsOutcomes: {
    title: "What Skills and Expertise Will You Gain?",
    summary:
      "Build complete field-ready solar PV skills covering module datasheets, load sizing, shading/layout design, protection & earthing, mechanical mounting, DC/AC wiring, commissioning, troubleshooting, and BOQ estimation.",
    content:
      "Designed around a real solar project workflow—from initial site survey and shading analysis through mounting, MC4/combiner-box wiring, testing, commissioning, monitoring, and preventive maintenance—this 12-day hands-on program combines live demonstrations, site exercises, and case studies.\n\nBy passing the Day 12 practical solar design and installation assessment (and viva), learners demonstrate measurable capability to size on-grid, off-grid, and hybrid systems safely, verify electrical protection standards, and diagnose common string, inverter, battery, and earth faults.",
    bullets: [
      "Compare mono, poly, and thin-film PV modules using datasheets, I-V curves, and performance factors with solar site safety",
      "Differentiate string, hybrid, and micro inverters, MPPT vs. PWM controllers, and lead-acid vs. lithium battery banks",
      "Select and size on-grid, off-grid, and hybrid solar systems based on load calculations and energy demand estimation",
      "Conduct site surveys, tilt angle/orientation checks, shading analysis, and array layout/design software basics",
      "Design string configurations, cable sizing, voltage drop limits, DC/AC breakers, fuses, SPD, earthing, and lightning protection",
      "Install rooftop/ground mounting structures with waterproofing plus practical MC4 connectors, DC/AC cabling, combiner boxes, inverters, and DBs",
      "Perform Voc, Isc, polarity, and insulation resistance testing, net-metering/commissioning basics, fault finding, and BOQ/quotation preparation",
    ],
    keywords: [
      "solar system sizing and load calculation",
      "MC4 DC AC solar wiring",
      "MPPT inverter commissioning",
      "Voc Isc insulation testing",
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
      "Clean energy careers require disciplined electrical safety, practical workshop exposure, and structured project habits. This offline program brings together Greenery Institute of Science and Technology (GIST), Skill.jobs, and Daffodil International University (DIU)—supported by Daffodil Group's broader applied education ecosystem of 28 Institutes and 50+ Practical Platforms.\n\nLearners practice directly on solar panels, inverters, and testing tools while networking with peers from Electrical, EEE, Mechanical, Renewable Energy, IPS/UPS, and entrepreneurial backgrounds. Specific campus, lab, or platform participation depends on course format, schedule, and eligibility rather than automatic access to every institute or platform.",
    bullets: [
      "Jointly organized by Greenery Institute of Science and Technology (GIST), Skill.jobs, and Daffodil International University (DIU)",
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Offline workshop practice on real solar panels, inverters, wiring accessories, and testing tools",
      "Peer networking with diploma/engineering students, electricians, IPS/UPS technicians, and solar sales teams",
      "Exposure to site safety, earthing, waterproofing, and documentation standards used in real solar projects",
    ],
    keywords: [
      "Daffodil Group solar ecosystem",
      "28 Institutes",
      "50+ Practical Platforms",
      "GIST Skill.jobs DIU solar",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  placementService: {
    title: "Your Career Journey with Skill Jobs",
    summary:
      "Skill.jobs complements hands-on solar PV training with career guidance, CV/resume support, interview preparation, internship opportunity pathways, and job placement support resources.",
    content:
      "As highlighted in the program benefits, candidates gain access to internship opportunity pathways, job placement support, and full post-course support. Skill.jobs helps learners present their practical solar sizing, wiring, protection, commissioning, and fault-finding skills clearly to solar EPCs, equipment distributors, and facility teams.\n\nSupport includes job opportunity discovery, resume refinement, technical interview preparation, and application guidance. Internship and employment outcomes depend on assessment performance, prior background, and employer hiring requirements—no placement is guaranteed automatically.",
    bullets: [
      "Internship opportunity pathways after completing the course (subject to availability & candidate readiness)",
      "Job placement support and job opportunity discovery across solar EPC and renewable energy firms",
      "CV and resume structuring highlighting system sizing, DC/AC protection, wiring, and testing skills",
      "Interview preparation covering shading, MPPT/inverter selection, earthing, and commissioning tests",
      "Career guidance for electricians and IPS/UPS technicians transitioning into solar installation",
      "Full post-course support and employer connection initiatives as scheduled by Skill.jobs",
    ],
    keywords: [
      "Skill Jobs solar placement support",
      "renewable energy CV guidance",
      "solar internship Bangladesh",
      "solar interview preparation",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  globalMarketSkillGap: {
    title: "Bridging Bangladesh's Skills Gap with Global Opportunities",
    summary:
      "Solar PV continues to expand globally across residential, commercial, industrial, and agricultural settings—requiring safe electrical design, proper earthing, and disciplined commissioning.",
    content:
      "Reliable solar generation depends as much on installation quality, lightning/SPD protection, cable sizing, and preventive maintenance as it does on panel efficiency. Building field-verified skills in both design and safe execution prepares learners for evolving clean-energy markets.",
    bullets: [
      "Correct shading analysis, tilt orientation, and cable sizing prevent chronic underperformance",
      "Proper DC/AC breakers, SPD, earthing, and waterproofing safeguard systems and people",
      "Voc, Isc, polarity, and insulation resistance testing establish safe commissioning baselines",
      "Preventive cleaning, monitoring, and fault diagnosis maximize long-term solar system uptime",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global decarbonization, rising electricity costs, and distributed solar adoption continue to sustain roles in rooftop PV design, installation, grid-tied commissioning, and O&M servicing. Practical literacy in string sizing, I-V curves, MPPT/hybrid inverters, protection standards, and BOQ estimation transfers well across international renewable energy markets.",
        bullets: [
          "Residential, commercial rooftop, agricultural, and industrial O&M roles globally (subject to local licensing)",
          "Transferable workflows covering site survey, shading checks, protection design, and commissioning tests",
          "Strong synergy with emerging hybrid solar + lithium battery storage systems",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "Rooftop solar, net metering, and off-grid agricultural/home systems are expanding across homes, factories, and farms in Bangladesh—yet many installations suffer from undersized cables, missing DC protection/SPD, poor earthing, improper waterproofing, or weak post-installation troubleshooting.",
        bullets: [
          "Shortage of technicians trained in accurate load assessment, shading analysis, and string/cable sizing",
          "Inconsistent field practices in DC/AC protection, lightning protection, and MC4/combiner wiring",
          "Gap in formal Voc/Isc/insulation testing, net metering readiness, and systematic fault diagnosis",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Co-organized by GIST, Skill.jobs, and DIU, this 12-day offline training covers the complete solar PV lifecycle—pairing layout and electrical design with hands-on mechanical mounting, wiring, testing, commissioning, maintenance, and BOQ estimation.",
        bullets: [
          "Hands-on practice on solar panels, inverters, wiring components, and testing instruments",
          "Balanced focus on on-grid, off-grid, and hybrid systems relevant to homes, factories, and farms",
          "Concludes with a practical solar design and installation assessment plus viva for a joint certificate",
        ],
      },
    ],
    sources: [
      {
        label: "Qualitative Renewable Energy Observation & Program Brochure (Sample)",
        date: "2026",
        note: "Contains qualitative observations only. Add verified national renewable energy or SREDA/IRENA references before citing quantitative statistics.",
      },
    ],
    keywords: [
      "Bangladesh solar skill gap",
      "global solar PV technician skills",
      "net metering rooftop solar training",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Extend your solar PV foundation into lithium battery/BMS energy storage systems, advanced solar design software, renewable energy studies, or industry safety certifications.",
    content:
      "Earning the joint GIST, Skill.jobs, and DIU certificate on passing the practical assessment and viva demonstrates applied readiness in solar PV design, installation, and maintenance. Learners working with hybrid and off-grid solar systems can deepen their battery expertise directly through Skill Jobs' 'EV Battery, BMS & Energy Storage Technology' program (which covers LFP/NMC packs, BMS tuning, and solar/backup ESS sizing).\n\nFor broader academic and credential progression, practical field skills complement Diploma, B.Sc., or M.Sc. programs in Electrical, EEE, Mechanical, or Renewable Energy Engineering, as well as specialized PV design software (e.g., PVsyst/AutoCAD) and electrical safety certifications. Admission and exam eligibility always depend on the respective institution.",
    bullets: [
      "Step 1: Pass the Day 12 practical solar design & installation assessment and viva for the joint GIST, Skill.jobs & DIU certificate",
      "Step 2: Deepen hybrid/backup storage skills with 'EV Battery, BMS & Energy Storage Technology'",
      "Step 3: Build project-control breadth in AutoCAD/PVsyst layout design, BOQ costing, and energy auditing",
      "Step 4: Expand into multi-system building efficiency by exploring 'HVAC & MEP Engineering' programs",
      "Academic Route: Complement with Diploma/Bachelor/Master studies in EEE, Electrical, Mechanical, or Renewable Energy (criteria apply)",
      "Certification Route: Prepare for recognized electrical licensing, solar installation, or occupational safety credentials",
    ],
    keywords: [
      "solar PV career progression",
      "renewable energy higher studies",
      "solar and energy storage pathway",
    ],
    status: "completed",
    sources: [
      {
        label: "Skill Jobs Renewable Energy Learning Pathway (Internal)",
        date: "2026",
        note: "Advisory progression route; completing a short course does not automatically guarantee university admission or third-party certification eligibility.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  seo: {
    primaryKeyword: "Solar PV Design and Installation Course in Bangladesh",
    secondaryKeywords: [
      "Solar Technician Training Dhaka",
      "Solar Panel Installation & Maintenance Course",
      "On-Grid Off-Grid Hybrid Solar Training",
      "Renewable Energy Course Bangladesh",
    ],
    relatedKeywords: [
      "Solar System Sizing and Load Calculation",
      "MPPT Inverter and Battery Bank Sizing",
      "Net Metering and Grid Connection Basics",
      "DC AC Solar Wiring and Earthing",
      "Shading Analysis and Array Layout",
      "Solar BOQ and Project Estimation",
    ],
    longTailKeywords: [
      "12 days offline solar PV design and installation course Bangladesh",
      "practical rooftop solar wiring and commissioning training Dhaka",
      "solar panel maintenance and troubleshooting course by Skill Jobs and DIU",
      "hands-on solar PV course for electricians and IPS technicians",
    ],
    hashtags: [
      "#SkillJobs",
      "#SolarPV",
      "#SolarEnergyBD",
      "#RenewableEnergy",
      "#SolarInstallation",
      "#NetMetering",
      "#GreenEnergyBangladesh",
      "#GIST",
      "#DIU",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Solar PV Design, Installation & Maintenance Course | Skill Jobs",
    seoMetaDescription:
      "Learn hands-on solar PV design, sizing, shading analysis, DC/AC wiring, protection, earthing, commissioning, net metering, and maintenance with GIST, Skill.jobs & DIU.",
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
    title: "Solar PV Design, Installation & Maintenance Technician",
    slug: COURSE_SLUG,
    shortDescription:
      "Practical 12-day offline solar PV training following a real project from site survey, sizing & wiring to testing, commissioning, net metering & maintenance.",
    description:
      "Organized By: Greenery Institute of Science and Technology (GIST), Skill.jobs and Daffodil International University (DIU)\nClass Mode: Offline (Theory & Practical / Workshop Hands-on) | Duration: 12 Days\n\nSolar power is growing fast in homes, factories, farms and commercial buildings, and the industry needs trained technicians who can design, install and maintain solar PV systems safely. This package is a practical, hands-on solar training that follows a real project from site survey to commissioning and maintenance, through live demonstrations, site exercises and case studies.\n\nThe package covers solar PV fundamentals, panels, inverters and batteries, on-grid, off-grid and hybrid systems, load assessment and system sizing, layout and electrical design, mounting and wiring, testing, commissioning, monitoring and troubleshooting, from basic knowledge to practical field skills.\n\nCourse Benefits:\n• Certificate: Joint GIST, Skill.jobs and DIU certificate on passing the practical assessment and viva.\n• Internship: Internship opportunity after completing the course.\n• Job Placement: Job placement support for candidates.\n• Full Support: Full support after course completion.\n• Workshop Practice: Hands-on practice on solar panels, inverters and testing tools.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Solar PV Engineer / Senior Instructor & Solar Installation / Maintenance Specialist",
    instructorBio:
      "Delivered by experienced trainers covering solar PV system design, electrical protection, installation, commissioning, and maintenance troubleshooting.",
    instructorPhoto: "",
    duration: "12 Days",
    level: "Beginner",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Solar System Design & Sizing",
      "Installation & Wiring Skills",
      "Testing & Commissioning Knowledge",
      "Maintenance & Troubleshooting",
      "Career & Job Readiness",
    ],
    requirements: [
      "Interest in solar PV design, installation, commissioning, or renewable energy maintenance",
      "Basic electrical background (Electrical/EEE/Mechanical/Renewable Energy students or IPS/UPS electricians) is helpful",
    ],
    targetAudience: [
      "Diploma and engineering students (Electrical, EEE, Mechanical, Renewable Energy) seeking practical skills",
      "Electricians and IPS/UPS technicians who want to move into solar installation",
      "Solar company technicians, supervisors and site engineers handling installation work",
      "Factory, building and farm owners planning rooftop or off-grid solar",
      "Solar sales and survey executives who need system design and sizing knowledge",
      "Job seekers aiming for careers in the solar and renewable energy industry",
      "Entrepreneurs planning to start a solar installation or service business",
    ],
    curriculum: [
      {
        title: "Solar Energy Fundamentals & Safety",
        duration: "Day 1",
        topics: [
          "Solar energy basics, solar radiation and PV effect",
          "Electrical basics, tools and solar site safety",
        ],
      },
      {
        title: "PV Cells, Modules & Components",
        duration: "Day 2",
        topics: [
          "Mono, poly and thin-film modules and specifications",
          "Module datasheet, I-V curve and performance factors",
        ],
      },
      {
        title: "Inverters, Charge Controllers & Batteries",
        duration: "Day 3",
        topics: [
          "String, hybrid and micro inverters; MPPT and PWM controllers",
          "Lead-acid and lithium batteries and battery bank basics",
        ],
      },
      {
        title: "Solar System Types",
        duration: "Day 4",
        topics: [
          "On-grid, off-grid and hybrid system layouts",
          "System selection for home, commercial and agricultural use",
        ],
      },
      {
        title: "Load Assessment & System Sizing",
        duration: "Day 5",
        topics: [
          "Load calculation and energy demand estimation",
          "Panel, inverter and battery sizing",
        ],
      },
      {
        title: "Site Survey, Shading & Layout Design",
        duration: "Day 6",
        topics: [
          "Site survey, tilt angle, orientation and shading analysis",
          "Array layout and design software basics",
        ],
      },
      {
        title: "Electrical Design, Protection & Earthing",
        duration: "Day 7",
        topics: [
          "String configuration, cable sizing and voltage drop",
          "DC and AC breakers, fuses, SPD, earthing and lightning protection",
        ],
      },
      {
        title: "Mounting Structures & Mechanical Installation",
        duration: "Day 8",
        topics: [
          "Rooftop and ground mounting structures and wind load basics",
          "Panel installation, fixing and waterproofing practice",
        ],
      },
      {
        title: "Electrical Installation & Wiring (Practical)",
        duration: "Day 9",
        topics: [
          "MC4 connectors, DC and AC cabling and combiner box wiring",
          "Inverter, battery and distribution board connection practice",
        ],
      },
      {
        title: "Testing, Commissioning & Grid Connection",
        duration: "Day 10",
        topics: [
          "Voc, Isc, polarity and insulation resistance testing",
          "Commissioning, net metering and grid connection basics",
        ],
      },
      {
        title: "Maintenance, Monitoring & Troubleshooting",
        duration: "Day 11",
        topics: [
          "Cleaning, inspection, preventive maintenance and monitoring",
          "Fault finding: string, inverter, battery and earth faults",
        ],
      },
      {
        title: "Estimation, Quality & Final Assessment",
        duration: "Day 12",
        topics: [
          "Project estimation, BOQ, quotation and warranty basics",
          "Final assessment: practical solar design and installation exercise",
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
    console.error("Failed to add Solar PV course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
