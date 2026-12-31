/**
 * Creates the "Industrial Chemistry & Applied Chemical Technology" category
 * (if missing) and inserts/updates all 40 courses from the
 * "SKILL JOBS | ChemNext — 40 Professional Industry-Oriented Course Titles & Modules"
 * portfolio (22-page PDF) across 10 industrial sectors.
 *
 * Each course includes its exact poster URL (1–40), suggested duration,
 * ideal target audience, all 6 curriculum modules (modules 1–240 total),
 * all 3 measurable learning outcomes, portfolio delivery & safety notes,
 * SEO metadata, hashtags, and all 6 validated Career Value & Industry
 * Opportunities sections.
 *
 * Guardrails preserved:
 * - Marked as proposed course portfolio items requiring final approval of
 *   lesson plans, trainer allocation, lab access, schedules, and fees.
 * - `price` is kept `null` ("Contact for Fee") and `instructorName` is
 *   `"To Be Announced"` matching all existing catalog entries.
 * - Delivery safety & Bangladesh regulatory compliance note from page 2 is
 *   included on every course.
 * - Daffodil Group scope uses only approved organizational facts (28 Institutes
 *   and 50+ Practical Platforms) with no automatic access implied.
 * - No fabricated statistics, salaries, guaranteed placements, licences, or
 *   academic credit promises.
 *
 * Usage: npx tsx scripts/add-chemnext-courses.ts
 */
import { PrismaClient } from "@prisma/client";
import {
  sanitizeHashtag,
  validateCareerFrameworkForPublish,
} from "../src/lib/career-framework";
import { buildCareerFrameworkDbPayload } from "../src/lib/career-framework-db";
import { courseSchema } from "../src/lib/validations/course";
import type { CourseCareerFrameworkData } from "../src/types";

const prisma = new PrismaClient();
const NOW = new Date().toISOString();

const CATEGORY_NAME = "Industrial Chemistry & Applied Chemical Technology";
const CATEGORY_SLUG = "industrial-chemistry-applied-chemical-technology";
const CATEGORY_IMAGE =
  "https://prod.skill.jobs/media/django-summernote/2026-12-27/083d6449-06f5-4f7d-bd25-c8b047b62adc.jpeg";

type SectorKey =
  | "petrochemical"
  | "polymer"
  | "pharma"
  | "textile"
  | "food"
  | "cosmetics"
  | "construction"
  | "environment"
  | "analytical"
  | "engineering";

interface SectorMeta {
  name: string;
  shortTag: string;
  roles: string[];
  globalScope: string;
  bdSkillGap: string;
  ecosystemFocus: string;
  progressionNote: string;
  hashtags: string[];
}

