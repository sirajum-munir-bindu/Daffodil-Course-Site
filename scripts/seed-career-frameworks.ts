/**
 * Populates all 6 Career Value & Industry Opportunities sections plus SEO
 * keywords, hashtags, and meta tags for the 6 existing Automotive & EV
 * Engineering courses in Neon PostgreSQL.
 *
 * Uses course-specific sample content grounded in each course's actual
 * 12-day curriculum. Does NOT fabricate statistics, salaries, partnerships,
 * or job placement guarantees.
 *
 * Usage: npx tsx scripts/seed-career-frameworks.ts
 */
import { PrismaClient } from "@prisma/client";
import { validateCareerFrameworkForPublish } from "../src/lib/career-framework";
import { buildCareerFrameworkDbPayload } from "../src/lib/career-framework-db";
import type { CourseCareerFrameworkData } from "../src/types";

const prisma = new PrismaClient();
const NOW = new Date().toISOString();

type SeedFrameworkInput = Omit<
  CourseCareerFrameworkData,
  "completedSectionsCount" | "needsReviewCount"
>;

const FRAMEWORK_DATA: Record<string, SeedFrameworkInput> = {
  "certified-automobile-maintenance-engineer": {
    jobMarket: {
      title: "Where Can This Course Take Your Career?",
      summary:
        "Hands-on automobile maintenance skills remain essential across Bangladesh's expanding passenger, commercial, and fleet service sectors—opening entry-level workshop, dealership, and entrepreneurship paths.",
      content:
        "Every petrol, diesel, hybrid, and electric vehicle requires systematic inspection, preventive servicing, and accurate fault diagnosis. Graduates of this 36-hour practical program prepare for foundational roles inside authorized dealership service centers, multi-brand garages, commercial fleet maintenance teams, and transport/logistics companies across Bangladesh.\n\nWith continued experience and portfolio practice, learners can progress from junior service technicians to senior diagnostic specialists, workshop supervisors, or independent garage owners. Where relevant, solid fundamentals in inspection, OBD-II scanning, and preventive maintenance also support international technical roles and overseas workshop opportunities that assess hands-on competency.",
      bullets: [
        "Junior Automobile Service Technician — Authorized Dealerships & Multi-Brand Garages",
        "Preventive Maintenance Technician — Corporate Fleet, Transport & Logistics Teams",
        "Workshop Assistant / Job Card Coordinator — Service Centers",
        "Brake, Suspension & Wheel Alignment Technician — Tyre & Service Hubs",
        "Automotive A/C & Basic Electrical Service Technician",
        "Service Entrepreneur / Independent Garage Owner (long-term pathway)",
        "Overseas Workshop Technician Opportunities (subject to destination licensing & employer criteria)",
      ],
      keywords: [
        "automobile maintenance jobs Bangladesh",
        "vehicle technician career",
        "garage service engineer",
        "dealership workshop roles",
      ],
      status: "completed",
      sources: [
        {
          label: "Course Curriculum & Industry Role Mapping (Internal Sample)",
          date: "2026",
          note: "Qualitative role overview based on Bangladesh dealership and workshop job descriptions; no salary or demand statistics claimed.",
        },
      ],
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    skillsOutcomes: {
      title: "What Skills and Expertise Will You Gain?",
      summary:
        "Gain 36 hours of workshop-aligned training spanning engine, drivetrain, brake, suspension, electrical, OBD-II diagnostics, A/C, and hybrid/EV safety fundamentals.",
      content:
        "Rather than focusing only on classroom theory, this program mirrors real workshop workflows—from initial vehicle reception and job card preparation through inspection, repair execution, and final quality delivery.\n\nBy completing the hands-on demonstrations and Day 12 practical assessment, learners build measurable competence in core mechanical and electrical systems, enabling them to follow structured service schedules, read wiring diagrams, use diagnostic scan tools responsibly, and document maintenance work clearly.",
      bullets: [
        "Execute end-to-end vehicle inspection, workshop safety checks, and job card documentation",
        "Inspect and service petrol/diesel engine components, valve timing, cooling, lubrication, and exhaust systems",
        "Maintain clutch, manual/automatic gearboxes, propeller shafts, and differentials",
        "Perform hydraulic brake inspection, ABS basics checking, steering/suspension servicing, and wheel alignment fundamentals",
        "Test batteries, starting/charging circuits, lighting, fuses, relays, and basic sensors using wiring diagrams",
        "Connect OBD-II scan tools to read fault codes, review live data, and support systematic troubleshooting",
        "Apply vehicle A/C servicing basics plus foundational hybrid and electric vehicle high-voltage safety awareness",
      ],
      keywords: [
        "OBD-II diagnostics",
        "preventive vehicle maintenance",
        "engine and transmission servicing",
        "workshop safety skills",
      ],
      status: "completed",
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    daffodilEcosystem: {
      title: "Learn Beyond the Classroom with the Daffodil Ecosystem",
      summary:
        "Skill Jobs operates within the wider Daffodil Group ecosystem—comprising 28 Institutes and 50+ Practical Platforms focused on applied learning and industry readiness.",
      content:
        "Practical technical careers demand exposure beyond textbook definitions. As part of the Daffodil Group ecosystem (28 Institutes and 50+ Practical Platforms), Skill Jobs promotes hands-on learning cultures, industry-oriented workshops, and applied project environments designed to bridge academic study with real workplace expectations.\n\nFor automobile maintenance learners, this broader ecosystem creates opportunities for professional networking, collaborative problem-solving, and structured awareness of how modern engineering disciplines intersect with business operations, customer service, and emerging mobility technologies. Specific campus, lab, or platform participation depends on course schedule, program format, and individual eligibility.",
      bullets: [
        "Applied learning mindset supported by Daffodil Group's 28 Institutes and 50+ Practical Platforms",
        "Exposure to structured practical assessments modeled after real workshop workflows",
        "Peer networking with diploma, engineering, and career-focused learners",
        "Opportunities to join relevant seminars, technical demonstrations, and industry-orientation sessions when scheduled",
        "Cross-disciplinary awareness connecting mechanical servicing with diagnostics and service management",
      ],
      keywords: [
        "Daffodil Group ecosystem",
        "28 Institutes",
        "50+ Practical Platforms",
        "hands-on technical learning",
      ],
      status: "completed",
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    placementService: {
      title: "Your Career Journey with Skill Jobs",
      summary:
        "Skill Jobs supports learners from training completion to job readiness through structured career guidance, CV support, interview preparation, and employer discovery resources.",
      content:
        "Technical skill is only one part of securing a workshop or fleet maintenance role—employers also look for clear resumes, safety discipline, and confident communication during practical interviews. Skill Jobs complements this course with career support resources tailored to job seekers and transitioning technicians.\n\nLearners receive guidance on presenting their practical workshop experience, preparing for technical and behavioral interviews, and navigating relevant job openings shared through Skill Jobs channels. Placement outcomes depend on individual performance, prior background, and employer hiring requirements rather than automatic job guarantees.",
      bullets: [
        "Job opportunity discovery across relevant automotive service and maintenance openings",
        "CV and resume structuring guidance highlighting hands-on workshop and diagnostic skills",
        "Technical and HR interview preparation resources for dealership and fleet roles",
        "Application guidance and professional communication coaching",
        "Career development guidance for both first-time job seekers and technicians upgrading skills",
        "Employer connection initiatives and job-readiness workshops as scheduled by Skill Jobs",
      ],
      keywords: [
        "Skill Jobs placement support",
        "automotive CV support",
        "interview preparation Bangladesh",
        "career guidance",
      ],
      status: "completed",
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    globalMarketSkillGap: {
      title: "Bridging Bangladesh's Skills Gap with Global Opportunities",
      summary:
        "As vehicles incorporate more sensors, electronics, and hybrid/EV powertrains, both local workshops and global mobility employers prioritize structured diagnostics alongside mechanical fundamentals.",
      content:
        "Modern automotive servicing is transitioning rapidly from trial-and-error mechanical repair toward data-backed preventive maintenance and electronic troubleshooting. Understanding both local workshop needs and global technical standards helps learners build durable, adaptable careers.",
      bullets: [
        "Modern vehicle servicing increasingly blends mechanical skill with OBD-II electronic diagnostics",
        "Structured preventive maintenance and documentation help workshops reduce repeat faults",
        "Early awareness of hybrid and EV safety prepares technicians for evolving mobility fleets",
        "Practical, safety-compliant service habits translate well across local and regional employers",
      ],
      subSections: [
        {
          heading: "Global Market Scope",
          content:
            "International automotive workshops, dealership networks, and fleet operators continue to seek technicians trained in preventive maintenance, electrical troubleshooting, and scan-tool workflows. Hybrid and EV adoption globally is also expanding the value of technicians who already hold strong mechanical foundations and high-voltage safety awareness.",
          bullets: [
            "Dealership and fleet maintenance roles across the Middle East, Europe, and Asia (subject to visa/licensing)",
            "Multi-system competence spanning mechanical, electrical, A/C, and OBD-II basics",
            "Transferable inspection checklists, safety procedures, and diagnostic reporting habits",
          ],
        },
        {
          heading: "Bangladesh Skill Gap",
          content:
            "Many local garages in Bangladesh rely heavily on informal apprenticeship without standardized training in wiring diagrams, fault-code interpretation, wheel alignment basics, or documented preventive maintenance. Employers and fleet operators frequently note a practical gap between academic diploma coursework and real workshop readiness.",
          bullets: [
            "Limited structured training in OBD-II live data and systematic fault finding",
            "Inconsistent workshop safety practices and preventive service scheduling",
            "Shortage of technicians comfortable bridging mechanical servicing with modern electronics",
          ],
        },
        {
          heading: "Skill Jobs Value Proposition",
          content:
            "This 12-day practical program directly targets that classroom-to-workshop gap by guiding learners through real vehicle inspection, repair, diagnostic, and maintenance planning workflows—supported by Skill Jobs career preparation resources.",
          bullets: [
            "Workshop-style Day 1–12 curriculum concluding with a practical diagnosis exercise",
            "Balanced coverage of core mechanical systems, electrical circuits, A/C, and hybrid/EV basics",
            "Structured Bengali-language instruction making technical concepts accessible to diploma learners and working mechanics",
          ],
        },
      ],
      sources: [
        {
          label: "Qualitative Industry Observation & Curriculum Alignment (Sample Placeholder)",
          date: "2026",
          note: "Replace or augment with verified external publications (e.g., national TVET/automotive sector reports) when publishing statistical claims.",
        },
      ],
      keywords: [
        "Bangladesh automotive skill gap",
        "global vehicle maintenance skills",
        "OBD-II workshop training",
      ],
      status: "completed",
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    higherStudies: {
      title: "Your Next Step: Higher Studies & Professional Growth",
      summary:
        "Use this foundational maintenance program as a springboard into advanced EV, diagnostics, BMS, or service management specializations—and longer-term academic or certification routes.",
      content:
        "Completing a 36-hour hands-on program builds strong practical footing for your next stage of specialization. Learners who want to deepen their expertise can progress directly into Skill Jobs' focused advanced tracks—such as Electric Vehicle (EV) Technology, Automotive Diagnostics & Mechatronics, or Service Management & Warranty Engineering.\n\nFor broader academic and credential growth, practical experience also complements Diploma-in-Engineering, B.Sc. in Mechanical/Automobile Engineering, or internationally recognized automotive technician certification tracks. Admission and certification eligibility are always governed by the respective institutions and awarding bodies.",
      bullets: [
        "Step 1: Complete practical portfolio/workshop logbook exercises during the 36-hour program",
        "Step 2: Specialize further with 'Electric Vehicle (EV) Technology & Maintenance Engineer'",
        "Step 3: Deepen electronics expertise via 'Automotive Diagnostics, Electronics & Mechatronics'",
        "Step 4: Build operational leadership with 'Automotive Service Management, AMC & Warranty Engineering'",
        "Academic Route: Complement with Diploma/Bachelor programs in Automobile or Mechanical Engineering (subject to admission criteria)",
        "Certification Route: Prepare for recognized national TVET/RPL assessments or international automotive service credentials",
      ],
      keywords: [
        "automotive career progression",
        "EV specialization pathway",
        "higher studies automobile engineering",
      ],
      status: "completed",
      sources: [
        {
          label: "Skill Jobs Automotive & EV Track Sequence (Internal Sample)",
          date: "2026",
          note: "Internal course progression map; third-party university admissions and certifications require meeting separate eligibility criteria.",
        },
      ],
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    seo: {
      primaryKeyword: "Automobile Maintenance Course in Bangladesh",
      secondaryKeywords: [
        "Certified Automobile Maintenance Engineer",
        "Vehicle Servicing Training Dhaka",
        "Hands-on Car Mechanic Course",
        "OBD-II Diagnostics Training Bangladesh",
      ],
      relatedKeywords: [
        "Engine and Transmission Servicing",
        "Automotive Electrical Training",
        "Workshop Safety and Management",
        "Hybrid and EV Basics",
        "Preventive Maintenance Planning",
        "Diploma Automobile Practical Course",
      ],
      longTailKeywords: [
        "practical automobile maintenance training in Bengali",
        "36 hour vehicle repair and diagnostics course Bangladesh",
        "car servicing and OBD-II scanner course for beginners",
        "best hands-on automobile course for diploma engineers",
      ],
      hashtags: [
        "#SkillJobs",
        "#AutomobileEngineering",
        "#VehicleMaintenance",
        "#AutoTechnician",
        "#OBDIIDiagnostics",
        "#AutomotiveBangladesh",
        "#CareerSkills",
        "#DaffodilEcosystem",
      ],
      seoMetaTitle: "Certified Automobile Maintenance Engineer Course | Skill Jobs",
      seoMetaDescription:
        "Master hands-on vehicle servicing, engine & drivetrain repair, electrical systems, OBD-II diagnostics, and hybrid/EV basics in Bangladesh with Skill Jobs.",
    },
  },

  "electric-vehicle-ev-technology-maintenance-engineer": {
    jobMarket: {
      title: "Where Can This Course Take Your Career?",
      summary:
        "Prepare for emerging roles across electric two-wheeler, three-wheeler, and four-wheeler EV service centers, charging operations, fleet maintenance, and green mobility startups.",
      content:
        "As electric two-wheelers, three-wheelers, and passenger EVs expand across cities and corporate fleets, service centers need technicians trained to handle high-voltage systems safely. Graduates of this 36-hour hands-on program build readiness for entry-level EV servicing, charging support, battery inspection, and electric fleet maintenance roles.\n\nExperienced mechanics upgrading into EV systems can also position themselves for senior EV workshop supervision, conversion planning awareness, or launching specialized EV maintenance and charging service ventures. International EV markets also value verified high-voltage safety discipline and practical diagnostics competency.",
      bullets: [
        "Junior EV Service & Maintenance Technician — EV Dealerships & Authorized Service Hubs",
        "Electric Two-Wheeler / Three-Wheeler Technical Specialist",
        "EV Charging Station Support & Maintenance Technician",
        "Battery Health Inspection & Diagnostics Assistant",
        "Electric Fleet Maintenance Technician — Delivery, Logistics & Ride-Sharing Fleets",
        "EV Workshop Entrepreneur / Service Center Supervisor (long-term pathway)",
        "Regional & International EV Service Roles (subject to destination safety licensing)",
      ],
      keywords: [
        "EV technician jobs Bangladesh",
        "electric vehicle maintenance career",
        "EV charging station technician",
        "green mobility careers",
      ],
      status: "completed",
      sources: [
        {
          label: "EV Curriculum & Role Mapping (Internal Sample)",
          date: "2026",
          note: "Qualitative mapping aligned to EV workshop and charging operations; no salary or placement guarantees implied.",
        },
      ],
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    skillsOutcomes: {
      title: "What Skills and Expertise Will You Gain?",
      summary:
        "Build end-to-end EV technical competence covering high-voltage safety, lithium-ion batteries, BMS, BLDC/PMSM motors, inverters, AC/DC charging, CAN bus, and diagnostics.",
      content:
        "Servicing an electric vehicle requires distinct electrical safety protocols and power-electronics awareness compared to internal combustion vehicles. Through live component demonstrations, case studies, and the Day 12 practical EV diagnosis exercise, learners acquire structured hands-on skills across the full EV architecture.\n\nParticipants leave prepared to work systematically around PPE and insulated tools, evaluate SoC/SoH indicators, troubleshoot common charging and controller faults, and maintain two-wheeler, three-wheeler, and passenger EV chassis systems.",
      bullets: [
        "Apply BEV/HEV/PHEV/FCEV architecture knowledge alongside high-voltage safety, PPE, and insulated tool procedures",
        "Interpret lithium-ion cell/module/pack fundamentals, SoC/SoH indicators, BMS balancing, and thermal cooling basics",
        "Test and inspect BLDC, PMSM, and induction motors along with inverters, motor controllers, and DC-DC converters",
        "Understand onboard chargers, Type 2/CCS/CHAdeMO standards, AC/DC fast charging workflows, and charging faults",
        "Service single-speed reduction gear drivetrains, regenerative braking, EV chassis layouts, and suspension/tyre systems",
        "Inspect 12V auxiliary circuits, high-voltage connectors, CAN bus communication, and vehicle control units",
        "Use scan tools, live data, and insulation resistance checks to diagnose EV faults and plan preventive maintenance",
      ],
      keywords: [
        "high-voltage EV safety",
        "EV battery and BMS basics",
        "BLDC PMSM motor testing",
        "AC DC EV charging systems",
      ],
      status: "completed",
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    daffodilEcosystem: {
      title: "Learn Beyond the Classroom with the Daffodil Ecosystem",
      summary:
        "Connect EV technical training with Daffodil Group's innovation-focused ecosystem of 28 Institutes and 50+ Practical Platforms.",
      content:
        "Transitioning to electric mobility requires both technical discipline and an understanding of rapidly evolving technology ecosystems. Backed by Daffodil Group's 28 Institutes and 50+ Practical Platforms, Skill Jobs emphasizes applied demonstrations, safety-first lab culture, and exposure to real-world engineering workflows.\n\nEV learners benefit from collaborative peer discussions spanning electrical, automobile, and electronics backgrounds—helping them see how batteries, chargers, embedded controllers, and service operations fit together. Access to specific facilities or events depends on each batch's program structure and eligibility.",
      bullets: [
        "Grounded in Daffodil Group's applied education network of 28 Institutes and 50+ Practical Platforms",
        "Structured hands-on demonstrations covering EV powertrains, motors, controllers, and diagnostics",
        "Cross-disciplinary peer learning across EEE, Mechanical, and Automobile backgrounds",
        "Awareness of sustainable mobility practices and practical workshop safety culture",
        "Participation in scheduled seminars or showcase sessions where offered for the cohort",
      ],
      keywords: [
        "Daffodil Group EV learning",
        "28 Institutes",
        "50+ Practical Platforms",
        "applied mobility training",
      ],
      status: "completed",
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    placementService: {
      title: "Your Career Journey with Skill Jobs",
      summary:
        "Receive structured career readiness guidance from Skill Jobs to help translate your new EV safety and diagnostic training into relevant industry applications.",
      content:
        "Because EV servicing is a specialized, growing niche, employers pay close attention to safety mindset, diagnostic accuracy, and clear presentation of hands-on skills. Skill Jobs provides career resources that help learners articulate their practical EV training effectively to service centers, distributors, and fleet operators.\n\nSupport covers resume polishing, interview preparation focused on electrical/HV safety questions, job discovery guidance, and application follow-up resources—without guaranteeing employment outcomes.",
      bullets: [
        "Curated job discovery guidance for EV, two/three-wheeler, and automotive service roles",
        "CV and resume support spotlighting high-voltage safety, charging, and diagnostic competencies",
        "Interview preparation focusing on EV troubleshooting scenarios and workshop safety protocols",
        "Career counseling for traditional mechanics transitioning into electric vehicle maintenance",
        "Job application guidance and employer connection initiatives as available",
      ],
      keywords: [
        "EV job placement support",
        "Skill Jobs career guidance",
        "EV resume preparation",
        "technical interview prep",
      ],
      status: "completed",
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    globalMarketSkillGap: {
      title: "Bridging Bangladesh's Skills Gap with Global Opportunities",
      summary:
        "Electric mobility is reshaping automotive service globally—creating demand for trained EV technicians who understand high-voltage safety, batteries, motors, and charging systems.",
      content:
        "From electric bikes and three-wheelers to commercial vans and passenger cars, EV servicing represents a major shift in technical competency requirements worldwide. Preparing locally with global-standard safety practices helps learners remain relevant as fleets electrify.",
      bullets: [
        "High-voltage safety and insulation testing are foundational requirements for modern EV workshops",
        "Bangladesh's widespread electric two-wheeler and three-wheeler usage creates immediate local service relevance",
        "Global charging standards (Type 2, CCS, CHAdeMO) and CAN bus diagnostics align learners with international workflows",
        "Practical EV upskilling helps existing combustion-engine mechanics future-proof their technical careers",
      ],
      subSections: [
        {
          heading: "Global Market Scope",
          content:
            "Global automotive manufacturers, charging infrastructure operators, and fleet managers are actively scaling EV service capacity. Technicians skilled in high-voltage safety, battery diagnostics, thermal systems, and power electronics are increasingly valued across international mobility ecosystems.",
          bullets: [
            "EV dealership service, charging maintenance, and fleet diagnostics roles worldwide",
            "Exposure to international connector standards (Type 2, CCS, CHAdeMO) and CAN bus protocols",
            "Strong pathway toward specialized battery and power-electronics maintenance",
          ],
        },
        {
          heading: "Bangladesh Skill Gap",
          content:
            "While electric two-wheelers, three-wheelers, and imported hybrid/EV cars are increasingly visible in Bangladesh, formal high-voltage safety training and systematic EV fault diagnosis remain scarce. Many technicians still lack structured knowledge of BMS behavior, motor controllers, and insulation resistance testing.",
          bullets: [
            "Shortage of technicians trained in high-voltage PPE and safe shutdown practices",
            "Limited hands-on familiarity with BLDC/PMSM controllers and regenerative braking",
            "Gap in standardized EV charging fault diagnosis and preventive battery health checks",
          ],
        },
        {
          heading: "Skill Jobs Value Proposition",
          content:
            "Skill Jobs bridges this gap with a practical 36-hour Bengali-language program covering real EV workflows—from safety setup and battery architecture through AC/DC charging, CAN bus basics, and practical troubleshooting.",
          bullets: [
            "Covers both electric two/three-wheelers and passenger EV systems relevant to Bangladesh",
            "Hands-on emphasis on insulation testing, fault-code reading, and safety compliance",
            "Direct bridge for diploma students and working auto mechanics entering the EV sector",
          ],
        },
      ],
      sources: [
        {
          label: "Qualitative Mobility Industry Alignment (Sample Placeholder)",
          date: "2026",
          note: "No unverified numerical EV adoption or salary forecasts included. Add verified national/IEA references when citing figures.",
        },
      ],
      keywords: [
        "EV skill gap Bangladesh",
        "global electric vehicle careers",
        "high-voltage safety training",
      ],
      status: "completed",
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    higherStudies: {
      title: "Your Next Step: Higher Studies & Professional Growth",
      summary:
        "Deepen your EV specialization with dedicated battery/BMS engineering, automotive electronics, and academic or safety certification pathways.",
      content:
        "This course equips learners with a complete operational overview of electric vehicle servicing. From here, those aiming for deeper specialization can move into battery pack design and BMS configuration, advanced oscilloscope/CAN-bus diagnostics, or workshop service management.\n\nPractical EV training also strengthens readiness for further study in EEE, Mechanical, or Automobile Engineering programs as well as third-party high-voltage safety certifications. Admission and exam eligibility remain subject to each institution's requirements.",
      bullets: [
        "Step 1: Solidify hands-on high-voltage safety and EV scan-tool skills through the Day 12 assessment",
        "Step 2: Advance into 'EV Battery, BMS & Energy Storage Technology' for pack/BMS depth",
        "Step 3: Master signal-level troubleshooting with 'Automotive Diagnostics, Electronics & Mechatronics'",
        "Step 4: Build workshop leadership via 'Automotive Service Management, AMC & Warranty Engineering'",
        "Academic Route: Further diploma or undergraduate studies in EEE, Automobile, or Power Engineering (admission criteria apply)",
        "Certification Route: Prepare for recognized EV high-voltage safety awareness and technical trade assessments",
      ],
      keywords: [
        "EV career progression",
        "BMS specialization course",
        "electric mobility higher studies",
      ],
      status: "completed",
      sources: [
        {
          label: "Skill Jobs EV Specialization Sequence (Internal Sample)",
          date: "2026",
          note: "Progression guide only; does not guarantee university admission or third-party certification eligibility.",
        },
      ],
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    seo: {
      primaryKeyword: "Electric Vehicle (EV) Course in Bangladesh",
      secondaryKeywords: [
        "EV Technology & Maintenance Training",
        "EV Technician Course Dhaka",
        "High Voltage EV Safety Training",
        "Electric Car and Bike Service Course",
      ],
      relatedKeywords: [
        "Lithium-ion Battery Basics",
        "BMS and Thermal Management",
        "BLDC and PMSM Motors",
        "AC DC Fast Charging Systems",
        "CAN Bus EV Diagnostics",
        "Electric Three-Wheeler Repair",
      ],
      longTailKeywords: [
        "practical EV maintenance engineer course in Bengali",
        "electric vehicle diagnostics and charging training Bangladesh",
        "hands-on EV safety course for diploma engineers",
        "how to become an EV service technician in Bangladesh",
      ],
      hashtags: [
        "#SkillJobs",
        "#ElectricVehicles",
        "#EVTraining",
        "#EVBangladesh",
        "#GreenMobility",
        "#HighVoltageSafety",
        "#EVTechnician",
        "#DaffodilEcosystem",
      ],
      seoMetaTitle: "EV Technology & Maintenance Engineer Course | Skill Jobs",
      seoMetaDescription:
        "Learn hands-on EV servicing, high-voltage safety, lithium-ion batteries, BMS, motors, charging systems, and EV diagnostics in Bangladesh with Skill Jobs.",
    },
  },

  "ev-battery-bms-energy-storage-technology": {
    jobMarket: {
      title: "Where Can This Course Take Your Career?",
      summary:
        "Battery packs and Battery Management Systems (BMS) power both electric vehicles and solar/backup energy storage—opening cross-sector opportunities in EV, renewable energy, and IPS industries.",
      content:
        "Across Bangladesh and global markets, reliable lithium-ion battery assembly, testing, BMS configuration, and stationary Energy Storage Systems (ESS) require specialized practical skills. Graduates prepare for technical roles with EV battery assemblers, electric two/three-wheeler service operations, solar/IPS backup providers, and battery trading or servicing businesses.\n\nAs technical confidence grows, learners can advance into battery pack quality control, BMS troubleshooting lead roles, solar/ESS commissioning, or operating an independent battery testing and pack maintenance enterprise.",
      bullets: [
        "Battery Pack Assembly & Testing Technician — EV & Energy Storage Firms",
        "BMS Configuration & Diagnostics Assistant — Battery Service Centers",
        "Lithium-ion Repair & Cell Grading Technician",
        "Solar & Backup Energy Storage (ESS) Installation Technician",
        "Battery Quality & Warranty Inspection Assistant — Importers & Distributors",
        "IPS / Solar Technician upgrading to Lithium-ion & LFP Storage Systems",
        "Independent Battery Pack Service or Trading Entrepreneur (long-term pathway)",
      ],
      keywords: [
        "EV battery jobs Bangladesh",
        "BMS technician career",
        "energy storage system jobs",
        "lithium-ion battery assembly career",
      ],
      status: "completed",
      sources: [
        {
          label: "Battery & ESS Role Alignment (Internal Sample)",
          date: "2026",
          note: "Qualitative mapping across EV, solar, and backup battery sectors; no salary or market size statistics fabricated.",
        },
      ],
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    skillsOutcomes: {
      title: "What Skills and Expertise Will You Gain?",
      summary:
        "Develop practical lab skills in cell testing and grading, pack sizing, spot welding, BMS wiring/configuration, thermal safety, battery repair, and solar/backup ESS sizing.",
      content:
        "This 36-hour lab-oriented training follows the entire lifecycle of modern battery systems—from chemistry selection and cell resistance testing to safe pack assembly, BMS parameter tuning, fault repair, and stationary ESS commissioning.\n\nLearners finish with concrete experience handling cylindrical, prismatic, and pouch cells safely, diagnosing cell imbalance and over-discharge errors, and estimating system sizing and maintenance costs for both mobile EV and home/solar storage applications.",
      bullets: [
        "Compare lead-acid, Li-ion, LFP, and NMC chemistries with battery voltage, capacity, C-rate, and fire-safety fundamentals",
        "Test cell capacity and internal resistance, then grade, sort, and match cells in a lab setting",
        "Design series/parallel pack configurations, busbars, fuses, insulation, and enclosures",
        "Perform practical spot welding, busbar assembly, and battery pack wiring exercises",
        "Configure BMS hardware, sensors, contactors, passive/active balancing, and CAN/UART communication parameters",
        "Apply CC-CV charging practices, air/liquid cooling awareness, and thermal runaway prevention",
        "Troubleshoot cell imbalance/BMS faults and size home, solar, and backup Energy Storage Systems (ESS)",
      ],
      keywords: [
        "cell grading and testing",
        "battery pack spot welding",
        "BMS configuration CAN UART",
        "solar energy storage sizing",
      ],
      status: "completed",
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    daffodilEcosystem: {
      title: "Learn Beyond the Classroom with the Daffodil Ecosystem",
      summary:
        "Experience applied battery and energy storage learning aligned with Daffodil Group's 28 Institutes and 50+ Practical Platforms.",
      content:
        "Safe battery engineering depends on disciplined lab habits, accurate measurement, and real-world system context. Situated within the Daffodil Group ecosystem (28 Institutes and 50+ Practical Platforms), Skill Jobs champions hands-on technical execution that connects engineering concepts with practical workshop needs.\n\nLearners from EEE, electrical, solar, mechanical, and automotive backgrounds benefit from collaborative problem-solving and exposure to applied safety culture. Specific facility, lab, or event access varies based on batch design and eligibility.",
      bullets: [
        "Supported by Daffodil Group's applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
        "Lab-focused practical exercises including cell grading, pack wiring, and BMS diagnosis",
        "Fire-safety and PPE discipline embedded throughout hands-on sessions",
        "Cross-sector peer networking uniting EV, solar/IPS, and electrical technicians",
        "Opportunities to join relevant technical demonstrations or seminars when scheduled",
      ],
      keywords: [
        "Daffodil Group battery lab culture",
        "28 Institutes",
        "50+ Practical Platforms",
        "hands-on energy storage training",
      ],
      status: "completed",
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    placementService: {
      title: "Your Career Journey with Skill Jobs",
      summary:
        "Skill Jobs pairs practical battery/BMS training with career guidance, CV support, interview prep, and opportunity discovery across EV and energy sectors.",
      content:
        "Whether you are entering the battery industry for the first time or upgrading from traditional IPS/solar work, clearly demonstrating hands-on safety and BMS knowledge is crucial. Skill Jobs helps learners organize their practical lab skills into employer-ready resumes and prepares them for technical interviews.\n\nCareer resources also include guidance on exploring roles in battery assembly, EV servicing, warranty inspection, and energy storage businesses—without promising guaranteed placement.",
      bullets: [
        "Job opportunity discovery spanning EV battery, solar/IPS, and energy storage companies",
        "Resume support emphasizing cell testing, pack assembly, BMS tuning, and safety practices",
        "Technical interview preparation on LFP/NMC differences, SoC/SoH, balancing, and fault finding",
        "Career guidance for electricians transitioning from lead-acid to lithium-ion storage systems",
        "Entrepreneurship awareness notes covering battery warranty records, costing, and service handling",
      ],
      keywords: [
        "Skill Jobs placement assistance",
        "battery engineer resume",
        "energy storage career support",
        "interview prep Bangladesh",
      ],
      status: "completed",
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    globalMarketSkillGap: {
      title: "Bridging Bangladesh's Skills Gap with Global Opportunities",
      summary:
        "Lithium-ion batteries and BMS sit at the center of global electrification and renewable energy—creating strong demand for practical, safety-trained technicians.",
      content:
        "Both mobile EV fleets and stationary backup storage are shifting from legacy lead-acid solutions toward lithium-ion chemistries such as LFP and NMC. Understanding pack design, thermal safety, BMS communication, and second-life handling positions learners at the intersection of two growing sectors.",
      bullets: [
        "Battery skills apply simultaneously to EVs, solar storage, telecom/home backup, and portable power",
        "Proper cell grading and BMS configuration directly affect battery safety, lifespan, and warranty reliability",
        "Understanding thermal runaway, storage, and transport safety is critical for responsible handling",
        "Stationary ESS sizing skills extend career flexibility beyond automotive workshops",
      ],
      subSections: [
        {
          heading: "Global Market Scope",
          content:
            "Global electric mobility, grid-tied solar, and home backup markets rely heavily on battery engineering and service talent. Core capabilities in cell matching, BMS communication (CAN/UART), thermal safety, and second-life battery assessment remain relevant across manufacturing, testing, and field-service environments worldwide.",
          bullets: [
            "Cross-industry opportunities in EV battery packs, commercial ESS, and renewable storage",
            "Transferable testing habits: capacity/IR grading, safety compliance, and lifecycle logging",
            "Growing emphasis on battery second-life evaluation and safe recycling awareness",
          ],
        },
        {
          heading: "Bangladesh Skill Gap",
          content:
            "Bangladesh's widespread reliance on electric three-wheelers, IPS/solar backups, and emerging EV fleets makes battery safety a pressing practical concern. Yet informal repair practices frequently skip cell matching, proper spot welding, insulation standards, and accurate BMS parameterization.",
          bullets: [
            "Limited hands-on training in internal resistance testing and cell matching before assembly",
            "Gap in BMS software configuration, CAN/UART troubleshooting, and balancing diagnostics",
            "Need for stronger awareness of lithium-ion fire safety, storage rules, and warranty documentation",
          ],
        },
        {
          heading: "Skill Jobs Value Proposition",
          content:
            "This focused 12-day course merges EV battery packs with stationary Energy Storage Systems—teaching safe cell testing, pack assembly, BMS tuning, repair diagnosis, and maintenance business basics in accessible Bengali.",
          bullets: [
            "Combines real lab grading/assembly exercises with BMS parameter setup",
            "Covers both mobile EV packs and home/solar/backup ESS applications",
            "Includes practical battery health record keeping, warranty basics, and customer handling",
          ],
        },
      ],
      sources: [
        {
          label: "Qualitative Sector & Safety Observation (Sample Placeholder)",
          date: "2026",
          note: "Avoids unverified market size or salary projections. Add verified renewable/EV battery reports if quoting figures.",
        },
      ],
      keywords: [
        "battery skill gap Bangladesh",
        "global energy storage careers",
        "BMS safety standards",
      ],
      status: "completed",
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    higherStudies: {
      title: "Your Next Step: Higher Studies & Professional Growth",
      summary:
        "Advance from hands-on battery pack and BMS skills into broader EV systems, power electronics, mechatronics, or renewable energy engineering studies.",
      content:
        "Learners completing this specialization can expand vertically into full EV diagnostics and power electronics, or horizontally into renewable energy and electrical systems engineering. Combining pack-level mastery with service management or diagnostics creates a well-rounded technical profile.\n\nFor degree or certification progression, practical lab experience pairs strongly with EEE, Power, Renewable Energy, or Mechanical Engineering studies and recognized electrical safety credentials. Admissions and third-party certification eligibility always follow the issuing institution's rules.",
      bullets: [
        "Step 1: Complete the practical battery pack and BMS diagnosis assessment",
        "Step 2: Broaden vehicle integration skills via 'Electric Vehicle (EV) Technology & Maintenance Engineer'",
        "Step 3: Master electronics/CAN diagnostics via 'Automotive Diagnostics, Electronics & Mechatronics'",
        "Step 4: Learn contract and warranty handling with 'Automotive Service Management, AMC & Warranty Engineering'",
        "Academic Route: Pursue diploma/bachelor progression in EEE, Renewable Energy, or Automobile Engineering (criteria apply)",
        "Certification Route: Prepare for electrical safety, solar/ESS installation, or battery quality credentials",
      ],
      keywords: [
        "battery engineering higher studies",
        "renewable energy progression",
        "BMS specialization route",
      ],
      status: "completed",
      sources: [
        {
          label: "Skill Jobs Track Progression Map (Internal Sample)",
          date: "2026",
          note: "Internal course roadmap; university admissions and third-party certifications have separate eligibility criteria.",
        },
      ],
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    seo: {
      primaryKeyword: "EV Battery and BMS Course in Bangladesh",
      secondaryKeywords: [
        "Lithium-ion Battery Pack Assembly Training",
        "BMS Configuration Course Dhaka",
        "Energy Storage System (ESS) Training",
        "Solar Battery Storage Course Bangladesh",
      ],
      relatedKeywords: [
        "LFP and NMC Battery Chemistry",
        "Cell Testing and Grading Lab",
        "Spot Welding Battery Pack",
        "CAN Bus and UART BMS",
        "Thermal Runaway Safety",
        "Battery Second Life and Recycling",
      ],
      longTailKeywords: [
        "hands-on EV battery pack and BMS training in Bengali",
        "lithium-ion battery repair and solar ESS course Bangladesh",
        "practical battery testing and spot welding course for engineers",
        "battery management system configuration training near Dhaka",
      ],
      hashtags: [
        "#SkillJobs",
        "#EVBattery",
        "#BMSTechnology",
        "#EnergyStorage",
        "#LithiumIon",
        "#SolarStorage",
        "#GreenEnergyBD",
        "#DaffodilEcosystem",
      ],
      seoMetaTitle: "EV Battery, BMS & Energy Storage Course | Skill Jobs",
      seoMetaDescription:
        "Master lithium-ion cell testing, battery pack assembly, spot welding, BMS configuration, thermal safety, and solar ESS sizing in Bangladesh with Skill Jobs.",
    },
  },

  "automotive-parts-modification-body-engineering": {
    jobMarket: {
      title: "Where Can This Course Take Your Career?",
      summary:
        "Build practical readiness across spare parts operations, body and paint workshops, restoration garages, detailing studios, and road-legal vehicle customization businesses.",
      content:
        "A vehicle's safety, durability, and visual quality depend heavily on correct parts selection, structural body repair, surface finishing, and responsible modification. Graduates of this hands-on course prepare for roles in automotive parts dealerships, body-and-paint service centers, collision repair workshops, accessory/detailing hubs, and customization studios across Bangladesh.\n\nWith sustained practice, learners can move into spare parts inventory supervision, body shop quality control, customer estimating, or launching an independent parts trading, dent-and-paint, or customization workshop.",
      bullets: [
        "Automotive Spare Parts Executive / Catalog Specialist — Dealerships & Parts Traders",
        "Parts Store & Inventory Assistant — Multi-Brand Service Centers",
        "Body Shop & Dent Repair Technician — Collision Repair Workshops",
        "Surface Prep, Paint & Detailing Technician — Auto Finishing Studios",
        "Vehicle Customization & Accessories Technician — Modification Workshops",
        "Body Shop Estimator / Quality Check Assistant",
        "Parts Trading, Body Shop, or Detailing Business Entrepreneur (long-term pathway)",
      ],
      keywords: [
        "automotive parts jobs Bangladesh",
        "auto body repair career",
        "car painting and detailing jobs",
        "vehicle modification technician",
      ],
      status: "completed",
      sources: [
        {
          label: "Body, Parts & Modification Role Map (Internal Sample)",
          date: "2026",
          note: "Qualitative role overview based on local workshop structures; no salary or job demand statistics claimed.",
        },
      ],
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    skillsOutcomes: {
      title: "What Skills and Expertise Will You Gain?",
      summary:
        "Acquire practical competence in OEM/aftermarket parts identification, inventory catalogs, chassis/body materials, dent repair, welding, spray painting, modification rules, and costing.",
      content:
        "This 36-hour program guides learners from accurate component identification across mechanical, chassis, and electrical systems through sourcing comparisons, panel beating, welding, surface preparation, painting, and safe modification practices.\n\nParticipants complete practical exercises emphasizing quality control, color matching, wrapping/detailing, quotation preparation, and compliance with road-legal safety standards.",
      bullets: [
        "Identify engine, drivetrain, chassis, suspension, brake, steering, lighting, and electronic parts accurately",
        "Evaluate OEM, aftermarket, and used parts using part numbers, catalogs, stock control, and supplier criteria",
        "Understand body structures, panels, and materials including steel, aluminium, plastics, and composites",
        "Perform damage assessment, dent removal, panel beating, and MIG/spot welding basics safely",
        "Execute sanding, filler, primer, masking, spray painting, color matching, polishing, and finishing workflows",
        "Apply wheel/tyre, suspension, lighting, interior, audio, wrapping, and protective coating modification basics",
        "Assess road-legal modification rules, safety inspections, quality checks, job costing, and customer quotations",
      ],
      keywords: [
        "OEM vs aftermarket parts",
        "dent repair MIG welding",
        "automotive spray painting",
        "road-legal vehicle modification",
      ],
      status: "completed",
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    daffodilEcosystem: {
      title: "Learn Beyond the Classroom with the Daffodil Ecosystem",
      summary:
        "Combine workshop craft with business discipline inside the broader Daffodil Group ecosystem (28 Institutes and 50+ Practical Platforms).",
      content:
        "Parts management, collision repair, and vehicle customization blend hands-on craftsmanship with inventory control, costing, and customer presentation. Operating within the Daffodil Group ecosystem of 28 Institutes and 50+ Practical Platforms, Skill Jobs encourages structured, applied learning rooted in real workshop operations.\n\nLearners benefit from connecting with peers across automotive, mechanical, industrial, and business-minded tracks—gaining fresh perspective on quality standards and customer-focused workshop management. Specific lab or platform access depends on course format and eligibility.",
      bullets: [
        "Aligned with Daffodil Group's practical education network of 28 Institutes and 50+ Practical Platforms",
        "Structured demonstrations emphasizing safe tooling, finishing quality, and material handling",
        "Practical business touchpoints covering supplier relations, costing, and quotation workflows",
        "Collaborative networking with fellow technicians, parts traders, and aspiring workshop owners",
        "Scheduled orientation or industry-interaction sessions where available for the cohort",
      ],
      keywords: [
        "Daffodil Group ecosystem",
        "28 Institutes",
        "50+ Practical Platforms",
        "workshop entrepreneurship",
      ],
      status: "completed",
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    placementService: {
      title: "Your Career Journey with Skill Jobs",
      summary:
        "Skill Jobs helps learners present their parts, body repair, and customization competencies professionally through resume guidance, interview prep, and job discovery resources.",
      content:
        "Dealership body shops, spare parts importers, and finishing studios value technicians who combine neat craftsmanship with reliable catalog accuracy and customer communication. Skill Jobs supports course participants with practical career preparation resources tailored to these workshop and trading environments.\n\nServices include CV structuring, guidance on showcasing repair/finishing practice photos ethically, interview readiness tips, and job opportunity discovery resources—without guaranteeing employment.",
      bullets: [
        "Job opportunity discovery across parts dealerships, body-and-paint shops, and service centers",
        "CV and resume support highlighting parts catalog, welding, paint finishing, and costing skills",
        "Interview preparation for parts executive, storekeeper, and body shop technician roles",
        "Guidance on documenting practical repair, detailing, and customization exercises as a portfolio",
        "Foundational career advice for learners planning to organize or expand a family/independent workshop",
      ],
      keywords: [
        "Skill Jobs career support",
        "body shop CV tips",
        "spare parts job guidance",
        "workshop interview prep",
      ],
      status: "completed",
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    globalMarketSkillGap: {
      title: "Bridging Bangladesh's Skills Gap with Global Opportunities",
      summary:
        "Accurate parts sourcing, aluminum/composite awareness, color-matched finishing, and road-safe customization differentiate modern body shops locally and globally.",
      content:
        "Modern automotive aftermarket and collision repair industries require much more than improvised denting or guessing part compatibility. Understanding material properties, catalog numbers, coating quality, and safety regulations opens stronger local and international career options.",
      bullets: [
        "OEM/aftermarket verification and part-number literacy reduce costly sourcing mistakes",
        "Proper welding, surface prep, and paint curing elevate vehicle durability and customer trust",
        "Awareness of road-legal safety guidelines protects drivers and workshop reputations",
        "Professional detailing, wrapping, and protective coatings create value-added service lines",
      ],
      subSections: [
        {
          heading: "Global Market Scope",
          content:
            "Global collision repair networks, parts supply chains, and specialty customization/detailing studios value technicians trained in disciplined surface preparation, color matching, material identification, and accurate catalog sourcing. Structured quality checks translate smoothly across regional automotive hubs.",
          bullets: [
            "Body, paint, detailing, and parts-logistics opportunities across international aftermarket sectors",
            "Growing use of diverse materials (high-strength steel, aluminium, plastics, composites)",
            "Emphasis on repeatable quality control, estimating accuracy, and workshop safety standards",
          ],
        },
        {
          heading: "Bangladesh Skill Gap",
          content:
            "In Bangladesh, parts trading and dent-and-paint work frequently operate through informal experience without formal training in catalog indexing, material compatibility, paint booth prep, or legal safety evaluation of modifications.",
          bullets: [
            "Frequent reliance on guesswork rather than systematic part-number and OEM/aftermarket evaluation",
            "Inconsistent surface preparation, color matching, and protective welding/safety practices",
            "Lack of standardized job costing, customer quotation clarity, and road-legal compliance checks",
          ],
        },
        {
          heading: "Skill Jobs Value Proposition",
          content:
            "This 12-day practical program unifies spare parts literacy, body repair craftsmanship, modification fundamentals, and workshop business basics—equipping learners to run cleaner, safer, better-organized operations.",
          bullets: [
            "Hands-on progression from parts identification and sourcing to welding, painting, and detailing",
            "Dedicated module covering road-legal modification rules, safety, quality checks, and costing",
            "Clear Bengali instruction suitable for diploma students, store managers, and active workshop staff",
          ],
        },
      ],
      sources: [
        {
          label: "Qualitative Aftermarket & Workshop Alignment (Sample Placeholder)",
          date: "2026",
          note: "Contains qualitative observations only; verify and cite external industry studies before adding quantitative claims.",
        },
      ],
      keywords: [
        "automotive aftermarket skill gap",
        "body shop quality standards",
        "Bangladesh spare parts training",
      ],
      status: "completed",
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    higherStudies: {
      title: "Your Next Step: Higher Studies & Professional Growth",
      summary:
        "Combine parts and body engineering skills with maintenance, diagnostics, or service management tracks—or pursue broader industrial/automobile academic pathways.",
      content:
        "Learners who master parts, body structure, and finishing can broaden their career profile by adding mechanical maintenance, electronic diagnostics, or service center/warranty management capabilities through Skill Jobs.\n\nLonger-term growth can include advanced diploma or bachelor studies in Automobile, Mechanical, or Industrial Engineering, as well as specialized painting/refinishing or collision repair certifications offered by recognized bodies. Eligibility is always determined by each institution.",
      bullets: [
        "Step 1: Complete the Day 12 practical body repair and modification exercise",
        "Step 2: Add mechanical breadth with 'Certified Automobile Maintenance Engineer'",
        "Step 3: Build inventory, costing, and AMC leadership via 'Automotive Service Management, AMC & Warranty Engineering'",
        "Step 4: Explore vehicle electronics with 'Automotive Diagnostics, Electronics & Mechatronics'",
        "Academic Route: Complement with Diploma/Bachelor programs in Automobile, Mechanical, or Industrial Engineering (criteria apply)",
        "Certification Route: Pursue specialized automotive refinishing, welding, or quality inspection credentials",
      ],
      keywords: [
        "body shop career progression",
        "automotive customization pathway",
        "industrial engineering studies",
      ],
      status: "completed",
      sources: [
        {
          label: "Skill Jobs Course Progression Roadmap (Internal Sample)",
          date: "2026",
          note: "Advisory pathway; does not guarantee university admission or third-party certification eligibility.",
        },
      ],
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    seo: {
      primaryKeyword: "Automotive Parts and Body Engineering Course in Bangladesh",
      secondaryKeywords: [
        "Car Body Repair & Painting Training Dhaka",
        "Vehicle Modification Course Bangladesh",
        "Automotive Spare Parts & Inventory Training",
        "Auto Denting Welding & Detailing Course",
      ],
      relatedKeywords: [
        "OEM and Aftermarket Parts Sourcing",
        "MIG and Spot Welding Basics",
        "Spray Painting and Color Matching",
        "Car Wrapping and Detailing",
        "Panel Beating Workshop Skills",
        "Road-Legal Modification Rules",
      ],
      longTailKeywords: [
        "practical car body repair and painting course in Bengali",
        "automotive spare parts sourcing and inventory training Bangladesh",
        "hands-on vehicle modification and detailing workshop Dhaka",
        "body shop setup and costing training for entrepreneurs",
      ],
      hashtags: [
        "#SkillJobs",
        "#AutoBodyRepair",
        "#AutomotiveParts",
        "#CarModification",
        "#AutoPainting",
        "#CarDetailingBD",
        "#WorkshopSkills",
        "#DaffodilEcosystem",
      ],
      seoMetaTitle: "Automotive Parts, Modification & Body Engineering | Skill Jobs",
      seoMetaDescription:
        "Learn automotive parts sourcing, inventory, body materials, dent repair, welding, spray painting, detailing, and safe vehicle modification with Skill Jobs.",
    },
  },

  "automotive-diagnostics-electronics-mechatronics": {
    jobMarket: {
      title: "Where Can This Course Take Your Career?",
      summary:
        "Modern vehicles depend on sensors, ECUs, and communication networks—creating specialized pathways in electronic diagnostics, auto-electronics workshops, fleet troubleshooting, and mechatronics support.",
      content:
        "As modern passenger, commercial, and hybrid/EV vehicles grow increasingly software-driven, workshops can no longer rely on mechanical guesswork alone. Graduates build practical readiness for diagnostic technician, auto-electrician, sensor/ECU troubleshooting, and fleet maintenance support roles across authorized dealerships, multi-brand garages, and transport companies.\n\nWith continued field practice, learners can advance into master diagnostic specialist positions, technical advisory roles, ADAS/electronics calibration support, or operating a specialized automotive diagnostic lab.",
      bullets: [
        "Automotive Diagnostic Technician — Dealerships & Multi-Brand Service Centers",
        "Auto Electrician & Sensor/Wiring Specialist",
        "OBD-II & Waveform Analysis Support Technician",
        "ECU & Engine Management Troubleshooting Assistant",
        "Fleet Electronic Maintenance Technician — Commercial & Logistics Fleets",
        "Mechatronics & Control System Technician (foundational pathway)",
        "Specialized Diagnostic Workshop Entrepreneur (long-term pathway)",
      ],
      keywords: [
        "automotive diagnostics jobs Bangladesh",
        "auto electrician career",
        "ECU technician roles",
        "mechatronics automotive career",
      ],
      status: "completed",
      sources: [
        {
          label: "Automotive Electronics & Diagnostics Role Map (Internal Sample)",
          date: "2026",
          note: "Qualitative mapping based on dealership diagnostic bays and workshop roles; no unverified salary figures included.",
        },
      ],
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    skillsOutcomes: {
      title: "What Skills and Expertise Will You Gain?",
      summary:
        "Master systematic electronic fault finding across sensors, actuators, wiring diagrams, multimeters, ECUs, CAN/LIN networks, OBD-II scan tools, oscilloscopes, and mechatronics basics.",
      content:
        "This 36-hour hands-on program replaces trial-and-error part swapping with a disciplined, measurement-based diagnostic workflow. Learners progress from voltage/current/ESD safety fundamentals to reading real wiring schematics, interpreting live scan-tool data, analyzing oscilloscope waveforms, and understanding vehicle communication networks.\n\nBy the Day 12 practical fault-finding assessment, participants can document diagnostic steps logically, verify root causes before replacing components, and explain repair estimates clearly.",
      bullets: [
        "Apply electrical fundamentals, semiconductor basics, ESD precautions, and multimeter testing (voltage drop, continuity, shorts)",
        "Test and inspect temperature, pressure, position, speed, and oxygen sensors alongside injectors, solenoids, relays, and stepper motors",
        "Read automotive wiring diagrams and trace ECU power, ground, input, and output control circuits",
        "Diagnose CAN and LIN communication networks, gateways, and inter-module communication faults",
        "Use OBD-II scan tools to read/clear fault codes, analyze live data, and inspect freeze-frame snapshots",
        "Apply oscilloscope basics to evaluate sensor, injector, ignition, and network waveforms",
        "Understand ABS/transmission/body electronics, airbag safety awareness, ADAS basics, and microcontroller/mechatronics fundamentals",
      ],
      keywords: [
        "OBD-II live data analysis",
        "oscilloscope waveform diagnostics",
        "CAN LIN vehicle networks",
        "ECU sensor actuator testing",
      ],
      status: "completed",
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    daffodilEcosystem: {
      title: "Learn Beyond the Classroom with the Daffodil Ecosystem",
      summary:
        "Grow your diagnostic and mechatronics mindset inside Daffodil Group's applied ecosystem of 28 Institutes and 50+ Practical Platforms.",
      content:
        "Electronic diagnostics sits squarely at the crossroads of automotive engineering, electrical systems, and embedded control. Within the Daffodil Group ecosystem (28 Institutes and 50+ Practical Platforms), Skill Jobs champions practical, measurement-driven learning that bridges engineering principles with modern service bay demands.\n\nLearners benefit from interacting with peers across Automobile, EEE, Mechanical, and Mechatronics backgrounds—reinforcing analytical troubleshooting habits. Actual access to specific labs or seminars depends on cohort design and eligibility.",
      bullets: [
        "Supported by Daffodil Group's applied learning culture across 28 Institutes and 50+ Practical Platforms",
        "Step-by-step live demonstrations moving from multimeter tests to scan-tool and waveform analysis",
        "Cross-disciplinary peer exchange linking mechanical, electrical, and embedded-control perspectives",
        "Strong emphasis on ESD safety, diagnostic documentation, and systematic root-cause verification",
        "Exposure to relevant technical talks or showcases when scheduled for the program",
      ],
      keywords: [
        "Daffodil Group mechatronics",
        "28 Institutes",
        "50+ Practical Platforms",
        "applied electronics learning",
      ],
      status: "completed",
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    placementService: {
      title: "Your Career Journey with Skill Jobs",
      summary:
        "Skill Jobs helps diagnostic learners translate hands-on testing skills into clear resumes, confident technical interviews, and targeted job discovery.",
      content:
        "Service centers increasingly distinguish technicians who can diagnose root causes systematically from those who simply swap parts. Skill Jobs supports participants in highlighting their OBD-II, wiring diagram, multimeter, and CAN/LIN troubleshooting skills cleanly for dealership and fleet employers.\n\nCareer support includes CV guidance, interview preparation covering real fault-finding scenarios, and job opportunity discovery resources. Skill Jobs provides placement assistance rather than guaranteed jobs.",
      bullets: [
        "Job opportunity discovery across dealership diagnostic bays, auto-electronics shops, and fleet teams",
        "CV and resume structuring spotlighting scan tools, multimeters, oscilloscope, and network skills",
        "Interview preparation focusing on systematic troubleshooting logic and electrical safety",
        "Career guidance for mechanical technicians transitioning into high-value diagnostic roles",
        "Application guidance and employer connection initiatives as scheduled by Skill Jobs",
      ],
      keywords: [
        "Skill Jobs placement service",
        "diagnostic technician CV",
        "auto electronics interview prep",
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
        "Software-defined vehicles and ADAS electronics make systematic diagnostic skills among the most durable technical capabilities in automotive servicing worldwide.",
      content:
        "Every new generation of petrol, hybrid, and electric vehicle relies on dozens of interconnected electronic control units communicating over CAN and LIN buses. Accurate electronic fault finding saves parts cost, shortens turnaround time, and elevates service reliability across local and international markets.",
      bullets: [
        "Measurement-based diagnostics reduces costly, unnecessary part replacements",
        "Wiring diagram fluency, CAN bus knowledge, and oscilloscope skills apply across vehicle brands",
        "Early ADAS and body-electronics awareness prepares learners for newer imported vehicles",
        "Mechatronics fundamentals also open adjacent thinking in automation and sensor-actuator systems",
      ],
      subSections: [
        {
          heading: "Global Market Scope",
          content:
            "Global automotive manufacturers, dealerships, and independent diagnostic specialists prioritize technicians who can verify electrical faults using live scan data, wiring schematics, and oscilloscope waveforms. As ADAS, EVs, and connected vehicles expand worldwide, diagnostic literacy remains transferable across geographies.",
          bullets: [
            "Dealership diagnostic specialist and auto-electronics technician opportunities globally",
            "Transferable protocol skills: OBD-II, CAN/LIN networks, and sensor-actuator testing",
            "Foundation for future roles involving vehicle calibration, telematics, and embedded testing",
          ],
        },
        {
          heading: "Bangladesh Skill Gap",
          content:
            "Imported hybrid, Japanese, European, and modern commercial vehicles in Bangladesh routinely arrive with complex ECU, sensor, ABS, and CAN-bus issues—yet many workshops still rely on guesswork or reading fault codes without verifying underlying circuits.",
          bullets: [
            "Shortage of technicians able to interpret wiring diagrams and perform voltage-drop testing",
            "Limited oscilloscope waveform analysis and CAN/LIN network troubleshooting experience",
            "Gap in systematic reporting linking fault symptoms, test evidence, and root-cause repairs",
          ],
        },
        {
          heading: "Skill Jobs Value Proposition",
          content:
            "This 12-day practical course teaches the exact diagnostic chain used in modern service bays—from multimeter fundamentals and ECU logic to scan-tool data, waveform analysis, and mechatronics—delivered clearly in Bengali.",
          bullets: [
            "Hands-on fault-finding exercises culminating in a practical Day 12 diagnosis assessment",
            "Covers engine, transmission, ABS, chassis, body electronics, ADAS awareness, and microcontrollers",
            "Equips both auto electricians and mechanical technicians to diagnose with confidence",
          ],
        },
      ],
      sources: [
        {
          label: "Qualitative Diagnostic Industry Alignment (Sample Placeholder)",
          date: "2026",
          note: "Qualitative observations only; add verified automotive electronics research reports if quoting numerical projections.",
        },
      ],
      keywords: [
        "automotive electronics skill gap",
        "global diagnostic technician skills",
        "CAN bus OBD-II Bangladesh",
      ],
      status: "completed",
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    higherStudies: {
      title: "Your Next Step: Higher Studies & Professional Growth",
      summary:
        "Pair diagnostic mastery with EV/BMS specialization, service management leadership, or formal engineering studies in Mechatronics, EEE, or Automobile Engineering.",
      content:
        "Electronic diagnostic competence forms an ideal bridge toward high-growth automotive and automation tracks. Learners can deepen high-voltage expertise via Skill Jobs' EV and BMS courses, or expand into operational leadership through Service Management, AMC & Warranty Engineering.\n\nAcademically, these practical skills complement Diploma or Bachelor pathways in Mechatronics, EEE, Electrical, or Automobile Engineering, as well as specialized embedded/PLC or OEM diagnostic certifications. Admission and exam eligibility remain subject to each awarding body.",
      bullets: [
        "Step 1: Complete the Day 12 systematic fault-finding and reporting assessment",
        "Step 2: Apply diagnostics to electric powertrains with 'Electric Vehicle (EV) Technology & Maintenance Engineer'",
        "Step 3: Master pack-level electronics in 'EV Battery, BMS & Energy Storage Technology'",
        "Step 4: Advance to leadership with 'Automotive Service Management, AMC & Warranty Engineering'",
        "Academic Route: Explore Diploma/Bachelor progression in Mechatronics, EEE, or Automobile Engineering (criteria apply)",
        "Certification Route: Prepare for OEM scan-tool, auto-electronics, or industrial automation credentials",
      ],
      keywords: [
        "mechatronics higher studies",
        "automotive electronics progression",
        "ECU diagnostics certification path",
      ],
      status: "completed",
      sources: [
        {
          label: "Skill Jobs Specialization Sequence (Internal Sample)",
          date: "2026",
          note: "Course roadmap guide; does not imply guaranteed university admission or certification eligibility.",
        },
      ],
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    seo: {
      primaryKeyword: "Automotive Diagnostics and Electronics Course in Bangladesh",
      secondaryKeywords: [
        "Auto Electronics & Mechatronics Training Dhaka",
        "OBD-II and Oscilloscope Course Bangladesh",
        "ECU and CAN Bus Training",
        "Car Sensor and Wiring Diagram Course",
      ],
      relatedKeywords: [
        "Automotive Sensor and Actuator Testing",
        "Multimeter Voltage Drop Testing",
        "CAN and LIN Vehicle Networks",
        "ABS and Transmission Electronics",
        "ADAS Basics Awareness",
        "Automotive Mechatronics Fundamentals",
      ],
      longTailKeywords: [
        "hands-on automotive diagnostics and ECU training in Bengali",
        "OBD-II scan tool and oscilloscope waveform course Bangladesh",
        "CAN bus and car wiring diagram troubleshooting training Dhaka",
        "auto electrician upgrade course for modern hybrid and petrol cars",
      ],
      hashtags: [
        "#SkillJobs",
        "#AutoDiagnostics",
        "#AutomotiveElectronics",
        "#Mechatronics",
        "#CANBus",
        "#OBDII",
        "#Oscilloscope",
        "#DaffodilEcosystem",
      ],
      seoMetaTitle: "Automotive Diagnostics, Electronics & Mechatronics | Skill Jobs",
      seoMetaDescription:
        "Master sensors, ECUs, wiring diagrams, CAN/LIN networks, OBD-II scan tools, oscilloscope waveforms, and mechatronics basics in Bangladesh with Skill Jobs.",
    },
  },

  "automotive-service-management-amc-warranty-engineering": {
    jobMarket: {
      title: "Where Can This Course Take Your Career?",
      summary:
        "Smooth service workflows, parts control, Annual Maintenance Contracts (AMC), and fair warranty handling power profitable dealerships, service centers, and fleet businesses.",
      content:
        "Beyond technical repairs, automotive businesses depend on organized operations, transparent costing, strong customer advisory, and disciplined contract/warranty administration. Graduates of this 36-hour hands-on program prepare for management-track and after-sales roles across authorized vehicle dealers, distributors, multi-brand service centers, spare parts operations, and corporate fleet teams.\n\nWith growing experience, professionals can progress into Service Center Manager, After-Sales Lead, Warranty Engineer, Fleet AMC Coordinator, or run a structured independent service and maintenance-contract business.",
      bullets: [
        "Service Advisor / Customer Care Executive — Dealerships & Multi-Brand Workshops",
        "Workshop Supervisor / Service Operations Coordinator",
        "Warranty Claim & After-Sales Executive — Vehicle Dealers & Distributors",
        "AMC (Annual Maintenance Contract) Planning & Fleet Coordinator",
        "Spare Parts Inventory & Store Supervisor",
        "Service Costing, Billing & KPI Reporting Assistant",
        "Service Center Manager or Independent AMC Business Owner (long-term pathway)",
      ],
      keywords: [
        "automotive service manager jobs Bangladesh",
        "warranty engineer career",
        "service advisor roles Dhaka",
        "after-sales AMC jobs",
      ],
      status: "completed",
      sources: [
        {
          label: "Service Management & After-Sales Role Map (Internal Sample)",
          date: "2026",
          note: "Qualitative mapping based on dealership after-sales structures; no salary or demand statistics claimed.",
        },
      ],
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    skillsOutcomes: {
      title: "What Skills and Expertise Will You Gain?",
      summary:
        "Develop practical after-sales mastery spanning job card workflows, customer handling, inventory control, costing/billing, AMC drafting, warranty claim processing, and service KPIs.",
      content:
        "This 12-day training mirrors real service center and distributor documentation—from appointment booking and vehicle reception through parts allocation, costing, AMC SLA drafting, root-cause failure documentation, and KPI tracking.\n\nLearners finish ready to standardize workshop workflows, handle customer complaints professionally, draft clear AMC proposals, evaluate warranty coverage vs. fraud risks, and interpret ERP/service reports to improve turnaround time and customer retention.",
      bullets: [
        "Manage end-to-end service center structure, appointments, reception, job cards, work allocation, and delivery follow-up",
        "Apply customer communication, estimate approvals, complaint resolution, and retention practices",
        "Control spare parts ordering, stock reorder levels, issue/return logs, obsolete stock, and supplier coordination",
        "Plan preventive maintenance schedules, service bay allocation, technician productivity, and reminders",
        "Calculate labour rates, parts pricing, job costing, margins, invoices, and payment follow-up",
        "Draft AMC scopes, pricing, proposals, fleet SLAs, renewals, and performance/dispute tracking",
        "Administer warranty registration, claim approvals, failure analysis, goodwill policies, fraud control, and ERP KPIs (TAT, FTF, utilization, CSI)",
      ],
      keywords: [
        "job card service workflow",
        "annual maintenance contract AMC",
        "warranty claim failure analysis",
        "service center KPIs ERP",
      ],
      status: "completed",
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    daffodilEcosystem: {
      title: "Learn Beyond the Classroom with the Daffodil Ecosystem",
      summary:
        "Bridge technical workshop operations with modern management practice within Daffodil Group's 28 Institutes and 50+ Practical Platforms.",
      content:
        "Great service leaders speak both languages—technical workshop reality and disciplined business operations. Within the Daffodil Group ecosystem (28 Institutes and 50+ Practical Platforms), Skill Jobs encourages practical, case-study-driven learning designed around real organizational documents and operational workflows.\n\nParticipants connect with peers from engineering, store management, customer care, and entrepreneurial backgrounds—sharpening leadership and communication skills relevant to modern after-sales teams. Access to specific facilities or sessions depends on batch structure and eligibility.",
      bullets: [
        "Rooted in Daffodil Group's applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
        "Document-based case exercises modeling real job cards, AMC contracts, and warranty claims",
        "Peer networking across service supervisors, advisors, fleet teams, and technical graduates",
        "Emphasis on ethical customer service, quality compliance, and measurable KPI thinking",
        "Scheduled seminars or industry-orientation opportunities where offered for the cohort",
      ],
      keywords: [
        "Daffodil Group management ecosystem",
        "28 Institutes",
        "50+ Practical Platforms",
        "after-sales leadership training",
      ],
      status: "completed",
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    placementService: {
      title: "Your Career Journey with Skill Jobs",
      summary:
        "Skill Jobs helps learners present their operations, AMC, warranty, and KPI competencies effectively through CV guidance, interview prep, and career resources.",
      content:
        "Automotive distributors and fleet operators value organized after-sales professionals who can improve turnaround times, minimize claim errors, and retain customers. Skill Jobs helps participants turn their practical Day 1–12 case exercises into clear, employer-ready profiles.\n\nSupport includes resume review tailored for advisor/coordinator/warranty roles, situational interview prep covering customer complaints and KPI analysis, and job opportunity discovery resources—without guaranteeing placement.",
      bullets: [
        "Job opportunity discovery across dealership after-sales, warranty, parts, and fleet operations",
        "CV and resume support spotlighting workflow, AMC, warranty, ERP, and KPI capabilities",
        "Behavioral and situational interview preparation for service advisor and supervisor roles",
        "Career guidance for technicians transitioning into supervisory or management-track roles",
        "Application support and employer connection initiatives as scheduled by Skill Jobs",
      ],
      keywords: [
        "Skill Jobs placement support",
        "service advisor resume help",
        "warranty executive interview prep",
        "career development Bangladesh",
      ],
      status: "completed",
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    globalMarketSkillGap: {
      title: "Bridging Bangladesh's Skills Gap with Global Opportunities",
      summary:
        "Organized after-sales operations, transparent AMC contracts, and disciplined warranty engineering are essential to scaling trusted mobility brands locally and globally.",
      content:
        "Customer retention in the automotive industry depends largely on what happens after the sale—fast turnaround, clear estimates, reliable parts availability, and fair warranty handling. Mastering these operational frameworks equips learners to run dependable service businesses across diverse markets.",
      bullets: [
        "Structured job card workflows reduce delays, rework, and billing misunderstandings",
        "Clear AMC SLAs convert unpredictable fleet repairs into manageable, recurring maintenance plans",
        "Root-cause warranty analysis improves supplier recovery and controls avoidable claim leakage",
        "KPI-driven reporting (TAT, first-time fix, utilization, CSI) aligns workshops with global standards",
      ],
      subSections: [
        {
          heading: "Global Market Scope",
          content:
            "Global OEM dealerships, commercial fleet operators, and leasing companies run structured after-sales divisions anchored by ERPs, SLA-backed maintenance contracts, and rigorous warranty audits. Service advisory, parts planning, and KPI analysis skills transfer readily across automotive and heavy-equipment service sectors.",
          bullets: [
            "After-sales, service advisory, fleet contract, and warranty administration roles globally",
            "Standardized KPIs (turnaround time, first-time fix, bay utilization, customer satisfaction)",
            "Strong relevance across passenger cars, commercial fleets, EVs, and industrial machinery",
          ],
        },
        {
          heading: "Bangladesh Skill Gap",
          content:
            "Many independent garages and even growing service centers in Bangladesh operate without formal job-card tracking, structured parts reorder levels, written AMC terms, or root-cause warranty documentation—leading to avoidable disputes, parts stockouts, and inconsistent customer experience.",
          bullets: [
            "Shortage of formally trained service advisors and warranty claim executives",
            "Informal costing, invoicing, and AMC contract drafting exposing businesses to margin leakage",
            "Limited adoption of ERP-style service KPIs and quality audit documentation",
          ],
        },
        {
          heading: "Skill Jobs Value Proposition",
          content:
            "This 12-day practical program converts real service center, AMC, and warranty documents into structured learning—preparing workshop owners, advisors, parts staff, and diploma graduates to manage operations with clarity.",
          bullets: [
            "Hands-on case exercises covering job card workflow, AMC proposal drafting, and warranty claims",
            "Practical focus on parts control, labour/parts costing, SLA management, and fraud control",
            "Clear Bengali-language instruction suited to both working managers and aspiring professionals",
          ],
        },
      ],
      sources: [
        {
          label: "Qualitative After-Sales Operations Alignment (Sample Placeholder)",
          date: "2026",
          note: "Contains qualitative observations only; verify and cite external studies if adding quantitative benchmarks.",
        },
      ],
      keywords: [
        "after-sales skill gap Bangladesh",
        "global warranty engineering",
        "fleet AMC management skills",
      ],
      status: "completed",
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    higherStudies: {
      title: "Your Next Step: Higher Studies & Professional Growth",
      summary:
        "Pair service management and warranty skills with technical automotive/EV literacy—or progress into Supply Chain, Operations, Engineering Management, or MBA pathways.",
      content:
        "Combining operational mastery with hands-on technical literacy sets you apart in automotive leadership. Graduates can pair this program with Skill Jobs' maintenance, EV, or diagnostics courses to supervise multi-brand or electrified workshops more effectively.\n\nFor broader academic progression, practical after-sales skills complement BBA/MBA, Supply Chain Management, Industrial & Production Engineering, or Automotive Engineering programs, as well as quality management (e.g., ISO/audit awareness) certifications. Admission and eligibility always depend on each awarding institution.",
      bullets: [
        "Step 1: Complete the Day 12 practical service, AMC, and warranty case exercise",
        "Step 2: Strengthen workshop technical fluency via 'Certified Automobile Maintenance Engineer'",
        "Step 3: Prepare for future fleets with 'Electric Vehicle (EV) Technology & Maintenance Engineer'",
        "Step 4: Deepen parts and body shop operations with 'Automotive Parts, Modification & Body Engineering'",
        "Academic Route: Consider Industrial/Production Engineering, Supply Chain, or BBA/MBA programs (admission criteria apply)",
        "Certification Route: Explore quality management, customer service, or fleet/ERP operations credentials",
      ],
      keywords: [
        "automotive management higher studies",
        "after-sales career progression",
        "supply chain warranty pathway",
      ],
      status: "completed",
      sources: [
        {
          label: "Skill Jobs Management Track Roadmap (Internal Sample)",
          date: "2026",
          note: "Advisory progression guide; does not imply guaranteed university admission or certification eligibility.",
        },
      ],
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    seo: {
      primaryKeyword: "Automotive Service Management Course in Bangladesh",
      secondaryKeywords: [
        "AMC & Warranty Engineering Training Dhaka",
        "Service Advisor Course Bangladesh",
        "Auto Workshop Management Training",
        "After-Sales & Parts Inventory Course",
      ],
      relatedKeywords: [
        "Job Card Workflow Management",
        "Annual Maintenance Contract Drafting",
        "Warranty Claim Processing",
        "Root Cause Failure Analysis",
        "Service Center ERP and KPIs",
        "Fleet Maintenance Contract Management",
      ],
      longTailKeywords: [
        "practical automobile service center management training in Bengali",
        "warranty claim and AMC contract engineering course Bangladesh",
        "automotive service advisor and workshop supervisor course Dhaka",
        "how to manage spare parts costing and KPIs in a garage",
      ],
      hashtags: [
        "#SkillJobs",
        "#ServiceManagement",
        "#WarrantyEngineering",
        "#FleetAMC",
        "#AfterSales",
        "#AutoWorkshopBD",
        "#ServiceAdvisor",
        "#DaffodilEcosystem",
      ],
      seoMetaTitle: "Automotive Service Management, AMC & Warranty | Skill Jobs",
      seoMetaDescription:
        "Learn service workflows, customer advisory, parts inventory, costing, AMC contracts, warranty claims, failure analysis, and ERP KPIs in Bangladesh with Skill Jobs.",
    },
  },
};

async function main() {
  const courses = await prisma.course.findMany({
    select: { id: true, title: true, slug: true },
  });

  let updatedCount = 0;

  for (const course of courses) {
    const seedInput = FRAMEWORK_DATA[course.slug];
    if (!seedInput) {
      console.warn(`No sample data defined for slug: ${course.slug} (skipped)`);
      continue;
    }

    const framework: CourseCareerFrameworkData = {
      ...seedInput,
      completedSectionsCount: 6,
      needsReviewCount: 0,
    };

    const validation = validateCareerFrameworkForPublish(framework);
    if (!validation.valid) {
      throw new Error(
        `Validation failed for ${course.slug}: ${validation.errors.join(" | ")}`
      );
    }

    const dbPayload = buildCareerFrameworkDbPayload(framework);
    await prisma.courseCareerFramework.upsert({
      where: { courseId: course.id },
      create: { courseId: course.id, ...dbPayload },
      update: dbPayload,
    });

    updatedCount++;
    console.log(
      `Seeded 6/6 Career Value sections + SEO for: ${course.title} (${course.slug})`
    );
  }

  console.log(`\nDone! Updated ${updatedCount} / ${courses.length} courses.`);
}

main()
  .catch((err) => {
    console.error("Failed to seed career frameworks:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
