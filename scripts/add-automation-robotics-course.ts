/**
 * Creates the "Automation, Robotics & Industry 4.0" category (if missing)
 * and inserts/updates:
 *   "Industrial Automation, Robotics & Industry 4.0"
 * with its complete 12-day curriculum from the brochure and all 6 validated
 * Career Value & Industry Opportunities sections + SEO metadata.
 *
 * Usage: npx tsx scripts/add-automation-robotics-course.ts
 */
import { PrismaClient } from "@prisma/client";
import { validateCareerFrameworkForPublish } from "../src/lib/career-framework";
import { buildCareerFrameworkDbPayload } from "../src/lib/career-framework-db";
import { courseSchema } from "../src/lib/validations/course";
import type { CourseCareerFrameworkData } from "../src/types";

const prisma = new PrismaClient();
const NOW = new Date().toISOString();

const CATEGORY_NAME = "Automation, Robotics & Industry 4.0";
const CATEGORY_SLUG = "automation-robotics-industry-4";
const COURSE_SLUG = "industrial-automation-robotics-industry-4-0";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/45a738d6-3946-464e-887f-7e18b02c9d03.webp";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Factories, packaging plants, power/utility facilities, panel builders, and system integrators rely on automation engineers who can wire control panels, program PLCs/HMIs/SCADA, configure VFDs/servos, integrate robots, and connect shop-floor data for Industry 4.0.",
    content:
      "From single automated packaging machines to connected smart-factory dashboards, industrial automation blends electrical control panels, sensors, PLCs, motion drives, pneumatics/hydraulics, robotics, industrial networks, and IIoT analytics. Graduates of this 12-day offline lab program prepare for automation technician, PLC/HMI programmer, control-panel builder, maintenance engineer, robotics cell assistant, and system-integration roles across Bangladesh.\n\nWith applied plant experience, learners can progress toward Senior Automation Engineer, SCADA/IIoT Specialist, Robotics Integration Lead, or launching an independent control-panel building or system-integration business. Core competencies in ladder logic, VFD/servo tuning, Modbus/Profinet/OPC UA, cobot safety, and predictive-maintenance concepts also transfer seamlessly across global manufacturing hubs.",
    bullets: [
      "PLC / HMI / SCADA Junior Programmer & Automation Engineer — Factories & System Integrators",
      "Industrial Maintenance & Controls Technician — Automated Lines & Control Panels",
      "Control Panel Wiring & Electrical Schematic Specialist — Panel Builders",
      "Drives, Motion Control & Electro-Pneumatics Technician — Packaging & Assembly Plants",
      "Industrial Robotics & Machine Vision Cell Assistant — Pick-and-Place & Cobot Lines",
      "IIoT, Smart Factory & Predictive Maintenance Support Executive",
      "Automation, Panel Building, or System Integration Entrepreneur (long-term pathway)",
    ],
    keywords: [
      "PLC SCADA jobs Bangladesh",
      "industrial automation engineer career",
      "robotics and Industry 4.0 jobs Dhaka",
      "control panel builder roles",
    ],
    status: "completed",
    sources: [
      {
        label: "Industrial Automation & Robotics Brochure & Role Mapping (Internal)",
        date: "2026",
        note: "Qualitative mapping aligned to factory automation, panel building, robotics, and system-integration roles; no salary or job demand statistics claimed.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  skillsOutcomes: {
    title: "What Skills and Expertise Will You Gain?",
    summary:
      "Build lab-ready automation competence spanning sensors/actuators, control panels, PLC ladder & structured programming, HMI/SCADA, Modbus/Profinet/OPC UA, VFDs/servos, electro-pneumatics/hydraulics, robotics/machine vision, and IIoT/MES/digital-twin basics.",
    content:
      "This 12-day offline lab program follows real automation project workflows—moving from sensors, relays, and schematic panel wiring through PLC/HMI programming, industrial networks, drives, pneumatic circuits, robotic coordinate frames, and smart-factory dashboards.\n\nBy passing the Day 12 practical PLC, HMI, and robot-cell assessment (and viva), learners demonstrate hands-on capability to wire control inputs/outputs safely, debug ladder/function-block logic, configure drives, design basic HMI screens, and plan safe automation projects.",
    bullets: [
      "Map the automation pyramid and Industry 4.0 roadmap while wiring proximity/photoelectric sensors, encoders, relays, solenoids, and control panels from schematics",
      "Program PLCs using ladder logic, timers, counters, sequencing, analog signals, function blocks, structured code, testing, and troubleshooting",
      "Design HMI screens, SCADA alarms/trends, and grasp Modbus, Profibus, Profinet, Ethernet/IP, and OPC UA industrial communication protocols",
      "Select and configure VFDs, servo/stepper motion drives, conveyors, electro-pneumatic circuits, and basic hydraulic schematics",
      "Understand articulated, SCARA, delta, and collaborative robots (axes, coordinate frames, programming, safety), end effectors, pick-and-place cells, and machine vision",
      "Explain IIoT edge/cloud data, smart-factory dashboards, predictive maintenance, MES, digital twins, and industrial cybersecurity basics",
      "Plan automation project scope, costing, and machine safety standards to execute PLC, HMI, and robot-cell integration exercises",
    ],
    keywords: [
      "PLC ladder logic analog FBD",
      "HMI SCADA Modbus Profinet OPC UA",
      "VFD servo stepper motion control",
      "SCARA cobot robotics machine vision",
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
      "Modern smart factories unite electrical schematics, embedded PLC logic, motion physics, pneumatic actuation, robotic cells, and industrial data networks. This offline lab batch is jointly organized by Greenery Institute of Science and Technology (GIST), Skill.jobs, and Daffodil International University (DIU)—supported by Daffodil Group's broader applied education ecosystem of 28 Institutes and 50+ Practical Platforms.\n\nParticipants practice hands-on with PLC programs, HMI screens, drives, and robot cells while networking with peers across electrical, electronics, instrumentation, maintenance, production, panel-building, and engineering backgrounds. Specific campus, lab, or platform participation depends on batch schedule, program structure, and eligibility rather than automatic access to every institute or platform.",
    bullets: [
      "Jointly organized by Greenery Institute of Science and Technology (GIST), Skill.jobs, and Daffodil International University (DIU)",
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Offline lab hands-on practice with PLC programs, HMI screens, drives, and robot cells",
      "Cross-disciplinary peer exchange uniting technicians, panel builders, maintenance teams, and plant engineers",
      "Strong grounding in machine safety, schematic reading, structured troubleshooting, and smart-factory thinking",
    ],
    keywords: [
      "Daffodil Group robotics ecosystem",
      "28 Institutes",
      "50+ Practical Platforms",
      "GIST Skill.jobs DIU automation",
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
      "As highlighted in the program benefits, participants receive internship opportunity pathways, job placement support for candidates, and full post-course support. Skill.jobs helps learners showcase their Day 12 practical PLC, HMI, and robot-cell exercise cleanly on resumes and during technical interviews.\n\nSupport covers job opportunity discovery across automated factories, panel builders, packaging plants, and system integrators, CV polishing, interview prep on ladder logic, analog I/O, Modbus/Profinet, VFD tuning, and robotics safety, plus application guidance. Internship and employment outcomes depend on candidate assessment, prior experience, and employer criteria—no placement is guaranteed automatically.",
    bullets: [
      "Internship opportunity pathways after completing the course (subject to availability & candidate readiness)",
      "Job placement support and job opportunity discovery across factories, panel builders, and automation integrators",
      "CV and resume structuring highlighting PLC/HMI/SCADA, Modbus/Profinet/OPC UA, VFDs/servos, pneumatics, robotics, and IIoT",
      "Interview preparation covering schematics, ladder/FBD debugging, sensor wiring, robot coordinate frames, and machine safety",
      "Career guidance for electricians/maintenance staff upgrading to PLC/robotics and diploma/engineering graduates entering automation",
      "Full post-course support and employer connection initiatives as scheduled by Skill.jobs",
    ],
    keywords: [
      "Skill Jobs automation placement",
      "PLC robotics internship Bangladesh",
      "automation CV guidance",
      "SCADA interview preparation",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  globalMarketSkillGap: {
    title: "Bridging Bangladesh's Skills Gap with Global Opportunities",
    summary:
      "Global manufacturing competitiveness relies on integrated PLC/SCADA automation, collaborative robotics, machine vision, IIoT predictive maintenance, and industrial cybersecurity.",
    content:
      "Automation is no longer confined to isolated relays or standalone machines—modern lines exchange real-time telemetry across OPC UA, Ethernet/IP, edge gateways, MES layers, and digital twins. Technicians who understand both physical wiring and connected digital layers remain valuable locally and internationally.",
    bullets: [
      "Standardized industrial protocols (Modbus, Profibus, Profinet, Ethernet/IP, OPC UA) link multi-vendor equipment",
      "Servo/stepper motion control, VFD tuning, and electro-pneumatics power repeatable high-speed lines",
      "Cobot cells and machine vision expand quality-checking precision and flexible pick-and-place automation",
      "IIoT dashboards, predictive maintenance, and cybersecurity basics prepare plants for connected operations",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global automotive, pharma, food/beverage, electronics, packaging, and logistics centers rely on controls engineers, PLC/SCADA programmers, robotics integrators, and IIoT technicians versed in industrial networking, motion drives, machine vision, and cybersecurity basics.",
        bullets: [
          "Controls, PLC/HMI/SCADA, robotics integration, and smart-factory IIoT roles worldwide",
          "Universally transferable skills: electrical schematics, ladder/FBD programming, industrial protocols, and VFD/servo tuning",
          "Growing relevance of cobots, machine vision, MES/digital twins, and predictive maintenance",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "As factories in Bangladesh automate packaging, textiles, pharma, food, plastics, and assembly lines, many still depend on external troubleshooting because internal staff lack cross-domain mastery connecting panel wiring, analog PLC logic, industrial networks, VFD/servo drives, and robotics safety.",
        bullets: [
          "Shortage of technicians able to read panel schematics, trace sensors, and debug analog/FBD PLC logic together",
          "Limited practical familiarity with HMI/SCADA alarms, Modbus/Profinet/OPC UA, and servo/electro-pneumatic tuning",
          "Gap in foundational robotics cell integration, machine vision, IIoT dashboards, and OT cybersecurity awareness",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Jointly offered by GIST, Skill.jobs, and DIU, this 12-day offline lab program maps the entire sensor-to-smart-factory stack—control panels, PLC I & II, HMI/SCADA, networks, VFDs/servos, pneumatics/hydraulics, robotics & machine vision, IIoT/MES/digital twins, costing, and machine safety.",
        bullets: [
          "Hands-on lab practice with PLC programs, HMI screens, drives, and robot cells",
          "Connects electricians, panel builders, maintenance teams, and engineers on one unified automation roadmap",
          "Concludes with a practical PLC, HMI, and robot-cell assessment with viva for a joint certificate",
        ],
      },
    ],
    sources: [
      {
        label: "Qualitative Automation & Industry 4.0 Observation & Brochure (Sample)",
        date: "2026",
        note: "Contains qualitative observations only. Add verified national Industry 4.0 or IFR/automation reports when quoting quantitative figures.",
      },
    ],
    keywords: [
      "automation skill gap Bangladesh",
      "global PLC SCADA robotics skills",
      "Industry 4.0 IIoT smart factory",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Extend automation, PLC, and robotics mastery into precision CNC manufacturing, lean productivity, or industrial energy EMS—or advance toward Mechatronics, EEE, Robotics, or Control Engineering studies.",
    content:
      "Earning the joint GIST, Skill.jobs, and DIU certificate on passing the practical assessment and viva creates a strong foundation in industrial controls and smart-factory systems. Learners can pair these skills with Skill Jobs' 'Precision Engineering, CNC & CAD/CAM Technology' (machine-shop/5-axis/automated cells), 'Industrial Engineering, Lean Manufacturing & Productivity' (OEE, line balancing & Kaizen), or 'Industrial Energy Efficiency & EMS Technology' (PLC/SCADA energy control & VFDs).\n\nAcademically, hands-on automation complements Diploma, B.Sc., or M.Sc. programs in Mechatronics, EEE, Electronics, Robotics, Automation, or Mechanical Engineering, plus vendor-specific PLC/SCADA/robotics certifications (e.g., Siemens, Allen-Bradley, Fanuc/ABB awareness). Admission and exam eligibility always depend on the awarding body.",
    bullets: [
      "Step 1: Pass the Day 12 practical PLC, HMI & robot-cell assessment and viva for the joint GIST, Skill.jobs & DIU certificate",
      "Step 2: Connect automated lines with shop-floor machining via 'Precision Engineering, CNC & CAD/CAM Technology'",
      "Step 3: Align automation with line balancing & OEE via 'Industrial Engineering, Lean Manufacturing & Productivity'",
      "Step 4: Apply PLC/SCADA & VFDs to plant savings via 'Industrial Energy Efficiency & EMS Technology'",
      "Academic Route: Complement with Diploma/B.Sc./M.Sc. studies in Mechatronics, Robotics, EEE, or Industrial Automation (criteria apply)",
      "Certification Route: Prepare for vendor-specific PLC/SCADA, robotics programming, machine-safety, or OT cybersecurity credentials",
    ],
    keywords: [
      "robotics and automation higher studies",
      "mechatronics career progression",
      "PLC SCADA vendor certification",
    ],
    status: "completed",
    sources: [
      {
        label: "Skill Jobs Automation & Manufacturing Pathway (Internal)",
        date: "2026",
        note: "Advisory roadmap only; completing a short course does not automatically guarantee university admission or third-party certification eligibility.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  seo: {
    primaryKeyword: "Industrial Automation and Robotics Course in Bangladesh",
    secondaryKeywords: [
      "PLC HMI SCADA Training Dhaka",
      "Industry 4.0 & IIoT Smart Factory Course",
      "Industrial Robotics & Machine Vision Training",
      "Control Panel & VFD Servo Course Bangladesh",
    ],
    relatedKeywords: [
      "Ladder Logic and Analog PLC Programming",
      "Modbus Profibus Profinet OPC UA",
      "Servo Stepper and Motion Control",
      "Electro-Pneumatics and Hydraulics",
      "SCARA Delta and Collaborative Robots",
      "MES Digital Twin and OT Cybersecurity",
    ],
    longTailKeywords: [
      "12 days industrial automation robotics and Industry 4.0 course Bangladesh",
      "practical PLC HMI SCADA drives and robot cell training Dhaka",
      "automation and robotics certificate by GIST Skill Jobs and DIU",
      "hands-on control panel wiring and IIoT smart factory course for engineers",
    ],
    hashtags: [
      "#SkillJobs",
      "#IndustrialAutomation",
      "#Robotics",
      "#Industry40",
      "#PLCProgramming",
      "#SCADA",
      "#IIoT",
      "#SmartFactory",
      "#MechatronicsBD",
      "#GIST",
      "#DIU",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Industrial Automation, Robotics & Industry 4.0 | Skill Jobs",
    seoMetaDescription:
      "Master control panels, PLC ladder/FBD, HMI/SCADA, Modbus/Profinet/OPC UA, VFDs/servos, pneumatics, robotics, machine vision & IIoT with GIST, Skill.jobs & DIU.",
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
        "Practical training in PLCs, HMI/SCADA, control panels, drives, electro-pneumatics, industrial robotics, machine vision, and Industry 4.0.",
      icon: "Cpu",
      image: POSTER_URL,
    },
    update: {},
    select: { id: true, name: true, slug: true },
  });

  const coursePayload = {
    title: "Industrial Automation, Robotics & Industry 4.0",
    slug: COURSE_SLUG,
    shortDescription:
      "12-day offline lab training in sensors, control panels, PLC, HMI/SCADA, industrial networks, VFDs/servos, pneumatics, robotics, machine vision & IIoT.",
    description:
      "Organized By: Greenery Institute of Science and Technology (GIST), Skill.jobs and Daffodil International University (DIU)\nClass Mode: Offline (Theory & Practical / Lab Hands-on) | Duration: 12 Days\n\nFactories everywhere are automating to raise productivity, improve quality and cut cost, and they need people who can install, program and maintain automated systems. A good automation engineer works across sensors, control panels, PLCs, drives, pneumatics, robots and industrial networks, and increasingly connects the plant floor to data and analytics. This package is a practical, hands-on training that follows real automation project workflows, from the sensor to the smart factory dashboard, through case studies, live exercises and real control systems.\n\nThe package covers sensors and actuators, control panels and electrical drawings, PLC programming, HMI and SCADA, industrial communication, drives and motion control, pneumatics and hydraulics, industrial robotics and machine vision, and Industry 4.0 with IIoT and smart factory concepts, from a single machine to a connected plant.\n\nCourse Benefits:\n• Certificate: Joint GIST, Skill.jobs and DIU certificate on passing the practical assessment and viva.\n• Internship: Internship opportunity after completing the course.\n• Job Placement: Job placement support for candidates.\n• Full Support: Full support after course completion.\n• Lab Practice: Hands-on practice with PLC programs, HMI screens, drives and robot cells.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Industrial Automation & PLC Expert / Senior Instructor & Robotics, SCADA / Industry 4.0 Specialist",
    instructorBio:
      "Delivered by experienced trainers covering sensors, control panels, PLC/HMI/SCADA programming, industrial networks, motion control, pneumatics, robotics, machine vision, and IIoT.",
    instructorPhoto: "",
    duration: "12 Days",
    level: "Beginner",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Control Panel, Sensor & Electrical Drawing Skills",
      "PLC, HMI & SCADA Programming",
      "Drives, Pneumatics & Robotics Application",
      "Industry 4.0, IIoT & Smart Factory Concepts",
      "Career & Job Readiness",
    ],
    requirements: [
      "Interest in PLC/SCADA programming, control panels, industrial robotics, motion control, or smart-factory IIoT",
      "Electrical, electronics, instrumentation, maintenance, or engineering background is helpful",
    ],
    targetAudience: [
      "Electrical, electronics and instrumentation engineers and technicians working in factories",
      "Maintenance engineers and supervisors who handle automated machines and control panels",
      "Production and process engineers planning automation and productivity improvement",
      "Panel builders, electricians and system integrators who want PLC and robotics skills",
      "Factory owners and plant managers who want to modernize their operations",
      "Diploma and engineering students and job seekers aiming for automation and robotics careers",
      "Entrepreneurs planning to start an automation, panel or system integration business",
    ],
    curriculum: [
      {
        title: "Industrial Automation & Industry 4.0 Fundamentals",
        duration: "Day 1",
        topics: [
          "Automation pyramid, control system types and industrial applications",
          "Industry 4.0 concepts, smart factory overview and technology roadmap",
        ],
      },
      {
        title: "Sensors, Actuators & Industrial Electronics",
        duration: "Day 2",
        topics: [
          "Proximity, photoelectric, encoders, relays and solenoids",
          "Power supplies, wiring practice and electrical safety",
        ],
      },
      {
        title: "Control Panels & Electrical Drawings",
        duration: "Day 3",
        topics: [
          "Panel components, contactors, breakers and overload protection",
          "Schematic reading, wiring diagrams, earthing and panel layout",
        ],
      },
      {
        title: "PLC Programming I",
        duration: "Day 4",
        topics: [
          "PLC architecture, inputs and outputs and ladder logic",
          "Timers, counters, sequencing and basic program practice",
        ],
      },
      {
        title: "PLC Programming II",
        duration: "Day 5",
        topics: [
          "Analog signals, function blocks and structured programming",
          "Program testing, fault finding and troubleshooting",
        ],
      },
      {
        title: "HMI, SCADA & Industrial Communication",
        duration: "Day 6",
        topics: [
          "HMI screen design, SCADA basics, alarms and trends",
          "Modbus, Profibus, Profinet, Ethernet/IP and OPC UA overview",
        ],
      },
      {
        title: "Drives & Motion Control",
        duration: "Day 7",
        topics: [
          "VFD selection, setup and parameter programming",
          "Servo and stepper systems, conveyors and motion applications",
        ],
      },
      {
        title: "Pneumatics & Hydraulics Automation",
        duration: "Day 8",
        topics: [
          "Pneumatic circuits, valves, cylinders and electro-pneumatics",
          "Hydraulic system basics and circuit reading",
        ],
      },
      {
        title: "Industrial Robotics I",
        duration: "Day 9",
        topics: [
          "Robot types: articulated, SCARA, delta and collaborative robots",
          "Robot axes, coordinate frames, programming basics and safety",
        ],
      },
      {
        title: "Industrial Robotics II & Machine Vision",
        duration: "Day 10",
        topics: [
          "End effectors, pick-and-place and robot cell integration",
          "Machine vision basics and cobot application case studies",
        ],
      },
      {
        title: "Industry 4.0, IIoT & Smart Factory",
        duration: "Day 11",
        topics: [
          "IIoT, edge and cloud data, dashboards and predictive maintenance",
          "MES, digital twin concepts and industrial cybersecurity basics",
        ],
      },
      {
        title: "Project Planning, Safety & Final Assessment",
        duration: "Day 12",
        topics: [
          "Automation project planning, costing and machine safety standards",
          "Final assessment: practical PLC, HMI and robot cell exercise",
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
    console.error("Failed to add Industrial Automation & Robotics course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