const SECTORS: Record<SectorKey, SectorMeta> = {
  petrochemical: {
    name: "Petrochemical, Oil & Gas Industry",
    shortTag: "Petrochemical & Energy",
    roles: [
      "Refinery / Process-Plant Operator & Production Trainee",
      "Natural-Gas Treatment & Utility Operations Technician",
      "Lubricant Blending, Formulation & QC Lab Analyst",
      "Catalysis, Process Monitoring & HSE Support Officer",
    ],
    globalScope:
      "Refining, natural-gas processing, LNG/LPG handling, specialty lubricants, and industrial catalysis remain critical across global energy, transportation, and chemical manufacturing hubs, prioritizing personnel skilled in process-flow interpretation, product quality, and hazard control.",
    bdSkillGap:
      "Energy, gas-processing, lubricant, and chemical-plant teams in Bangladesh require structured industrial training that bridges academic chemistry theory with process monitoring, quality-testing standards, distillation/utility troubleshooting, and HAZOP safety awareness.",
    ecosystemFocus:
      "Refining, gas treatment, lubrication science, and process safety connect chemistry with plant engineering and HSE discipline.",
    progressionNote:
      "Combine with Skill Jobs' Advanced Analytical Chemistry, ETP/Water Treatment, or Process Engineering courses, or pursue academic/professional credentials in Chemical Engineering, Petroleum Technology, or HSE/Process Safety (eligibility set by the awarding body).",
    hashtags: ["#Petrochemical", "#OilAndGas", "#ProcessSafety", "#ChemicalIndustryBD"],
  },
  polymer: {
    name: "Plastic, Polymer & Rubber Industry",
    shortTag: "Polymer & Rubber",
    roles: [
      "Polymer Production, Compounding & R&D Assistant",
      "Injection-Moulding / Extrusion Process Technician & Supervisor",
      "Rubber Manufacturing & Product Quality Technician",
      "Polymer Testing, Characterization & QC Lab Analyst",
    ],
    globalScope:
      "Global packaging, automotive, footwear, pipe, consumer-goods, and engineering-materials industries rely on polymer scientists, processing technicians, and testing analysts familiar with structure–property links, moulding troubleshooting, vulcanization, and traceable characterization.",
    bdSkillGap:
      "Plastic, packaging, footwear, and rubber factories in Bangladesh frequently need hands-on understanding of polymer families, compounding additives, moulding defects, melt/mechanical/thermal tests, and traceable laboratory reporting.",
    ecosystemFocus:
      "Polymer chemistry, moulding operations, rubber vulcanization, and instrumental testing link materials science directly to factory floor execution.",
    progressionNote:
      "Pair with Skill Jobs' 'Plastic Engineering & Polymer Technology', 'Industrial Chemical Testing & Material Characterization', or 'Chemical Production Scale-Up & Manufacturing Management', or advance in Polymer/Materials/Chemical Engineering programs.",
    hashtags: ["#PolymerChemistry", "#PlasticIndustry", "#RubberTechnology", "#MaterialTesting"],
  },
  pharma: {
    name: "Pharmaceutical & Healthcare Industry",
    shortTag: "Pharma & Healthcare",
    roles: [
      "Pharmaceutical Production & In-Process Control Officer",
      "Pharmaceutical QC Chemist & Analytical Lab Analyst",
      "QA Documentation, GMP Compliance & Audit Executive",
      "Pre-Formulation, R&D & Dosage-Form Development Chemist",
    ],
    globalScope:
      "Global pharmaceutical and healthcare manufacturing operates under strict GMP, data-integrity, analytical validation, and quality-system expectations, sustaining demand for professionals fluent in dosage-form processing, HPLC/GC/UV testing, CAPA, and scale-up.",
    bdSkillGap:
      "As Bangladesh's pharmaceutical sector serves both domestic and export markets, early-career graduates and plant staff benefit from structured exposure to GMP documentation, SOP/batch records, OOS awareness, deviation/CAPA workflows, and formulation stability fundamentals.",
    ecosystemFocus:
      "Pharmaceutical manufacturing, analytical QC, GMP quality assurance, and formulation R&D require rigorous documentation and laboratory ethics.",
    progressionNote:
      "Cross-train with Skill Jobs' 'HPLC & GC: Industrial Laboratory Applications', 'Laboratory Management, ISO/IEC 17025 & GLP', or 'Industrial Chemical Engineering' tracks, or pursue advanced Pharmacy, Pharmaceutical Technology, or Regulatory Affairs qualifications.",
    hashtags: ["#Pharmaceuticals", "#GMPCompliance", "#PharmaQC", "#DrugDevelopment"],
  },
  textile: {
    name: "Textile, Dyeing & Garments Chemical Industry",
    shortTag: "Textile & Garments",
    roles: [
      "Textile Wet-Processing & Dyeing Production Officer",
      "Textile Auxiliary & Chemical Finishing Formulation Chemist",
      "Textile QC, Colour-Fastness & Lab Testing Officer",
      "Industrial Garment-Washing & Denim Finishing Supervisor",
    ],
    globalScope:
      "International apparel and home-textile supply chains emphasize shade reproducibility, functional finishing performance, ISO/AATCC test standards, chemical stewardship, water/energy efficiency, and responsible wastewater management.",
    bdSkillGap:
      "Export-oriented dyeing, finishing, and washing units in Bangladesh need stronger cross-functional grounding linking dye–fibre chemistry, functional finishing formulations, ISO/AATCC lab testing, defect root-cause analysis, and safe chemical handling.",
    ecosystemFocus:
      "Textile chemistry sits at the intersection of wet processing, garment aesthetics, international buyer testing standards, and environmental responsibility.",
    progressionNote:
      "Pair with Skill Jobs' 'Industrial Effluent Treatment Plant (ETP) Technology', 'Water Treatment & Purification Technology', or 'Industrial Chemical Testing & Material Characterization', or advance into Textile Chemical Engineering and Quality Management studies.",
    hashtags: ["#TextileChemistry", "#DyeingAndFinishing", "#GarmentWashing", "#RMGBangladesh"],
  },
  food: {
    name: "Food, Beverage & Agrochemical Industry",
    shortTag: "Food & Agrochemical",
    roles: [
      "Food Processing, Hygiene & Production Officer",
      "Food QC, Safety & Physicochemical Lab Analyst",
      "Dairy, Juice & Beverage Production Technologist",
      "Fertilizer & Agrochemical Formulation / QC Executive",
    ],
    globalScope:
      "Global food, beverage, dairy, and agricultural-input industries prioritize shelf-life stability, preservation hygiene, HACCP/ISO 22000 food-safety systems, adulteration screening, nutrient-blend precision, and responsible environmental stewardship.",
    bdSkillGap:
      "Growing packaged-food, beverage, dairy, and agro-input enterprises in Bangladesh need practical capability in proximate analysis, sanitation, cold-chain controls, NPK/agrochemical compatibility, labelling, and traceable quality reporting.",
    ecosystemFocus:
      "Food processing, beverage consistency, lab safety systems, and agrochemical formulation combine applied chemistry with public health and agricultural productivity.",
    progressionNote:
      "Extend with Skill Jobs' 'HPLC & GC: Industrial Laboratory Applications', 'Laboratory Management, ISO/IEC 17025 & GLP', or 'Chemical Business Startup, Factory Setup & Entrepreneurship', or pursue Food Engineering, Nutrition, or Agricultural Chemistry studies.",
    hashtags: ["#FoodTechnology", "#FoodSafety", "#BeverageProcessing", "#Agrochemicals"],
  },
  cosmetics: {
    name: "Cosmetics, Soap & Household Chemical Industry",
    shortTag: "Cosmetics & FMCG",
    roles: [
      "Cosmetic & Skincare Formulation Assistant / R&D Chemist",
      "Personal-Care, Shampoo & Body-Wash Development Executive",
      "Soap, Detergent & FMCG Production / QC Officer",
      "Fragrance, Essential-Oil & Product-Development Specialist",
    ],
    globalScope:
      "Global skincare, haircare, personal-cleansing, detergent, and fragrance markets continuously develop emulsion systems, mild surfactants, stable actives, and compliant consumer formulations backed by sensory and stability testing.",
    bdSkillGap:
      "Local FMCG manufacturers and emerging beauty/home-care brands in Bangladesh seek practical skills in emulsion chemistry, surfactant viscosity/foam control, preservation, microbial/stability checks, costing, safe chemical handling, and compliant product claims.",
    ecosystemFocus:
      "Cosmetic, detergent, and fragrance development unites chemistry, product aesthetics, consumer safety, quality testing, and entrepreneurship.",
    progressionNote:
      "Pair with Skill Jobs' 'Chemical Production Scale-Up & Manufacturing Management', 'Chemical Industry Supply Chain, Procurement & Raw Material Management', or 'Chemical Business Startup, Factory Setup & Entrepreneurship' for brand launch readiness.",
    hashtags: ["#CosmeticFormulation", "#PersonalCare", "#SoapAndDetergent", "#FragranceTech"],
  },
  construction: {
    name: "Cement, Ceramic, Glass & Construction Chemical Industry",
    shortTag: "Cement, Ceramic & Glass",
    roles: [
      "Cement Plant Process, Kiln-Feed & QC Officer",
      "Ceramic, Glaze & Refractory Materials Technician / QC Staff",
      "Glass Batch, Melting & Quality-Testing Specialist",
      "Construction-Chemical Formulation & Technical Support Officer",
    ],
    globalScope:
      "Infrastructure, housing, and industrial-furnace sectors worldwide depend on consistent cement clinker chemistry, fired ceramics/refractories, architectural and container glass, and performance-tested concrete admixtures, mortars, and waterproofing systems.",
    bdSkillGap:
      "Bangladesh's expanding cement, ceramic, glass, and construction-chemical industries need practical awareness connecting mineralogy, firing/melting variables, defect analysis, energy efficiency, emissions control, and raw-material compatibility.",
    ecosystemFocus:
      "High-temperature silicate industries and building-material formulations demand disciplined process monitoring, materials testing, and workplace safety.",
    progressionNote:
      "Complement with Skill Jobs' 'Industrial Chemical Testing & Material Characterization', 'Industrial Chemical Process Engineering & Plant Operations', or 'Real Estate, Design & Construction' programs, or further study in Ceramic/Materials/Civil/Chemical Engineering.",
    hashtags: ["#CementTechnology", "#CeramicEngineering", "#GlassManufacturing", "#ConstructionChemicals"],
  },
  environment: {
    name: "Environmental, Water & Industrial Waste Management",
    shortTag: "Environment & Water",
    roles: [
      "ETP Operator, Wastewater Monitoring & Compliance Officer",
      "Industrial Water-Treatment, RO & Utility Plant Technician",
      "EHS, Environmental Monitoring & Pollution-Control Officer",
      "Industrial Waste Recycling & Resource-Recovery Coordinator",
    ],
    globalScope:
      "Global industrial supply chains increasingly enforce wastewater discharge standards, boiler/process water efficiency, air/soil pollution monitoring, hazardous-waste classification, and circular-economy recycling.",
    bdSkillGap:
      "Factories and utility facilities across Bangladesh face practical gaps in ETP troubleshooting (pH, BOD, COD, TSS), membrane/RO pretreatment, ion-exchange operation, cleaner production, solvent/plastic recovery, and structured environmental compliance records.",
    ecosystemFocus:
      "Environmental chemistry, water purification, ETP operations, and waste recovery connect technical operations directly with regulatory stewardship and sustainability.",
    progressionNote:
      "Combine with Skill Jobs' 'Textile Wet Processing & Dyeing Technology', 'Advanced Analytical Chemistry & Instrumentation', or 'Laboratory Management, ISO/IEC 17025 & GLP', or advance in Environmental Science/Engineering and EHS certifications.",
    hashtags: ["#ETPTechnology", "#WaterTreatment", "#EnvironmentalChemistry", "#CircularEconomy"],
  },
  analytical: {
    name: "Advanced Analytical Chemistry & Laboratory Technology",
    shortTag: "Analytical & Lab Tech",
    roles: [
      "Analytical Chemist & Instrumental QC Lab Analyst",
      "HPLC / GC Chromatography Specialist (Pharma, Food & R&D)",
      "Industrial Material Testing & Characterization Officer",
      "Lab Quality Manager, Calibration & ISO/IEC 17025 Coordinator",
    ],
    globalScope:
      "Testing laboratories, pharma/food QC units, environmental labs, and R&D centers worldwide require analysts proficient in UV-Vis, FTIR, AAS, HPLC/GC, thermal characterization, calibration traceability, measurement uncertainty, and ISO/IEC 17025/GLP compliance.",
    bdSkillGap:
      "Many science graduates in Bangladesh understand instrument theory yet lack structured preparation in representative sampling, method selection, system suitability, troubleshooting chromatograms, data integrity, failure investigation, and internal audits.",
    ecosystemFocus:
      "Rigorous analytical chemistry underpins quality assurance across pharma, textiles, food, polymers, cement, water, and petrochemicals.",
    progressionNote:
      "Pair across sectors with Pharmaceutical, Food, Polymer, or Textile Testing tracks, or progress toward M.Sc./Ph.D. analytical research, ISO/IEC 17025 internal-auditor, or GLP/method-validation professional training (awarding-body rules apply).",
    hashtags: ["#AnalyticalChemistry", "#HPLC", "#ISO17025", "#LaboratoryTechnology"],
  },
  engineering: {
    name: "Industrial Chemical Engineering, Manufacturing & Business",
    shortTag: "Process Eng & Business",
    roles: [
      "Chemical Process Engineer & Plant Operations Supervisor",
      "Production Scale-Up, Batch Manufacturing & Yield Officer",
      "Chemical Procurement, Supply-Chain & Raw-Material Officer",
      "Chemical-Product Entrepreneur & Factory Planning Lead",
    ],
    globalScope:
      "Global chemical manufacturing relies on engineers and managers who translate lab formulas into safe commercial plants using material/energy balances, P&ID literacy, QbD/scale-up controls, qualified raw-material sourcing, import compliance, and feasible business planning.",
    bdSkillGap:
      "Chemists, engineers, and aspiring entrepreneurs in Bangladesh often transition from lab or trade roles into plant management without structured grounding in P&IDs, batch records, scale-up risks, vendor qualification, chemical warehousing/import docs, and BSTI/fire/environment compliance.",
    ecosystemFocus:
      "Process engineering, manufacturing scale-up, supply-chain governance, and startup planning bridge technical chemistry with viable industrial enterprises.",
    progressionNote:
      "Pair with Skill Jobs' sector-specific formulation/process courses or 'Industrial Engineering, Lean Manufacturing & Productivity', or pursue advanced Chemical Engineering, Supply Chain, Operations, or MBA/Entrepreneurship pathways.",
    hashtags: ["#ChemicalEngineering", "#ManufacturingManagement", "#ChemicalSupplyChain", "#ChemEntrepreneurship"],
  },
};

interface ChemCourseSpec {
  num: string;
  sector: SectorKey;
  title: string;
  slug: string;
  poster: string;
  audienceRaw: string;
  level: "Beginner" | "Intermediate" | "Advanced" | "All Levels";
  modules: { num: number; text: string }[];
  outcomes: string[];
}

