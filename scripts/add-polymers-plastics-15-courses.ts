/**
 * Inserts/updates Courses 01–15 from the
 * "Skill Jobs | Polymers & Plastics — Curriculum Proposal (PP-01 to PP-15)"
 * (8 Polymer Chemistry courses + 7 Plastic & Material Science courses)
 * under the existing "Plastic & Polymer Manufacturing" category
 * (`plastic-polymer-manufacturing`).
 *
 * Each course preserves exact PDF details:
 * - Code (PP-01 to PP-15), track, and exact poster URL (1–15)
 * - Proposed delivery (4 weeks, 24 hours guided study, 16 applied, 8 × 3 hours)
 * - Workplace decision, target role & settings, entry diagnostic
 * - All 4 measurable learning outcomes and practical advantage
 * - Complete 8-session teaching plan & applied submissions
 * - Session 5 practice case & tutor's answer guide, classroom & lab preparation
 * - Individual capstone assignment, 5-minute oral defence, and 100-mark rubric
 * - All 6 validated Career Value & Industry Opportunities sections + SEO metadata
 *
 * Guardrails preserved:
 * - Planning status: proposed delivery only; equipment access, instructors,
 *   credentials, employer participation, and fees require confirmation.
 * - Safe desk-exercise delivery: no live synthesis, machinery operation,
 *   energized systems, combustion, or chemical exposure required.
 * - `price` is kept `null` ("Contact for Fee") and `instructorName` is
 *   `"To Be Announced"` matching existing catalog entries.
 * - Placement is subject to vacancies and selection; admission and credit
 *   decisions rest with the receiving institution.
 * - Daffodil Group scope uses only approved organizational facts (28 Institutes
 *   and 50+ Practical Platforms) with no automatic access implied.
 * - Note: Course 03 and Course 04 share the poster URL supplied by the user.
 *
 * Usage: npx tsx scripts/add-polymers-plastics-15-courses.ts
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

const CATEGORY_NAME = "Plastic & Polymer Manufacturing";
const CATEGORY_SLUG = "plastic-polymer-manufacturing";

type TrackKey = "chemistry" | "material_science";

interface PolymerCourseSpec {
  num: string;
  code: string;
  track: TrackKey;
  trackLabel: string;
  title: string;
  slug: string;
  poster: string;
  workplaceDecision: string;
  role: string;
  settings: string;
  deliverable: string;
  prereq: string;
  entryClaim: string;
  outcomes: [string, string, string, string];
  materials: string;
  sessionFocuses: [string, string, string, string];
  practiceQuestion: string;
  practiceAnswer: string;
  compareCriteria: string;
  nextCourse: string;
  studyField: string;
  hashtags: string[];
  secondaryKeywords: string[];
}

const POLYMER_COURSES: PolymerCourseSpec[] = [
  {
    num: "01",
    code: "PP-01",
    track: "chemistry",
    trackLabel: "POLYMER CHEMISTRY",
    title:
      "Fundamentals of Polymer Chemistry: Monomers, Polymerization & Molecular Structure",
    slug: "fundamentals-polymer-chemistry-monomers-structure",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-28/ea579f70-0ce5-478d-8ac5-bbc3c50cca86.jpg",
    workplaceDecision: "Which sample could replace a flexible film grade?",
    role: "Materials trainee",
    settings: "resin distributors and moulders",
    deliverable: "film-grade comparison chart",
    prereq: "introductory chemistry and basic algebra",
    entryClaim: "density alone proves film strength",
    outcomes: [
      "Draw the repeat units of PE and PVC and label their substituents.",
      "Sort reaction diagrams by growth mechanism and identify end groups.",
      "Calculate number-average molar mass from a chain count table.",
      "Relate branching to packing using two polyethylene data sheets.",
    ],
    materials: "molecular model kit and resin cards",
    sessionFocuses: [
      "Molecular building blocks",
      "Chain and step growth",
      "Molar mass distribution",
      "Architecture and use",
    ],
    practiceQuestion:
      "A model blend contains 3 chains at 10 and 1 at 30 kg/mol. Find the number average.",
    practiceAnswer:
      "(3 × 10 + 30) / 4 = 15 kg/mol. Chain count supplies the weights.",
    compareCriteria: "chain length, branching and density",
    nextCourse:
      "02 Thermoplastics, Thermosets & Elastomers: Chemical Behavior & Industrial Uses",
    studyField: "polymer chemistry or applied chemistry",
    hashtags: [
      "#PolymerChemistry",
      "#Monomers",
      "#Polyethylene",
      "#PlasticIndustryBD",
    ],
    secondaryKeywords: [
      "monomers and polymerization course",
      "molar mass distribution training",
      "PE and PVC repeat units",
      "film grade comparison polymer",
    ],
  },
  {
    num: "02",
    code: "PP-02",
    track: "chemistry",
    trackLabel: "POLYMER CHEMISTRY",
    title:
      "Thermoplastics, Thermosets & Elastomers: Chemical Behavior & Industrial Uses",
    slug: "thermoplastics-thermosets-elastomers-industrial-uses",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-28/329c5991-b4fb-41eb-9288-0cbd27bc03b3.jpg",
    workplaceDecision:
      "Which materials suit a handle, gasket and rigid casing?",
    role: "Product development assistant",
    settings: "footwear and household goods factories",
    deliverable: "component selection matrix",
    prereq: "introductory chemistry and basic algebra",
    entryClaim: "all elastomers can be remelted",
    outcomes: [
      "Classify PP, cured epoxy and silicone by network and service behaviour.",
      "Mark softening and irreversible changes on supplied heating curves.",
      "Calculate residual deformation after a simulated compression cycle.",
      "Rank three samples against the service limits for each component.",
    ],
    materials: "sample cards and recorded recovery tests",
    sessionFocuses: [
      "Material families",
      "Thermal response",
      "Elastic recovery",
      "Product matching",
    ],
    practiceQuestion:
      "A 10 mm pad is compressed to 6 mm and recovers to 9 mm. What fraction of the compression was recovered?",
    practiceAnswer:
      "3 of 4 mm returned, or 75%. Record the recovery time before comparing pads.",
    compareCriteria: "recovery, heat response and network structure",
    nextCourse:
      "09 Polymer Material Science: Structure–Property Relationships & Material Selection",
    studyField: "polymer chemistry or applied chemistry",
    hashtags: [
      "#Thermoplastics",
      "#Thermosets",
      "#Elastomers",
      "#PolymerMaterials",
    ],
    secondaryKeywords: [
      "thermoplastics vs thermosets course",
      "elastomer elastic recovery testing",
      "polymer component selection matrix",
      "industrial polymer uses Bangladesh",
    ],
  },
  {
    num: "03",
    code: "PP-03",
    track: "chemistry",
    trackLabel: "POLYMER CHEMISTRY",
    title: "Polymer Synthesis, Cross-Linking & Copolymerization Techniques",
    slug: "polymer-synthesis-cross-linking-copolymerization",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-28/c27cb525-ab87-4a0c-8bfa-f5aee22001ef.jpg",
    workplaceDecision:
      "Which simulated binder meets both flexibility and solvent resistance targets?",
    role: "Polymer research assistant",
    settings: "resin and coating laboratories",
    deliverable: "binder development brief",
    prereq: "introductory chemistry and basic algebra",
    entryClaim: "feed ratio always equals final copolymer composition",
    outcomes: [
      "Map monomer functionality to linear or network growth in model reactions.",
      "Plot conversion against time and identify a plateau.",
      "Compare random, block and graft structures using labelled sequence cards.",
      "Rank swelling data alongside bend performance and flag confounding variables.",
    ],
    materials: "reaction simulator and swelling records",
    sessionFocuses: [
      "Synthesis routes",
      "Conversion history",
      "Copolymer architecture",
      "Network formation",
    ],
    practiceQuestion:
      "A dry network weighs 5 g and the swollen sample weighs 12 g. Find solvent uptake per gram of dry network.",
    practiceAnswer:
      "(12 – 5) / 5 = 1.4 g/g. Compare only matched solvent and exposure conditions.",
    compareCriteria: "conversion, composition and network density",
    nextCourse:
      "12 Polymer Characterization & Lab Testing: MFI, Tensile, Impact & Thermal Analysis (DSC/TGA)",
    studyField: "polymer chemistry or applied chemistry",
    hashtags: [
      "#PolymerSynthesis",
      "#CrossLinking",
      "#Copolymerization",
      "#ResinLabs",
    ],
    secondaryKeywords: [
      "polymer synthesis techniques course",
      "cross-linking network density",
      "random block graft copolymers",
      "solvent swelling test polymer",
    ],
  },
  {
    num: "04",
    code: "PP-04",
    track: "chemistry",
    trackLabel: "POLYMER CHEMISTRY",
    title:
      "Polymer Additives Chemistry: Stabilizers, Plasticizers & Flame Retardants",
    slug: "polymer-additives-stabilizers-plasticizers-flame-retardants",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-28/c27cb525-ab87-4a0c-8bfa-f5aee22001ef.jpg",
    workplaceDecision: "Which cable jacket candidate merits external testing?",
    role: "Formulation assistant",
    settings: "cable compounders and profile producers",
    deliverable: "additive screening register",
    prereq: "introductory chemistry and basic algebra",
    entryClaim: "a resin rating covers every finished cable",
    outcomes: [
      "Match antioxidants and UV stabilizers to different damage mechanisms.",
      "Compare flexibility and migration observations for two grades.",
      "Read a supplied classification report and identify specimen limits.",
      "Trace discolouration and surface bloom to competing formulation hypotheses.",
    ],
    materials: "supplier technical sheets and mock ageing reports",
    sessionFocuses: [
      "Additive functions",
      "Plasticization",
      "Fire performance",
      "Compatibility",
    ],
    practiceQuestion:
      "Two jackets retain 82% and 91% strength after ageing. The buyer requires 85%. Neither has a fire report. Which advances?",
    practiceAnswer:
      "Only the second clears the strength screen. Both still lack fire evidence.",
    compareCriteria: "ageing retention, flexibility and fire test evidence",
    nextCourse:
      "27 Flame-Retardant & High-Voltage Insulating Polymers for Electric Vehicles",
    studyField: "polymer chemistry or applied chemistry",
    hashtags: [
      "#PolymerAdditives",
      "#FlameRetardants",
      "#Plasticizers",
      "#CableCompounding",
    ],
    secondaryKeywords: [
      "polymer stabilizers UV antioxidants",
      "plasticizer migration testing",
      "flame retardant cable jacket",
      "additive screening register",
    ],
  },
  {
    num: "05",
    code: "PP-05",
    track: "chemistry",
    trackLabel: "POLYMER CHEMISTRY",
    title: "Biopolymers, Bio-Based Resins & Green Polymer Chemistry",
    slug: "biopolymers-bio-based-resins-green-polymer-chemistry",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-28/d5cb005d-defc-4419-8e1b-25c950ec830e.jpg",
    workplaceDecision:
      "Can a buyer defend a compostability claim for a takeaway lid?",
    role: "Sustainability assistant",
    settings: "packaging developers and export sourcing teams",
    deliverable: "claim substantiation sheet",
    prereq: "introductory chemistry and basic algebra",
    entryClaim: "bio-based means home compostable",
    outcomes: [
      "Separate renewable content from biodegradability on a two-axis chart.",
      "Compare heat distortion evidence against a hot food use case.",
      "Match certificates to disposal environments and local collection scenarios.",
      "Compare material use per thousand usable lids at two reject rates.",
    ],
    materials: "PLA, starch blend and bio-PE case cards",
    sessionFocuses: [
      "Origin and chemistry",
      "Service conditions",
      "End-of-life routes",
      "Environmental comparisons",
    ],
    practiceQuestion:
      "A design uses 12 g per lid with 4% rejects. Estimate input for 1,000 accepted lids at steady yield.",
    practiceAnswer:
      "12,000 / 0.96 = 12,500 g. Include rejects when comparing designs.",
    compareCriteria:
      "feedstock origin, disposal conditions and functional performance",
    nextCourse:
      "22 Sustainable Packaging Design, Mono-Material Films & Extended Producer Responsibility (EPR)",
    studyField: "polymer chemistry or applied chemistry",
    hashtags: [
      "#Biopolymers",
      "#GreenChemistry",
      "#SustainablePackaging",
      "#BioBasedResins",
    ],
    secondaryKeywords: [
      "biopolymers PLA starch bio-PE course",
      "compostability claim substantiation",
      "bio-based vs biodegradable polymers",
      "green polymer chemistry Bangladesh",
    ],
  },
  {
    num: "06",
    code: "PP-06",
    track: "chemistry",
    trackLabel: "POLYMER CHEMISTRY",
    title: "Masterbatch Formulation, Pigment Dispersion & Color Chemistry",
    slug: "masterbatch-formulation-pigment-dispersion-color-chemistry",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-28/7838d13b-0a93-4e99-8978-9bb2e535773d.jpg",
    workplaceDecision:
      "Should a colour batch be held for streaking despite a close average match?",
    role: "Colour laboratory assistant",
    settings: "masterbatch plants and packaging converters",
    deliverable: "shade approval report",
    prereq: "introductory chemistry and basic algebra",
    entryClaim: "an acceptable average rules out local streaks",
    outcomes: [
      "Explain lightness and chromatic axes using paired colour readings.",
      "Calculate concentrate and base resin masses for a specified let-down ratio.",
      "Count visible agglomerates per equal area in micrographs.",
      "Calculate CIE76 colour difference and compare results under two illuminants.",
    ],
    materials: "colour plaques and L*a*b* measurements",
    sessionFocuses: [
      "Colour coordinates",
      "Concentrate balance",
      "Dispersion inspection",
      "Shade approval",
    ],
    practiceQuestion:
      "A 200 kg blend requires 3% concentrate by final mass. A colour reading differs by 3, 4 and 0 on the three axes. Find both quantities.",
    practiceAnswer:
      "Use 6 kg concentrate and 194 kg base. CIE76 difference = √(9 + 16) = 5.",
    compareCriteria: "carrier compatibility, dispersion and colour difference",
    nextCourse: "14 Plastic Failure Analysis, Defect Diagnosis & Quality Control",
    studyField: "polymer chemistry or applied chemistry",
    hashtags: [
      "#Masterbatch",
      "#PigmentDispersion",
      "#ColorChemistry",
      "#ShadeApproval",
    ],
    secondaryKeywords: [
      "masterbatch formulation course",
      "let-down ratio calculation",
      "CIE76 colour difference L*a*b*",
      "pigment dispersion quality check",
    ],
  },
  {
    num: "07",
    code: "PP-07",
    track: "chemistry",
    trackLabel: "POLYMER CHEMISTRY",
    title: "Polymer Degradation, Weathering & Chemical Recycling Processes",
    slug: "polymer-degradation-weathering-chemical-recycling",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-28/96538ddc-5187-4f47-920f-541d29e1db4b.jpg",
    workplaceDecision:
      "Which weathered feedstock can return to mechanical processing?",
    role: "Recycling quality technician",
    settings: "recyclers and outdoor product manufacturers",
    deliverable: "feedstock routing plan",
    prereq: "introductory chemistry and basic algebra",
    entryClaim: "all recovered output is polymer-grade material",
    outcomes: [
      "Distinguish UV damage from thermal ageing using sample histories.",
      "Calculate remaining tensile strength after each exposure interval.",
      "Map mechanical recycling, depolymerization and conversion routes to feed types.",
      "Reconcile incoming mass with recovered product, residues and losses.",
    ],
    materials: "weathering photographs and recovery mass balances",
    sessionFocuses: [
      "Damage mechanisms",
      "Property retention",
      "Recovery options",
      "Yield accounting",
    ],
    practiceQuestion:
      "Of 500 kg input, 325 kg is recovered product and 120 kg residue. What remains unaccounted for?",
    practiceAnswer:
      "55 kg is unexplained. Product yield is 65%. Investigate the gap before making a recovery claim.",
    compareCriteria: "oxidation indicators, property loss and recovery yield",
    nextCourse:
      "15 Post-Consumer Recycled (PCR) Material Science & Upcycling Standards",
    studyField: "polymer chemistry or applied chemistry",
    hashtags: [
      "#PolymerDegradation",
      "#ChemicalRecycling",
      "#CircularPlastics",
      "#WeatheringTesting",
    ],
    secondaryKeywords: [
      "polymer weathering UV thermal ageing",
      "chemical recycling depolymerization",
      "mechanical recycling mass balance",
      "recycling quality technician course",
    ],
  },
  {
    num: "08",
    code: "PP-08",
    track: "chemistry",
    trackLabel: "POLYMER CHEMISTRY",
    title: "Industrial Adhesives, Coatings & Sealant Polymer Chemistry",
    slug: "industrial-adhesives-coatings-sealant-polymer-chemistry",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-28/36de4829-f28d-4d34-af5a-8d839cb8e2f6.jpg",
    workplaceDecision: "Why does a coated joint peel after humid storage?",
    role: "Bonding applications assistant",
    settings: "footwear, furniture and construction suppliers",
    deliverable: "joint failure investigation",
    prereq: "introductory chemistry and basic algebra",
    entryClaim: "a stronger adhesive fixes a weak substrate",
    outcomes: [
      "Compare wetting images on untreated and treated surfaces.",
      "Distinguish drying, curing and pressure-sensitive adhesion in product sheets.",
      "Normalize peel force by width and compare aged samples.",
      "Mark adhesive, cohesive and substrate failures on fracture images.",
    ],
    materials: "bond photographs and peel test records",
    sessionFocuses: [
      "Interface chemistry",
      "Binder systems",
      "Joint performance",
      "Failure investigation",
    ],
    practiceQuestion:
      "Strip A gives 60 N over 20 mm and B gives 70 N over 35 mm. Which has greater peel force per width?",
    practiceAnswer:
      "A gives 3 N/mm versus 2 N/mm for B under matching test conditions.",
    compareCriteria: "surface wetting, cure history and failure location",
    nextCourse:
      "30 Structural Adhesives & Vibration-Damping Polymers for EV Assembly",
    studyField: "polymer chemistry or applied chemistry",
    hashtags: [
      "#IndustrialAdhesives",
      "#CoatingsChemistry",
      "#SealantPolymers",
      "#BondingQC",
    ],
    secondaryKeywords: [
      "industrial adhesives coatings course",
      "peel force testing adhesive joints",
      "adhesive cohesive substrate failure",
      "surface wetting interface chemistry",
    ],
  },
  {
    num: "09",
    code: "PP-09",
    track: "material_science",
    trackLabel: "PLASTIC & MATERIAL SCIENCE",
    title:
      "Polymer Material Science: Structure–Property Relationships & Material Selection",
    slug: "polymer-material-science-structure-property-selection",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-28/b0545322-3fcb-4f79-a4b4-c3b18ecf8566.jpg",
    workplaceDecision: "Which resin should advance to a snap-fit housing trial?",
    role: "Materials selection assistant",
    settings: "appliance and consumer product manufacturers",
    deliverable: "resin shortlist with rejection reasons",
    prereq: "basic polymer science and spreadsheet calculations",
    entryClaim: "the stiffest grade makes the best snap fit",
    outcomes: [
      "Relate crystallinity and orientation to directional property changes.",
      "Extract modulus and strain at break from supplied curves.",
      "Identify creep and moisture risks in a housing specification.",
      "Apply mandatory limits before scoring cost and performance.",
    ],
    materials: "material cards and stress-strain plots",
    sessionFocuses: [
      "Morphology",
      "Mechanical response",
      "Service environment",
      "Weighted selection",
    ],
    practiceQuestion:
      "A housing needs 30 J minimum impact energy. A scores 28 J at lower cost and B scores 34 J. Both meet the stiffness limit.",
    practiceAnswer:
      "B alone clears the impact gate. Retain specimen geometry in the record.",
    compareCriteria: "stiffness, impact resistance and operating temperature",
    nextCourse:
      "10 Engineering Plastics & High-Performance Polymers (PA, PC, POM, PEEK & PBT)",
    studyField: "materials science or polymer engineering",
    hashtags: [
      "#PolymerScience",
      "#MaterialSelection",
      "#StructureProperty",
      "#PlasticsEngineering",
    ],
    secondaryKeywords: [
      "polymer structure property course",
      "resin selection snap-fit housing",
      "stress-strain modulus polymer",
      "polymer crystallinity orientation",
    ],
  },
  {
    num: "10",
    code: "PP-10",
    track: "material_science",
    trackLabel: "PLASTIC & MATERIAL SCIENCE",
    title:
      "Engineering Plastics & High-Performance Polymers (PA, PC, POM, PEEK & PBT)",
    slug: "engineering-plastics-high-performance-polymers",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-28/303c3b50-8a4e-4cad-9bda-0e269257cd0d.jpg",
    workplaceDecision:
      "Which of five grades suits a humid precision gear application?",
    role: "Technical sourcing assistant",
    settings: "precision moulders and electrical component suppliers",
    deliverable: "engineering substitution dossier",
    prereq: "basic polymer science and spreadsheet calculations",
    entryClaim: "properties of a resin family apply to every grade",
    outcomes: [
      "Contrast PA, PC, POM, PEEK and PBT using actual grade identifiers.",
      "Compare dry and conditioned dimensions against a tolerance band.",
      "Separate short-term temperature data from continuous service evidence.",
      "Estimate cost per accepted part and identify missing wear tests.",
    ],
    materials: "five grade sheets and tolerance drawings",
    sessionFocuses: [
      "Engineering resin families",
      "Conditioning effects",
      "Wear and heat",
      "Substitution review",
    ],
    practiceQuestion:
      "A 40.00 mm gear grows 0.4% after conditioning. The maximum diameter is 40.12 mm. Check fit.",
    practiceAnswer:
      "40.16 mm exceeds the limit by 0.04 mm. Request conditioned data for another grade.",
    compareCriteria: "water uptake, dimensional stability, friction and cost",
    nextCourse:
      "25 Automotive Plastics & Lightweighting: Replacing Metal with Engineering Polymers",
    studyField: "materials science or polymer engineering",
    hashtags: [
      "#EngineeringPlastics",
      "#HighPerformancePolymers",
      "#PEEK",
      "#PrecisionMoulding",
    ],
    secondaryKeywords: [
      "PA PC POM PEEK PBT polymers course",
      "engineering plastics selection",
      "polymer water uptake conditioning",
      "plastic gear dimensional stability",
    ],
  },
  {
    num: "11",
    code: "PP-11",
    track: "material_science",
    trackLabel: "PLASTIC & MATERIAL SCIENCE",
    title:
      "Polymer Composites, Glass/Carbon Fiber Reinforcement & Nanocomposites",
    slug: "polymer-composites-fiber-reinforcement-nanocomposites",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-28/b20065d9-7930-4be8-91a2-a3ba71ecf30e.jpg",
    workplaceDecision: "Which panel offers the best stiffness per unit mass?",
    role: "Composite testing assistant",
    settings: "composite panel and sporting goods manufacturers",
    deliverable: "panel orientation and selection drawing",
    prereq: "basic polymer science and spreadsheet calculations",
    entryClaim: "adding more reinforcement always improves performance",
    outcomes: [
      "Identify matrix, reinforcement and interface in section images.",
      "Convert fibre mass fraction to volume fraction using supplied densities.",
      "Compare longitudinal and transverse flexural data for glass and carbon panels.",
      "Flag clusters and voids in micrographs before ranking specific stiffness.",
    ],
    materials: "laminate diagrams and microscopy images",
    sessionFocuses: [
      "Composite constituents",
      "Reinforcement balance",
      "Anisotropy",
      "Nanofiller dispersion",
    ],
    practiceQuestion:
      "A panel has 30 g fibre at 2.5 g/cm³ and 70 g resin at 1 g/cm³. Estimate fibre volume fraction with no voids.",
    practiceAnswer:
      "12 / (12 + 70) = 14.6%. The 30% mass fraction cannot substitute for volume fraction.",
    compareCriteria: "fibre direction, interface quality and dispersion",
    nextCourse:
      "26 Thermoplastic Composites for EV Battery Enclosures & Protective Covers",
    studyField: "materials science or polymer engineering",
    hashtags: [
      "#PolymerComposites",
      "#CarbonFiber",
      "#Nanocomposites",
      "#GlassFiber",
    ],
    secondaryKeywords: [
      "polymer composites training course",
      "fibre volume fraction calculation",
      "glass carbon fiber laminate anisotropy",
      "nanocomposites micrograph dispersion",
    ],
  },
  {
    num: "12",
    code: "PP-12",
    track: "material_science",
    trackLabel: "PLASTIC & MATERIAL SCIENCE",
    title:
      "Polymer Characterization & Lab Testing: MFI, Tensile, Impact & Thermal Analysis (DSC/TGA)",
    slug: "polymer-characterization-mfi-tensile-impact-dsc-tga",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-28/ee64214e-cecb-4606-b716-82cc7a753cf2.jpg",
    workplaceDecision: "Can two resin lots be compared using the supplied reports?",
    role: "Laboratory technician",
    settings: "materials laboratories and factory quality teams",
    deliverable: "lot comparison report with a retest list",
    prereq: "basic polymer science and spreadsheet calculations",
    entryClaim: "one melt flow value identifies a polymer",
    outcomes: [
      "Calculate grams per ten minutes and check load and temperature equivalence.",
      "Convert force and original area to stress and plot against strain.",
      "Compare notch geometry and specimen dimensions before summarizing repeats.",
      "Annotate DSC transitions and distinguish them from mass changes on TGA curves.",
    ],
    materials: "MFI logs, force data, impact sheets and thermal traces",
    sessionFocuses: [
      "Melt flow index",
      "Tensile testing",
      "Impact testing",
      "Thermal analysis",
    ],
    practiceQuestion:
      "A specimen carries 900 N over an original section of 30 mm². Another report gives 27 MPa. Can they be ranked?",
    practiceAnswer:
      "The first stress is 30 MPa. Verify matching endpoints, conditioning and test speed before ranking.",
    compareCriteria: "test conditions, variation and thermal transitions",
    nextCourse: "14 Plastic Failure Analysis, Defect Diagnosis & Quality Control",
    studyField: "materials science or polymer engineering",
    hashtags: [
      "#PolymerTesting",
      "#DSC",
      "#TGA",
      "#MFI",
      "#MaterialsLab",
    ],
    secondaryKeywords: [
      "polymer characterization lab course",
      "MFI melt flow index calculation",
      "tensile impact testing plastics",
      "DSC TGA thermal analysis polymer",
    ],
  },
  {
    num: "13",
    code: "PP-13",
    track: "material_science",
    trackLabel: "PLASTIC & MATERIAL SCIENCE",
    title: "Rheology & Melt Flow Behavior in Plastic Processing",
    slug: "rheology-melt-flow-behavior-plastic-processing",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-28/e6decad1-2334-4cff-a617-95587b6eb682.jpg",
    workplaceDecision:
      "Why do two similar melt index grades fill a thin section differently?",
    role: "Process data assistant",
    settings: "film extruders and injection moulders",
    deliverable: "flow comparison plot and trial request",
    prereq: "basic polymer science and spreadsheet calculations",
    entryClaim: "equal melt index guarantees equal flow at all shear rates",
    outcomes: [
      "Calculate apparent viscosity from shear stress and shear rate.",
      "Plot viscosity curves on logarithmic axes and compare their slopes.",
      "Overlay curves at two temperatures using consistent units.",
      "Match likely flow regimes to film dies and mould gates using case data.",
    ],
    materials: "rheometer exports and simulated fill maps",
    sessionFocuses: [
      "Flow fundamentals",
      "Shear thinning",
      "Temperature response",
      "Process interpretation",
    ],
    practiceQuestion:
      "Shear stress rises from 200 to 800 Pa as shear rate rises from 10 to 100 per second. Compare viscosities.",
    practiceAnswer:
      "20 and 8 Pa·s respectively. The decline is consistent with shear thinning at fixed temperature.",
    compareCriteria: "shear rate, viscosity and temperature dependence",
    nextCourse:
      "19 Blown & Cast Film Extrusion for Industrial and Consumer Polybags",
    studyField: "materials science or polymer engineering",
    hashtags: [
      "#PolymerRheology",
      "#MeltFlow",
      "#InjectionMoulding",
      "#FilmExtrusion",
    ],
    secondaryKeywords: [
      "polymer rheology melt flow course",
      "shear thinning viscosity curve",
      "apparent viscosity calculation",
      "plastic processing flow regimes",
    ],
  },
  {
    num: "14",
    code: "PP-14",
    track: "material_science",
    trackLabel: "PLASTIC & MATERIAL SCIENCE",
    title: "Plastic Failure Analysis, Defect Diagnosis & Quality Control",
    slug: "plastic-failure-analysis-defect-diagnosis-qc",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-28/996db987-925b-4ee5-ae75-3c6dbac1a2de.jpg",
    workplaceDecision:
      "Is a cracked housing linked to a lot change or to one mould cavity?",
    role: "Quality control inspector",
    settings: "injection moulding and packaging plants",
    deliverable: "corrective action report",
    prereq: "basic polymer science and spreadsheet calculations",
    entryClaim: "the largest defect count always indicates the highest defect rate",
    outcomes: [
      "Distinguish sink marks, flash, weld lines and short shots in photos.",
      "Build a lot and cavity map from inspection records.",
      "Compare defect rates per cavity and rank contributors in a Pareto chart.",
      "Propose a containment boundary and a follow-up inspection criterion.",
    ],
    materials: "defect photos, inspection sheets and cavity logs",
    sessionFocuses: [
      "Defect classification",
      "Sampling and traceability",
      "Cause analysis",
      "Corrective action",
    ],
    practiceQuestion:
      "Cavity A has 12 rejects in 600 parts. B has 8 in 200. Which deserves investigation first if severity is equal?",
    practiceAnswer:
      "B has 4% rejects versus 2% for A. Compare equal production periods next.",
    compareCriteria: "defect location, traceability and frequency",
    nextCourse:
      "12 Polymer Characterization & Lab Testing: MFI, Tensile, Impact & Thermal Analysis (DSC/TGA)",
    studyField: "materials science or polymer engineering",
    hashtags: [
      "#PlasticQC",
      "#FailureAnalysis",
      "#DefectDiagnosis",
      "#ParetoChart",
    ],
    secondaryKeywords: [
      "plastic failure analysis course",
      "injection moulding defect diagnosis",
      "sink marks flash weld lines short shots",
      "cavity defect rate Pareto chart",
    ],
  },
  {
    num: "15",
    code: "PP-15",
    track: "material_science",
    trackLabel: "PLASTIC & MATERIAL SCIENCE",
    title: "Post-Consumer Recycled (PCR) Material Science & Upcycling Standards",
    slug: "pcr-material-science-upcycling-standards",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-28/031dd79e-39cc-4e92-b306-cee8700fde26.jpg",
    workplaceDecision:
      "Which incoming recyclate lot supports a buyer's content claim?",
    role: "Recycled materials coordinator",
    settings: "recycled pellet suppliers and brand sourcing teams",
    deliverable: "recycled content reconciliation file",
    prereq: "basic polymer science and spreadsheet calculations",
    entryClaim: "any factory scrap qualifies as post-consumer content",
    outcomes: [
      "Separate post-consumer and production scrap in supplier records.",
      "Calculate contamination percentage and compare colour variation by lot.",
      "Trace eligible recycled input through a batch ledger with losses.",
      "Select an application based on odour, strength and evidence gaps.",
    ],
    materials: "mock chain-of-custody files and pellet inspection data",
    sessionFocuses: [
      "Source classification",
      "Incoming quality",
      "Content reconciliation",
      "Upcycling qualification",
    ],
    practiceQuestion:
      "A 1,000 kg input contains 320 kg verified PCR and 80 kg internal scrap. Find the documented input PCR share.",
    practiceAnswer:
      "32%. Keep internal scrap separate and check losses before claiming finished-product content.",
    compareCriteria: "contamination, traceable content and property variation",
    nextCourse:
      "22 Sustainable Packaging Design, Mono-Material Films & Extended Producer Responsibility (EPR)",
    studyField: "materials science or polymer engineering",
    hashtags: [
      "#PCR",
      "#PlasticRecycling",
      "#Upcycling",
      "#ChainOfCustody",
    ],
    secondaryKeywords: [
      "post-consumer recycled PCR course",
      "recycled content reconciliation ledger",
      "PCR vs post-industrial scrap",
      "plastic upcycling standards Bangladesh",
    ],
  },
];

function truncateTo(text: string, max: number): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return clean.slice(0, max - 1).trimEnd() + "…";
}

function buildCurriculum(spec: PolymerCourseSpec) {
  return [
    {
      title: `Session 1: ${spec.sessionFocuses[0]}`,
      duration: "3 hours (1h instruction + 2h applied)",
      topics: [`${spec.outcomes[0]} Submit an annotated example.`],
    },
    {
      title: `Session 2: ${spec.sessionFocuses[1]}`,
      duration: "3 hours (1h instruction + 2h applied)",
      topics: [`${spec.outcomes[1]} Submit a comparison sheet.`],
    },
    {
      title: `Session 3: ${spec.sessionFocuses[2]}`,
      duration: "3 hours (1h instruction + 2h applied)",
      topics: [`${spec.outcomes[2]} Submit a checked worksheet.`],
    },
    {
      title: `Session 4: ${spec.sessionFocuses[3]}`,
      duration: "3 hours (1h instruction + 2h applied)",
      topics: [`${spec.outcomes[3]} Submit a one-page finding.`],
    },
    {
      title: "Session 5: Case analysis",
      duration: "3 hours (1h instruction + 2h applied)",
      topics: [
        `Practice case: ${spec.practiceQuestion} Show the reasoning and identify one limitation.`,
      ],
    },
    {
      title: "Session 6: Alternative case",
      duration: "3 hours (1h instruction + 2h applied)",
      topics: [
        `Revisit ${spec.sessionFocuses[3].toLowerCase()} after the tutor changes one requirement. Record which conclusion changes.`,
      ],
    },
    {
      title: "Session 7: Project workshop",
      duration: "3 hours (1h instruction + 2h applied)",
      topics: [
        `Draft a ${spec.deliverable}. Link each recommendation to a record or a calculation.`,
      ],
    },
    {
      title: "Session 8: Review and defence",
      duration: "3 hours (1h instruction + 2h applied)",
      topics: [
        "Exchange files, reproduce one check and defend the revised recommendation individually.",
      ],
    },
  ];
}

function buildShortDescription(spec: PolymerCourseSpec): string {
  return truncateTo(
    `${spec.code} (4 weeks, 24 hrs): ${spec.workplaceDecision} Build a ${spec.deliverable} for ${spec.role.toLowerCase()} work in ${spec.settings}.`,
    275
  );
}

function buildDescription(spec: PolymerCourseSpec): string {
  return (
    `Skill Jobs | Polymers & Plastics — Course ${spec.num} / 32 (${spec.code} · ${spec.trackLabel})\n` +
    `Proposed Period: 4 weeks | Guided Study: 24 hours | Applied Work: 16 of 24 hours | Delivery: 8 × 3 hours\n` +
    `Schedule: Two three-hour sessions each week (Sessions 1–6: 1 hour instruction + 2 hours applied work; Sessions 7–8: same split for project preparation and review).\n\n` +
    `The Workplace Decision:\n` +
    `${spec.workplaceDecision}\n` +
    `In Bangladesh, ${spec.settings} are potential settings for this work. A ${spec.role.toLowerCase()} needs to connect ${spec.compareCriteria}. The course tests that skill through a ${spec.deliverable}.\n\n` +
    `Who Should Join:\n` +
    `For students, early-career staff and working professionals with ${spec.prereq}. Learners should be able to read technical English and record measurements with units.\n\n` +
    `Entry Diagnostic:\n` +
    `Ask learners to challenge the claim that ${spec.entryClaim}. Give them ten minutes to name the missing evidence and one possible consequence of accepting the claim. If they cannot identify a check, model a comparison using two labelled records.\n\n` +
    `Practical Advantage:\n` +
    `Learners work with ${spec.materials}. They submit a ${spec.deliverable}, then exchange files with a peer who must reproduce the decision from the recorded evidence.\n\n` +
    `Session 5 — Practice Case:\n` +
    `${spec.practiceQuestion}\n` +
    `Tutor's Answer Guide: ${spec.practiceAnswer}\n\n` +
    `Classroom and Lab Preparation:\n` +
    `Provide ${spec.materials}, a spreadsheet and a blank decision log. Prepare two comparable records and one incomplete record. Label each with a source, sample ID and date. Use simulated data where factory records are unavailable.\n\n` +
    `Individual Capstone Assignment (${spec.workplaceDecision}):\n` +
    `Act as the ${spec.role.toLowerCase()}. Prepare a ${spec.deliverable} for a technical supervisor. Compare two options against ${spec.compareCriteria}. Include the source records, identify an unresolved question and recommend a next step. Explain why the alternative was set aside.\n` +
    `Oral Defence (5 minutes): The reviewer will ask whether ${spec.entryClaim}. Refer to the evidence and state what would reverse your decision.\n\n` +
    `Assessment Rubric (100 Marks):\n` +
    `• Concept check (15 marks): Explain three relevant concepts and give an example of each (5 each).\n` +
    `• Applied portfolio (30 marks): Four session records (5 each), worked case (5) and revised case (5).\n` +
    `• Capstone (40 marks): Traceable inputs, correct analysis, comparison and justified action (10 each).\n` +
    `• Oral defence (15 marks): Explain reasoning, challenge an assumption and respond to a changed condition (5 each).\n` +
    `Proposed pass rule: At least 60/100 overall and 24/40 on the capstone. Resubmit missing evidence with a correction log before reassessment.\n\n` +
    `Further Study:\n` +
    `Next course: ${spec.nextCourse}\n` +
    `Explore diploma or degree options in ${spec.studyField}. Admission and credit decisions rest with the receiving institution.\n\n` +
    `Safety & Planning Status:\n` +
    `• Use desk exercises, prepared samples and recorded demonstrations only. No live synthesis, machinery operation, energized systems, combustion or chemical exposure is required. Numerical limits in exercises are illustrative.\n` +
    `• Planning status: Proposed delivery only. Equipment access, instructors, credentials, employer participation and fees require confirmation.`
  );
}

function buildCareerFramework(
  spec: PolymerCourseSpec
): CourseCareerFrameworkData {
  const sourceNote = [
    {
      label: `Skill Jobs — Polymers & Plastics Curriculum Proposal (${spec.code})`,
      date: "2026",
      note: "Proposed delivery only; equipment access, instructors, credentials, employer participation and fees require confirmation. No salary or guaranteed job statistics claimed.",
    },
  ];

  const cleanHashtags = Array.from(
    new Set(
      [
        ...spec.hashtags,
        "#PolymersAndPlastics",
        "#SkillJobs",
        "#BangladeshIndustry",
      ].map(sanitizeHashtag)
    )
  ).filter(Boolean);

  return {
    jobMarket: {
      title: "Where Can This Course Take Your Career?",
      summary: `Prepares learners for ${spec.role.toLowerCase()} pathways in ${spec.settings} across Bangladesh and export-oriented polymer supply chains.`,
      content:
        `Target role: ${spec.role} in ${spec.settings}.\n\n` +
        `This course centers on a real workplace decision ("${spec.workplaceDecision}") and builds evidence-based judgement around ${spec.compareCriteria}. Completing the ${spec.deliverable} and five-minute peer/reviewer defence demonstrates practical readiness for technical support roles across Bangladesh's plastics and polymer manufacturing ecosystem.`,
      bullets: [
        `${spec.role} — ${spec.settings}`,
        `Evidence-based ${spec.deliverable} documentation for technical supervisors`,
        "Traceable input checking, unit verification, and structured decision logs",
        "Export supplier readiness: adapting reports to buyer units and acceptance criteria",
      ],
      keywords: [
        `${spec.role.toLowerCase()} Bangladesh`,
        `${spec.title.split(":")[0].toLowerCase()} jobs`,
        "polymers and plastics career BD",
      ],
      status: "completed",
      sources: sourceNote,
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    skillsOutcomes: {
      title: "What Skills and Expertise Will You Gain?",
      summary: `16 applied hours out of 24 guided hours focused on ${spec.compareCriteria}, culminating in a reproducible ${spec.deliverable} and 5-minute oral defence.`,
      content:
        `Every session pairs 1 hour of instruction with 2 hours of applied desk/sample work using ${spec.materials}, spreadsheets, and blank decision logs. Learners practice challenging unverified claims ("${spec.entryClaim}"), quantifying tradeoffs, handling changed requirements in Session 6, and defending recommendations with traceable records.`,
      bullets: [
        ...spec.outcomes,
        `Prepare a reproducible ${spec.deliverable} comparing two options with source records`,
        "Complete a 5-minute oral defence addressing changed conditions and evidence limits",
      ],
      keywords: spec.secondaryKeywords,
      status: "completed",
      sources: sourceNote,
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    daffodilEcosystem: {
      title: "Learn Beyond the Classroom with the Daffodil Ecosystem",
      summary:
        "Developed under Skill Jobs within Daffodil Group's broader applied education ecosystem of 28 Institutes and 50+ Practical Platforms.",
      content:
        `As part of Skill Jobs' Polymers & Plastics curriculum series (${spec.code} / 32), this proposal sits alongside Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms. Learners work through peer-reviewed desk exercises, prepared samples, and recorded demonstrations without requiring live synthesis, machinery operation, or chemical exposure.\n\nEquipment access, instructors, credentials, employer participation, and platform access depend on confirmed batch design and institutional approval rather than automatic access.`,
      bullets: [
        `Structured ${spec.code} module within the 32-course Polymers & Plastics proposal`,
        "Supported by Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms (subject to confirmation)",
        "Peer-exchange verification workflow where classmates reproduce decisions from recorded evidence",
        "Safe classroom format using prepared samples, spreadsheets, and recorded demonstrations",
      ],
      keywords: [
        "Daffodil Group ecosystem",
        "Skill Jobs Polymers and Plastics",
        "28 Institutes",
        "50+ Practical Platforms",
      ],
      status: "completed",
      sources: sourceNote,
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    placementService: {
      title: "Your Career Journey with Skill Jobs",
      summary: `Proposed support includes a CV review, a mock interview for a ${spec.role.toLowerCase()} role, and an alumni portfolio review after 30 days.`,
      content:
        `Proposed Skill Jobs and alumni support for ${spec.code} includes:\n` +
        `• CV review highlighting applied polymer records, calculations, and the ${spec.deliverable}\n` +
        `• Mock interview focused on a ${spec.role.toLowerCase()} role\n` +
        `• Alumni portfolio review after 30 days\n\n` +
        `Learners may share a redacted version of their capstone project with prospective employers. Placement is subject to vacancies and selection—no job placement is guaranteed.`,
      bullets: [
        `CV review aligned to ${spec.role.toLowerCase()} requirements`,
        `Mock interview simulating technical questions for ${spec.role.toLowerCase()} roles`,
        "Alumni portfolio review 30 days after course completion (proposed)",
        "Redacted capstone project shareable with prospective employers (placement subject to vacancies and selection)",
      ],
      keywords: [
        "Skill Jobs career support",
        "polymer portfolio review",
        "materials mock interview BD",
      ],
      status: "completed",
      sources: sourceNote,
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    globalMarketSkillGap: {
      title: "International Career Routes & Industry Skill Alignment",
      summary: `For export or international supplier work, learners practice adapting the ${spec.deliverable} to buyer units, reporting language, and acceptance criteria.`,
      content:
        `Export-facing ${spec.settings} routinely compare supplier data sheets across different standards, units, and reporting formats. This course addresses the practical gap between memorizing theory and verifying traceable evidence before making material or quality decisions.\n\nFor export or international supplier work, adapt the ${spec.deliverable} to a buyer's units, reporting language, and acceptance criteria. Always confirm the current specification before using it at work.`,
      subSections: [
        {
          heading: "Global Market Scope",
          content: `Export and international supplier teams working with ${spec.settings} require ${spec.deliverable} documentation adapted to buyer units, reporting language, and current acceptance criteria.`,
          bullets: [
            `Adapt the ${spec.deliverable} to international buyer units and reporting languages`,
            "Confirm current specifications before applying course exercises in production or export audits",
          ],
        },
        {
          heading: "Bangladesh Skill Gap",
          content: `Early-career staff and trainees in Bangladesh's ${spec.settings} benefit from structured practice challenging unverified claims ("${spec.entryClaim}") and checking ${spec.compareCriteria} against traceable sample records.`,
          bullets: [
            "Verify matching test conditions, sample IDs, dates, and acceptance criteria before ranking options",
            "Flag missing or incomplete evidence instead of relying on unverified claims",
          ],
        },
        {
          heading: "Skill Jobs Value Proposition",
          content: `Through ${spec.code} (${spec.title}), Skill Jobs delivers 16 applied hours inside a 24-hour, 8-session plan built around a real workplace decision ("${spec.workplaceDecision}"), peer verification, and a 5-minute oral defence.`,
          bullets: [
            `Hands-on ${spec.deliverable} portfolio artifact reviewed by peers and instructors`,
            "Safe classroom format with prepared samples, spreadsheets, and simulated factory records",
          ],
        },
      ],
      bullets: [
        `Adapt the ${spec.deliverable} to international buyer units and reporting languages`,
        "Verify matching test conditions, sample IDs, dates, and acceptance criteria before ranking options",
        "Flag missing or incomplete evidence instead of relying on unverified claims",
        "Always confirm current industry specifications before applying exercise values at work",
      ],
      keywords: [
        "export polymer quality compliance",
        "international buyer material specs",
        "polymer skill gap Bangladesh",
      ],
      status: "completed",
      sources: sourceNote,
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    higherStudies: {
      title: "Further Study & Progression Pathway",
      summary: `Recommended next course: ${spec.nextCourse}. Further diploma or degree options lie in ${spec.studyField}.`,
      content:
        `Recommended next course in the Skill Jobs Polymers & Plastics track:\n${spec.nextCourse}\n\n` +
        `Academic progression: Explore diploma or degree options in ${spec.studyField}. Admission and credit decisions rest with the receiving institution.`,
      bullets: [
        `Next course: ${spec.nextCourse}`,
        `Explore diploma or degree options in ${spec.studyField}`,
        "Admission and credit decisions rest solely with the receiving institution",
      ],
      keywords: [
        `${spec.studyField} pathway`,
        "polymer curriculum progression",
        "Skill Jobs further study",
      ],
      status: "completed",
      sources: sourceNote,
      needsVerification: false,
      aiGenerated: false,
      updatedAt: NOW,
    },
    seo: {
      primaryKeyword: truncateTo(
        `${spec.title.split(":")[0]} course Bangladesh`,
        120
      ),
      secondaryKeywords: spec.secondaryKeywords,
      relatedKeywords: [
        spec.trackLabel,
        spec.role,
        spec.deliverable,
        "Polymers & Plastics Skill Jobs",
        "Plastic & Polymer Manufacturing",
      ],
      longTailKeywords: [
        `${spec.title.split(":")[0]} 4 week practical course Bangladesh`,
        `how to prepare a ${spec.deliverable} for ${spec.settings}`,
      ],
      hashtags: cleanHashtags,
      seoMetaTitle: truncateTo(
        `${spec.title.split(":")[0]} (${spec.code}) | Skill Jobs`,
        70
      ),
      seoMetaDescription: truncateTo(
        `Proposed 4-week (24-hr) ${spec.trackLabel} course: ${spec.workplaceDecision} Build a ${spec.deliverable} for ${spec.role.toLowerCase()} roles in Bangladesh.`,
        160
      ),
    },
    completedSectionsCount: 6,
    needsReviewCount: 0,
  };
}

async function main() {
  if (POLYMER_COURSES.length !== 15) {
    throw new Error(`Expected 15 courses, found ${POLYMER_COURSES.length}`);
  }

  // Verify unique slugs & codes
  const slugSet = new Set<string>();
  const codeSet = new Set<string>();
  for (const c of POLYMER_COURSES) {
    if (slugSet.has(c.slug)) throw new Error(`Duplicate slug: ${c.slug}`);
    if (codeSet.has(c.code)) throw new Error(`Duplicate code: ${c.code}`);
    slugSet.add(c.slug);
    codeSet.add(c.code);
  }

  // 1. Validate ALL 15 courses before touching the database
  const prepared = POLYMER_COURSES.map((spec) => {
    const careerFramework = buildCareerFramework(spec);
    const fwValidation = validateCareerFrameworkForPublish(careerFramework);
    if (!fwValidation.valid) {
      throw new Error(
        `Career Framework validation failed for [${spec.code}] "${spec.slug}": ${fwValidation.errors.join(" | ")}`
      );
    }

    const level = spec.track === "chemistry" ? "Beginner" : "Intermediate";

    const payload = {
      title: spec.title,
      slug: spec.slug,
      shortDescription: buildShortDescription(spec),
      description: buildDescription(spec),
      thumbnail: spec.poster,
      categoryId: "00000000-0000-0000-0000-000000000000", // replaced after category lookup
      instructorName: "To Be Announced",
      instructorDesignation: `${spec.trackLabel === "POLYMER CHEMISTRY" ? "Polymer Chemistry" : "Plastic & Material Science"} Specialist (Proposed)`,
      instructorBio:
        "Instructor assignment is pending confirmation prior to cohort launch. Equipment access, credentials, employer participation, and fees require confirmation under the proposed delivery plan.",
      instructorPhoto: "",
      duration: "4 Weeks (24 Hours)",
      level,
      courseType: "In-Person",
      price: null,
      language: "English & Bengali",
      learningOutcomes: [...spec.outcomes],
      requirements: [
        `Prerequisite knowledge: ${spec.prereq}`,
        "Ability to read technical English and record measurements with units",
        "Desk-based format using prepared samples, spreadsheets, and recorded demonstrations (no live synthesis or machinery operation required)",
      ],
      targetAudience: [
        "Students building applied polymer and plastics decision-making skills",
        `Early-career staff preparing for ${spec.role.toLowerCase()} roles`,
        `Working professionals in ${spec.settings}`,
      ],
      curriculum: buildCurriculum(spec),
      enrollmentUrl: "",
      isFeatured: true,
      isPublished: true,
      careerFramework,
    };

    const parsed = courseSchema.safeParse(payload);
    if (!parsed.success) {
      throw new Error(
        `Course validation failed for [${spec.code}] "${spec.slug}": ${parsed.error.issues
          .map((i) => `${i.path.join(".")}: ${i.message}`)
          .join(" | ")}`
      );
    }

    return { spec, data: parsed.data, careerFramework };
  });

  console.log(
    `All ${prepared.length} courses passed schema & career-framework validation.`
  );

  // 2. Ensure target category exists (preserve existing metadata)
  const category = await prisma.category.upsert({
    where: { slug: CATEGORY_SLUG },
    create: {
      name: CATEGORY_NAME,
      slug: CATEGORY_SLUG,
      description:
        "Practical training in polymer materials, plastic processing, injection molding, extrusion, quality control, and sustainable manufacturing.",
      icon: "Layers",
      image: POLYMER_COURSES[0].poster,
    },
    update: {},
    select: { id: true, name: true, slug: true },
  });
  console.log(`Category ready: ${category.name} (${category.slug})`);

  // 3. Upsert all 15 courses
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
        level: true,
        duration: true,
        isPublished: true,
        careerFramework: {
          select: { completedSectionsCount: true, needsReviewCount: true },
        },
      },
    });

    results.push({ code: spec.code, ...saved });
    console.log(
      `Saved [${spec.code} | ${spec.num}/15]: ${saved.title} (${saved.level})`
    );
  }

  console.log(
    `\nSuccessfully saved all ${results.length} Polymers & Plastics courses into "${category.name}"!`
  );
}

main()
  .catch((err) => {
    console.error("Failed to add Polymers & Plastics courses:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
