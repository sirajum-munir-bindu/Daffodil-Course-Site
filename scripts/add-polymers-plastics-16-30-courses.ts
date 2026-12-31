/**
 * Inserts/updates Courses 16–30 from the
 * "Skill Jobs | Polymers & Plastics — Curriculum Proposal (PP-16 to PP-30)"
 * (1 Plastic & Material Science + 8 Plastic Packaging + 6 Plastics for
 * Automobiles & Electric Vehicles (EVs)) under the existing
 * "Plastic & Polymer Manufacturing" category (`plastic-polymer-manufacturing`).
 *
 * Each course preserves exact PDF details:
 * - Code (PP-16 to PP-30), track, and exact poster URL (16–30, all unique)
 * - Proposed delivery (4 weeks, 24 hours guided study, 16 applied, 8 × 3 hours)
 * - Workplace decision, target role & settings, entry diagnostic
 * - All 4 measurable learning outcomes and practical advantage
 * - Complete 8-session teaching plan & applied submissions
 * - Session 5 practice case & tutor's answer guide, classroom & lab preparation
 * - Individual capstone assignment, 5-minute oral defence, and 100-mark rubric
 * - PP-20 regulatory review-sources notice preserved verbatim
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
 *
 * Usage: npx tsx scripts/add-polymers-plastics-16-30-courses.ts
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

type TrackKey = "material_science" | "packaging" | "automotive_ev";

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
  extraNote?: string;
  hashtags: string[];
  secondaryKeywords: string[];
}

function indefinite(phrase: string): string {
  return /^[aeiou]/i.test(phrase.trim()) ? `an ${phrase}` : `a ${phrase}`;
}

const POLYMER_COURSES: PolymerCourseSpec[] = [
  {
    num: "16",
    code: "PP-16",
    track: "material_science",
    trackLabel: "PLASTIC & MATERIAL SCIENCE",
    title:
      "Additive Manufacturing (3D Printing) with Polymers & Specialty Filaments",
    slug: "additive-manufacturing-3d-printing-polymers-specialty-filaments",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-28/126e8e62-c3a1-492d-9fb4-46fadc8a5427.jpg",
    workplaceDecision:
      "Which print orientation balances bracket strength and build time?",
    role: "Additive manufacturing technician",
    settings: "prototype studios and product development workshops",
    deliverable: "annotated slicer project and inspection sheet",
    prereq: "basic polymer science and spreadsheet calculations",
    entryClaim: "higher infill eliminates weakness between layers",
    outcomes: [
      "Match PLA, PETG, TPU and filled filaments to prototype constraints.",
      "Orient a supplied bracket model and inspect support paths in preview.",
      "Compare estimated time and material for two layer and infill choices.",
      "Calculate dimensional deviation and relate break direction to layer orientation.",
    ],
    materials: "slicer software and prepared coupon measurements",
    sessionFocuses: [
      "Filament selection",
      "Build preparation",
      "Slicing comparison",
      "Part verification",
    ],
    practiceQuestion:
      "A 50 mm target permits ±0.2 mm. A prints at 50.3 mm in 40 minutes and B at 49.9 mm in 55 minutes.",
    practiceAnswer:
      "B alone meets dimensional tolerance. Strength evidence is still needed.",
    compareCriteria: "layer adhesion, dimensional error and support waste",
    nextCourse:
      "11 Polymer Composites, Glass/Carbon Fiber Reinforcement & Nanocomposites",
    studyField: "materials science or polymer engineering",
    hashtags: [
      "#3DPrinting",
      "#AdditiveManufacturing",
      "#SpecialtyFilaments",
      "#PolymerPrototyping",
    ],
    secondaryKeywords: [
      "3D printing polymers course Bangladesh",
      "PLA PETG TPU filament selection",
      "slicer orientation support waste",
      "additive manufacturing tolerance check",
    ],
  },
  {
    num: "17",
    code: "PP-17",
    track: "packaging",
    trackLabel: "PLASTIC PACKAGING",
    title:
      "Flexible Packaging, Multi-Layer Lamination & Barrier Film Technology",
    slug: "flexible-packaging-multi-layer-lamination-barrier-film",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-28/3ca34600-3b96-4283-b77d-92b3fc30730c.jpg",
    workplaceDecision: "Which pouch structure protects a moisture-sensitive snack?",
    role: "Lamination quality assistant",
    settings: "flexible film converters and food exporters",
    deliverable: "pouch specification with layer drawing",
    prereq: "basic production or quality terminology and percentages",
    entryClaim: "the thickest film always gives the best barrier",
    outcomes: [
      "Label print, barrier, adhesive and seal layers on a pouch section.",
      "Compare oxygen and water vapour transmission at matched test conditions.",
      "Separate delamination from seal failure using peel images.",
      "Estimate moisture ingress from area, exposure time and supplied transmission data.",
    ],
    materials: "film cross-sections and barrier reports",
    sessionFocuses: [
      "Layer architecture",
      "Barrier properties",
      "Bond integrity",
      "Pack performance",
    ],
    practiceQuestion:
      "A pouch has 0.08 m² total exposed area and a film transmission rate of 0.5 g/m²/day. Estimate transfer over 30 days.",
    practiceAnswer:
      "1.2 g under the reported conditions, excluding seals. This alone cannot predict shelf life.",
    compareCriteria: "layer function, barrier measurements and bond strength",
    nextCourse:
      "22 Sustainable Packaging Design, Mono-Material Films & Extended Producer Responsibility (EPR)",
    studyField: "packaging technology or industrial engineering",
    hashtags: [
      "#FlexiblePackaging",
      "#BarrierFilm",
      "#Lamination",
      "#FoodPackagingBD",
    ],
    secondaryKeywords: [
      "flexible packaging lamination course",
      "OTR WVTR barrier film comparison",
      "multi-layer pouch specification",
      "delamination vs seal failure peel test",
    ],
  },
  {
    num: "18",
    code: "PP-18",
    track: "packaging",
    trackLabel: "PLASTIC PACKAGING",
    title:
      "Rigid & Semi-Rigid Plastic Packaging: Blow Molding, Thermoforming & Closures",
    slug: "rigid-semi-rigid-plastic-packaging-blow-molding-thermoforming",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-28/29ae1de6-b395-4686-913c-e494e2347b93.jpg",
    workplaceDecision: "Why does a bottle and cap assembly leak in transit?",
    role: "Rigid packaging technician",
    settings: "bottle factories and personal care packers",
    deliverable: "pack compatibility inspection plan",
    prereq: "basic production or quality terminology and percentages",
    entryClaim: "a tighter closure always prevents leakage",
    outcomes: [
      "Match blow moulding and thermoforming to bottle and tray geometries.",
      "Map thin zones from bottle and tray section measurements.",
      "Compare neck and cap dimensions against matched drawing revisions.",
      "Group transport failures by cavity and closure lot to isolate suspect combinations.",
    ],
    materials: "bottle drawings, tray thickness maps and leak records",
    sessionFocuses: [
      "Process selection",
      "Wall distribution",
      "Closure checks",
      "Leak investigation",
    ],
    practiceQuestion:
      "A neck must measure 27.9 to 28.1 mm. Samples read 27.95, 28.15 and 28.00 mm. What should be traced?",
    practiceAnswer:
      "The second exceeds the upper limit by 0.05 mm. Trace its cavity and closure lot.",
    compareCriteria: "wall distribution, neck geometry and closure fit",
    nextCourse: "14 Plastic Failure Analysis, Defect Diagnosis & Quality Control",
    studyField: "packaging technology or industrial engineering",
    hashtags: [
      "#RigidPackaging",
      "#BlowMolding",
      "#Thermoforming",
      "#ClosureQC",
    ],
    secondaryKeywords: [
      "blow molding thermoforming course",
      "bottle cap closure fit inspection",
      "rigid plastic packaging quality",
      "wall distribution tray thickness map",
    ],
  },
  {
    num: "19",
    code: "PP-19",
    track: "packaging",
    trackLabel: "PLASTIC PACKAGING",
    title: "Blown & Cast Film Extrusion for Industrial and Consumer Polybags",
    slug: "blown-cast-film-extrusion-industrial-consumer-polybags",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-28/1a3ea7d8-8762-4725-8a35-d6d1c45b7bc7.jpg",
    workplaceDecision:
      "Which film route best meets a liner order with strict gauge limits?",
    role: "Film production assistant",
    settings: "polythene film converters and industrial liner suppliers",
    deliverable: "film route recommendation and gauge profile",
    prereq: "basic production or quality terminology and percentages",
    entryClaim: "average thickness proves the entire roll meets tolerance",
    outcomes: [
      "Trace a bubble line and a chill-roll line from die to winding.",
      "Calculate blow-up ratio using supplied bubble and die diameters.",
      "Plot thickness across the web and identify recurring thin bands.",
      "Calculate accepted roll yield and compare directional tear results.",
    ],
    materials: "virtual extrusion line and roll inspection logs",
    sessionFocuses: [
      "Line architecture",
      "Film geometry",
      "Gauge variation",
      "Order reconciliation",
    ],
    practiceQuestion:
      "A 600 mm bubble runs over a 200 mm die. The film measures 42, 50 and 58 µm against 50 ± 5 µm.",
    practiceAnswer: "Blow-up ratio is 3. The mean is 50 µm but two readings fail.",
    compareCriteria: "film uniformity, output and directional strength",
    nextCourse:
      "21 RMG Accessories & Export-Grade Polybag Manufacturing Standards",
    studyField: "packaging technology or industrial engineering",
    hashtags: [
      "#BlownFilm",
      "#CastFilm",
      "#FilmExtrusion",
      "#PolybagManufacturing",
    ],
    secondaryKeywords: [
      "blown and cast film extrusion course",
      "blow-up ratio calculation film",
      "film gauge profile thickness variation",
      "industrial polybag liner production",
    ],
  },
  {
    num: "20",
    code: "PP-20",
    track: "packaging",
    trackLabel: "PLASTIC PACKAGING",
    title:
      "Food-Grade & Pharmaceutical Plastic Packaging Safety and Compliance (FDA, BRCGS & REACH)",
    slug: "food-grade-pharma-plastic-packaging-fda-brcgs-reach",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-28/8cd24a1d-ffc8-47e3-9035-6b3e057026d7.jpg",
    workplaceDecision:
      "Does a supplier file support both a food pouch and a medicine bottle?",
    role: "Packaging documentation assistant",
    settings: "food exporters and pharmaceutical packaging suppliers",
    deliverable: "two-product evidence matrix for regulatory review",
    prereq: "basic production or quality terminology and percentages",
    entryClaim: "one site certificate clears all products in every market",
    outcomes: [
      "Separate food-contact and drug container questions by market and use.",
      "Match FDA food-contact records to the named substance and use and open a separate drug packaging file.",
      "Check BRCGS site scope separately from EU REACH substance questions.",
      "Build a gap register for migration data, compatibility, supplier changes and specialist review.",
    ],
    materials: "mock declarations, audit scopes and product specifications",
    sessionFocuses: [
      "Scope mapping",
      "US evidence",
      "Site and chemical review",
      "Evidence review",
    ],
    practiceQuestion:
      "A supplier submits a room-temperature dry-food statement for a hot-fill sauce pouch and an oral medicine bottle. Can either file close?",
    practiceAnswer:
      "Neither. Request use-specific food evidence and a separate pharmaceutical container and closure assessment.",
    compareCriteria: "intended use, jurisdiction and evidence scope",
    nextCourse:
      "17 Flexible Packaging, Multi-Layer Lamination & Barrier Film Technology",
    studyField: "packaging technology or industrial engineering",
    extraNote:
      "Review sources: FDA food-contact and drug packaging guidance, BRCGS Packaging Materials and ECHA REACH guidance. Verify current scope with a specialist.",
    hashtags: [
      "#FoodGradePackaging",
      "#PharmaPackaging",
      "#FDA",
      "#BRCGS",
      "#REACH",
    ],
    secondaryKeywords: [
      "FDA BRCGS REACH plastic packaging",
      "food-contact compliance documentation",
      "pharmaceutical plastic container review",
      "packaging migration data gap register",
    ],
  },
  {
    num: "21",
    code: "PP-21",
    track: "packaging",
    trackLabel: "PLASTIC PACKAGING",
    title: "RMG Accessories & Export-Grade Polybag Manufacturing Standards",
    slug: "rmg-accessories-export-grade-polybag-standards",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-28/6ef1c18b-5a79-484f-b241-47657df2fd9c.jpg",
    workplaceDecision:
      "Can a shipment of garment bags pass the buyer’s packing specification?",
    role: "Garment packaging quality assistant",
    settings: "Bangladesh garment exporters and accessories factories",
    deliverable: "pre-shipment polybag inspection file",
    prereq: "basic production or quality terminology and percentages",
    entryClaim: "one buyer’s warning rules apply to every export order",
    outcomes: [
      "Translate a garment packing manual into measurable checkpoints.",
      "Calculate flat bag clearance from folded garment dimensions and tolerances.",
      "Compare warning placement, vent details and barcode position to approved artwork.",
      "Apply the supplied buyer sampling rule and separate rework from rejection.",
    ],
    materials: "buyer artwork, garment fold diagrams and sample inspection logs",
    sessionFocuses: [
      "Buyer requirements",
      "Bag fit",
      "Artwork verification",
      "Lot decision",
    ],
    practiceQuestion:
      "Buyer permits two major defects in its stated sample. Inspectors find three major and four minor defects. What follows?",
    practiceAnswer:
      "The major count exceeds the case limit. Hold for buyer disposition and assess minor defects separately.",
    compareCriteria: "dimensions, print placement and lot acceptance",
    nextCourse:
      "23 Packaging Printing & Converting: Rotogravure, Flexography & Surface Treatment",
    studyField: "packaging technology or industrial engineering",
    hashtags: [
      "#RMGAccessories",
      "#ExportPolybag",
      "#GarmentPackaging",
      "#BangladeshRMG",
    ],
    secondaryKeywords: [
      "RMG polybag manufacturing standards",
      "export garment bag inspection file",
      "buyer packing manual warning placement",
      "polybag AQL sampling lot decision",
    ],
  },
  {
    num: "22",
    code: "PP-22",
    track: "packaging",
    trackLabel: "PLASTIC PACKAGING",
    title:
      "Sustainable Packaging Design, Mono-Material Films & Extended Producer Responsibility (EPR)",
    slug: "sustainable-packaging-mono-material-films-epr",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-28/d8cca332-2bf1-41f3-a04a-97bd01e4aa13.jpg",
    workplaceDecision:
      "Can a redesigned pouch reduce material use while preserving product protection?",
    role: "Packaging sustainability coordinator",
    settings: "brand owners and export packaging design teams",
    deliverable: "redesign scorecard and EPR data worksheet",
    prereq: "basic production or quality terminology and percentages",
    entryClaim: "a mono-material label guarantees collection and recycling",
    outcomes: [
      "Weigh a case on paper by separating film, labels, caps and adhesive masses.",
      "Compare a laminate and a mono-material proposal against barrier needs.",
      "Map sorting and collection limitations in a selected destination scenario.",
      "Calculate placed-on-market mass by category and list responsibility questions for review.",
    ],
    materials: "pack component weights and mock destination guidance",
    sessionFocuses: [
      "Baseline accounting",
      "Design alternatives",
      "Recovery context",
      "Producer reporting",
    ],
    practiceQuestion:
      "A 16 g pouch becomes 13 g for 200,000 packs. Each new pack still uses a 1 g label in addition to its pouch. Calculate new total mass.",
    practiceAnswer:
      "2,800 kg including labels. Film savings alone are 600 kg. Confirm the old label before comparing totals.",
    compareCriteria: "material mix, collection routes and reporting boundaries",
    nextCourse:
      "15 Post-Consumer Recycled (PCR) Material Science & Upcycling Standards",
    studyField: "packaging technology or industrial engineering",
    hashtags: [
      "#SustainablePackaging",
      "#MonoMaterial",
      "#EPR",
      "#CircularPackaging",
    ],
    secondaryKeywords: [
      "sustainable packaging mono-material course",
      "extended producer responsibility EPR worksheet",
      "placed-on-market packaging mass",
      "pouch lightweighting redesign scorecard",
    ],
  },
  {
    num: "23",
    code: "PP-23",
    track: "packaging",
    trackLabel: "PLASTIC PACKAGING",
    title:
      "Packaging Printing & Converting: Rotogravure, Flexography & Surface Treatment",
    slug: "packaging-printing-converting-rotogravure-flexography",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-28/7e2fb5e2-44c7-49f1-918f-7101facfa463.jpg",
    workplaceDecision: "Why does the print rub off on one film roll?",
    role: "Print quality assistant",
    settings: "printed film plants and label converters",
    deliverable: "print defect map and supplier query",
    prereq: "basic production or quality terminology and percentages",
    entryClaim: "colour agreement proves ink adhesion",
    outcomes: [
      "Compare gravure cells with flexographic plates and anilox transfer.",
      "Interpret supplied wetting readings alongside treatment age and film type.",
      "Measure colour register offsets and mark recurring print defects.",
      "Compare rub results before and after slitting and trace affected reels.",
    ],
    materials: "print proofs, treatment records and colour measurements",
    sessionFocuses: [
      "Print systems",
      "Surface preparation",
      "Print inspection",
      "Converting checks",
    ],
    practiceQuestion:
      "A proof permits ±0.20 mm register variation. Three offsets are –0.15, +0.24 and –0.08 mm. Which fails?",
    practiceAnswer:
      "The second exceeds the positive limit by 0.04 mm. Trace its reel position.",
    compareCriteria: "surface condition, ink transfer and registration",
    nextCourse:
      "17 Flexible Packaging, Multi-Layer Lamination & Barrier Film Technology",
    studyField: "packaging technology or industrial engineering",
    hashtags: [
      "#Rotogravure",
      "#Flexography",
      "#PackagingPrinting",
      "#SurfaceTreatment",
    ],
    secondaryKeywords: [
      "rotogravure flexography packaging course",
      "surface treatment wetting ink adhesion",
      "colour register offset print QC",
      "printed film rub defect investigation",
    ],
  },
  {
    num: "24",
    code: "PP-24",
    track: "packaging",
    trackLabel: "PLASTIC PACKAGING",
    title:
      "E-Commerce & Heavy-Duty Industrial Protective Packaging Engineering",
    slug: "ecommerce-heavy-duty-industrial-protective-packaging",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-28/7c080a33-c133-414a-81ee-cb9f6ce28bc1.jpg",
    workplaceDecision:
      "Which pack limits corner damage without excessive shipping volume?",
    role: "Transit packaging assistant",
    settings: "couriers, appliance distributors and export manufacturers",
    deliverable: "protective pack drawing and cost comparison",
    prereq: "basic production or quality terminology and percentages",
    entryClaim: "more empty space always improves protection",
    outcomes: [
      "Map drops, stacking and moisture exposure by transport stage.",
      "Compare corner blocks and inserts using load and clearance data.",
      "Calculate billable weight using the carrier divisor supplied in the case.",
      "Match damage photos to test stages and specify a repeat trial.",
    ],
    materials: "parcel diagrams, damage logs and recorded transit tests",
    sessionFocuses: [
      "Distribution hazards",
      "Cushioning design",
      "Cost modelling",
      "Validation planning",
    ],
    practiceQuestion:
      "A 50 × 40 × 30 cm parcel weighs 8 kg. The carrier uses 5,000 cm³/kg and bills the higher weight.",
    practiceAnswer:
      "Volume weight is 12 kg, so the case bills at 12 kg before any other carrier rules.",
    compareCriteria: "impact exposure, cushioning and dimensional weight",
    nextCourse:
      "18 Rigid & Semi-Rigid Plastic Packaging: Blow Molding, Thermoforming & Closures",
    studyField: "packaging technology or industrial engineering",
    hashtags: [
      "#ProtectivePackaging",
      "#EcommercePackaging",
      "#TransitTesting",
      "#DimensionalWeight",
    ],
    secondaryKeywords: [
      "industrial protective packaging course",
      "e-commerce transit cushioning design",
      "dimensional billable weight calculation",
      "drop stacking moisture hazard mapping",
    ],
  },
  {
    num: "25",
    code: "PP-25",
    track: "automotive_ev",
    trackLabel: "PLASTICS FOR AUTOMOBILES & ELECTRIC VEHICLES (EVS)",
    title:
      "Automotive Plastics & Lightweighting: Replacing Metal with Engineering Polymers",
    slug: "automotive-plastics-lightweighting-engineering-polymers",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-28/cac52047-2b7a-445c-9d3a-f2b80b61468a.jpg",
    workplaceDecision:
      "Can a polymer bracket reduce mass while retaining required stiffness?",
    role: "Automotive product design assistant",
    settings: "vehicle assemblers and component design suppliers",
    deliverable: "lightweight bracket concept review",
    prereq:
      "materials fundamentals and the ability to read a component drawing",
    entryClaim: "equal thickness means equivalent stiffness",
    outcomes: [
      "Identify mounting loads, clearances and exposure limits from a drawing.",
      "Calculate metal and redesigned polymer masses from density and volume.",
      "Compare rib layouts and deflection estimates against supplied limits.",
      "Calculate tooling break-even volume and list validation dependencies.",
    ],
    materials: "bracket CAD views and material data sheets",
    sessionFocuses: [
      "Functional requirements",
      "Mass comparison",
      "Geometry review",
      "Business case",
    ],
    practiceQuestion:
      "Metal volume is 100 cm³ at 2.7 g/cm³. A revised polymer geometry uses 150 cm³ at 1.4 g/cm³. Estimate mass reduction.",
    practiceAnswer: "270 g becomes 210 g. Saving is 60 g or 22.2%, pending performance checks.",
    compareCriteria: "geometry, specific stiffness and part economics",
    nextCourse:
      "11 Polymer Composites, Glass/Carbon Fiber Reinforcement & Nanocomposites",
    studyField: "automotive engineering or materials engineering",
    hashtags: [
      "#AutomotivePlastics",
      "#Lightweighting",
      "#MetalToPlastic",
      "#EVDesign",
    ],
    secondaryKeywords: [
      "automotive plastics lightweighting course",
      "metal to engineering polymer conversion",
      "rib layout deflection calculation",
      "tooling break-even automotive bracket",
    ],
  },
  {
    num: "26",
    code: "PP-26",
    track: "automotive_ev",
    trackLabel: "PLASTICS FOR AUTOMOBILES & ELECTRIC VEHICLES (EVS)",
    title:
      "Thermoplastic Composites for EV Battery Enclosures & Protective Covers",
    slug: "thermoplastic-composites-ev-battery-enclosures-covers",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-28/1d6a4860-e4f7-4672-8714-ec693cc44832.jpg",
    workplaceDecision:
      "Which protective cover concept should enter specialist validation?",
    role: "Battery enclosure design assistant",
    settings: "battery pack suppliers and composite design teams",
    deliverable: "cover comparison drawing and validation matrix",
    prereq:
      "materials fundamentals and the ability to read a component drawing",
    entryClaim: "a coupon impact result qualifies a battery pack",
    outcomes: [
      "Label cover, tray, perimeter seal and attachment interfaces.",
      "Rank glass and carbon reinforced candidates using directional test data.",
      "Overlay deflection maps on seal clearances and locate possible interference.",
      "Assign impact, ingress and thermal evidence gaps to qualified reviewers.",
    ],
    materials: "inert enclosure models and simulated impact maps",
    sessionFocuses: [
      "Enclosure architecture",
      "Composite comparison",
      "Interface review",
      "Validation planning",
    ],
    practiceQuestion:
      "A simulated cover deflects 3.4 mm near a component with 3.0 mm clearance. What does the review show?",
    practiceAnswer:
      "Potential interference is 0.4 mm. Escalate geometry and model assumptions for review.",
    compareCriteria: "impact evidence, sealing interfaces and mass budget",
    nextCourse:
      "27 Flame-Retardant & High-Voltage Insulating Polymers for Electric Vehicles",
    studyField: "automotive engineering or materials engineering",
    hashtags: [
      "#EVBatteryEnclosure",
      "#ThermoplasticComposites",
      "#ElectricVehicles",
      "#CompositeValidation",
    ],
    secondaryKeywords: [
      "EV battery enclosure composites course",
      "thermoplastic protective cover design",
      "deflection seal clearance overlay",
      "glass carbon reinforced battery tray",
    ],
  },
  {
    num: "27",
    code: "PP-27",
    track: "automotive_ev",
    trackLabel: "PLASTICS FOR AUTOMOBILES & ELECTRIC VEHICLES (EVS)",
    title:
      "Flame-Retardant & High-Voltage Insulating Polymers for Electric Vehicles",
    slug: "flame-retardant-high-voltage-insulating-polymers-ev",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-28/0fd074bd-e811-4633-8af8-e9438d245c0b.jpg",
    workplaceDecision:
      "Does a connector resin dossier justify the next qualification stage?",
    role: "Electrical materials documentation assistant",
    settings: "connector suppliers and electrical component engineering teams",
    deliverable: "connector material evidence register",
    prereq:
      "materials fundamentals and the ability to read a component drawing",
    entryClaim:
      "a flame rating establishes electrical insulation performance",
    outcomes: [
      "Map electrical separation and mechanical support features on an inert drawing.",
      "Compare material flammability reports by grade, colour and tested thickness.",
      "Distinguish tracking index from dielectric strength and record conditioning details.",
      "Flag missing component tests and route electrical decisions to a qualified engineer.",
    ],
    materials: "redacted material reports and connector drawings",
    sessionFocuses: [
      "Insulation functions",
      "Fire evidence",
      "Electrical evidence",
      "Qualification gaps",
    ],
    practiceQuestion:
      "A flame report lists 3 mm blue specimens. The drawing requires 1.5 mm orange material. What is missing?",
    practiceAnswer:
      "Evidence covering the specified thickness and colour, plus separate electrical and component qualification.",
    compareCriteria:
      "specimen thickness, tracking resistance and dielectric data",
    nextCourse:
      "12 Polymer Characterization & Lab Testing: MFI, Tensile, Impact & Thermal Analysis (DSC/TGA)",
    studyField: "automotive engineering or materials engineering",
    hashtags: [
      "#HighVoltagePolymers",
      "#FlameRetardantEV",
      "#EVInsulation",
      "#ElectricalSafety",
    ],
    secondaryKeywords: [
      "EV high-voltage insulating polymers course",
      "flame-retardant connector resin dossier",
      "CTI tracking index dielectric strength",
      "flammability specimen thickness colour",
    ],
  },
  {
    num: "28",
    code: "PP-28",
    track: "automotive_ev",
    trackLabel: "PLASTICS FOR AUTOMOBILES & ELECTRIC VEHICLES (EVS)",
    title:
      "Thermal Management Polymers: EV Cooling Systems, Housings & HVAC Ducting",
    slug: "thermal-management-polymers-ev-cooling-hvac-ducting",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-28/efe509f2-f6b8-4c4d-816f-f35ebbf0adf0.jpg",
    workplaceDecision:
      "Should a coolant housing and an air duct use the same grade?",
    role: "Thermal systems materials assistant",
    settings: "cooling module suppliers and vehicle HVAC teams",
    deliverable: "dual component recommendation with risk map",
    prereq:
      "materials fundamentals and the ability to read a component drawing",
    entryClaim: "high thermal conductivity proves fluid compatibility",
    outcomes: [
      "Identify liquid-contact and air-contact zones on a cooling circuit drawing.",
      "Compare conductivity and expansion data for filled and unfilled grades.",
      "Calculate mass and dimension changes after simulated coolant exposure.",
      "Compare joint movement against clearances after repeated temperature cycles.",
    ],
    materials: "coolant ageing data, duct layouts and temperature maps",
    sessionFocuses: [
      "System mapping",
      "Heat behaviour",
      "Fluid compatibility",
      "Component review",
    ],
    practiceQuestion:
      "A 200 mm housing grows 0.6% after conditioning. The assembly allows 1.0 mm movement. Check the margin.",
    practiceAnswer:
      "Growth is 1.2 mm. Available movement falls short by 0.2 mm.",
    compareCriteria: "fluid exposure, dimensional change and thermal cycling",
    nextCourse:
      "31 Under-the-Hood Heat-Resistant Plastics & Fuel/Battery Component Durability",
    studyField: "automotive engineering or materials engineering",
    hashtags: [
      "#EVThermalManagement",
      "#CoolingPolymers",
      "#VehicleHVAC",
      "#CoolantCompatibility",
    ],
    secondaryKeywords: [
      "EV thermal management polymers course",
      "coolant housing HVAC ducting materials",
      "thermal expansion fluid compatibility",
      "filled vs unfilled polymer conductivity",
    ],
  },
  {
    num: "29",
    code: "PP-29",
    track: "automotive_ev",
    trackLabel: "PLASTICS FOR AUTOMOBILES & ELECTRIC VEHICLES (EVS)",
    title:
      "Automotive Interior & Exterior Plastic Molding (Dashboards, Bumpers & Trim)",
    slug: "automotive-interior-exterior-plastic-molding-trim",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-28/ce907020-9e3d-43bd-b4c8-a6cce9fb1d19.jpg",
    workplaceDecision: "Which appearance defects require a trim lot to be held?",
    role: "Automotive trim quality inspector",
    settings: "trim moulders and vehicle assembly quality teams",
    deliverable: "appearance and fit inspection report",
    prereq:
      "materials fundamentals and the ability to read a component drawing",
    entryClaim: "cosmetic acceptance confirms dimensional fit",
    outcomes: [
      "Map appearance, impact and exposure needs across dashboards, bumpers and trim.",
      "Locate ribs, gates and weld lines on a supplied part drawing.",
      "Compare texture and colour to a master panel using supplied readings.",
      "Plot gap and flush deviations and trace affected cavities.",
    ],
    materials: "dashboard photos, bumper scans and inspection drawings",
    sessionFocuses: [
      "Component families",
      "Moulding features",
      "Appearance audit",
      "Fit assessment",
    ],
    practiceQuestion:
      "Trim gap target is 3.0 ± 0.4 mm. Readings are 2.5, 3.1 and 3.4 mm. Classify all three.",
    practiceAnswer:
      "2.5 mm fails low, 3.1 mm passes and 3.4 mm is on the inclusive upper limit.",
    compareCriteria: "surface finish, warpage and fit requirements",
    nextCourse: "14 Plastic Failure Analysis, Defect Diagnosis & Quality Control",
    studyField: "automotive engineering or materials engineering",
    hashtags: [
      "#AutomotiveTrim",
      "#BumperMolding",
      "#DashboardPlastics",
      "#GapAndFlushQC",
    ],
    secondaryKeywords: [
      "automotive interior exterior molding course",
      "dashboard bumper trim defect inspection",
      "gap and flush deviation tolerance",
      "master panel texture colour audit",
    ],
  },
  {
    num: "30",
    code: "PP-30",
    track: "automotive_ev",
    trackLabel: "PLASTICS FOR AUTOMOBILES & ELECTRIC VEHICLES (EVS)",
    title: "Structural Adhesives & Vibration-Damping Polymers for EV Assembly",
    slug: "structural-adhesives-vibration-damping-polymers-ev",
    poster:
      "https://prod.skill.jobs/media/django-summernote/2026-12-28/11ad2f62-b2ac-41d8-b2c8-7e2becd57bc3.jpg",
    workplaceDecision:
      "Which joint concept improves damping without weakening the bond?",
    role: "Joining process assistant",
    settings: "vehicle body shops and industrial bonding suppliers",
    deliverable: "joint concept comparison and follow-up test plan",
    prereq:
      "materials fundamentals and the ability to read a component drawing",
    entryClaim: "lower vibration alone proves a durable structural joint",
    outcomes: [
      "Compare shear and peel loading on two joint geometries.",
      "Trace preparation and cure evidence to individual coupon IDs.",
      "Calculate aged lap shear strength using overlap area and failure load.",
      "Compare resonance peak amplitudes at matched excitation and temperature.",
    ],
    materials: "lap-joint diagrams and recorded frequency sweeps",
    sessionFocuses: [
      "Joining principles",
      "Surface and cure history",
      "Strength retention",
      "Damping evaluation",
    ],
    practiceQuestion:
      "An overlap is 25 × 20 mm and fails at 4,000 N. An aged repeat fails at 3,000 N. Find nominal strengths and retention.",
    practiceAnswer:
      "8 and 6 MPa respectively, with 75% retention. Review failure surfaces before attributing cause.",
    compareCriteria: "joint geometry, aged strength and vibration response",
    nextCourse:
      "08 Industrial Adhesives, Coatings & Sealant Polymer Chemistry",
    studyField: "automotive engineering or materials engineering",
    hashtags: [
      "#StructuralAdhesives",
      "#EVAssembly",
      "#VibrationDamping",
      "#LapShearTest",
    ],
    secondaryKeywords: [
      "EV structural adhesives damping course",
      "lap shear strength aged retention",
      "shear vs peel joint geometry",
      "resonance peak vibration frequency sweep",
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
        `Draft ${indefinite(spec.deliverable)}. Link each recommendation to a record or a calculation.`,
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
    `${spec.code} (4 weeks, 24 hrs): ${spec.workplaceDecision} Build ${indefinite(spec.deliverable)} for ${spec.role.toLowerCase()} work in ${spec.settings}.`,
    275
  );
}

function buildDescription(spec: PolymerCourseSpec): string {
  const extraBlock = spec.extraNote ? `\n\n${spec.extraNote}` : "";
  return (
    `Skill Jobs | Polymers & Plastics — Course ${spec.num} / 32 (${spec.code} · ${spec.trackLabel})\n` +
    `Proposed Period: 4 weeks | Guided Study: 24 hours | Applied Work: 16 of 24 hours | Delivery: 8 × 3 hours\n` +
    `Schedule: Two three-hour sessions each week (Sessions 1–6: 1 hour instruction + 2 hours applied work; Sessions 7–8: same split for project preparation and review).\n\n` +
    `The Workplace Decision:\n` +
    `${spec.workplaceDecision}\n` +
    `In Bangladesh, ${spec.settings} are potential settings for this work. ${indefinite(spec.role.toLowerCase()).replace(/^a/, "A")} needs to connect ${spec.compareCriteria}. The course tests that skill through ${indefinite(spec.deliverable)}.\n\n` +
    `Who Should Join:\n` +
    `For students, early-career staff and working professionals with ${spec.prereq}. Learners should be able to read technical English and record measurements with units.\n\n` +
    `Entry Diagnostic:\n` +
    `Ask learners to challenge the claim that ${spec.entryClaim}. Give them ten minutes to name the missing evidence and one possible consequence of accepting the claim. If they cannot identify a check, model a comparison using two labelled records.\n\n` +
    `Practical Advantage:\n` +
    `Learners work with ${spec.materials}. They submit ${indefinite(spec.deliverable)}, then exchange files with a peer who must reproduce the decision from the recorded evidence.\n\n` +
    `Session 5 — Practice Case:\n` +
    `${spec.practiceQuestion}\n` +
    `Tutor's Answer Guide: ${spec.practiceAnswer}\n\n` +
    `Classroom and Lab Preparation:\n` +
    `Provide ${spec.materials}, a spreadsheet and a blank decision log. Prepare two comparable records and one incomplete record. Label each with a source, sample ID and date. Use simulated data where factory records are unavailable.\n\n` +
    `Individual Capstone Assignment (${spec.workplaceDecision}):\n` +
    `Act as the ${spec.role.toLowerCase()}. Prepare ${indefinite(spec.deliverable)} for a technical supervisor. Compare two options against ${spec.compareCriteria}. Include the source records, identify an unresolved question and recommend a next step. Explain why the alternative was set aside.\n` +
    `Oral Defence (5 minutes): The reviewer will ask whether ${spec.entryClaim}. Refer to the evidence and state what would reverse your decision.\n\n` +
    `Assessment Rubric (100 Marks):\n` +
    `• Concept check (15 marks): Explain three relevant concepts and give an example of each (5 each).\n` +
    `• Applied portfolio (30 marks): Four session records (5 each), worked case (5) and revised case (5).\n` +
    `• Capstone (40 marks): Traceable inputs, correct analysis, comparison and justified action (10 each).\n` +
    `• Oral defence (15 marks): Explain reasoning, challenge an assumption and respond to a changed condition (5 each).\n` +
    `Proposed pass rule: At least 60/100 overall and 24/40 on the capstone. Resubmit missing evidence with a correction log before reassessment.\n\n` +
    `Further Study:\n` +
    `Next course: ${spec.nextCourse}\n` +
    `Explore diploma or degree options in ${spec.studyField}. Admission and credit decisions rest with the receiving institution.` +
    extraBlock +
    `\n\nSafety & Planning Status:\n` +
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
      note: spec.extraNote
        ? `${spec.extraNote} Proposed delivery only; no salary or guaranteed job statistics claimed.`
        : "Proposed delivery only; equipment access, instructors, credentials, employer participation and fees require confirmation. No salary or guaranteed job statistics claimed.",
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
      summary: `Prepares learners for ${spec.role.toLowerCase()} pathways in ${spec.settings} across Bangladesh and export-oriented supply chains.`,
      content:
        `Target role: ${spec.role} in ${spec.settings}.\n\n` +
        `This course centers on a real workplace decision ("${spec.workplaceDecision}") and builds evidence-based judgement around ${spec.compareCriteria}. Completing ${indefinite(spec.deliverable)} and a five-minute peer/reviewer defence demonstrates practical readiness for technical support roles across Bangladesh's plastics, packaging, and automotive/EV manufacturing ecosystem.`,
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
        `As part of Skill Jobs' Polymers & Plastics curriculum series (${spec.code} / 32), this proposal sits alongside Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms. Learners work through peer-reviewed desk exercises, prepared samples, and recorded demonstrations without requiring live synthesis, machinery operation, energized systems, combustion, or chemical exposure.\n\nEquipment access, instructors, credentials, employer participation, and platform access depend on confirmed batch design and institutional approval rather than automatic access.`,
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
      summary: `Proposed support includes a CV review, a mock interview for ${indefinite(spec.role.toLowerCase())} role, and an alumni portfolio review after 30 days.`,
      content:
        `Proposed Skill Jobs and alumni support for ${spec.code} includes:\n` +
        `• CV review highlighting applied records, calculations, and the ${spec.deliverable}\n` +
        `• Mock interview focused on ${indefinite(spec.role.toLowerCase())} role\n` +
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
        "packaging and EV mock interview BD",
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
        `Export-facing ${spec.settings} routinely compare supplier data sheets across different standards, units, and reporting formats. This course addresses the practical gap between memorizing theory and verifying traceable evidence before making technical decisions.\n\nFor export or international supplier work, adapt the ${spec.deliverable} to a buyer's units, reporting language, and acceptance criteria. Always confirm the current specification before using it at work.` +
        (spec.extraNote ? `\n\n${spec.extraNote}` : ""),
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
        "export plastic packaging compliance",
        "EV polymer international specs",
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
        `Academic progression: Explore diploma or degree options in ${spec.studyField}. Admission and credit decisions rest with the receiving institution.` +
        (spec.extraNote ? `\n\n${spec.extraNote}` : ""),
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
        `how to prepare ${indefinite(spec.deliverable)} for ${spec.settings}`,
      ],
      hashtags: cleanHashtags,
      seoMetaTitle: truncateTo(
        `${spec.title.split(":")[0]} (${spec.code}) | Skill Jobs`,
        70
      ),
      seoMetaDescription: truncateTo(
        `Proposed 4-week (24-hr) ${spec.trackLabel} course: ${spec.workplaceDecision} Build ${indefinite(spec.deliverable)} for ${spec.role.toLowerCase()} roles.`,
        160
      ),
    },
    completedSectionsCount: 6,
    needsReviewCount: 0,
  };
}

function getDesignation(track: TrackKey): string {
  if (track === "material_science") {
    return "Plastic & Material Science Specialist (Proposed)";
  }
  if (track === "packaging") {
    return "Plastic Packaging Specialist (Proposed)";
  }
  return "Automotive & EV Polymers Specialist (Proposed)";
}

async function main() {
  if (POLYMER_COURSES.length !== 15) {
    throw new Error(`Expected 15 courses, found ${POLYMER_COURSES.length}`);
  }

  // Verify unique slugs, codes, and posters
  const slugSet = new Set<string>();
  const codeSet = new Set<string>();
  const posterSet = new Set<string>();
  for (const c of POLYMER_COURSES) {
    if (slugSet.has(c.slug)) throw new Error(`Duplicate slug: ${c.slug}`);
    if (codeSet.has(c.code)) throw new Error(`Duplicate code: ${c.code}`);
    if (posterSet.has(c.poster)) {
      throw new Error(`Duplicate poster URL on ${c.code}: ${c.poster}`);
    }
    slugSet.add(c.slug);
    codeSet.add(c.code);
    posterSet.add(c.poster);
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

    const level = spec.track === "packaging" ? "Beginner" : "Intermediate";

    const payload = {
      title: spec.title,
      slug: spec.slug,
      shortDescription: buildShortDescription(spec),
      description: buildDescription(spec),
      thumbnail: spec.poster,
      categoryId: "00000000-0000-0000-0000-000000000000", // replaced after category lookup
      instructorName: "To Be Announced",
      instructorDesignation: getDesignation(spec.track),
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
        "Students building applied polymer, packaging, or EV component decision-making skills",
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
      `Saved [${spec.code} | ${spec.num}/30]: ${saved.title} (${saved.level})`
    );
  }

  console.log(
    `\nSuccessfully saved all ${results.length} Polymers & Plastics courses (PP-16 to PP-30) into "${category.name}"!`
  );
}

main()
  .catch((err) => {
    console.error("Failed to add Polymers & Plastics courses (16–30):", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