const CHEM_COURSES: ChemCourseSpec[] = [
  // =========================================================================
  // SECTOR 1: Petrochemical, Oil & Gas Industry (01–04)
  // =========================================================================
  {
    num: "01",
    sector: "petrochemical",
    title: "Petrochemical Refining & Distillation Technology",
    slug: "petrochemical-refining-distillation-technology",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/083d6449-06f5-4f7d-bd25-c8b047b62adc.jpeg",
    audienceRaw:
      "Chemistry and chemical engineering graduates; refinery and process-plant operators; production engineers.",
    level: "Intermediate",
    modules: [
      { num: 1, text: "Introduction to crude oil, petroleum composition and refinery configuration" },
      { num: 2, text: "Crude-oil characterization, desalting and pre-treatment" },
      { num: 3, text: "Atmospheric and vacuum distillation: principles, columns and operating variables" },
      { num: 4, text: "Thermal and catalytic cracking, reforming and conversion processes" },
      { num: 5, text: "Heat exchangers, process utilities, energy efficiency and troubleshooting" },
      { num: 6, text: "Refinery product quality, process monitoring and operational safety" },
    ],
    outcomes: [
      "Explain the main stages of petroleum refining and product separation.",
      "Interpret basic process-flow diagrams and key operating parameters.",
      "Identify common distillation and heat-transfer problems and describe safe responses.",
    ],
  },
  {
    num: "02",
    sector: "petrochemical",
    title: "Oil & Gas Processing and Natural Gas Technology",
    slug: "oil-gas-processing-natural-gas-technology",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/89d5dc66-398b-4db0-a1f8-2f7dabc5362a.jpeg",
    audienceRaw:
      "Chemistry and petroleum graduates; gas-plant technicians; process operators; energy-sector professionals.",
    level: "Intermediate",
    modules: [
      { num: 7, text: "Overview of upstream, midstream and downstream oil and gas operations" },
      { num: 8, text: "Natural-gas composition, sampling and fundamental gas properties" },
      { num: 9, text: "Gas separation, dehydration and acid-gas removal fundamentals" },
      { num: 10, text: "LNG and LPG value chains, storage and handling principles" },
      { num: 11, text: "Gas processing equipment, process monitoring and utility systems" },
      { num: 12, text: "Process safety, hazard awareness, environmental controls and operational case studies" },
    ],
    outcomes: [
      "Describe the principal stages of natural-gas processing.",
      "Recognize the purpose of common gas-treatment operations and equipment.",
      "Apply basic safety and environmental principles in gas-processing settings.",
    ],
  },
  {
    num: "03",
    sector: "petrochemical",
    title: "Lubricant, Grease & Industrial Oil Formulation",
    slug: "lubricant-grease-industrial-oil-formulation",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/39d796cf-2617-47c4-9144-897a8a405e0d.jpeg",
    audienceRaw:
      "Chemistry graduates; lubricant and automotive-industry staff; QC analysts; product-development teams.",
    level: "Intermediate",
    modules: [
      { num: 13, text: "Base oils: classifications, properties and selection criteria" },
      { num: 14, text: "Additive chemistry: antioxidants, detergents, dispersants and anti-wear agents" },
      { num: 15, text: "Engine oil, gear oil, hydraulic oil and industrial lubricant formulation concepts" },
      { num: 16, text: "Grease structure, thickener systems and manufacturing overview" },
      { num: 17, text: "Quality testing: viscosity, viscosity index, flash point, pour point and penetration" },
      { num: 18, text: "Product specifications, troubleshooting, packaging and storage" },
    ],
    outcomes: [
      "Explain the functions of base oils and performance additives.",
      "Relate lubricant properties to application requirements.",
      "Interpret common lubricant quality-test results.",
    ],
  },
  {
    num: "04",
    sector: "petrochemical",
    title: "Industrial Catalysis & Process Safety Engineering",
    slug: "industrial-catalysis-process-safety-engineering",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/9a95abae-8e63-4909-b19b-246fee1ee8e5.jpeg",
    audienceRaw:
      "Chemical/process engineers; plant supervisors; HSE officers; technical managers.",
    level: "Advanced",
    modules: [
      { num: 19, text: "Catalyst fundamentals, catalyst types, supports and selection criteria" },
      { num: 20, text: "Reaction kinetics, reactor types and key process variables" },
      { num: 21, text: "Catalyst activity, selectivity, deactivation and regeneration concepts" },
      { num: 22, text: "Process hazards, risk assessment and layers of protection" },
      { num: 23, text: "HAZID and HAZOP methodology: overview, team roles and documentation" },
      { num: 24, text: "Fire, explosion, chemical exposure and emergency-response fundamentals" },
    ],
    outcomes: [
      "Describe how catalysts influence industrial reaction performance.",
      "Recognize major process hazards and risk-control measures.",
      "Explain the purpose and basic workflow of HAZOP studies.",
    ],
  },

  // =========================================================================
  // SECTOR 2: Plastic, Polymer & Rubber Industry (05–08)
  // =========================================================================
  {
    num: "05",
    sector: "polymer",
    title: "Plastic & Polymer Chemistry: Industrial Applications",
    slug: "plastic-polymer-chemistry-industrial-applications",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/c0ad5a8f-87f1-46d8-b786-b2a02a988bdb.jpeg",
    audienceRaw:
      "Chemistry graduates; polymer and materials students; plastic-industry production and R&D staff.",
    level: "Beginner",
    modules: [
      { num: 25, text: "Polymer science: monomers, molecular weight and polymer architecture" },
      { num: 26, text: "Polymerization mechanisms: addition, condensation and copolymerization" },
      { num: 27, text: "Thermoplastics, thermosets and elastomers: structure–property relationships" },
      { num: 28, text: "Industrial polymers: PE, PP, PVC, PET, PS, ABS and engineering plastics" },
      { num: 29, text: "Polymer additives, compounding, blending and material selection" },
      { num: 30, text: "Polymer applications, sustainability, recycling and product failure overview" },
    ],
    outcomes: [
      "Classify common industrial polymers and relate structure to properties.",
      "Identify suitable polymer families for typical applications.",
      "Explain the role of additives and basic polymer-processing routes.",
    ],
  },
  {
    num: "06",
    sector: "polymer",
    title: "Injection Moulding & Extrusion Technology",
    slug: "injection-moulding-extrusion-technology",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/b54858d5-0ab6-4bdc-9fc6-7761c9d28c70.jpeg",
    audienceRaw:
      "Plastic production operators; manufacturing technicians; mechanical and chemical engineers; supervisors.",
    level: "Intermediate",
    modules: [
      { num: 31, text: "Introduction to plastic-processing methods and equipment" },
      { num: 32, text: "Injection-moulding machine components, moulds and process cycle" },
      { num: 33, text: "Extrusion principles, screw design concepts and die functions" },
      { num: 34, text: "Process variables: temperature, pressure, speed, cooling and cycle time" },
      { num: 35, text: "Common defects, root-cause analysis and corrective actions" },
      { num: 36, text: "Production efficiency, preventive maintenance and machine safety" },
    ],
    outcomes: [
      "Describe the operating principles of injection moulding and extrusion.",
      "Identify key process variables and common product defects.",
      "Use a structured approach to production troubleshooting.",
    ],
  },
  {
    num: "07",
    sector: "polymer",
    title: "Rubber Technology & Industrial Rubber Product Manufacturing",
    slug: "rubber-technology-industrial-rubber-product-manufacturing",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/71f42336-2d9d-440e-aa1d-be0726fad9b0.jpeg",
    audienceRaw:
      "Rubber-industry professionals; chemistry graduates; production and QC personnel.",
    level: "Intermediate",
    modules: [
      { num: 37, text: "Natural and synthetic rubber: structure, properties and applications" },
      { num: 38, text: "Rubber compounding ingredients, fillers, oils and curing agents" },
      { num: 39, text: "Mixing, milling, shaping and moulding operations" },
      { num: 40, text: "Vulcanization chemistry and process variables" },
      { num: 41, text: "Manufacture of tyres, seals, hoses, footwear and technical rubber goods" },
      { num: 42, text: "Testing: hardness, tensile strength, elongation, abrasion and ageing" },
    ],
    outcomes: [
      "Explain the function of major rubber-compounding ingredients.",
      "Describe the principal stages of rubber-product manufacturing.",
      "Identify common rubber tests and interpret their purpose.",
    ],
  },
  {
    num: "08",
    sector: "polymer",
    title: "Polymer Testing, Characterization & Quality Control",
    slug: "polymer-testing-characterization-quality-control",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/088ed663-c674-49e1-88a9-475efdaa433e.jpeg",
    audienceRaw:
      "QC analysts; polymer engineers; laboratory technicians; materials and R&D professionals.",
    level: "Intermediate",
    modules: [
      { num: 43, text: "Sampling, specimen preparation and polymer-testing principles" },
      { num: 44, text: "Melt Flow Rate/Index (MFR/MFI) and density testing" },
      { num: 45, text: "Tensile, flexural, impact and hardness testing" },
      { num: 46, text: "Thermal characterization: DSC and TGA fundamentals" },
      { num: 47, text: "FTIR spectroscopy and material-identification concepts" },
      { num: 48, text: "Test reporting, specification comparison and nonconformance investigation" },
    ],
    outcomes: [
      "Select appropriate tests for common polymer properties.",
      "Explain the principles and limitations of key characterization techniques.",
      "Prepare clear, traceable laboratory test reports.",
    ],
  },

  // =========================================================================
  // SECTOR 3: Pharmaceutical & Healthcare Industry (09–12)
  // =========================================================================
  {
    num: "09",
    sector: "pharma",
    title: "Pharmaceutical Manufacturing Technology",
    slug: "pharmaceutical-manufacturing-technology",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/f76d4761-5c26-4e37-94bd-7e296d88bcf0.jpeg",
    audienceRaw:
      "Pharmacy and chemistry graduates; pharmaceutical production and technical personnel.",
    level: "Beginner",
    modules: [
      { num: 49, text: "Pharmaceutical industry overview, dosage forms and manufacturing workflow" },
      { num: 50, text: "Active pharmaceutical ingredients (APIs), excipients and material controls" },
      { num: 51, text: "Powder handling, mixing, granulation and drying" },
      { num: 52, text: "Tablet compression, coating, capsule filling and liquid manufacturing" },
      { num: 53, text: "Packaging operations, line clearance and in-process controls" },
      { num: 54, text: "GMP principles, documentation and manufacturing safety" },
    ],
    outcomes: [
      "Describe common pharmaceutical dosage forms and manufacturing stages.",
      "Identify critical in-process controls for selected dosage forms.",
      "Explain the role of GMP and production documentation.",
    ],
  },
  {
    num: "10",
    sector: "pharma",
    title: "Pharmaceutical Quality Control & Analytical Chemistry",
    slug: "pharmaceutical-quality-control-analytical-chemistry",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/25bcf8b7-9e9f-4c54-8003-7275f020e8c9.jpeg",
    audienceRaw:
      "Chemistry and pharmacy graduates; QC analysts; laboratory professionals.",
    level: "Intermediate",
    modules: [
      { num: 55, text: "Pharmaceutical QC laboratory workflow, sampling and good documentation" },
      { num: 56, text: "Volumetric analysis, pH, moisture and physical testing" },
      { num: 57, text: "UV-Visible spectrophotometry and quantitative analysis" },
      { num: 58, text: "HPLC and GC principles, components and applications" },
      { num: 59, text: "Dissolution, disintegration, assay and impurity-testing concepts" },
      { num: 60, text: "Data integrity, result review, out-of-specification awareness and reporting" },
    ],
    outcomes: [
      "Explain the purpose of common pharmaceutical QC tests.",
      "Describe the principles and applications of key analytical instruments.",
      "Recognize the importance of traceable data and result review.",
    ],
  },
  {
    num: "11",
    sector: "pharma",
    title: "Pharmaceutical Quality Assurance & GMP Compliance",
    slug: "pharmaceutical-quality-assurance-gmp-compliance",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/ecae0fb3-7b0f-4199-ac65-bd58b3fb6e18.jpeg",
    audienceRaw:
      "QA/QC officers; production officers; documentation and regulatory personnel.",
    level: "Intermediate",
    modules: [
      { num: 61, text: "Pharmaceutical quality systems and GMP fundamentals" },
      { num: 62, text: "Standard Operating Procedures, specifications and batch records" },
      { num: 63, text: "Good documentation practices and data-integrity principles" },
      { num: 64, text: "Deviations, investigations, CAPA and change control" },
      { num: 65, text: "Validation and qualification: overview and lifecycle" },
      { num: 66, text: "Internal audits, supplier quality and inspection readiness" },
    ],
    outcomes: [
      "Explain the core elements of a pharmaceutical quality system.",
      "Prepare and review controlled-documentation examples.",
      "Describe deviation, CAPA and change-control workflows.",
    ],
  },
  {
    num: "12",
    sector: "pharma",
    title: "Pharmaceutical Formulation & Drug Development",
    slug: "pharmaceutical-formulation-drug-development",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/75227a94-5b2b-4a0b-bef2-5d09ade2e68c.jpeg",
    audienceRaw:
      "Pharmacy graduates; formulation scientists; R&D chemists; product-development staff.",
    level: "Advanced",
    modules: [
      { num: 67, text: "Drug-development pathway and pre-formulation studies" },
      { num: 68, text: "Solubility, pKa, compatibility and excipient selection" },
      { num: 69, text: "Formulation design for tablets, capsules and liquid dosage forms" },
      { num: 70, text: "Process development, optimization and design-of-experiments concepts" },
      { num: 71, text: "Stability studies, packaging compatibility and shelf-life principles" },
      { num: 72, text: "Technology transfer, scale-up and development documentation" },
    ],
    outcomes: [
      "Explain the purpose of pre-formulation and formulation studies.",
      "Identify factors affecting dosage-form stability and performance.",
      "Outline a basic formulation-development and scale-up workflow.",
    ],
  },

  // =========================================================================
  // SECTOR 4: Textile, Dyeing & Garments Chemical Industry (13–16)
  // =========================================================================
  {
    num: "13",
    sector: "textile",
    title: "Textile Wet Processing & Dyeing Technology",
    slug: "textile-wet-processing-dyeing-technology",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/cde8f72b-ab28-4230-b929-f556f3701dc7.jpeg",
    audienceRaw:
      "Textile and chemistry graduates; dyeing operators; production and process staff.",
    level: "Beginner",
    modules: [
      { num: 73, text: "Textile fibres, yarn and fabric structure: chemical fundamentals" },
      { num: 74, text: "Preparatory processes: desizing, scouring and bleaching" },
      { num: 75, text: "Dye classes, dye–fibre interactions and colour matching concepts" },
      { num: 76, text: "Batch and continuous dyeing processes and machinery" },
      { num: 77, text: "Process variables, shade control and common dyeing defects" },
      { num: 78, text: "Water, energy and chemical-use efficiency; safe chemical handling" },
    ],
    outcomes: [
      "Describe the major stages of textile wet processing.",
      "Relate dye classes to fibre types and processing conditions.",
      "Identify common dyeing defects and their likely causes.",
    ],
  },
  {
    num: "14",
    sector: "textile",
    title: "Textile Chemical Formulation & Finishing Technology",
    slug: "textile-chemical-formulation-finishing-technology",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/42702461-4ae4-4ed5-a207-4c76a571136d.jpeg",
    audienceRaw:
      "Textile chemists; finishing technicians; R&D and production professionals.",
    level: "Intermediate",
    modules: [
      { num: 79, text: "Textile auxiliaries and functional chemical categories" },
      { num: 80, text: "Softener, binder, thickener and finishing-agent formulation concepts" },
      { num: 81, text: "Mechanical and chemical finishing processes" },
      { num: 82, text: "Functional finishes: water repellency, wrinkle resistance and antimicrobial concepts" },
      { num: 83, text: "Enzyme processing and application controls" },
      { num: 84, text: "Performance evaluation, compatibility and chemical stewardship" },
    ],
    outcomes: [
      "Identify common textile finishing chemicals and their functions.",
      "Explain formulation and application factors affecting finish performance.",
      "Select appropriate evaluation tests for finished fabrics.",
    ],
  },
  {
    num: "15",
    sector: "textile",
    title: "Textile Testing & Quality Assurance",
    slug: "textile-testing-quality-assurance",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/7faec304-c87b-41f1-8f47-ee8266df844d.jpeg",
    audienceRaw:
      "Textile QC officers; laboratory technicians; quality managers; chemistry graduates.",
    level: "Intermediate",
    modules: [
      { num: 85, text: "Textile laboratory workflow, sampling and conditioning" },
      { num: 86, text: "Fibre, yarn and fabric physical testing" },
      { num: 87, text: "Colour fastness to washing, rubbing, perspiration and light" },
      { num: 88, text: "Dimensional stability, GSM, pH and selected chemical tests" },
      { num: 89, text: "ISO and AATCC standards: purpose and use" },
      { num: 90, text: "Inspection, defect classification, reporting and corrective action" },
    ],
    outcomes: [
      "Explain key textile quality parameters and their relevance.",
      "Describe the principles of common fabric and colour-fastness tests.",
      "Prepare structured inspection and laboratory reports.",
    ],
  },
  {
    num: "16",
    sector: "textile",
    title: "Industrial Garment Washing & Chemical Processing",
    slug: "industrial-garment-washing-chemical-processing",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/f707ab18-d11a-4301-b6b2-f3567562fe3a.jpeg",
    audienceRaw:
      "Garment-washing personnel; textile production officers; supervisors; chemistry graduates.",
    level: "Beginner",
    modules: [
      { num: 91, text: "Garment-washing process flow and fabric compatibility" },
      { num: 92, text: "Desizing, enzyme wash, bleach wash and stone-wash concepts" },
      { num: 93, text: "Denim finishing, shade development and process control" },
      { num: 94, text: "Neutralization, softening and post-wash treatments" },
      { num: 95, text: "Quality assessment, defect prevention and reproducibility" },
      { num: 96, text: "Chemical handling, wastewater management and workplace safety" },
    ],
    outcomes: [
      "Describe common garment-washing processes and their objectives.",
      "Identify process factors that influence shade and fabric appearance.",
      "Recognize chemical-safety and wastewater-control requirements.",
    ],
  },

  // =========================================================================
  // SECTOR 5: Food, Beverage & Agrochemical Industry (17–20)
  // =========================================================================
  {
    num: "17",
    sector: "food",
    title: "Food Chemistry & Industrial Food Processing",
    slug: "food-chemistry-industrial-food-processing",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/06694818-9a71-484d-adca-f8cdecd87f12.jpeg",
    audienceRaw:
      "Food technology and chemistry graduates; food production staff; entrepreneurs.",
    level: "Beginner",
    modules: [
      { num: 97, text: "Food constituents: carbohydrates, proteins, lipids, vitamins and minerals" },
      { num: 98, text: "Food chemistry during heating, cooling and storage" },
      { num: 99, text: "Food preservation: thermal, chilling, freezing and drying methods" },
      { num: 100, text: "Food additives, preservatives, colours and flavouring principles" },
      { num: 101, text: "Industrial processing operations and process hygiene" },
      { num: 102, text: "Packaging, shelf-life concepts and product-quality assessment" },
    ],
    outcomes: [
      "Explain the chemical and physical changes occurring during food processing.",
      "Describe common preservation methods and their applications.",
      "Identify quality and hygiene controls in food manufacturing.",
    ],
  },
  {
    num: "18",
    sector: "food",
    title: "Food Quality Control, Safety & Laboratory Analysis",
    slug: "food-quality-control-safety-laboratory-analysis",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/7b99ccfd-c0d7-4210-82b3-ef0b8a9d6b14.jpeg",
    audienceRaw:
      "Food QC officers; laboratory analysts; quality assurance staff; chemistry graduates.",
    level: "Intermediate",
    modules: [
      { num: 103, text: "Food sampling, sample preparation and laboratory safety" },
      { num: 104, text: "Moisture, ash, acidity, protein and fat analysis" },
      { num: 105, text: "Food adulteration screening and analytical limitations" },
      { num: 106, text: "Microbiological quality and hygiene-monitoring fundamentals" },
      { num: 107, text: "HACCP principles, prerequisite programmes and ISO 22000 overview" },
      { num: 108, text: "Traceability, nonconformance, corrective action and test reporting" },
    ],
    outcomes: [
      "Describe common physicochemical food-analysis methods.",
      "Explain the purpose of HACCP and food-safety management.",
      "Document laboratory results and basic quality investigations.",
    ],
  },
  {
    num: "19",
    sector: "food",
    title: "Beverage, Dairy & Juice Processing Technology",
    slug: "beverage-dairy-juice-processing-technology",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/99acd8cd-bcb1-442d-9708-9734336e0694.jpeg",
    audienceRaw:
      "Food and dairy technologists; beverage production staff; QC personnel; entrepreneurs.",
    level: "Intermediate",
    modules: [
      { num: 109, text: "Milk composition, dairy chemistry and raw-material quality" },
      { num: 110, text: "Juice and beverage ingredients, formulation and standardization" },
      { num: 111, text: "Pasteurization, homogenization and other processing operations" },
      { num: 112, text: "Stabilizers, acidity control and product consistency" },
      { num: 113, text: "Filling, packaging, cold-chain and shelf-life fundamentals" },
      { num: 114, text: "Quality testing, sanitation and production troubleshooting" },
    ],
    outcomes: [
      "Explain key processing steps for dairy and beverage products.",
      "Identify factors influencing beverage stability and shelf life.",
      "Describe essential hygiene and quality controls.",
    ],
  },
  {
    num: "20",
    sector: "food",
    title: "Agrochemical & Fertilizer Formulation Technology",
    slug: "agrochemical-fertilizer-formulation-technology",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/e05766a0-2e61-4879-9b36-8abbc23b2f0b.jpeg",
    audienceRaw:
      "Agricultural chemistry graduates; fertilizer and agrochemical staff; entrepreneurs.",
    level: "Intermediate",
    modules: [
      { num: 115, text: "Fertilizer chemistry, nutrient forms and product classifications" },
      { num: 116, text: "NPK blends, micronutrients and formulation calculations" },
      { num: 117, text: "Agrochemical product types and formulation principles" },
      { num: 118, text: "Compatibility, physical stability and quality-control concepts" },
      { num: 119, text: "Sampling, packaging, labelling and safe storage" },
      { num: 120, text: "Regulatory awareness, environmental risk and responsible use" },
    ],
    outcomes: [
      "Explain the function of major plant nutrients and fertilizer types.",
      "Describe key considerations in agrochemical formulation and quality.",
      "Recognize safe-handling and environmental responsibilities.",
    ],
  },

  // =========================================================================
  // SECTOR 6: Cosmetics, Soap & Household Chemical Industry (21–24)
  // =========================================================================
  {
    num: "21",
    sector: "cosmetics",
    title: "Cosmetic Formulation: Skincare, Creams & Lotions",
    slug: "cosmetic-formulation-skincare-creams-lotions",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/64f5de5f-452c-4b5e-a28b-148cee79d92a.jpeg",
    audienceRaw:
      "Chemistry and pharmacy graduates; cosmetic formulators; skincare entrepreneurs.",
    level: "Beginner",
    modules: [
      { num: 121, text: "Cosmetic product categories, skin-care needs and ingredient functions" },
      { num: 122, text: "Emulsion science: oil-in-water and water-in-oil systems" },
      { num: 123, text: "Humectants, emollients, thickeners, emulsifiers and active ingredients" },
      { num: 124, text: "Preservation, pH adjustment and formulation compatibility" },
      { num: 125, text: "Manufacturing procedure, process controls and packaging" },
      { num: 126, text: "Stability, microbial quality, safety assessment and product claims" },
    ],
    outcomes: [
      "Explain the principles of emulsion-based cosmetic products.",
      "Identify the functions of common skincare ingredients.",
      "Outline safe formulation, preservation and stability considerations.",
    ],
  },
  {
    num: "22",
    sector: "cosmetics",
    title: "Shampoo, Conditioner & Personal Care Formulation",
    slug: "shampoo-conditioner-personal-care-formulation",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/e3b5b575-5d95-4920-9fcc-925c0c865d3c.jpeg",
    audienceRaw:
      "Personal-care manufacturers; chemistry graduates; R&D and product-development staff.",
    level: "Intermediate",
    modules: [
      { num: 127, text: "Surfactant chemistry, cleansing and mildness concepts" },
      { num: 128, text: "Shampoo formulation: cleansing agents, thickeners and conditioning additives" },
      { num: 129, text: "Conditioner and hair-treatment formulation principles" },
      { num: 130, text: "Body wash and liquid personal-cleansing products" },
      { num: 131, text: "Viscosity, foam, pH, fragrance and sensory evaluation" },
      { num: 132, text: "Preservation, stability, packaging and quality testing" },
    ],
    outcomes: [
      "Explain the roles of surfactants and conditioning ingredients.",
      "Describe formulation variables affecting viscosity and product performance.",
      "Identify key quality and stability checks for personal-care products.",
    ],
  },
  {
    num: "23",
    sector: "cosmetics",
    title: "Industrial Soap & Detergent Manufacturing Technology",
    slug: "industrial-soap-detergent-manufacturing-technology",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/5a03aec5-655b-4708-8be0-c104fa756e7a.jpeg",
    audienceRaw:
      "FMCG production staff; soap and detergent manufacturers; chemistry graduates; entrepreneurs.",
    level: "Beginner",
    modules: [
      { num: 133, text: "Soap chemistry, oils, fats and saponification fundamentals" },
      { num: 134, text: "Soap production methods and process equipment overview" },
      { num: 135, text: "Surfactants, builders, chelating agents and detergent ingredients" },
      { num: 136, text: "Liquid, powder and dishwashing detergent formulation principles" },
      { num: 137, text: "Mixing, finishing, filling, packaging and process control" },
      { num: 138, text: "Quality testing, costing, troubleshooting and safe chemical handling" },
    ],
    outcomes: [
      "Explain the chemistry of soap and detergent cleaning.",
      "Identify major raw materials and their functions.",
      "Describe production stages and basic product-quality tests.",
    ],
  },
  {
    num: "24",
    sector: "cosmetics",
    title: "Perfume, Fragrance & Essential Oil Technology",
    slug: "perfume-fragrance-essential-oil-technology",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/92d8bc35-071c-4a4f-a7f2-31a685d3c9f1.jpeg",
    audienceRaw:
      "Perfume and cosmetic manufacturers; chemistry graduates; fragrance entrepreneurs.",
    level: "Beginner",
    modules: [
      { num: 139, text: "Fragrance families, raw materials and olfactory structure" },
      { num: 140, text: "Essential oils, extraction methods and quality considerations" },
      { num: 141, text: "Perfume composition, accords and blending principles" },
      { num: 142, text: "Solvents, carriers, concentration and maturation concepts" },
      { num: 143, text: "Stability, compatibility, packaging and sensory evaluation" },
      { num: 144, text: "Labelling, safe handling and product-development planning" },
    ],
    outcomes: [
      "Explain the basic structure of fragrance compositions.",
      "Describe essential-oil extraction and quality considerations.",
      "Outline a controlled perfume-development workflow.",
    ],
  },

  // =========================================================================
  // SECTOR 7: Cement, Ceramic, Glass & Construction Chemical Industry (25–28)
  // =========================================================================
  {
    num: "25",
    sector: "construction",
    title: "Cement Manufacturing & Industrial Process Technology",
    slug: "cement-manufacturing-industrial-process-technology",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/1441f685-580a-4703-9795-8d2b29d7ba5b.jpeg",
    audienceRaw:
      "Chemistry and engineering graduates; cement plant operators; QC and production staff.",
    level: "Intermediate",
    modules: [
      { num: 145, text: "Cement raw materials, mineralogy and chemical composition" },
      { num: 146, text: "Raw-meal preparation, homogenization and kiln-feed control" },
      { num: 147, text: "Clinker formation, kiln systems and process fundamentals" },
      { num: 148, text: "Cement grinding, blending and storage" },
      { num: 149, text: "Physical and chemical quality tests and specification awareness" },
      { num: 150, text: "Process efficiency, emissions control and plant safety" },
    ],
    outcomes: [
      "Describe the main stages of cement manufacture.",
      "Explain the role of clinker phases and process variables.",
      "Identify important cement quality parameters.",
    ],
  },
  {
    num: "26",
    sector: "construction",
    title: "Ceramic & Refractory Materials Technology",
    slug: "ceramic-refractory-materials-technology",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/7f5b5f40-e6f9-4c39-a861-1e24bfa78955.jpeg",
    audienceRaw:
      "Ceramic engineers; chemistry and materials graduates; factory QC and production teams.",
    level: "Intermediate",
    modules: [
      { num: 151, text: "Ceramic raw materials, clay minerals and mineral processing" },
      { num: 152, text: "Body formulation, particle-size control and forming methods" },
      { num: 153, text: "Drying, glazing and firing fundamentals" },
      { num: 154, text: "Refractory classes, properties and industrial applications" },
      { num: 155, text: "Defects, shrinkage, porosity and quality evaluation" },
      { num: 156, text: "Testing, process control and workplace safety" },
    ],
    outcomes: [
      "Identify key ceramic raw materials and their functions.",
      "Explain forming, drying, glazing and firing stages.",
      "Relate material properties to ceramic and refractory applications.",
    ],
  },
  {
    num: "27",
    sector: "construction",
    title: "Glass Manufacturing & Industrial Glass Chemistry",
    slug: "glass-manufacturing-industrial-glass-chemistry",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/46200ad6-3939-47fa-b72a-19cf1a0b6a79.jpeg",
    audienceRaw:
      "Chemistry and materials graduates; glass-industry production and QC personnel.",
    level: "Intermediate",
    modules: [
      { num: 157, text: "Glass-forming systems, silica and modifying oxides" },
      { num: 158, text: "Batch preparation, melting and fining fundamentals" },
      { num: 159, text: "Forming processes: float, container and other glass products" },
      { num: 160, text: "Annealing, tempering and surface-treatment concepts" },
      { num: 161, text: "Optical, thermal and mechanical quality testing" },
      { num: 162, text: "Defect analysis, energy efficiency and process safety" },
    ],
    outcomes: [
      "Explain the chemistry of common industrial glass compositions.",
      "Describe major glass-forming and finishing processes.",
      "Identify common glass defects and quality tests.",
    ],
  },
  {
    num: "28",
    sector: "construction",
    title: "Construction Chemicals & Building Materials Formulation",
    slug: "construction-chemicals-building-materials-formulation",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/3aed427e-a928-4b99-b134-a1018b14fed3.jpeg",
    audienceRaw:
      "Chemistry and civil engineering graduates; construction chemical manufacturers; entrepreneurs.",
    level: "Intermediate",
    modules: [
      { num: 163, text: "Construction-material chemistry and product categories" },
      { num: 164, text: "Tile adhesive, grout and dry-mix mortar formulation principles" },
      { num: 165, text: "Concrete admixtures and workability-control concepts" },
      { num: 166, text: "Waterproofing, sealants, protective coatings and repair products" },
      { num: 167, text: "Raw-material selection, compatibility and performance testing" },
      { num: 168, text: "Production control, packaging, standards awareness and costing" },
    ],
    outcomes: [
      "Identify major construction-chemical product categories.",
      "Explain the functions of common formulation ingredients.",
      "Describe performance tests relevant to selected construction products.",
    ],
  },

  // =========================================================================
  // SECTOR 8: Environmental, Water & Industrial Waste Management (29–32)
  // =========================================================================
  {
    num: "29",
    sector: "environment",
    title: "Industrial Effluent Treatment Plant (ETP) Technology",
    slug: "industrial-effluent-treatment-plant-etp-technology",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/6995f973-4cd4-484f-b25f-ece3195a78ec.jpeg",
    audienceRaw:
      "ETP operators; environmental and chemical engineers; factory compliance staff.",
    level: "Intermediate",
    modules: [
      { num: 169, text: "Industrial wastewater sources, characteristics and sampling" },
      { num: 170, text: "Preliminary and primary treatment: screening, equalization and clarification" },
      { num: 171, text: "Chemical treatment: pH adjustment, coagulation and flocculation" },
      { num: 172, text: "Biological treatment fundamentals and sludge management" },
      { num: 173, text: "Monitoring: pH, BOD, COD, TSS and other key parameters" },
      { num: 174, text: "ETP operation, troubleshooting, documentation and safety" },
    ],
    outcomes: [
      "Explain the main stages of industrial wastewater treatment.",
      "Interpret key wastewater-monitoring parameters.",
      "Identify common ETP operating issues and appropriate escalation steps.",
    ],
  },
  {
    num: "30",
    sector: "environment",
    title: "Water Treatment & Purification Technology",
    slug: "water-treatment-purification-technology",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/caf25b59-acd7-4671-9d8c-bfcac32cfeda.jpeg",
    audienceRaw:
      "Water-treatment operators; QC chemists; utility and plant personnel; engineering graduates.",
    level: "Beginner",
    modules: [
      { num: 175, text: "Water sources, water chemistry and quality requirements" },
      { num: 176, text: "Coagulation, flocculation, sedimentation and filtration" },
      { num: 177, text: "Membrane processes, reverse osmosis and pretreatment" },
      { num: 178, text: "Ion exchange, softening and demineralization" },
      { num: 179, text: "Boiler, cooling-tower and process-water treatment" },
      { num: 180, text: "Water testing, system monitoring, sanitation and troubleshooting" },
    ],
    outcomes: [
      "Describe major industrial water-treatment technologies.",
      "Explain the purpose of RO, ion exchange and pretreatment.",
      "Identify key water-quality parameters and monitoring needs.",
    ],
  },
  {
    num: "31",
    sector: "environment",
    title: "Environmental Chemistry & Pollution Control",
    slug: "environmental-chemistry-pollution-control",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/007dcb63-4bb9-4688-97c5-f0ebb389b58a.jpeg",
    audienceRaw:
      "Environmental science and chemistry graduates; EHS officers; industrial compliance professionals.",
    level: "Intermediate",
    modules: [
      { num: 181, text: "Environmental chemistry and pollutant pathways" },
      { num: 182, text: "Air pollutants, emissions sources and control technologies" },
      { num: 183, text: "Water and soil contamination: sampling and analysis fundamentals" },
      { num: 184, text: "Hazardous substances, waste classification and management" },
      { num: 185, text: "Environmental monitoring, impact assessment and compliance overview" },
      { num: 186, text: "Pollution prevention, cleaner production and sustainability" },
    ],
    outcomes: [
      "Explain common industrial pollution pathways and impacts.",
      "Identify suitable monitoring approaches for air, water and soil.",
      "Describe pollution-prevention and compliance practices.",
    ],
  },
  {
    num: "32",
    sector: "environment",
    title: "Industrial Waste Recycling & Resource Recovery",
    slug: "industrial-waste-recycling-resource-recovery",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/ece5a06f-a6a7-475a-aa53-3799bc3530d6.jpeg",
    audienceRaw:
      "Recycling and manufacturing entrepreneurs; environmental professionals; plant managers.",
    level: "All Levels",
    modules: [
      { num: 187, text: "Industrial waste streams, characterization and segregation" },
      { num: 188, text: "Plastic sorting, mechanical recycling and material recovery" },
      { num: 189, text: "Solvent recovery and selected chemical-recovery principles" },
      { num: 190, text: "Organic waste treatment and resource-recovery options" },
      { num: 191, text: "Process economics, quality of recovered materials and market considerations" },
      { num: 192, text: "Circular economy, environmental controls and safe operations" },
    ],
    outcomes: [
      "Identify opportunities for waste minimization and resource recovery.",
      "Compare common recycling and recovery approaches.",
      "Assess basic quality, safety and operational considerations.",
    ],
  },

  // =========================================================================
  // SECTOR 9: Advanced Analytical Chemistry & Laboratory Technology (33–36)
  // =========================================================================
  {
    num: "33",
    sector: "analytical",
    title: "Advanced Analytical Chemistry & Instrumentation",
    slug: "advanced-analytical-chemistry-instrumentation",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/052d5baa-06ef-46f2-947b-362fd45ec76c.jpeg",
    audienceRaw:
      "Chemistry graduates; research students; QC analysts; laboratory professionals.",
    level: "Advanced",
    modules: [
      { num: 193, text: "Analytical method selection, sampling and sample preparation" },
      { num: 194, text: "UV-Visible spectrophotometry: principles and applications" },
      { num: 195, text: "FTIR spectroscopy: functional-group and material identification" },
      { num: 196, text: "AAS fundamentals for elemental analysis" },
      { num: 197, text: "Chromatography overview: HPLC and GC applications" },
      { num: 198, text: "Calibration, quality control, uncertainty and analytical reporting" },
    ],
    outcomes: [
      "Match analytical techniques to common industrial testing needs.",
      "Explain the operating principles of selected instruments.",
      "Recognize calibration, quality-control and reporting requirements.",
    ],
  },
  {
    num: "34",
    sector: "analytical",
    title: "HPLC & GC: Industrial Laboratory Applications",
    slug: "hplc-gc-industrial-laboratory-applications",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/db8bf7c6-b466-46ac-9218-d7d0ce5092f9.jpeg",
    audienceRaw:
      "Analytical chemists; pharmaceutical and food QC analysts; R&D laboratory staff.",
    level: "Advanced",
    modules: [
      { num: 199, text: "Chromatography fundamentals, separation mechanisms and terminology" },
      { num: 200, text: "HPLC system components, columns, pumps and detectors" },
      { num: 201, text: "GC system components, columns, carrier gases and detectors" },
      { num: 202, text: "Sample preparation, standards, mobile phase and method conditions" },
      { num: 203, text: "Chromatogram interpretation, system suitability and troubleshooting" },
      { num: 204, text: "Method validation concepts, documentation and data integrity" },
    ],
    outcomes: [
      "Explain the principles and components of HPLC and GC systems.",
      "Interpret basic chromatographic outputs and system-suitability concepts.",
      "Describe good practices for sample preparation and analytical records.",
    ],
  },
  {
    num: "35",
    sector: "analytical",
    title: "Industrial Chemical Testing & Material Characterization",
    slug: "industrial-chemical-testing-material-characterization",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/9cf10d19-a1b7-489d-8cc8-f69721ba9f5a.jpeg",
    audienceRaw:
      "Industrial QC personnel; materials scientists; laboratory analysts; chemistry graduates.",
    level: "Intermediate",
    modules: [
      { num: 205, text: "Test planning, representative sampling and specimen preparation" },
      { num: 206, text: "Physical and chemical testing methods for industrial materials" },
      { num: 207, text: "Volumetric, gravimetric and instrumental analysis applications" },
      { num: 208, text: "Material characterization using spectroscopy and thermal techniques" },
      { num: 209, text: "Specification review, uncertainty and method limitations" },
      { num: 210, text: "Failure investigation, technical reporting and corrective action" },
    ],
    outcomes: [
      "Select suitable tests for defined material-quality questions.",
      "Explain the purpose and limitations of common characterization methods.",
      "Prepare structured technical reports from test data.",
    ],
  },
  {
    num: "36",
    sector: "analytical",
    title: "Laboratory Management, ISO/IEC 17025 & GLP",
    slug: "laboratory-management-iso-iec-17025-glp",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/7c35f6fd-dc4a-4a35-9dba-f624af83365a.jpeg",
    audienceRaw:
      "Laboratory managers; QC/QA professionals; research scientists; technical supervisors.",
    level: "Advanced",
    modules: [
      { num: 211, text: "Laboratory organization, roles, competence and resource management" },
      { num: 212, text: "ISO/IEC 17025 structure, impartiality and competence requirements" },
      { num: 213, text: "Good Laboratory Practice and controlled documentation" },
      { num: 214, text: "Equipment calibration, maintenance and metrological traceability" },
      { num: 215, text: "Method verification, validation and measurement uncertainty" },
      { num: 216, text: "Internal audit, corrective action, proficiency testing and continual improvement" },
    ],
    outcomes: [
      "Explain the key requirements of a competent testing laboratory.",
      "Describe equipment, method and documentation controls.",
      "Outline an internal-audit and continual-improvement process.",
    ],
  },

  // =========================================================================
  // SECTOR 10: Industrial Chemical Engineering, Manufacturing & Business (37–40)
  // =========================================================================
  {
    num: "37",
    sector: "engineering",
    title: "Industrial Chemical Process Engineering & Plant Operations",
    slug: "industrial-chemical-process-engineering-plant-operations",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/4cf10e39-093b-4f99-8779-2ffdd0b1b284.jpeg",
    audienceRaw:
      "Chemistry and chemical engineering graduates; process technicians; plant supervisors.",
    level: "Intermediate",
    modules: [
      { num: 217, text: "Industrial process fundamentals and process-flow diagrams" },
      { num: 218, text: "Material and energy balances: introductory applications" },
      { num: 219, text: "Fluid flow, heat transfer and mass-transfer operations" },
      { num: 220, text: "Reactors, separators, pumps, heat exchangers and utility systems" },
      { num: 221, text: "P&ID interpretation, instrumentation and process-control basics" },
      { num: 222, text: "Plant operation, process optimization, troubleshooting and safety" },
    ],
    outcomes: [
      "Interpret basic process-flow diagrams and equipment functions.",
      "Explain core chemical-engineering operations used in industry.",
      "Recognize process variables and operational safety requirements.",
    ],
  },
  {
    num: "38",
    sector: "engineering",
    title: "Chemical Production Scale-Up & Manufacturing Management",
    slug: "chemical-production-scale-up-manufacturing-management",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/60b6499e-c406-47af-82b3-b35665546356.jpeg",
    audienceRaw:
      "R&D chemists; production managers; process engineers; factory owners.",
    level: "Advanced",
    modules: [
      { num: 223, text: "Product development stages: laboratory, pilot and commercial scale" },
      { num: 224, text: "Scale-up variables, mixing, heat transfer and process consistency" },
      { num: 225, text: "Batch manufacturing, master formula and batch-record concepts" },
      { num: 226, text: "Production planning, capacity, yield and material efficiency" },
      { num: 227, text: "Process validation, change management and quality-by-design overview" },
      { num: 228, text: "Cost of production, loss analysis and continuous improvement" },
    ],
    outcomes: [
      "Explain the stages and risks of laboratory-to-commercial scale-up.",
      "Identify critical process parameters affecting batch consistency.",
      "Use basic production and yield indicators to evaluate performance.",
    ],
  },
  {
    num: "39",
    sector: "engineering",
    title: "Chemical Industry Supply Chain, Procurement & Raw Material Management",
    slug: "chemical-industry-supply-chain-procurement-raw-material-management",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/c0c42bbe-7e28-4eae-a6d7-4293c5769ac5.jpeg",
    audienceRaw:
      "Procurement and supply-chain officers; chemical traders; inventory and operations professionals.",
    level: "All Levels",
    modules: [
      { num: 229, text: "Chemical raw-material categories, grades and technical specifications" },
      { num: 230, text: "Supplier qualification, sourcing strategy and vendor evaluation" },
      { num: 231, text: "Procurement planning, quotations and total-cost considerations" },
      { num: 232, text: "Inventory control, stock rotation and traceability" },
      { num: 233, text: "Chemical packaging, warehousing, transport and segregation" },
      { num: 234, text: "Import documentation overview, risk management and responsible sourcing" },
    ],
    outcomes: [
      "Identify procurement controls for industrial chemical materials.",
      "Explain supplier evaluation and inventory-management principles.",
      "Recognize safe storage, handling and transport requirements.",
    ],
  },
  {
    num: "40",
    sector: "engineering",
    title: "Chemical Business Startup, Factory Setup & Entrepreneurship",
    slug: "chemical-business-startup-factory-setup-entrepreneurship",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-27/b6833e50-883b-4387-8726-d85efd9c6985.jpeg",
    audienceRaw:
      "Aspiring entrepreneurs; chemical business owners; investors; chemistry graduates.",
    level: "All Levels",
    modules: [
      { num: 235, text: "Market research, product selection and business-model development" },
      { num: 236, text: "Feasibility study, factory location, layout and utility planning" },
      { num: 237, text: "Equipment selection, capacity planning and production workflow" },
      { num: 238, text: "Raw-material sourcing, formulation development and product costing" },
      {
        num: 239,
        text: "Licensing and compliance overview: applicable local authorities, BSTI, environment and fire-safety requirements",
      },
      { num: 240, text: "Financial planning, pricing, sales channels, risk and business growth" },
    ],
    outcomes: [
      "Develop a preliminary concept for a chemical-product business.",
      "Identify major factory setup, costing and compliance considerations.",
      "Prepare a basic business and operational plan.",
    ],
  },
];

