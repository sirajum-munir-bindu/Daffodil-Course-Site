/**
 * Creates the "Energy, Technology & Business Management" category (if missing)
 * and inserts/updates all 30 courses (translated into English) from the
 * "30 Emerging Professional Courses — Energy, Technology & Business Management"
 * proposed curriculum (32-page PDF, Daffodil International University / Skill.jobs).
 *
 * Each course includes:
 * - Exact poster URL (01–30)
 * - 8-week (96-hour) curriculum translated faithfully into English
 * - Target industry sectors, Bangladesh market & skill-gap analysis,
 *   career opportunities, acquired skills, learning outcome, capstone project,
 *   and tools/safety/licensing disclaimers
 * - Page 32 verified citations preserved with their exact caveats
 * - Full 6/6 validated Career Value & Industry Opportunities sections + SEO metadata
 *
 * Usage: npx tsx scripts/add-emerging-30-courses.ts
 */
import { PrismaClient } from "@prisma/client";
import {
  sanitizeHashtag,
  validateCareerFrameworkForPublish,
} from "../src/lib/career-framework";
import { buildCareerFrameworkDbPayload } from "../src/lib/career-framework-db";
import { courseSchema } from "../src/lib/validations/course";
import type { CourseCareerFrameworkData, CareerSectionSource } from "../src/types";

const prisma = new PrismaClient();
const NOW = new Date().toISOString();

const CATEGORY_NAME = "Energy, Technology & Business Management";
const CATEGORY_SLUG = "energy-technology-business-management";
const CATEGORY_IMAGE =
  "https://prod.skill.jobs/media/django-summernote/2026-12-27/ef6f6c13-9ed5-4df1-a039-ae9839666e13.jpeg";

type SchoolKey = "school01" | "school02" | "school03" | "school04";
type ToolNoticeKey = "energy_lab" | "business_edu" | "saas_sandbox";

const TOOL_NOTICES: Record<ToolNoticeKey, string> = {
  energy_lab:
    "Tools & Safety Note: Uses sample energy data, Excel/simulators, and applicable demo labs only. Does not involve live high-voltage, battery, or plant operation.",
  business_edu:
    "Tools & Disclaimer: Uses spreadsheets, sample business data, case studies, and pitch/simulation exercises. Investment and regulatory topics are educational only and do not constitute a professional license.",
  saas_sandbox:
    "Tools & Data Privacy Note: Uses SaaS/ERP sandboxes, computer labs, demo APIs, synthetic data, and customer research. Explicit permission is required before using real customer data.",
};

interface SchoolMeta {
  code: string;
  name: string;
  shortTag: string;
  globalScope: string;
  ecosystemFocus: string;
  progressionNote: string;
  hashtags: string[];
  sources: CareerSectionSource[];
}

const SCHOOLS: Record<SchoolKey, SchoolMeta> = {
  school01: {
    code: "SCHOOL 01",
    name: "Energy, Power & Renewable Energy Management",
    shortTag: "Energy & Renewables",
    globalScope:
      "Industrial decarbonization, utility-scale and rooftop solar, EV charging infrastructure, battery energy storage systems (BESS), and energy efficiency auditing are expanding across global energy and manufacturing markets—favoring professionals who bridge engineering basics with project economics and safe operations.",
    ecosystemFocus:
      "Energy auditing, power-plant O&M, solar PV, net metering, EV charging, BESS, and rural solar irrigation link engineering fundamentals directly with commercially viable energy projects.",
    progressionNote:
      "Advance across complementary tracks in School 02 (AI, Smart Power Systems & Energy Digitalization) or existing Skill Jobs renewable-energy and industrial-engineering programs, or pursue further academic/professional study in Electrical, Renewable Energy, or Energy Management fields.",
    hashtags: ["#EnergyManagement", "#RenewableEnergy", "#SolarPV", "#CleanTechBD"],
    sources: [
      {
        label: "SREDA — Renewable Energy Policy 2025 (Sections 5.2–5.5)",
        date: "2025",
        note: "Outlines opportunities for rooftop solar, net metering, solar irrigation, EV charging, and storage projects. Implementation terms and approvals must be verified separately.",
      },
      {
        label: "World Bank — Powering Bangladesh's Future with Renewable Energy",
        date: "22 July 2026",
        note: "References 338 MW of renewable capacity added under the Scaling up Renewable Energy project and notes jobs in construction, operations, and maintenance. This is a project figure, not the total national market.",
      },
    ],
  },
  school02: {
    code: "SCHOOL 02",
    name: "AI, Smart Power Systems & Energy Digitalization",
    shortTag: "Smart Power & AI",
    globalScope:
      "Utilities, industrial plants, EPC firms, and financial institutions globally rely on time-series forecasting, smart-grid/microgrid simulation, IoT metering, utility ERPs, predictive maintenance, and green project finance (NPV/IRR/DSCR, GHG accounting, and MRV) to operate modern power assets.",
    ecosystemFocus:
      "AI analytics, microgrid simulation, IoT smart metering, ERP workflows, predictive maintenance, and carbon/green finance unite electrical systems with software engineering, data discipline, and investment appraisal.",
    progressionNote:
      "Pair with School 01 energy-operations courses, School 03 SaaS/automation tracks, or further studies in Power Systems, Data Science/AI, Energy Informatics, or Sustainable Finance (awarding-body criteria apply).",
    hashtags: ["#SmartGrid", "#EnergyAI", "#IoTMetering", "#GreenFinance"],
    sources: [
      {
        label: "SREDA — Renewable Energy Policy 2025 (Sections 5.2–5.5)",
        date: "2025",
        note: "Market direction indicator for distributed renewable, storage, and digital energy initiatives; approvals and terms require separate verification.",
      },
      {
        label: "IFC — Bangladesh Country Private Sector Diagnostic",
        date: "2025",
        note: "Highlights Green RMG and Digital Financial Services as promising areas, discussing digital adoption, data-driven financing, and regulatory constraints.",
      },
    ],
  },
  school03: {
    code: "SCHOOL 03",
    name: "SaaS, Micro-SaaS & Digital SME Transformation",
    shortTag: "SaaS & Digital SME",
    globalScope:
      "Recurring-revenue software, AI-assisted Micro-SaaS tools, vertical industry SaaS, Odoo/ERP implementations, no-code AI workflow automation, and disciplined SaaS RevOps/customer-success models power digital competitiveness across global B2B and SME ecosystems.",
    ecosystemFocus:
      "SaaS product discovery, AI MVPs, vertical workflows, SME digitalization, ERP implementation, no-code agents, and RevOps connect software building directly with customer validation and sustainable unit economics.",
    progressionNote:
      "Extend into School 04 (Investment, Innovation & Enterprise Management), cloud/full-stack software engineering, or advanced product management, ERP functional consulting, and entrepreneurship pathways.",
    hashtags: ["#SaaS", "#MicroSaaS", "#DigitalSME", "#NoCodeAI"],
    sources: [
      {
        label: "BIDA — IT-ITeS Sector Overview",
        date: "2025",
        note: "Projects approximately USD 2.1 billion for the 2025 IT services market. This is not a standalone SaaS TAM or guaranteed actual revenue.",
      },
      {
        label: "BSS — Economic Census 2024 Final Results Reporting",
        date: "2026",
        note: "Reports approximately 1.17 crore (11.7 million) economic units; 87.36% of permanent establishments are individually or family-owned (share of permanent establishments, not all units).",
      },
    ],
  },
  school04: {
    code: "SCHOOL 04",
    name: "Investment, Innovation & Enterprise Management",
    shortTag: "Investment & Enterprise",
    globalScope:
      "Banks, asset managers, SMEs, family-owned enterprises, corporate innovation labs, VC/accelerators, and export-oriented companies worldwide require structured skills in portfolio analysis, financial modeling, valuation, governance, succession planning, market-entry research, and technology commercialization.",
    ecosystemFocus:
      "Investment analysis, SME funding readiness, corporate innovation, family-business governance, next-gen digital leadership, VC/accelerators, and deep-tech commercialization bridge strategic finance with real enterprise execution.",
    progressionNote:
      "Pair with School 01–03 technical/digital tracks or pursue advanced finance, management, innovation, or executive-leadership studies and relevant professional qualifications (admission and licensing rules apply separately).",
    hashtags: ["#InvestmentManagement", "#FamilyBusiness", "#VentureCapital", "#InnovationBD"],
    sources: [
      {
        label: "BSS — Economic Census 2024 Final Results Reporting",
        date: "2026",
        note: "Reports approximately 1.17 crore (11.7 million) economic units; 87.36% of permanent establishments are individually or family-owned (share of permanent establishments, not all units).",
      },
      {
        label: "IFC — Bangladesh Country Private Sector Diagnostic",
        date: "2025",
        note: "Discusses promising private-sector areas including Green RMG and Digital Financial Services alongside data-driven financing and regulatory considerations.",
      },
    ],
  },
};

