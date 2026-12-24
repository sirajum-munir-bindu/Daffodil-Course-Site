import ExcelJS from "exceljs";
import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { getAllEnrollmentsForExport } from "@/lib/queries/enrollments";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { error } = await requireAdminApi();
  if (error) return error;

  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get("q") || undefined;
    const courseId = searchParams.get("courseId") || undefined;

    const enrollments = await getAllEnrollmentsForExport({ q, courseId });

    const workbook = new ExcelJS.Workbook();
    workbook.creator = "Skill Jobs Course Platform";
    workbook.created = new Date();

    const sheet = workbook.addWorksheet("Enrollments", {
      views: [{ state: "frozen", ySplit: 1 }],
    });

    sheet.columns = [
      { header: "#", key: "index", width: 6 },
      { header: "Name", key: "name", width: 26 },
      { header: "Email", key: "email", width: 32 },
      { header: "Phone Number", key: "phone", width: 20 },
      { header: "Course", key: "courseTitle", width: 40 },
      { header: "Submitted At", key: "createdAt", width: 24 },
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

    enrollments.forEach((row, idx) => {
      const submittedDate = new Date(row.createdAt);
      const formattedDate = Number.isNaN(submittedDate.getTime())
        ? row.createdAt
        : submittedDate.toISOString().replace("T", " ").slice(0, 19) + " UTC";

      const excelRow = sheet.addRow({
        index: idx + 1,
        name: row.name,
        email: row.email,
        phone: row.phone,
        courseTitle: row.courseTitle,
        createdAt: formattedDate,
      });

      // Keep phone numbers explicitly formatted as text so leading zeros / '+' are preserved
      excelRow.getCell("phone").numFmt = "@";
      excelRow.alignment = { vertical: "middle" };
    });

    const buffer = await workbook.xlsx.writeBuffer();
    const dateStamp = new Date().toISOString().slice(0, 10);
    const filename = `course-enrollments-${dateStamp}.xlsx`;

    return new NextResponse(Buffer.from(buffer), {
      status: 200,
      headers: {
        "Content-Type":
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    console.error("Enrollment Excel export error:", err);
    return NextResponse.json(
      { error: "Failed to export enrollments to Excel." },
      { status: 500 }
    );
  }
}