function splitAudience(raw: string): string[] {
  return raw
    .replace(/\.$/, "")
    .split(";")
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1));
}

function truncateTo(text: string, maxLen: number): string {
  if (text.length <= maxLen) return text;
  const trimmed = text.slice(0, maxLen - 1);
  const lastSpace = trimmed.lastIndexOf(" ");
  return (lastSpace > 40 ? trimmed.slice(0, lastSpace) : trimmed).trimEnd() + "…";
}

function buildShortDescription(spec: ChemCourseSpec): string {
  const sector = SECTORS[spec.sector];
  const modPreview = spec.modules
    .slice(0, 3)
    .map((m) => m.text.split(":")[0].trim().replace(/\.$/, ""))
    .join("; ");
  const full = `ChemNext #${spec.num} (${sector.shortTag}) — 4–6 week proposed course covering ${modPreview}, and more.`;
  return truncateTo(full, 275);
}

function buildDescription(spec: ChemCourseSpec): string {
  const sector = SECTORS[spec.sector];
  return (
    `SKILL JOBS | ChemNext — Industrial Chemistry & Applied Chemical Technology\n` +
    `Course ${spec.num} of 40 • Sector: ${sector.name}\n` +
    `Suggested Duration: 4–6 weeks (subject to the depth of practical training and industry access)\n\n` +
    `Ideal Target Audience:\n${spec.audienceRaw}\n\n` +
    `Portfolio Overview:\n` +
    `Part of the ChemNext structured training portfolio of 40 industry-oriented courses across 10 chemical-sector industries—built for technical skills, industrial exposure, and career development.\n\n` +
    `Recommended Delivery Framework (Proposed):\n` +
    `• Delivery Mix: Instructor-led theory, demonstrations, guided practical work, industrial case studies and assessment.\n` +
    `• Assessment: Quizzes or assignments, practical/task-based evaluation, attendance and a final assessment.\n` +
    `• Career Support: CV preparation, interview guidance and exposure to relevant job roles.\n` +
    `• Certification: Issue certificates only after the approved attendance and assessment requirements are met.\n\n` +
    `Implementation & Safety Note:\n` +
    `Instrument-based, formulation, process-operation and safety modules must be delivered only with appropriate facilities, qualified trainers, approved procedures and suitable personal protective equipment. Regulatory requirements should be checked against current Bangladesh laws, standards and the relevant authority before course delivery.\n\n` +
    `Portfolio Status: This course outline serves as a foundation for detailed lesson plans, trainer allocation, laboratory planning and industry collaboration. Final schedule, faculty, lab access, and fee are subject to approval prior to enrollment.`
  );
}