interface EmergingCourseSpec {
  num: string;
  school: SchoolKey;
  title: string;
  slug: string;
  poster: string;
  trackLabel: string;
  level: "Intermediate" | "All Levels" | "Advanced";
  toolNotice: ToolNoticeKey;
  targetSectors: string;
  marketGap: string;
  careerOpportunities: string;
  acquiredSkills: string;
  learningOutcome: string;
  capstone: string;
  weeks: string[]; // exactly 8 weeks, 12 hrs each = 96 hrs
}

const EMERGING_COURSES: EmergingCourseSpec[] = [
  // =========================================================================
  // SCHOOL 01 — Energy, Power & Renewable Energy Management (01–08)
  // =========================================================================
  {
    num: "01",
    school: "school01",
    title: "Professional Energy Management & Industrial Energy Auditing",
    slug: "professional-energy-management-industrial-energy-auditing",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/ef6f6c13-9ed5-4df1-a039-ae9839666e13.jpeg",
    trackLabel: "Advanced training with relevant prerequisites",
    level: "Intermediate",
    toolNotice: "energy_lab",
    targetSectors: "RMG, Textile, Steel, Ceramic, Pharmaceuticals, Hospitals, Commercial Buildings",
    marketGap:
      "Beyond reviewing electricity bills, industry needs capability in machine-level consumption analysis, baseline setting, and verifiable savings evidence; green-manufacturing pressure increases the value of this skill.",
    careerOpportunities:
      "Utility Officer, Energy Audit Assistant, Facility / Sustainability Executive",
    acquiredSkills:
      "Energy balance, kWh per unit of output, Power Factor, M&V (Measurement & Verification), audit reporting",
    learningOutcome:
      "Prepare a draft audit from sample bills and meter data including an energy balance, three savings proposals, and payback calculations.",
    capstone: "Factory Energy Audit & Savings Workbook",
    weeks: [
      "Energy units, utility bills, and tariff-structure analysis",
      "Load inventory, metering plan, and baseline determination",
      "Identifying energy losses in motors, pumps, compressed air, and processes",
      "HVAC, lighting, boilers, and heat-recovery concepts",
      "ISO 50001 framework, KPIs, and continuous improvement",
      "M&V planning, savings calculation, and uncertainty measurement",
      "CAPEX, payback analysis, and implementation prioritization",
      "Audit report writing, management presentation, and viva",
    ],
  },
  {
    num: "02",
    school: "school01",
    title: "Power Plant Operations & Maintenance Management",
    slug: "power-plant-operations-maintenance-management",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/3ab949a3-146a-486d-aa42-39142c1c1413.jpeg",
    trackLabel: "Advanced training with relevant prerequisites",
    level: "Intermediate",
    toolNotice: "energy_lab",
    targetSectors: "Power Plants, Captive Power, Industrial Utilities, EPC, O&M Services",
    marketGap:
      "There is strong opportunity to strengthen maintenance planning by integrating operations data, equipment condition, downtime records, and cost metrics.",
    careerOpportunities:
      "O&M Planner Trainee, Plant Operations Assistant, Utility Executive",
    acquiredSkills:
      "Heat rate, Availability, CMMS, MTBF/MTTR, maintenance planning",
    learningOutcome:
      "Produce performance indicators, failure priorities, and a 30-day maintenance plan from sample plant logs.",
    capstone: "Power Plant O&M Dashboard & Maintenance Plan",
    weeks: [
      "Power-generation types, major plant subsystems, and safety fundamentals",
      "Generators, turbines/engines, and thermal-efficiency concepts",
      "Shift logs, operational KPIs, load tracking, and cost analysis",
      "Preventive and corrective maintenance practices",
      "CMMS workflows, asset registers, and spare-parts planning",
      "Interpreting vibration, temperature, and failure data",
      "Risk assessment, Permit-to-Work, LOTO concepts, and reporting",
      "O&M plan synthesis, case analysis, and viva",
    ],
  },
  {
    num: "03",
    school: "school01",
    title: "Solar PV Design, Installation & Project Management",
    slug: "solar-pv-design-installation-project-management",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/2d47f124-8f0c-4bf2-bbaa-031a28fe4b10.jpeg",
    trackLabel: "Advanced training with relevant prerequisites",
    level: "Intermediate",
    toolNotice: "energy_lab",
    targetSectors:
      "Solar EPC, Industrial Buildings, Residential Buildings, Electrical Contractors, O&M",
    marketGap:
      "Rather than merely selling panels, project teams are needed who can assess sites and shading, select systems, estimate yield, and verify installation quality.",
    careerOpportunities:
      "Solar Design Assistant, EPC Project Trainee, Solar Technical Sales",
    acquiredSkills: "Load assessment, PV sizing, BOM, yield simulation, QA/QC",
    learningOutcome:
      "Create a conceptual rooftop PV design, BOM, and commissioning checklist using an approved simulator.",
    capstone: "Rooftop PV Design & EPC Project Pack",
    weeks: [
      "Solar irradiance, PV modules, and electrical safety",
      "Site survey, roof capacity assessment, and shading evaluation",
      "Load profiling and on-grid / off-grid system concepts",
      "Inverter, module, cable, and protection-equipment selection concepts",
      "Yield, loss, and system-layout modeling in a PV simulator",
      "BOM preparation, quotation, work schedule, and QA/QC",
      "Supervised safe demonstration, testing, and O&M planning",
      "Design pack compilation, costing, and project presentation",
    ],
  },
  {
    num: "04",
    school: "school01",
    title: "Rooftop Solar Business & Net Metering Management",
    slug: "rooftop-solar-business-net-metering-management",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/8eb18ac3-da8b-44b5-af99-eb495807f172.jpeg",
    trackLabel: "Professional practice-oriented training",
    level: "All Levels",
    toolNotice: "business_edu",
    targetSectors:
      "RMG, Textile, Commercial Buildings, Solar EPC, ESCO, Financial Institutions",
    marketGap:
      "There is growing scope for professionals who can explain bill savings, net-metering workflows, and contract-based commercial risks for rooftop solar projects.",
    careerOpportunities:
      "Solar Business Development Officer, Project Coordinator, Energy Service Entrepreneur",
    acquiredSkills:
      "Net-metering documentation, CAPEX/OPEX, PPA concepts, financial modeling",
    learningOutcome:
      "Compare two commercial options, project cash flow, and prepare an application checklist based on a sample building electricity bill.",
    capstone: "Rooftop Solar Business Feasibility",
    weeks: [
      "Overview of Bangladesh's solar market and approval framework",
      "Bill review, load profile, roof screening, and preliminary sizing check",
      "Net-metering concepts, utility applications, and approval verification",
      "CAPEX, OPEX, leasing, and power-sales business models",
      "Expected generation, bill savings, and payback modeling",
      "Customer proposals, contract risks, and supplier vetting",
      "Quality inspection, O&M obligations, and customer service",
      "Feasibility report and B2B pitch presentation",
    ],
  },
  {
    num: "05",
    school: "school01",
    title: "Renewable Energy Entrepreneurship & Business Development",
    slug: "renewable-energy-entrepreneurship-business-development",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/042c5d1f-da17-42c7-9dfd-ad9cffdfd1eb.jpeg",
    trackLabel: "Professional practice-oriented training",
    level: "All Levels",
    toolNotice: "business_edu",
    targetSectors:
      "Solar, Biogas, Agriculture, Industry, CleanTech Startups, Development Projects",
    marketGap:
      "Closing the gap between technical knowledge and building a profitable, maintainable local venture requires market validation and unit-economics discipline.",
    careerOpportunities:
      "CleanTech Entrepreneur, Business Development Officer, Project Assistant",
    acquiredSkills:
      "Customer discovery, TAM/SAM/SOM, unit economics, channel strategy",
    learningOutcome:
      "Build a renewable-energy venture launch plan supported by customer-interview evidence and pre-sales assumptions.",
    capstone: "Renewable Energy Startup Business Plan",
    weeks: [
      "Comparing solar, biogas, wind, and energy-storage use cases",
      "Customer pain points, market segmentation, and interviews",
      "Selecting technology–business model fit and competitor analysis",
      "Value proposition, pricing, and distribution channels",
      "CAPEX/OPEX, unit economics, and break-even analysis",
      "Licensing/approval screening, environmental and safety risks",
      "Sales execution, financing options, and partnership planning",
      "Business pitch, KPIs, and 90-day roadmap",
    ],
  },
  {
    num: "06",
    school: "school01",
    title: "EV Charging Station Business & Operations Management",
    slug: "ev-charging-station-business-operations-management",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/7593774c-048e-4610-bd12-5f434e0d9c31.jpeg",
    trackLabel: "Professional practice-oriented training",
    level: "All Levels",
    toolNotice: "energy_lab",
    targetSectors:
      "EV & E-Bike, Fleet Operators, Parking, Retail, Transport, Solar",
    marketGap:
      "Buying chargers alone is not enough—integrated planning across location, utilization rate, power capacity, safety, billing, and customer service is critical.",
    careerOpportunities:
      "Charging Station Operations Coordinator, EV Business Development Officer, Entrepreneur",
    acquiredSkills:
      "Site screening, charging capacity, utilization, tariff modeling, OCPP concepts",
    learningOutcome:
      "Develop demand estimates, three utilization scenarios, operating SOPs, and an investment evaluation for a sample station.",
    capstone: "EV Charging Station Feasibility & Operating Model",
    weeks: [
      "EV classes, charging technologies, standards, and electrical hazards",
      "Location, fleet demand, grid capacity, and approval screening",
      "Charger selection concepts, connection, and capacity planning",
      "Charging management, booking, payments, and OCPP concepts",
      "Tariff pricing, utilization rate, maintenance, and unit economics",
      "Solar/storage integration and peak-demand management",
      "Safe SOPs, emergency response, and customer-service planning",
      "Financial model, station pitch, and risk review",
    ],
  },
  {
    num: "07",
    school: "school01",
    title: "Battery Energy Storage Systems & Business Management",
    slug: "battery-energy-storage-systems-business-management",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/4822957f-21e5-43b9-bf71-f5464d7df83b.jpeg",
    trackLabel: "Advanced training with relevant prerequisites",
    level: "Intermediate",
    toolNotice: "energy_lab",
    targetSectors: "Solar EPC, Power Utilities, EV, Telecom, Data Centers, Industry",
    marketGap:
      "Projects require stronger capability to evaluate storage technology selection, battery degradation, lifecycle cost, and thermal/operational safety together.",
    careerOpportunities:
      "BESS Project Assistant, Storage Sales Engineer Trainee, Energy Analyst",
    acquiredSkills:
      "BESS sizing concepts, SOC/SOH, LCOS, safety assessment",
    learningOutcome:
      "Compare storage capacities in simulation against a load profile and produce a lifecycle-cost summary and risk register.",
    capstone: "BESS Sizing & Lifecycle Business Case",
    weeks: [
      "Battery-chemistry concepts, kW vs. kWh, and applications",
      "Load profiles, autonomy targets, and storage-sizing concepts",
      "BMS, PCS, EMS, SOC/SOH, and data interpretation",
      "Degradation, cycle life, and performance analysis",
      "Grid/solar integration simulation and dispatch concepts",
      "LCOS, CAPEX/OPEX, return analysis, and sensitivity",
      "Thermal risks, safe-handling policies, and end-of-life management",
      "BESS commercial case study and safety review",
    ],
  },
  {
    num: "08",
    school: "school01",
    title: "Solar Irrigation & Rural Renewable Energy Enterprise Management",
    slug: "solar-irrigation-rural-renewable-energy-enterprise-management",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/54a60c27-8caa-40df-9943-d507d9f1593a.jpeg",
    trackLabel: "Professional practice-oriented training",
    level: "All Levels",
    toolNotice: "business_edu",
    targetSectors:
      "Agriculture, Solar Irrigation, Pump Services, Rural Entrepreneurs, NGOs, AgroTech",
    marketGap:
      "Analyzing off-season utilization, farmer affordability, and service-based operating models is essential for sustainable rural energy enterprises.",
    careerOpportunities:
      "Solar Irrigation Project Assistant, Rural Energy Entrepreneur, Agricultural Project Officer",
    acquiredSkills:
      "Irrigation demand analysis, pump-selection concepts, seasonal cash flow, service pricing",
    learningOutcome:
      "Design a sample irrigation-service plan, seasonal cash-flow projection, and maintenance model for a farmers' cooperative.",
    capstone: "Solar Irrigation Service Enterprise Plan",
    weeks: [
      "Rural energy and commercial irrigation context",
      "Crop types, water demand, and seasonal utilization evaluation",
      "Conceptual selection of pumps, PV arrays, and water storage",
      "Service models, farmer cooperatives, and tariff pricing",
      "Seasonal revenue, CAPEX/OPEX, and break-even calculations",
      "Site approvals, water management, and environmental risks",
      "O&M, customer service, and off-season revenue opportunities",
      "Rural project plan and enterprise pitch",
    ],
  },

  // =========================================================================
  // SCHOOL 02 — AI, Smart Power Systems & Energy Digitalization (09–14)
  // =========================================================================
  {
    num: "09",
    school: "school02",
    title: "AI-Enabled Power System Management & Energy Analytics",
    slug: "ai-enabled-power-system-management-energy-analytics",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/3e3c3427-49c3-4a20-8c33-b6c86c660b35.jpeg",
    trackLabel: "Advanced training with relevant prerequisites",
    level: "Advanced",
    toolNotice: "energy_lab",
    targetSectors: "Power Utilities, Factories, Solar, EnergyTech, Data Services",
    marketGap:
      "Even where bill and meter data exist, organizations need skills to forecast demand, detect anomalies, and validate AI outputs before acting on them.",
    careerOpportunities:
      "Energy Data Analyst Trainee, AI/BI Assistant, Utility Data Officer",
    acquiredSkills:
      "Python/Excel, time-series analysis, forecast error, anomaly detection, dashboards",
    learningOutcome:
      "Build an electricity-demand forecast dashboard from sample data with baseline comparisons and human verification notes.",
    capstone: "Energy Demand Forecast & Analytics Dashboard",
    weeks: [
      "Power-system data, KPIs, and boundaries of AI usage",
      "Data collection, cleaning, time series, and missing values",
      "Demand patterns and relationships with weather and generation",
      "Baseline forecasting and model train/test splitting",
      "Forecast error, uncertainty, and preventing data leakage",
      "Anomaly detection and human-in-the-loop verification",
      "Dashboards, cybersecurity basics, and decision rules",
      "Forecast project delivery, output validation, and presentation",
    ],
  },
  {
    num: "10",
    school: "school02",
    title: "Smart Grid, Microgrid & Distributed Energy Management",
    slug: "smart-grid-microgrid-distributed-energy-management",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/1aced054-f25e-4d6f-b410-c3df52a500ba.jpeg",
    trackLabel: "Advanced training with relevant prerequisites",
    level: "Advanced",
    toolNotice: "energy_lab",
    targetSectors:
      "Power Distribution, Industrial Parks, Solar, Commercial Buildings, Research",
    marketGap:
      "Understanding how variable solar generation, storage, and flexible demand coordinate across distribution networks is a critical future-facing competency.",
    careerOpportunities:
      "Power Systems Assistant, Microgrid Project Trainee, DER Analyst",
    acquiredSkills:
      "Load profiling, DER, dispatch simulation, grid-integration concepts",
    learningOutcome:
      "Run a time-based load and generation simulation for a sample microgrid with control logic and a risk plan.",
    capstone: "Microgrid Simulation & Dispatch Report",
    weeks: [
      "Grid architecture and fundamentals of generation and distribution",
      "DER, solar, storage, and microgrid configurations",
      "Load profiles, capacity planning, and energy balance",
      "Grid interconnection and protection/islanding concepts (simulation)",
      "Energy Management Systems (EMS) and dispatch strategies",
      "Demand response, power quality, and reliability",
      "Cyber risks, economics, and regulatory checks",
      "Virtual microgrid case study and viva",
    ],
  },
  {
    num: "11",
    school: "school02",
    title: "IoT-Based Energy Monitoring & Smart Metering Systems",
    slug: "iot-based-energy-monitoring-smart-metering-systems",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/695b22c2-b8ba-43bd-aea0-4cf0ff6b0ed1.jpeg",
    trackLabel: "Advanced training with relevant prerequisites",
    level: "Intermediate",
    toolNotice: "energy_lab",
    targetSectors:
      "Factories, Residential Buildings, Commercial Buildings, Utilities, IoT Firms",
    marketGap:
      "Industry needs practical skills to move from manual meter reading to reliable time-stamped data, real-time alerts, and actionable KPI dashboards.",
    careerOpportunities:
      "IoT Technician Trainee, Smart Metering Assistant, Energy Dashboard Developer",
    acquiredSkills:
      "Sensor data, MQTT concepts, APIs, time-series dashboards, alert rules",
    learningOutcome:
      "Create monitoring and abnormal-usage alerts for three meters using a low-voltage demo or simulated dataset.",
    capstone: "IoT Energy Dashboard Prototype",
    weeks: [
      "IoT architecture and smart-metering measurement concepts",
      "Sensors, CT concepts, sampling, and safe low-voltage demos",
      "MQTT/APIs, gateways, and secure communications",
      "Databases, time series, units, and handling missing data",
      "Dashboards, KPIs, and threshold-based alerts",
      "Meter-data validation, bill reconciliation, and usage patterns",
      "Access control, network security, and device management",
      "Prototype testing, documentation, and demonstration",
    ],
  },
  {
    num: "12",
    school: "school02",
    title: "ERP for Energy, Power & Utility Management",
    slug: "erp-for-energy-power-utility-management",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/8f15b7c6-40be-44b0-9dbf-fa59d486b3a6.jpeg",
    trackLabel: "Professional practice-oriented training",
    level: "All Levels",
    toolNotice: "energy_lab",
    targetSectors:
      "Power Plants, Solar EPC, Utilities, Industry, Facility Management",
    marketGap:
      "Bringing assets, meters, billing, stock, and maintenance from fragmented files into one controlled ERP workflow is a growing operational capability gap.",
    careerOpportunities:
      "ERP Functional Consultant Trainee, Utility ERP Assistant, CMMS Coordinator",
    acquiredSkills:
      "Odoo ERP concepts, asset master, work orders, billing, UAT, dashboards",
    learningOutcome:
      "Demonstrate an end-to-end sandbox workflow covering assets, meters, work orders, and billing for an energy organization.",
    capstone: "Energy ERP Sandbox Implementation",
    weeks: [
      "Utility business processes, master data, and ERP architecture",
      "Asset register, meters, and customer/location mapping",
      "Procurement, stock, spare parts, and supplier records",
      "Maintenance requests, work orders, and preventive schedules",
      "Meter reading, tariff-configuration concepts, and billing workflows",
      "Accounting integration, reconciliation, and cost centers",
      "Role-based access, audit trails, KPIs, and UAT",
      "ERP demo, SOPs, migration, and rollout planning",
    ],
  },
  {
    num: "13",
    school: "school02",
    title: "AI-Powered Predictive Maintenance for Power & Energy Assets",
    slug: "ai-powered-predictive-maintenance-power-energy-assets",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/6bed2ef0-6620-439e-953f-5e08b0b3128a.jpeg",
    trackLabel: "Advanced training with relevant prerequisites",
    level: "Advanced",
    toolNotice: "energy_lab",
    targetSectors: "Power O&M, Industrial Utilities, Solar, HVAC, Manufacturing",
    marketGap:
      "Alongside scheduled maintenance, plant teams have strong potential to adopt condition-based data and reliable signals to anticipate failure risks.",
    careerOpportunities:
      "Maintenance Data Analyst Trainee, Reliability Assistant, CMMS/AI Support",
    acquiredSkills:
      "Condition monitoring, failure labels, anomaly scoring, precision/recall, CMMS",
    learningOutcome:
      "Build alert rules, evaluate false alarms, and design a safe inspection plan on sample motor data.",
    capstone: "Predictive Maintenance Monitoring Prototype",
    weeks: [
      "Asset classes, failure modes, and condition monitoring",
      "Sensor signals, vibration/temperature metrics, and data preparation",
      "Baselines, thresholds, and feature-extraction concepts",
      "Overview of anomaly-detection and classification models",
      "Validation, precision/recall, false alarms, and model drift",
      "Risk-based alert prioritization and CMMS coordination",
      "Business value, downtime impact, and human approval",
      "Demo, alert report, and maintenance plan",
    ],
  },
  {
    num: "14",
    school: "school02",
    title: "Energy Project Finance, Carbon Markets & Green Investment",
    slug: "energy-project-finance-carbon-markets-green-investment",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/432de4b8-5fdb-412e-8eb4-4d00296f37c0.jpeg",
    trackLabel: "Advanced training with relevant prerequisites",
    level: "Advanced",
    toolNotice: "business_edu",
    targetSectors: "Banks, NBFIs, Solar EPC, ESCO, Industry, ESG Teams",
    marketGap:
      "Energy projects require rigorous combined evaluation of generation risk, cash flow, and carbon-claim evidence—carbon revenue must never be assumed as guaranteed.",
    careerOpportunities:
      "Green Finance Analyst Assistant, Renewable Project Analyst, ESG Project Assistant",
    acquiredSkills:
      "NPV, IRR, DSCR, sensitivity analysis, GHG accounting, MRV concepts",
    learningOutcome:
      "Prepare three financial scenarios, debt-service capacity checks, emissions estimates, and a carbon-risk note for an energy project.",
    capstone: "Green Energy Investment Appraisal Model",
    weeks: [
      "Energy-project structure, stakeholders, and revenue sources",
      "CAPEX/OPEX, electricity generation, and cash-flow modeling",
      "Discounting, NPV, IRR, and payback evaluation",
      "Debt–equity structure, DSCR, and sensitivity analysis",
      "GHG inventory, emission factors, and baseline concepts",
      "Carbon credits, additionality, MRV, and verification limits",
      "Green finance, due diligence, and disclosure risk",
      "Mock investment committee simulation and project pitch",
    ],
  },

  // =========================================================================
  // SCHOOL 03 — SaaS, Micro-SaaS & Digital SME Transformation (15–22)
  // =========================================================================
  {
    num: "15",
    school: "school03",
    title: "Micro-SaaS Entrepreneurship & Product Development",
    slug: "micro-saas-entrepreneurship-product-development",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/35c988ca-7c78-4ad3-8e0c-8404105c8cff.jpeg",
    trackLabel: "Professional practice-oriented training",
    level: "All Levels",
    toolNotice: "saas_sandbox",
    targetSectors:
      "Software, Freelancing, SMEs, Digital Entrepreneurs, Startups",
    marketGap:
      "Building small, focused recurring-revenue products requires customer validation, MVP scoping, and retention skills—writing code alone is not enough.",
    careerOpportunities:
      "Micro-SaaS Founder, Product Assistant, Junior SaaS Developer",
    acquiredSkills:
      "Customer interviews, MVP scoping, pricing, MRR, onboarding",
    learningOutcome:
      "Deliver a working small MVP for a chosen customer segment, notes from five interviews, and a pricing hypothesis.",
    capstone: "Validated Micro-SaaS MVP & Launch Plan",
    weeks: [
      "Micro-SaaS business models, niche problems, and founder constraints",
      "Customer interviews, competitor research, and willingness-to-pay",
      "Value proposition, landing page, and pre-sell validation",
      "MVP user stories, feature prioritization, and data model",
      "Low-code or code prototype and usability testing",
      "Subscriptions, unit economics, MRR, and break-even",
      "Launch channels, onboarding, analytics, and privacy",
      "MVP demo, feedback synthesis, and 90-day growth plan",
    ],
  },
  {
    num: "16",
    school: "school03",
    title: "SaaS Business Management & Global Market Expansion",
    slug: "saas-business-management-global-market-expansion",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/0dc33938-5f1f-491b-9e5e-c2eb963ea18d.jpeg",
    trackLabel: "Professional practice-oriented training",
    level: "All Levels",
    toolNotice: "saas_sandbox",
    targetSectors:
      "SaaS Companies, IT/ITES, BPO, Digital Exports, Startups",
    marketGap:
      "Transitioning from project-based software work to recurring-revenue products requires mastery of revenue metrics, churn, customer success, and international market testing.",
    careerOpportunities:
      "SaaS Operations Executive, Product Operations Assistant, Business Development Executive",
    acquiredSkills:
      "MRR/ARR, CAC, LTV, churn, ICP, expansion strategy",
    learningOutcome:
      "Build cohort-based KPIs, an international market scorecard, and a growth plan for a SaaS product.",
    capstone: "Global SaaS Growth & Revenue Plan",
    weeks: [
      "SaaS business model, ICP, and customer journey",
      "Subscription tiers, value-based pricing, and packaging",
      "Calculating MRR/ARR, churn, CAC, and LTV",
      "Sales funnel, onboarding, support, and retention",
      "Market sizing, international segments, and competitor analysis",
      "Localization, payment/compliance considerations, and data privacy",
      "Partner/channel strategy, growth experiments, and KPIs",
      "Global expansion plan and investor-style review",
    ],
  },
  {
    num: "17",
    school: "school03",
    title: "AI-Powered Micro-SaaS Development for Entrepreneurs",
    slug: "ai-powered-micro-saas-development-entrepreneurs",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/4de366cb-cc3d-4e2d-9c06-6bfaff886572.jpeg",
    trackLabel: "Advanced training with relevant prerequisites",
    level: "Intermediate",
    toolNotice: "saas_sandbox",
    targetSectors:
      "AI Startups, Software, SMEs, Education, Professional Services",
    marketGap:
      "Turning an AI demo into a reliable subscription product requires disciplined control over API costs, accuracy, data privacy, and user experience.",
    careerOpportunities:
      "AI Product Developer Trainee, Micro-SaaS Founder, Automation Developer",
    acquiredSkills:
      "API integration, prompt design, structured output, usage limits, evaluation",
    learningOutcome:
      "Build an AI-assisted MVP, validate outputs across ten test cases, and calculate per-use operating cost.",
    capstone: "AI Micro-SaaS MVP & Evaluation Report",
    weeks: [
      "AI use cases, customer problems, and feasibility assessment",
      "MVP flow, model/API selection, and data-consent requirements",
      "Prompts, structured responses, and error handling",
      "API integration, logging, authentication, and usage limits",
      "Knowledge-retrieval concepts, human review, and hallucination testing",
      "AI cost per task, pricing, and abuse prevention",
      "Usability, privacy, evaluation, and deployment planning",
      "AI MVP demo, test log, and commercial pitch",
    ],
  },
  {
    num: "18",
    school: "school03",
    title: "Vertical SaaS Product Development & Industry Solutions",
    slug: "vertical-saas-product-development-industry-solutions",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/35756ddc-4979-4cd0-b81f-00b59cff925a.jpeg",
    trackLabel: "Advanced training with relevant prerequisites",
    level: "Intermediate",
    toolNotice: "saas_sandbox",
    targetSectors:
      "EdTech, HealthTech Administration, AgroTech, RetailTech, Logistics, Manufacturing",
    marketGap:
      "Understanding complex industry-specific workflows to build configurable software and smooth onboarding requires specialized skills beyond generic software training.",
    careerOpportunities:
      "Vertical SaaS Product Analyst, Business Analyst, Founder",
    acquiredSkills:
      "Process mapping, domain modeling, multi-tenancy concepts, UX, implementation",
    learningOutcome:
      "Produce an industry workflow map, five user stories, a prototype, and an implementation roadmap.",
    capstone: "Industry-Specific SaaS Prototype",
    weeks: [
      "Industry selection, workflow discovery, and user-persona research",
      "Business requirements, pain points, and process mapping",
      "Data model, user roles, and tenant-isolation concepts",
      "Prototyping, UX, and industry-specific feature prioritization",
      "Integrations, data migration, and configurable workflows",
      "Pricing, onboarding, support, and vertical GTM strategy",
      "Security, privacy, domain-compliance screening, and UAT",
      "Prototype demo and industry launch plan",
    ],
  },
  {
    num: "19",
    school: "school03",
    title: "SaaS-Based SME Management & Business Automation",
    slug: "saas-based-sme-management-business-automation",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/6890d535-2445-47de-a7f9-126c90bed8bd.jpeg",
    trackLabel: "Professional practice-oriented training",
    level: "All Levels",
    toolNotice: "saas_sandbox",
    targetSectors:
      "SMEs, Retail, Wholesale, Trading, Services, Online Businesses",
    marketGap:
      "Keeping sales, stock, and accounts in separate notebooks delays decisions; practical training in process literacy, data hygiene, and affordable software delivers immediate value.",
    careerOpportunities:
      "SME Operations Executive, Digital Business Coordinator, Entrepreneur",
    acquiredSkills:
      "CRM, inventory, cash flow, invoicing, digital-payment reconciliation",
    learningOutcome:
      "Operate a complete small-business workflow in a sandbox—from order through payment, stock update, and profit report.",
    capstone: "SME Digital Operations Setup",
    weeks: [
      "SME process mapping, business KPIs, and digital readiness",
      "CRM, customer records, and sales pipelines",
      "Products, purchasing, inventory, and stock control",
      "Invoices, expenses, and cash-flow records",
      "HR/attendance basics, task management, and workflows",
      "Digital payments, reconciliation, and access control",
      "Dashboards, data backup, and SOPs",
      "Realistic SME setup, operating report, and training demo",
    ],
  },
  {
    num: "20",
    school: "school03",
    title: "ERP Implementation & Digital Transformation for SMEs",
    slug: "erp-implementation-digital-transformation-smes",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/a8ba936b-b3d0-4c24-968e-184c38f64be0.jpeg",
    trackLabel: "Professional practice-oriented training",
    level: "All Levels",
    toolNotice: "saas_sandbox",
    targetSectors:
      "Retail, Manufacturing, Trading, Services, ERP Vendors, Corporates",
    marketGap:
      "Beyond buying software, employers need professionals who can lead requirements gathering, change management, data migration, and UAT effectively.",
    careerOpportunities:
      "ERP Functional Consultant Trainee, Business Analyst, Implementation Coordinator",
    acquiredSkills:
      "Fit-gap analysis, Odoo sandbox, master data, UAT, change management",
    learningOutcome:
      "Prepare a fit-gap report, ERP configuration, UAT pack, and go-live readiness checklist for a sample SME.",
    capstone: "SME ERP Implementation Blueprint",
    weeks: [
      "ERP framework, business needs, and process discovery",
      "As-is / to-be mapping and fit-gap analysis",
      "Odoo sandbox: CRM, Sales, Purchase, and Inventory",
      "Accounts, HR, and manufacturing-flow concepts",
      "Master-data cleanup, roles, and migration planning",
      "Integrations, configuration vs. customization, and test cases",
      "UAT, user training, change management, and go-live controls",
      "ERP demo, handover SOPs, and rollout roadmap",
    ],
  },
  {
    num: "21",
    school: "school03",
    title: "AI Agents, No-Code Automation & Digital Business Management",
    slug: "ai-agents-no-code-automation-digital-business-management",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/b0c472e1-e753-44cf-a95d-852c7efb002f.jpeg",
    trackLabel: "Professional practice-oriented training",
    level: "All Levels",
    toolNotice: "saas_sandbox",
    targetSectors:
      "Corporates, SMEs, HR, Accounts, BPO, Education, Digital Services",
    marketGap:
      "Even when repetitive tasks are automated, teams need reliable workflows incorporating human approvals, exception handling, data security, and measurable ROI.",
    careerOpportunities:
      "Automation Specialist Trainee, AI Workflow Designer, Digital Operations Executive",
    acquiredSkills:
      "Workflow mapping, triggers/actions, APIs, AI agents, human approval, exception handling",
    learningOutcome:
      "Demo an HR/Accounts/Operations workflow with five test cases, human approval steps, error logs, and completion receipts.",
    capstone: "AI Agent & No-Code Workflow Prototype",
    weeks: [
      "Selecting automation opportunities and baselining time and cost",
      "Process maps, triggers, data sources, and business rules",
      "No-code workflows, APIs, webhooks, and scheduling concepts",
      "AI agents, structured outputs, and tool permissions",
      "Human approvals, exception routing, and retry logic",
      "Privacy, access control, audit logs, and safe testing",
      "SOPs, KPIs, adoption training, and automation ROI",
      "Workflow demo, test evidence, and handover",
    ],
  },
  {
    num: "22",
    school: "school03",
    title: "SaaS Growth Marketing, Customer Success & Revenue Operations",
    slug: "saas-growth-marketing-customer-success-revenue-operations",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/883bcd47-df33-4cac-8c44-17efaa991307.jpeg",
    trackLabel: "Professional practice-oriented training",
    level: "All Levels",
    toolNotice: "saas_sandbox",
    targetSectors:
      "SaaS, IT/ITES, B2B Software, Digital Services, Startups",
    marketGap:
      "Beyond lead generation and sales, SaaS teams need people skilled in activation, retention, renewals, and managing a measurable revenue funnel.",
    careerOpportunities:
      "Growth Marketing Executive, Customer Success Associate, RevOps Analyst Trainee",
    acquiredSkills:
      "ICP, funnel design, CRM, CAC, cohorts, health scores, churn analysis",
    learningOutcome:
      "Create a funnel dashboard, onboarding sequence, and churn-reduction experiment for a sample SaaS product.",
    capstone: "SaaS Growth & Customer Success Playbook",
    weeks: [
      "SaaS customer journey, ICP, and positioning",
      "Acquisition channels, content, and lead-capture planning",
      "CRM pipeline, lead qualification, and attribution",
      "Product activation, onboarding, and time-to-value",
      "Customer health scores, support, and feedback loops",
      "Churn, cohort retention, renewals, and expansion metrics",
      "Experiment design, CAC/LTV, and revenue dashboards",
      "Growth playbook, mock QBR, and 90-day plan",
    ],
  },

  // =========================================================================
  // SCHOOL 04 — Investment, Innovation & Enterprise Management (23–30)
  // =========================================================================
  {
    num: "23",
    school: "school04",
    title: "Professional Investment Management & Portfolio Strategy",
    slug: "professional-investment-management-portfolio-strategy",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/fe7436a4-779e-4e33-bbcb-b9c028f54e97.jpeg",
    trackLabel: "Advanced training with relevant prerequisites",
    level: "Advanced",
    toolNotice: "business_edu",
    targetSectors:
      "Banks, Asset Management, Brokerage, Corporate Treasury, Financial Research",
    marketGap:
      "Evaluating investments requires balancing return alongside risk, time horizon, diversification, and conflicts of interest rather than chasing returns alone.",
    careerOpportunities:
      "Investment Research Assistant, Portfolio Analyst Trainee, Treasury Support",
    acquiredSkills:
      "Financial statement analysis, risk/return, diversification, valuation, IPS",
    learningOutcome:
      "Prepare a simulated investment portfolio, benchmark comparison, and risk-limits policy (educational only, not personal investment advice).",
    capstone: "Mock Investment Portfolio & Research Memo",
    weeks: [
      "Investment types, time horizons, risk, and ethics",
      "Reading financial statements, ratios, and cash-flow analysis",
      "Concepts of equities, bonds, funds, and other asset classes",
      "Expected return, volatility, correlation, and diversification",
      "Valuation concepts, scenario analysis, and sensitivity",
      "Investment Policy Statement (IPS), benchmarks, and portfolio monitoring",
      "Regulatory awareness, suitability, conflicts of interest, and disclosure",
      "Paper-portfolio review and research memo (not personal investment advice)",
    ],
  },
  {
    num: "24",
    school: "school04",
    title: "SME Financial Management, Business Valuation & Investment Readiness",
    slug: "sme-financial-management-business-valuation-investment-readiness",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/9033b8ee-f57b-4cea-80b0-5175f53378e6.jpeg",
    trackLabel: "Professional practice-oriented training",
    level: "All Levels",
    toolNotice: "business_edu",
    targetSectors:
      "SMEs, Startups, Trading, Manufacturing, Banks, Financial Services",
    marketGap:
      "Many small businesses struggle with distinguishing profit from cash flow, keeping reliable records, and answering investor due-diligence questions.",
    careerOpportunities:
      "SME Finance Executive, Business Analyst, Entrepreneur, Funding Coordinator",
    acquiredSkills:
      "P&L, cash flow, working capital, DCF concepts, financial modeling",
    learningOutcome:
      "Build three-statement foundations, a 12-month cash forecast, scenario valuation, and a funding data-room checklist.",
    capstone: "SME Financial Model & Investor Readiness Pack",
    weeks: [
      "Accounting fundamentals: P&L, Balance Sheet, and Cash Flow",
      "Cost structure, contribution margin, and break-even",
      "Working capital, receivables, inventory, and cash cycle",
      "12-month forecasting, budgeting, and scenario analysis",
      "Business valuation: multiples and DCF concepts",
      "Debt, equity, dilution, and financing readiness",
      "Data rooms, financial controls, and investment risks",
      "Financial model, funding pitch, and Q&A",
    ],
  },
  {
    num: "25",
    school: "school04",
    title: "Corporate Innovation Management & New Business Development",
    slug: "corporate-innovation-management-new-business-development",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/7dde73fb-49b8-4d3a-802c-6f165b2aca6a.jpeg",
    trackLabel: "Professional practice-oriented training",
    level: "All Levels",
    toolNotice: "business_edu",
    targetSectors:
      "Corporate Groups, R&D, Industry, Technology, Services, Startups",
    marketGap:
      "Beyond collecting ideas, companies need disciplined processes for evidence-based selection, piloting, and turning promising initiatives into real businesses.",
    careerOpportunities:
      "Innovation Executive, Business Development Analyst, Product Coordinator",
    acquiredSkills:
      "Opportunity discovery, innovation funnel, experimentation, stage-gate, business cases",
    learningOutcome:
      "Develop an innovation portfolio, pilot design, and scale/stop decision criteria for a corporate challenge.",
    capstone: "Corporate Innovation Pilot & Business Case",
    weeks: [
      "Innovation types, strategic alignment, and opportunity scanning",
      "Customer problems, design thinking, and stakeholder mapping",
      "Idea generation, screening, and prioritization scorecards",
      "Prototyping, experiment hypotheses, and evidence collection",
      "Business model, market sizing, and preliminary economics",
      "Stage-gate process, IP awareness, and governance",
      "Pilot budgets, change management, and commercialization",
      "Innovation pitch, KPIs, and scale/stop recommendation",
    ],
  },
  {
    num: "26",
    school: "school04",
    title: "Family Business Management, Governance & Succession Planning",
    slug: "family-business-management-governance-succession-planning",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/9f1fe0fc-5d8f-4bfe-a4e2-98dba1615fcf.jpeg",
    trackLabel: "Professional practice-oriented training",
    level: "All Levels",
    toolNotice: "business_edu",
    targetSectors:
      "Family SMEs, Trading, Manufacturing, Retail, Family Business Groups",
    marketGap:
      "Unclear boundaries between family, ownership, and management raise decision, accountability, and succession risks—calling for structured governance planning.",
    careerOpportunities:
      "Family Business Coordinator, Next-Generation Manager, Entrepreneur, Governance Assistant",
    acquiredSkills:
      "Family charter, ownership mapping, succession criteria, board reporting",
    learningOutcome:
      "Draft a governance map, succession roadmap, and family-council meeting framework for a sample family business.",
    capstone: "Family Business Governance & Succession Blueprint",
    weeks: [
      "The Three-Circle Model: family, ownership, and management",
      "Business goals, family values, and role definition",
      "Family council, board oversight, and decision rights",
      "Professional hiring, KPIs, and managing related-party conflicts",
      "Succession readiness, qualification criteria, and leadership development",
      "Family charter, communication, and conflict resolution",
      "Financial transparency, risk, and legal-advisory considerations",
      "Governance blueprint and succession-plan presentation",
    ],
  },
  {
    num: "27",
    school: "school04",
    title: "Family Business Digital Transformation & Next-Generation Leadership",
    slug: "family-business-digital-transformation-next-generation-leadership",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/ff7a8420-9938-4f10-b3b2-318511dd1dfe.jpeg",
    trackLabel: "Professional practice-oriented training",
    level: "All Levels",
    toolNotice: "business_edu",
    targetSectors:
      "Family Businesses, SMEs, Manufacturing, Retail, Corporate Groups",
    marketGap:
      "Preserving first-generation experience while enabling next-generation leaders to adopt data-driven management, ERPs, and sustainable change requires practical alignment.",
    careerOpportunities:
      "Next-Generation Business Leader, Transformation Coordinator, Operations Manager Trainee",
    acquiredSkills:
      "Digital maturity, process redesign, KPIs, ERP roadmaps, delegation",
    learningOutcome:
      "Complete a digital-readiness assessment, three automation priorities, and a 90-day change roadmap.",
    capstone: "Family Enterprise Digital Transformation Roadmap",
    weeks: [
      "Digital maturity in family businesses and leadership responsibilities",
      "Process mapping for sales, accounts, stock, and HR",
      "KPI baselines, ownership, and management dashboards",
      "ERP/SaaS selection, cost-benefit, and fit-gap review",
      "Automation pilots and data-quality control",
      "Cross-generational communication, delegation, and staff training",
      "Change resistance, access control, and risk registers",
      "90-day roadmap, budget, and leadership presentation",
    ],
  },
  {
    num: "28",
    school: "school04",
    title: "Venture Capital, Startup Investment & Business Accelerator Management",
    slug: "venture-capital-startup-investment-business-accelerator-management",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/a6528df5-ac40-45bc-bcad-678c590a9b7c.jpeg",
    trackLabel: "Advanced training with relevant prerequisites",
    level: "Advanced",
    toolNotice: "business_edu",
    targetSectors:
      "VC Firms, Angel Networks, Accelerators, Incubators, Startups, Universities",
    marketGap:
      "Ecosystem teams need capability to critically evaluate startup claims, market proof, teams, runway, and deal terms while running structured accelerator cohorts.",
    careerOpportunities:
      "Investment Analyst Trainee, Accelerator Program Associate, Startup Mentor Assistant",
    acquiredSkills:
      "Due diligence, cap tables, unit economics, investment memos, cohort management",
    learningOutcome:
      "Produce a fictional startup investment memo, cap-table scenario, and accelerator milestone scorecard.",
    capstone: "Startup Investment Memo & Accelerator Design",
    weeks: [
      "Startup lifecycle, funding stages, and VC/angel structures",
      "Evaluating founders/teams, problems, and market evidence",
      "Product traction, unit economics, runway, and financial review",
      "Valuation, cap tables, dilution, and term-sheet concepts",
      "Due-diligence checklists, IP/legal questions, and risk memos",
      "Accelerator selection, mentoring, and milestone planning",
      "Demo day, KPIs, follow-up, and governance",
      "Mock investment committee and accelerator proposal",
    ],
  },
  {
    num: "29",
    school: "school04",
    title: "Emerging Market Intelligence & International Business Strategy",
    slug: "emerging-market-intelligence-international-business-strategy",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/407dc28e-7329-4442-907c-42ec50cfa1d4.jpeg",
    trackLabel: "Professional practice-oriented training",
    level: "All Levels",
    toolNotice: "business_edu",
    targetSectors:
      "Exports, Imports, Buying Houses, Industry, IT/ITES, Research, Consulting",
    marketGap:
      "International market decisions require synthesizing not only market size, but also competition, entry barriers, buyers, pricing, and trade risks together.",
    careerOpportunities:
      "Market Research Analyst, Export Business Development, Strategy Assistant",
    acquiredSkills:
      "TAM/SAM/SOM, PESTLE, trade research, competitor mapping, market entry",
    learningOutcome:
      "Prepare a comparative scorecard, customer segments, and market-entry plan for two target export markets.",
    capstone: "International Market Entry Research Report",
    weeks: [
      "Emerging-market concepts and reliable information sources",
      "Market segmentation, TAM/SAM/SOM, and assumptions",
      "PESTLE, competitor, and buyer intelligence",
      "Trade flows, tariffs/NTBs, and regulatory screening",
      "Country scorecards, pricing, and distribution channels",
      "Market-entry modes, partner due diligence, and localization",
      "FX, logistics, payment risk, and scenario analysis",
      "Market-entry report, evidence log, and pitch",
    ],
  },
  {
    num: "30",
    school: "school04",
    title: "Emerging Technology Commercialization & Future Business Models",
    slug: "emerging-technology-commercialization-future-business-models",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/8858cfe5-9cfc-4d76-af7b-ed6bc59efed5.jpeg",
    trackLabel: "Advanced training with relevant prerequisites",
    level: "Intermediate",
    toolNotice: "business_edu",
    targetSectors:
      "AI, IoT, EV, CleanTech, DeepTech, Universities, Industry, Startups",
    marketGap:
      "Translating R&D innovations into viable businesses requires structured skills across customer problems, market validation, IP screening, MVPs, and sustainable revenue models.",
    careerOpportunities:
      "Technology Commercialization Associate, Innovation Analyst, Product Venture Founder",
    acquiredSkills:
      "TRL concepts, technology scouting, IP screening, pilot design, business models",
    learningOutcome:
      "Deliver a readiness assessment, customer validation, pilot economics, and commercialization plan for an emerging technology.",
    capstone: "Technology-to-Market Commercialization Dossier",
    weeks: [
      "Comparing AI, IoT, EV, CleanTech, and DeepTech technologies",
      "Technology Readiness Levels (TRL), problem-solution fit, and scouting",
      "Customer discovery, market intelligence, and competitor mapping",
      "IP awareness, licensing, partnerships, and spin-off concepts",
      "MVP, pilot design, and safety/compliance screening",
      "Platform, subscription, licensing, and service business models",
      "Unit economics, investment needs, and adoption roadmap",
      "Commercialization dossier, pitch, and milestone review",
    ],
  },
];

