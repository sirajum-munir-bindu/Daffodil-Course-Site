import ExcelJS from "exceljs";
import { formatPrice, getAbsoluteUrl } from "@/lib/utils";
import type { CurriculumModule } from "@/types";

export interface ExportCourseRow {
  title: string;
  slug: string;
  shortDescription: string;
  categoryName: string;
  categorySlug: string;
  instructorName: string;
  instructorDesignation: string | null;
  duration: string;
  level: string;
  courseType: string;
  language: string;
  price: number | null;
  isPublished?: boolean;
  isFeatured?: boolean;
  enrollmentUrl: string | null;
  learningOutcomes: string[];
  curriculum: CurriculumModule[];
  updatedAt: string;
}

/**
 * Neutralizes spreadsheet formula injection (CWE-1236) and formats a valid RFC 4180 CSV cell.
 */
export function escapeCsvCell(value: string | number | boolean | null | undefined): string {
  if (value === null || value === undefined) return "";
  let str = String(value).replace(/\r\n/g, " ").replace(/[\r\n]/g, " ");
  if (/^[=+\-@\t]/.test(str)) {
    str = `'${str}`;
  }
  if (/[",]/.test(str)) {
    str = `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function formatCurriculumSummary(curriculum: CurriculumModule[]): string {
  return curriculum
    .map((mod) => {
      const dur = mod.duration ? ` (${mod.duration})` : "";
      const topics = mod.topics.join(", ");
      return `${mod.title}${dur}: ${topics}`;
    })
    .join(" | ");
}

export function buildCoursesCsv(
  rows: ExportCourseRow[],
  options: { currencySymbol?: string; includeAdminFields?: boolean } = {}
): string {
  const currencySymbol = options.currencySymbol ?? "৳";
  const includeAdmin = options.includeAdminFields ?? false;

  const headers = [
    "#",
    "Title",
    "Slug",
    "Course URL",
    "API URL",
    "Category",
    "Instructor",
    "Instructor Designation",
    "Duration",
    "Level",
    "Format",
    "Language",
    "Tuition",
    ...(includeAdmin ? ["Status", "Featured"] : []),
    "Enrollment URL",
    "Short Description",
    "Learning Outcomes",
    "Curriculum Modules",
    "Updated At",
  ];

  const lines = [headers.map(escapeCsvCell).join(",")];

  rows.forEach((row, idx) => {
    const updatedDate = new Date(row.updatedAt);
    const formattedDate = Number.isNaN(updatedDate.getTime())
      ? row.updatedAt
      : updatedDate.toISOString().slice(0, 10);

    const cells: Array<string | number | null | undefined> = [
      idx + 1,
      row.title,
      row.slug,
      getAbsoluteUrl(`/courses/${row.slug}`),
      getAbsoluteUrl(`/api/courses/${row.slug}`),
      row.categoryName,
      row.instructorName,
      row.instructorDesignation || "",
      row.duration,
      row.level,
      row.courseType,
      row.language,
      formatPrice(row.price, currencySymbol),
      ...(includeAdmin
        ? [row.isPublished ? "Published" : "Draft", row.isFeatured ? "Yes" : "No"]
        : []),
      row.enrollmentUrl || "",
      row.shortDescription,
      row.learningOutcomes.join(" | "),
      formatCurriculumSummary(row.curriculum),
      formattedDate,
    ];

    lines.push(cells.map(escapeCsvCell).join(","));
  });

  // Prepend UTF-8 BOM so Excel renders Bengali/Unicode symbols cleanly
  return "\uFEFF" + lines.join("\r\n");
}

export async function buildCoursesExcelBuffer(
  rows: ExportCourseRow[],
  options: { currencySymbol?: string; includeAdminFields?: boolean } = {}
): Promise<Buffer> {
  const currencySymbol = options.currencySymbol ?? "৳";
  const includeAdmin = options.includeAdminFields ?? false;

  const workbook = new ExcelJS.Workbook();
  workbook.creator = "Skill Jobs Course Platform";
  workbook.created = new Date();

  const sheet = workbook.addWorksheet("Courses", {
    views: [{ state: "frozen", ySplit: 1 }],
  });

  sheet.columns = [
    { header: "#", key: "index", width: 6 },
    { header: "Title", key: "title", width: 42 },
    { header: "Slug", key: "slug", width: 34 },
    { header: "Course URL", key: "courseUrl", width: 52 },
    { header: "Category", key: "category", width: 30 },
    { header: "Instructor", key: "instructor", width: 24 },
    { header: "Instructor Designation", key: "designation", width: 28 },
    { header: "Duration", key: "duration", width: 14 },
    { header: "Level", key: "level", width: 16 },
    { header: "Format", key: "format", width: 16 },
    { header: "Language", key: "language", width: 18 },
    { header: "Tuition", key: "tuition", width: 16 },
    ...(includeAdmin
      ? [
          { header: "Status", key: "status", width: 12 },
          { header: "Featured", key: "featured", width: 10 },
        ]
      : []),
    { header: "Enrollment URL", key: "enrollmentUrl", width: 38 },
    { header: "Short Description", key: "shortDescription", width: 48 },
    { header: "Learning Outcomes", key: "outcomes", width: 52 },
    { header: "Curriculum Modules", key: "curriculum", width: 60 },
    { header: "Updated At", key: "updatedAt", width: 14 },
  ];

  const headerRow = sheet.getRow(1);
  headerRow.font = { bold: true, color: { argb: "FFFFFFFF" }, size: 11 };
  headerRow.fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: "FF1D4ED8" },
  };
  headerRow.alignment = { vertical: "middle", horizontal: "left" };
  headerRow.height = 24;

  rows.forEach((row, idx) => {
    const updatedDate = new Date(row.updatedAt);
    const formattedDate = Number.isNaN(updatedDate.getTime())
      ? row.updatedAt
      : updatedDate.toISOString().slice(0, 10);

    const courseUrl = getAbsoluteUrl(`/courses/${row.slug}`);
    const excelRow = sheet.addRow({
      index: idx + 1,
      title: row.title,
      slug: row.slug,
      courseUrl,
      category: row.categoryName,
      instructor: row.instructorName,
      designation: row.instructorDesignation || "",
      duration: row.duration,
      level: row.level,
      format: row.courseType,
      language: row.language,
      tuition: formatPrice(row.price, currencySymbol),
      ...(includeAdmin
        ? {
            status: row.isPublished ? "Published" : "Draft",
            featured: row.isFeatured ? "Yes" : "No",
          }
        : {}),
      enrollmentUrl: row.enrollmentUrl || "",
      shortDescription: row.shortDescription,
      outcomes: row.learningOutcomes.join(" | "),
      curriculum: formatCurriculumSummary(row.curriculum),
      updatedAt: formattedDate,
    });

    excelRow.getCell("courseUrl").value = { text: courseUrl, hyperlink: courseUrl };
    excelRow.getCell("courseUrl").font = {
      color: { argb: "FF1D4ED8" },
      underline: true,
    };
    excelRow.alignment = { vertical: "top", wrapText: false };
  });

  const buffer = await workbook.xlsx.writeBuffer();
  return Buffer.from(buffer);
}