function buildCareerFramework(spec: ChemCourseSpec): CourseCareerFrameworkData {
  const sector = SECTORS[spec.sector];
  const audienceItems = splitAudience(spec.audienceRaw);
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
      "#ChemNext",
      "#IndustrialChemistry",
      ...sector.hashtags,
      ...(titleTag ? [titleTag] : []),
    ])
  ).slice(0, 12);

  const metaTitle = truncateTo(`${spec.title} | ChemNext | Skill Jobs`, 70);
  const metaDesc = truncateTo(
    `Explore ${spec.title} (4–6 weeks, proposed) under Skill Jobs ChemNext — ${sector.name}. 6 structured modules, measurable outcomes, and career guidance.`,
    160
  );

  return {
    jobMarket: {
      title: "Where Can This Course Take Your Career?",
      summary: `${spec.title} supports role readiness across the ${sector.name}, designed for ${audienceItems.slice(0, 2).join(" and ").toLowerCase()}.`,
      content:
        `Aligned with Skill Jobs' ChemNext portfolio in the ${sector.name}, this 4–6 week proposed program builds structured technical literacy relevant to industrial plant, formulation, quality-control, and operational support environments in Bangladesh and internationally.\n\n` +
        `Core competencies covered across its six modules translate directly to day-to-day industry workflows—helping graduates and working professionals communicate clearly with process, laboratory, quality, and compliance teams. Specific hiring requirements, licensing, and authority levels vary by employer and sector.`,
      bullets: [
        ...sector.roles,
        `Designed for: ${spec.audienceRaw.replace(/\.$/, "")}`,
      ],
      keywords: [
        `${spec.title} career Bangladesh`,
        `${sector.name} jobs`,
        "ChemNext industrial chemistry careers",
      ],
      status: "completed",
      sources: [
        {
          label: "Skill Jobs ChemNext — 40-Course Portfolio Proposal (PDF)",
          date: "2026",
          note: "Qualitative sector and audience mapping directly from the proposed ChemNext course portfolio; no salary or job demand statistics claimed.",
        },
      ],
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    skillsOutcomes: {
      title: "What Skills and Expertise Will You Gain?",
      summary: `Six structured portfolio modules delivering practical foundations in ${spec.modules
        .slice(0, 2)
        .map((m) => m.text.split(":")[0].trim().toLowerCase())
        .join(" and ")}.`,
      content:
        `Using the recommended ChemNext delivery mix—instructor-led theory, demonstrations, guided practical work, industrial case studies, and assessment—learners progress systematically across six core modules before completing quizzes/assignments, practical evaluation, and a final assessment.\n\n` +
        `All instrument-based, formulation, process-operation, and safety modules are delivered strictly with appropriate facilities, qualified trainers, approved procedures, and suitable personal protective equipment.`,
      bullets: [
        ...spec.outcomes,
        ...spec.modules.map((m) => m.text),
      ],
      keywords: [
        spec.modules[0].text.split(":")[0].trim(),
        spec.modules[2].text.split(":")[0].trim(),
        spec.modules[4].text.split(":")[0].trim(),
      ],
      status: "completed",
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    daffodilEcosystem: {
      title: "Learn Beyond the Classroom with the Daffodil Ecosystem",
      summary: `Part of Skill Jobs' ChemNext portfolio supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms.`,
      content:
        `${sector.ecosystemFocus} Delivered within the Skill Jobs portfolio alongside Daffodil Group's broader applied education ecosystem (28 Institutes and 50+ Practical Platforms), ChemNext is designed as a structured foundation for detailed lesson plans, trainer allocation, laboratory planning, and industry collaboration.\n\n` +
        `Specific campus, laboratory, equipment, or platform participation depends on approved batch design, safety readiness, schedule, and eligibility rather than automatic access to every institute or platform.`,
      bullets: [
        "Structured within the Skill Jobs ChemNext 40-course Industrial Chemistry & Applied Chemical Technology portfolio",
        "Supported by Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms (access subject to batch approval)",
        "Designed for collaboration across qualified trainers, laboratory facilities, and relevant chemical-sector industries",
        "Emphasizes approved safety procedures, PPE, and compliance with applicable Bangladesh standards",
      ],
      keywords: [
        "Daffodil Group ecosystem",
        "28 Institutes",
        "50+ Practical Platforms",
        "Skill Jobs ChemNext",
      ],
      status: "completed",
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    placementService: {
      title: "Your Career Journey with Skill Jobs",
      summary:
        "ChemNext's recommended delivery framework integrates CV preparation, interview guidance, and exposure to relevant job roles alongside technical training.",
      content:
        `As outlined in the ChemNext Recommended Delivery Framework, career support focuses on CV preparation, interview guidance, and exposure to relevant job roles across the ${sector.name}.\n\n` +
        `Skill Jobs helps learners present their module coursework, practical/task-based evaluations, and industrial case studies clearly for technical applications. Internship or job outcomes depend on candidate readiness, approved attendance/assessment completion, and employer criteria—no placement is guaranteed automatically.`,
      bullets: [
        "CV preparation tailored to technical, QC, process, or formulation roles in the sector",
        "Interview guidance covering core module concepts, quality practices, and workplace safety",
        "Exposure to relevant job roles across the " + sector.name,
        "Certification issued only after approved attendance and assessment requirements are met",
      ],
      keywords: [
        "Skill Jobs career support",
        "ChemNext CV preparation",
        `${sector.shortTag} interview guidance`,
      ],
      status: "completed",
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    globalMarketSkillGap: {
      title: "Bridging Bangladesh's Skills Gap with Global Opportunities",
      summary: `Connects foundational industrial chemistry knowledge with practical quality, process, safety, and compliance habits demanded across the ${sector.name}.`,
      content:
        `Modern chemical-sector employers both in Bangladesh and internationally look beyond textbook theory—seeking professionals who can follow standard operating procedures, read process or test specifications accurately, document traceable records, and prioritize operational safety and regulatory compliance.`,
      bullets: [
        ...spec.outcomes,
        "Aligns classroom theory with industry-oriented modules, demonstrations, and case studies",
      ],
      subSections: [
        {
          heading: "Global Market Scope",
          content: sector.globalScope,
          bullets: [
            `Transferable technical literacy across global ${sector.name} operations`,
            "Focus on repeatable quality control, process awareness, documentation, and safety",
          ],
        },
        {
          heading: "Bangladesh Skill Gap",
          content: sector.bdSkillGap,
          bullets: [
            "Bridges academic chemistry/engineering study with applied industrial workflows",
            "Reinforces Bangladesh regulatory awareness, PPE, and facility-ready safe practices",
          ],
        },
        {
          heading: "Skill Jobs Value Proposition",
          content: `Through ${spec.title} (ChemNext Course ${spec.num}), Skill Jobs delivers a structured 6-module roadmap with measurable learning outcomes, recommended practical evaluation, and dedicated career-readiness guidance tailored to the ${sector.name}.`,
          bullets: [
            "6 focused modules derived directly from industrial workflow stages",
            "Built-in assessment framework, safety requirements, and career support",
          ],
        },
      ],
      sources: [
        {
          label: "Skill Jobs ChemNext — 40-Course Portfolio Overview (Internal)",
          date: "2026",
          note: "Qualitative industry observations aligned with the ChemNext portfolio PDF; verify current Bangladesh laws and standards before course delivery.",
        },
      ],
      keywords: [
        `${sector.name} skill gap Bangladesh`,
        `${spec.title} global scope`,
        "ChemNext Skill Jobs value proposition",
      ],
      status: "completed",
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    higherStudies: {
      title: "Your Next Step: Higher Studies & Professional Growth",
      summary: `Progress deeper within the ${sector.name} across complementary ChemNext courses, advanced academic study, or industry-recognized quality and safety training.`,
      content:
        `Completing ${spec.title} establishes structured foundations that learners can expand through adjacent courses inside the 40-course ChemNext portfolio.\n\n` +
        `${sector.progressionNote} Admission, credit transfer, and third-party certification eligibility always depend on the respective awarding institution or authority.`,
      bullets: [
        `Step 1: Meet approved attendance and assessment requirements for ${spec.title}`,
        `Step 2: Deepen cross-functional competence with related ChemNext courses in ${sector.name}`,
        "Step 3: Strengthen analytical, safety, or management breadth via Analytical Chemistry, ETP, or Manufacturing Business tracks",
        "Academic / Certification Route: Complement with relevant B.Sc./M.Sc. studies or recognized quality/safety credentials (criteria apply)",
      ],
      keywords: [
        `${spec.title} progression`,
        `${sector.shortTag} higher studies`,
        "ChemNext learning pathway",
      ],
      status: "completed",
      sources: [
        {
          label: "Skill Jobs ChemNext Learning Pathway (Internal)",
          date: "2026",
          note: "Advisory roadmap only; short courses do not automatically guarantee university admission, licensing, or certification eligibility.",
        },
      ],
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    seo: {
      primaryKeyword: `${spec.title} Course in Bangladesh`,
      secondaryKeywords: [
        `ChemNext ${sector.shortTag} Training`,
        `${spec.title} Modules & Syllabus`,
        "Skill Jobs Industrial Chemistry Course",
        `${sector.name} Training Dhaka`,
      ],
      relatedKeywords: spec.modules.map((m) =>
        truncateTo(m.text.split(":")[0].trim(), 80)
      ),
      longTailKeywords: [
        `4 to 6 weeks ${spec.title.toLowerCase()} course Bangladesh`,
        `${spec.title.toLowerCase()} training for chemistry graduates and industry staff`,
        `ChemNext course ${spec.num} ${sector.shortTag.toLowerCase()} Skill Jobs`,
      ],
      hashtags,
      seoMetaTitle: metaTitle,
      seoMetaDescription: metaDesc,
    },
    completedSectionsCount: 6,
    needsReviewCount: 0,
  };
}

async function main() {
  if (CHEM_COURSES.length !== 40) {
    throw new Error(`Expected 40 courses, found ${CHEM_COURSES.length}`);
  }

  // Verify unique slugs, numbers, and poster URLs
  const slugSet = new Set<string>();
  const posterSet = new Set<string>();
  for (const c of CHEM_COURSES) {
    if (slugSet.has(c.slug)) throw new Error(`Duplicate slug: ${c.slug}`);
    if (posterSet.has(c.poster)) throw new Error(`Duplicate poster URL on course ${c.num}: ${c.poster}`);
    if (c.modules.length !== 6) throw new Error(`Course ${c.num} must have 6 modules`);
    if (c.outcomes.length !== 3) throw new Error(`Course ${c.num} must have 3 outcomes`);
    slugSet.add(c.slug);
    posterSet.add(c.poster);
  }

  // 1. Validate ALL 40 courses before touching the database
  const prepared = CHEM_COURSES.map((spec) => {
    const sector = SECTORS[spec.sector];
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
      categoryId: "00000000-0000-0000-0000-000000000000", // replaced after upsert
      instructorName: "To Be Announced",
      instructorDesignation: `${sector.shortTag} Specialist / Proposed Faculty Panel`,
      instructorBio:
        "Trainer allocation is finalized prior to batch launch as part of the ChemNext delivery framework. Instrument-based, formulation, process-operation, and safety modules are delivered only by qualified trainers with appropriate facilities.",
      instructorPhoto: "",
      duration: "4–6 Weeks",
      level: spec.level,
      courseType: "Hybrid",
      price: null,
      language: "English & Bengali",
      learningOutcomes: spec.outcomes,
      requirements: [
        "Background or strong interest in chemistry, chemical engineering, industrial technology, or the relevant sector",
        "Instrument-based, formulation, process-operation, and safety modules require approved lab procedures and suitable PPE",
      ],
      targetAudience: splitAudience(spec.audienceRaw),
      curriculum: spec.modules.map((m, idx) => ({
        title: `Module ${String(idx + 1).padStart(2, "0")}: ${truncateTo(m.text.split(":")[0].trim(), 130)}`,
        duration: "",
        topics: [m.text],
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
        "ChemNext portfolio of 40 industry-oriented courses across 10 chemical-sector industries—petrochemical, polymer, pharmaceutical, textile, food & agrochemical, cosmetics, cement/ceramic/glass, environmental & water, analytical chemistry, and chemical engineering.",
      icon: "Layers",
      image: CATEGORY_IMAGE,
    },
    update: {},
    select: { id: true, name: true, slug: true },
  });
  console.log(`Category ready: ${category.name} (${category.slug})`);

  // 3. Upsert all 40 courses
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
    console.log(`Saved [${spec.num}/40]: ${saved.title}`);
  }

  console.log(`\nSuccessfully saved all ${results.length} ChemNext courses!`);
}

main()
  .catch((err) => {
    console.error("Failed to add ChemNext courses:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