function truncateTo(text: string, maxLen: number): string {
  if (text.length <= maxLen) return text;
  const trimmed = text.slice(0, maxLen - 1);
  const lastSpace = trimmed.lastIndexOf(" ");
  return (lastSpace > 40 ? trimmed.slice(0, lastSpace) : trimmed).trimEnd() + "…";
}

function splitList(raw: string): string[] {
  return raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function buildShortDescription(spec: EmergingCourseSpec): string {
  const school = SCHOOLS[spec.school];
  const full = `8-week (96-hour) ${school.shortTag} course: ${spec.acquiredSkills}. Capstone: ${spec.capstone}.`;
  return truncateTo(full, 275);
}

function buildDescription(spec: EmergingCourseSpec): string {
  const school = SCHOOLS[spec.school];
  return (
    `DAFFODIL INTERNATIONAL UNIVERSITY / SKILL.JOBS — PROPOSED CURRICULUM\n` +
    `Course ${spec.num} of 30 • ${school.code} — ${school.name}\n` +
    `Track: ${spec.trackLabel}\n` +
    `Duration & Format: 8 Weeks | 96 Hours Total (3 hrs theory + 6 hrs lab/case study + 3 hrs project & review per week)\n\n` +
    `Target Industry Sectors:\n${spec.targetSectors}\n\n` +
    `Bangladesh Market & Skill Gap:\n${spec.marketGap}\n\n` +
    `Career Opportunities:\n${spec.careerOpportunities}\n\n` +
    `Acquired Skills:\n${spec.acquiredSkills}\n\n` +
    `Primary Learning Outcome:\n${spec.learningOutcome}\n\n` +
    `Final Capstone Project:\n${spec.capstone}\n\n` +
    `${TOOL_NOTICES[spec.toolNotice]}\n\n` +
    `Assessment & Career Support (Proposed):\n` +
    `• Evaluation: Weekly Assignments 20% | Lab / Case Studies 40% | Final Project & Viva 40% (proposed)\n` +
    `• Career Support: Project portfolio, CV support, mock interviews, entrepreneur pitch prep, and eligibility-based job information and employer connections via Skill.jobs (proposed)\n\n` +
    `Limitations & Approval Notice:\n` +
    `Instructors, partners, labs, and course launch remain subject to institutional approval. Market-gap descriptions reflect research-based estimates of potential skill demand—not specific vacancies, salary guarantees, or professional licensing. High-risk activities are conducted solely in approved labs or simulations under instructor supervision.`
  );
}

function buildCareerFramework(spec: EmergingCourseSpec): CourseCareerFrameworkData {
  const school = SCHOOLS[spec.school];
  const roles = splitList(spec.careerOpportunities);
  const sectors = splitList(spec.targetSectors);
  const skills = splitList(spec.acquiredSkills);

  const titleTag = sanitizeHashtag(
    spec.title
      .split(/[:&,]/)[0]
      .replace(/[^a-zA-Z0-9\s]/g, "")
      .split(/\s+/)
      .slice(0, 3)
      .join("")
  );
  const hashtags = Array.from(
    new Set([
      "#SkillJobs",
      "#DIU",
      "#EmergingCourses",
      ...school.hashtags,
      ...(titleTag ? [titleTag] : []),
    ])
  ).slice(0, 12);

  return {
    jobMarket: {
      title: "Where Can This Course Take Your Career?",
      summary: `${spec.title} prepares learners for emerging roles across ${sectors.slice(0, 4).join(", ")}${sectors.length > 4 ? ", and related sectors" : ""}.`,
      content:
        `Designed under ${school.code} (${school.name}) of the proposed DIU / Skill.jobs 30-course portfolio, this 8-week (96-hour) curriculum targets practical readiness across Bangladesh's evolving energy, technology, digital SME, and enterprise sectors.\n\n` +
        `Role opportunities listed reflect target career pathways based on curriculum alignment rather than confirmed vacancies, guaranteed salaries, or professional licenses. Specific hiring requirements vary by employer.`,
      bullets: [
        ...roles.map((r) => `${r} — ${sectors.slice(0, 3).join(", ")}`),
        `Target industry sectors: ${spec.targetSectors}`,
      ],
      keywords: [
        `${spec.title} jobs Bangladesh`,
        `${school.shortTag} career opportunities`,
        ...roles.slice(0, 2),
      ],
      status: "completed",
      sources: [
        ...school.sources,
        {
          label: "DIU / Skill.jobs — 30 Emerging Professional Courses Proposal (PDF, p. 1 & p. 32)",
          date: "2027",
          note: "Planning-stage curriculum; market context cites indicative reports only and recommends employer/learner validation before launch.",
        },
      ],
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    skillsOutcomes: {
      title: "What Skills and Expertise Will You Gain?",
      summary: `96 guided hours culminating in "${spec.capstone}" and practical mastery of ${spec.acquiredSkills}.`,
      content:
        `Each week blends 3 hours of theory, 6 hours of lab or case-study work, and 3 hours of project review (12 hours/week × 8 weeks). Proposed evaluation combines weekly assignments (20%), lab/case studies (40%), and the final project & viva (40%).\n\n` +
        `Primary Learning Outcome: ${spec.learningOutcome}\n\n${TOOL_NOTICES[spec.toolNotice]}`,
      bullets: [
        `Capstone Project: ${spec.capstone}`,
        `Core Outcome: ${spec.learningOutcome}`,
        ...skills.map((s) => `Applied competency: ${s}`),
      ],
      keywords: skills.slice(0, 4),
      status: "completed",
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    daffodilEcosystem: {
      title: "Learn Beyond the Classroom with the Daffodil Ecosystem",
      summary: `Proposed joint initiative by Daffodil International University (DIU) and Skill.jobs within Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms.`,
      content:
        `${school.ecosystemFocus} Proposed under Daffodil International University (DIU) and Skill.jobs—supported by Daffodil Group's broader applied education ecosystem of 28 Institutes and 50+ Practical Platforms—this portfolio emphasizes project portfolios, simulations, case studies, and founder pitches.\n\n` +
        `Instructors, partners, laboratories, and course launches remain subject to formal institutional approval. Specific campus, lab, or platform participation depends on approved batch design and eligibility rather than automatic access to every institute or platform.`,
      bullets: [
        "Proposed organizer: Daffodil International University (DIU) & Skill.jobs (subject to approval)",
        "Supported by Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms",
        "Weekly structure integrates theory (3 hrs), lab/case study (6 hrs), and project review (3 hrs)",
        "High-risk or regulated exercises run solely in approved labs or simulations under supervision",
      ],
      keywords: [
        "Daffodil Group ecosystem",
        "28 Institutes",
        "50+ Practical Platforms",
        "DIU Skill Jobs",
      ],
      status: "completed",
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    placementService: {
      title: "Your Career Journey with Skill Jobs",
      summary:
        "Proposed career support combines a project portfolio, CV preparation, mock interviews, entrepreneur pitch coaching, and eligibility-based job connections via Skill.jobs.",
      content:
        `As outlined on page 1 of the proposed curriculum, learners build a tangible capstone portfolio (${spec.capstone}) and receive CV support, mock interviews, entrepreneur pitch preparation, and eligibility-based job information and employer connections through Skill.jobs.\n\n` +
        `Note: Employment, internship, and funding outcomes depend on individual readiness, assessment performance, prior experience, and employer/investor criteria—no job placement or license is guaranteed.`,
      bullets: [
        `Portfolio asset: "${spec.capstone}" ready for employer or investor review`,
        "CV preparation and mock interview practice aligned to target roles",
        "Entrepreneur pitch guidance for venture, SaaS, and business-case tracks",
        "Proposed eligibility-based job information and employer connections via Skill.jobs",
      ],
      keywords: [
        "Skill Jobs placement support",
        "mock interview and CV guidance",
        `${school.shortTag} portfolio career support`,
      ],
      status: "completed",
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    globalMarketSkillGap: {
      title: "Bridging Bangladesh's Skills Gap with Global Opportunities",
      summary: spec.marketGap,
      content:
        `The proposed 30-course portfolio pairs Bangladesh-specific market context (page 32 citations from SREDA, World Bank, BSS, BIDA, and IFC) with globally transferable analytical, digital, technical, and governance practices.\n\n` +
        `All cited figures serve as directional market indicators—not guaranteed revenue, standalone TAM figures, or confirmed national hiring totals. Employer interviews, learner surveys, and pilot batches are recommended prior to launch.`,
      bullets: [
        spec.marketGap,
        `Primary deliverable bridging theory to practice: ${spec.capstone}`,
        `Key applied competencies: ${spec.acquiredSkills}`,
      ],
      subSections: [
        {
          heading: "Global Market Scope",
          content: school.globalScope,
          bullets: [
            `Globally transferable workflows: ${skills.slice(0, 3).join(", ")}`,
            `Aligned with evolving standards across ${sectors.slice(0, 3).join(", ")}`,
          ],
        },
        {
          heading: "Bangladesh Skill Gap",
          content: spec.marketGap,
          bullets: [
            `Addresses capability needs across ${spec.targetSectors}`,
            "Grounded in directional public references (SREDA/World Bank/BSS/BIDA/IFC) with transparent caveats",
          ],
        },
        {
          heading: "Skill Jobs Value Proposition",
          content: `${spec.title} compresses 96 hours of structured theory, lab/case studies, and project reviews into an actionable 8-week pathway culminating in "${spec.capstone}" and viva defense.`,
          bullets: [
            "6 hrs/week hands-on lab/case study + 3 hrs/week project & review",
            "Explicit safety, data-privacy, and educational-licensing boundaries built in",
          ],
        },
      ],
      sources: school.sources,
      keywords: [
        `${school.shortTag} skill gap Bangladesh`,
        `${spec.title} market scope`,
        "DIU Skill Jobs emerging skills",
      ],
      status: "completed",
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    higherStudies: {
      title: "Your Next Step: Higher Studies & Professional Growth",
      summary: `Build on "${spec.capstone}" with cross-school DIU / Skill.jobs tracks, sector certifications, or advanced degree pathways.`,
      content:
        `Graduates can continue through adjacent courses inside the 30-course Energy, Technology & Business Management portfolio to combine technical literacy with AI digitalization, SaaS execution, or finance/governance strategy.\n\n` +
        `${school.progressionNote} Completing a short professional course does not automatically guarantee university admission, academic credit, or third-party licensing eligibility.`,
      bullets: [
        `Step 1: Complete the 8-week track, capstone ("${spec.capstone}"), and viva`,
        `Step 2: Pair with complementary courses across ${school.name} or adjacent schools`,
        "Step 3: Strengthen portfolio evidence for employer, incubator, or accelerator reviews",
        "Academic / Certification Route: Pursue relevant undergraduate, master's, or vendor/professional credentials (awarding-body rules apply)",
      ],
      keywords: [
        `${spec.title} progression`,
        `${school.shortTag} higher studies`,
        "emerging technology career pathway",
      ],
      status: "completed",
      sources: [
        {
          label: "DIU / Skill.jobs Emerging Portfolio Progression Note",
          date: "2027",
          note: "Advisory pathway only; does not guarantee admission, credit, or professional licensing.",
        },
      ],
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    seo: {
      primaryKeyword: `${spec.title} Course in Bangladesh`,
      secondaryKeywords: [
        `DIU Skill Jobs ${school.shortTag} Course`,
        `${spec.title} 8-Week Syllabus`,
        `${school.name} Training Dhaka`,
        `${spec.capstone}`,
      ],
      relatedKeywords: skills.slice(0, 6),
      longTailKeywords: [
        `8 weeks 96 hours ${spec.title.toLowerCase()} course Bangladesh`,
        `${spec.title.toLowerCase()} training with capstone project DIU Skill Jobs`,
        `proposed emerging course ${spec.num} ${school.shortTag.toLowerCase()} Bangladesh`,
      ],
      hashtags,
      seoMetaTitle: truncateTo(`${spec.title} | Skill Jobs`, 70),
      seoMetaDescription: truncateTo(
        `Explore ${spec.title} (8 weeks, 96 hours, proposed) by DIU & Skill.jobs — ${spec.learningOutcome}`,
        160
      ),
    },
    completedSectionsCount: 6,
    needsReviewCount: 0,
  };
}

async function main() {
  if (EMERGING_COURSES.length !== 30) {
    throw new Error(`Expected 30 courses, found ${EMERGING_COURSES.length}`);
  }

  const slugSet = new Set<string>();
  const posterSet = new Set<string>();
  for (const c of EMERGING_COURSES) {
    if (slugSet.has(c.slug)) throw new Error(`Duplicate slug: ${c.slug}`);
    if (posterSet.has(c.poster)) throw new Error(`Duplicate poster URL on course ${c.num}`);
    if (c.weeks.length !== 8) throw new Error(`Course ${c.num} must have 8 weeks`);
    slugSet.add(c.slug);
    posterSet.add(c.poster);
  }

  // 1. Validate all 30 courses before writing to DB
  const prepared = EMERGING_COURSES.map((spec) => {
    const school = SCHOOLS[spec.school];
    const careerFramework = buildCareerFramework(spec);
    const fwValidation = validateCareerFrameworkForPublish(careerFramework);
    if (!fwValidation.valid) {
      throw new Error(
        `Career Framework validation failed for [${spec.num}] "${spec.slug}": ${fwValidation.errors.join(" | ")}`
      );
    }

    const payload = {
      title: spec.title,
      slug: spec.slug,
      shortDescription: buildShortDescription(spec),
      description: buildDescription(spec),
      thumbnail: spec.poster,
      categoryId: "00000000-0000-0000-0000-000000000000",
      instructorName: "To Be Announced",
      instructorDesignation: `${school.shortTag} Faculty & Industry Panel (Proposed)`,
      instructorBio:
        "Instructors, industry partners, and lab facilitators are confirmed upon formal institutional approval prior to batch launch.",
      instructorPhoto: "",
      duration: "8 Weeks (96 Hours)",
      level: spec.level,
      courseType: "Hybrid",
      price: null,
      language: "English",
      learningOutcomes: [
        spec.learningOutcome,
        `Complete final capstone project: ${spec.capstone}`,
        `Build applied skills in: ${spec.acquiredSkills}`,
      ],
      requirements: [
        spec.level === "All Levels"
          ? "Open to students, working professionals, SME owners, entrepreneurs, and managers"
          : "Relevant foundational background in engineering, IT, business, or the sector is recommended",
        "Technology-intensive modules require basic technical literacy and safety orientation",
      ],
      targetAudience: [
        "Engineering, business, and IT students and recent graduates",
        "Industry professionals, SME owners, entrepreneurs, and managers",
        `Sector focus: ${spec.targetSectors}`,
      ],
      curriculum: spec.weeks.map((weekTopic, idx) => ({
        title: `Week ${idx + 1}`,
        duration: "12 Hours",
        topics: [weekTopic],
      })),
      enrollmentUrl: "",
      isFeatured: true,
      isPublished: true,
      careerFramework,
    };

    const parsed = courseSchema.safeParse(payload);
    if (!parsed.success) {
      throw new Error(
        `Course validation failed for [${spec.num}] "${spec.slug}": ${parsed.error.issues
          .map((i) => `${i.path.join(".")}: ${i.message}`)
          .join(" | ")}`
      );
    }

    return { spec, data: parsed.data, careerFramework };
  });

  console.log(`All ${prepared.length} courses passed schema & career-framework validation.`);

  // 2. Upsert umbrella category
  const category = await prisma.category.upsert({
    where: { slug: CATEGORY_SLUG },
    create: {
      name: CATEGORY_NAME,
      slug: CATEGORY_SLUG,
      description:
        "Proposed 30-course portfolio across Energy & Renewable Management, AI & Smart Power Systems, SaaS/Micro-SaaS & Digital SME Transformation, and Investment, Innovation & Enterprise Management.",
      icon: "Lightbulb",
      image: CATEGORY_IMAGE,
    },
    update: {},
    select: { id: true, name: true, slug: true },
  });
  console.log(`Category ready: ${category.name} (${category.slug})`);

  // 3. Upsert all 30 courses
  const results = [];
  for (const { spec, data, careerFramework } of prepared) {
    const fwPayload = buildCareerFrameworkDbPayload(careerFramework);

    const saved = await prisma.course.upsert({
      where: { slug: data.slug },
      create: {
        title: data.title,
        slug: data.slug,
        shortDescription: data.shortDescription,
        description: data.description,
        thumbnail: data.thumbnail,
        categoryId: category.id,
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
        categoryId: category.id,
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
        thumbnail: true,
        isPublished: true,
        careerFramework: {
          select: { completedSectionsCount: true, needsReviewCount: true },
        },
      },
    });

    results.push({ num: spec.num, ...saved });
    console.log(`Saved [${spec.num}/30]: ${saved.title}`);
  }

  console.log(`\nSuccessfully saved all ${results.length} courses in English!`);
}

main()
  .catch((err) => {
    console.error("Failed to add Emerging 30 courses:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
