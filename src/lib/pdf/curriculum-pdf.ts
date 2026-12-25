import fs from "node:fs/promises";
import path from "node:path";
import {
  PDFDocument,
  PDFName,
  PDFString,
  rgb,
  StandardFonts,
  type PDFFont,
  type PDFImage,
  type PDFPage,
} from "pdf-lib";
import type { CourseDetailData } from "@/types";

const PAGE_WIDTH = 595.28; // A4 pt
const PAGE_HEIGHT = 841.89; // A4 pt
const MARGIN_X = 44;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_X * 2;
const BOTTOM_LIMIT = 54;

const COLORS = {
  navy: rgb(0.059, 0.09, 0.165), // #0f172a
  blue: rgb(0.114, 0.306, 0.847), // #1d4ed8
  blueSoft: rgb(0.937, 0.965, 1.0), // #eff6ff
  blueBorder: rgb(0.749, 0.859, 0.996), // #bfdbfe
  slate900: rgb(0.059, 0.09, 0.165),
  slate700: rgb(0.2, 0.255, 0.333),
  slate500: rgb(0.392, 0.455, 0.545),
  slate300: rgb(0.796, 0.835, 0.882),
  slate200: rgb(0.886, 0.91, 0.941),
  slate50: rgb(0.973, 0.98, 0.988),
  white: rgb(1, 1, 1),
  emerald: rgb(0.024, 0.588, 0.412),
};

const CONTACT_INFO = {
  name: "Monwarul Islam Rebel",
  roles: [
    "Head of Industrial Linkage, Industrial Innovation Center, Daffodil International University",
    "Head of Business at DRC, Skilljobs, Daffodil Group",
    "Coordinator: Industry Programs, Daffodil Solar, EV, Battery & Recycling Industry",
  ],
  phone: "01780362222",
  email: "ril@daffodilvarsity.edu.bd",
};

/**
 * Standard Helvetica only supports WinAnsi characters.
 * Normalize common punctuation and strip unsupported scripts (e.g. Bengali
 * parenthetical subtitles) cleanly so PDF rendering never throws.
 */
function sanitizePdfText(input: string): string {
  const normalized = input
    .replace(/\r\n/g, "\n")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/\u2022/g, "-")
    .replace(/\u00A0/g, " ")
    .replace(/\u09F3/g, "BDT ")
    .replace(/\u2026/g, "...");

  // Remove empty parentheses left if a non-Latin subtitle is stripped
  const stripped = normalized
    .replace(/[^\x09\x0A\x20-\x7E\xA1-\xFF]/g, "")
    .replace(/\(\s*\)/g, "")
    .replace(/[ \t]{2,}/g, " ");

  return stripped
    .split("\n")
    .map((line) => line.trim())
    .join("\n");
}

function wrapText(
  text: string,
  font: PDFFont,
  fontSize: number,
  maxWidth: number
): string[] {
  const safe = sanitizePdfText(text);
  const paragraphs = safe.split("\n");
  const lines: string[] = [];

  for (const para of paragraphs) {
    if (!para) {
      lines.push("");
      continue;
    }

    const words = para.split(/\s+/).filter(Boolean);
    let currentLine = "";

    for (const word of words) {
      const candidate = currentLine ? `${currentLine} ${word}` : word;
      if (font.widthOfTextAtSize(candidate, fontSize) <= maxWidth) {
        currentLine = candidate;
      } else {
        if (currentLine) {
          lines.push(currentLine);
          currentLine = word;
        } else {
          // Single very long token: break conservatively by char
          let chunk = "";
          for (const ch of word) {
            if (font.widthOfTextAtSize(chunk + ch, fontSize) <= maxWidth) {
              chunk += ch;
            } else {
              if (chunk) lines.push(chunk);
              chunk = ch;
            }
          }
          currentLine = chunk;
        }
      }
    }
    if (currentLine) {
      lines.push(currentLine);
    }
  }

  // Collapse leading/trailing blank lines
  while (lines.length && lines[0] === "") lines.shift();
  while (lines.length && lines[lines.length - 1] === "") lines.pop();
  return lines;
}

function addUriLinkAnnotation(
  pdfDoc: PDFDocument,
  page: PDFPage,
  rect: [number, number, number, number],
  uri: string
) {
  const linkAnnot = pdfDoc.context.obj({
    Type: "Annot",
    Subtype: "Link",
    Rect: rect,
    Border: [0, 0, 0],
    A: {
      Type: "Action",
      S: "URI",
      URI: PDFString.of(uri),
    },
  });
  const linkRef = pdfDoc.context.register(linkAnnot);
  const annots = page.node.lookup(PDFName.of("Annots"));
  if (annots && "push" in annots && typeof annots.push === "function") {
    (annots as { push: (v: unknown) => void }).push(linkRef);
  } else {
    page.node.set(PDFName.of("Annots"), pdfDoc.context.obj([linkRef]));
  }
}

async function loadContactPhoto(pdfDoc: PDFDocument): Promise<PDFImage | null> {
  try {
    const absolutePath = path.join(
      process.cwd(),
      "public",
      "images",
      "contacts",
      "monwarul-islam-rebel.jpg"
    );
    const bytes = await fs.readFile(absolutePath);
    return await pdfDoc.embedJpg(bytes);
  } catch {
    return null;
  }
}

export async function generateCurriculumPdf(course: CourseDetailData): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  pdfDoc.setTitle(`${course.title} - Curriculum | Skill Jobs`);
  pdfDoc.setAuthor("Skill Jobs");
  pdfDoc.setSubject("Course Curriculum");

  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const contactPhoto = await loadContactPhoto(pdfDoc);

  let page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  let cursorY = PAGE_HEIGHT;

  function startNewPage() {
    page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
    // Thin top accent bar on continuation pages
    page.drawRectangle({
      x: 0,
      y: PAGE_HEIGHT - 6,
      width: PAGE_WIDTH,
      height: 6,
      color: COLORS.blue,
    });
    cursorY = PAGE_HEIGHT - 44;
  }

  function ensureSpace(requiredHeight: number) {
    if (cursorY - requiredHeight < BOTTOM_LIMIT) {
      startNewPage();
    }
  }

  // ---------- 1. Header Banner with Course Name ----------
  const titleLines = wrapText(course.title, fontBold, 21, CONTENT_WIDTH - 40);
  const titleLineHeight = 27;
  const subLines = wrapText(course.shortDescription, fontRegular, 10, CONTENT_WIDTH - 40);
  const subLineHeight = 14.5;

  const bannerHeight =
    26 + // top padding + brand line
    20 +
    titleLines.length * titleLineHeight +
    8 +
    subLines.length * subLineHeight +
    28 + // meta row
    22;

  page.drawRectangle({
    x: 0,
    y: PAGE_HEIGHT - bannerHeight,
    width: PAGE_WIDTH,
    height: bannerHeight,
    color: COLORS.navy,
  });
  page.drawRectangle({
    x: 0,
    y: PAGE_HEIGHT - bannerHeight,
    width: PAGE_WIDTH,
    height: 4,
    color: COLORS.blue,
  });

  let y = PAGE_HEIGHT - 30;
  page.drawText("SKILL JOBS  |  COURSE CURRICULUM", {
    x: MARGIN_X,
    y,
    size: 8.5,
    font: fontBold,
    color: rgb(0.576, 0.773, 0.992),
  });

  const catLabel = sanitizePdfText(course.category.name).toUpperCase();
  const catWidth = fontBold.widthOfTextAtSize(catLabel, 8);
  page.drawText(catLabel, {
    x: PAGE_WIDTH - MARGIN_X - catWidth,
    y,
    size: 8,
    font: fontBold,
    color: rgb(0.522, 0.937, 0.675),
  });

  y -= 28;
  for (const line of titleLines) {
    page.drawText(line, {
      x: MARGIN_X,
      y,
      size: 21,
      font: fontBold,
      color: COLORS.white,
    });
    y -= titleLineHeight;
  }

  y -= 4;
  for (const line of subLines) {
    page.drawText(line, {
      x: MARGIN_X,
      y,
      size: 10,
      font: fontRegular,
      color: rgb(0.796, 0.835, 0.882),
    });
    y -= subLineHeight;
  }

  y -= 10;
  const metaItems = [
    `Duration: ${sanitizePdfText(course.duration)}`,
    `Level: ${sanitizePdfText(course.level)}`,
    `Format: ${sanitizePdfText(course.courseType)}`,
    `Language: ${sanitizePdfText(course.language)}`,
  ];
  const metaText = metaItems.join("    |    ");
  page.drawText(metaText, {
    x: MARGIN_X,
    y,
    size: 8.8,
    font: fontBold,
    color: rgb(0.886, 0.91, 0.941),
  });

  cursorY = PAGE_HEIGHT - bannerHeight - 28;

  // Helper for section headers
  function drawSectionHeading(title: string, subtitle?: string) {
    ensureSpace(42);
    page.drawRectangle({
      x: MARGIN_X,
      y: cursorY - 2,
      width: 4,
      height: 16,
      color: COLORS.blue,
    });
    page.drawText(title, {
      x: MARGIN_X + 12,
      y: cursorY + 1,
      size: 13.5,
      font: fontBold,
      color: COLORS.slate900,
    });
    if (subtitle) {
      const sw = fontRegular.widthOfTextAtSize(subtitle, 9);
      page.drawText(subtitle, {
        x: PAGE_WIDTH - MARGIN_X - sw,
        y: cursorY + 2,
        size: 9,
        font: fontRegular,
        color: COLORS.slate500,
      });
    }
    cursorY -= 12;
    page.drawLine({
      start: { x: MARGIN_X, y: cursorY },
      end: { x: PAGE_WIDTH - MARGIN_X, y: cursorY },
      thickness: 0.75,
      color: COLORS.slate200,
    });
    cursorY -= 16;
  }

  // ---------- 2. Course Overview ----------
  drawSectionHeading("Course Overview");

  const overviewLines = wrapText(course.description, fontRegular, 9.6, CONTENT_WIDTH);
  for (const line of overviewLines) {
    if (line === "") {
      cursorY -= 6;
      continue;
    }
    ensureSpace(15);
    const isBullet = line.startsWith("- ");
    page.drawText(line, {
      x: isBullet ? MARGIN_X + 10 : MARGIN_X,
      y: cursorY,
      size: 9.6,
      font: fontRegular,
      color: COLORS.slate700,
    });
    cursorY -= 13.8;
  }

  // Small gap before curriculum
  cursorY -= 16;

  // ---------- 3. Course Curriculum ----------
  const modCountLabel =
    course.curriculum.length > 0
      ? `${course.curriculum.length} ${course.curriculum.length === 1 ? "Module" : "Modules"}`
      : undefined;
  drawSectionHeading("Course Curriculum", modCountLabel);

  if (course.curriculum.length === 0) {
    ensureSpace(26);
    page.drawText("Detailed curriculum modules will be updated soon.", {
      x: MARGIN_X,
      y: cursorY,
      size: 9.6,
      font: fontRegular,
      color: COLORS.slate500,
    });
    cursorY -= 20;
  } else {
    for (let i = 0; i < course.curriculum.length; i++) {
      const mod = course.curriculum[i];
      const badgeLabel = mod.duration?.trim()
        ? sanitizePdfText(mod.duration.trim())
        : `Module ${i + 1}`;
      const modTitle = sanitizePdfText(mod.title);
      const wrappedTopics = mod.topics.flatMap((topic) =>
        wrapText(topic, fontRegular, 8.8, CONTENT_WIDTH - 42).map((l, idx) => ({
          text: l,
          isFirst: idx === 0,
        }))
      );

      const headerH = 21;
      const topicsH = wrappedTopics.length * 11.6 + 6;
      const cardH = headerH + topicsH + 4;

      ensureSpace(cardH + 6);

      const cardTop = cursorY;
      const cardBottom = cardTop - cardH;

      // Card container
      page.drawRectangle({
        x: MARGIN_X,
        y: cardBottom,
        width: CONTENT_WIDTH,
        height: cardH,
        color: COLORS.white,
        borderColor: COLORS.slate200,
        borderWidth: 0.75,
      });

      // Header band
      page.drawRectangle({
        x: MARGIN_X + 0.5,
        y: cardTop - headerH,
        width: CONTENT_WIDTH - 1,
        height: headerH - 0.5,
        color: COLORS.slate50,
      });
      page.drawLine({
        start: { x: MARGIN_X, y: cardTop - headerH },
        end: { x: PAGE_WIDTH - MARGIN_X, y: cardTop - headerH },
        thickness: 0.6,
        color: COLORS.slate200,
      });

      // Day / Duration pill
      const badgeTextWidth = fontBold.widthOfTextAtSize(badgeLabel.toUpperCase(), 7.2);
      const badgeW = Math.max(44, badgeTextWidth + 12);
      page.drawRectangle({
        x: MARGIN_X + 9,
        y: cardTop - headerH + 4,
        width: badgeW,
        height: 13,
        color: COLORS.blueSoft,
        borderColor: COLORS.blueBorder,
        borderWidth: 0.6,
      });
      page.drawText(badgeLabel.toUpperCase(), {
        x: MARGIN_X + 9 + (badgeW - badgeTextWidth) / 2,
        y: cardTop - headerH + 7.9,
        size: 7.2,
        font: fontBold,
        color: COLORS.blue,
      });

      // Module title (truncate safely if ultra-long so it never overflows)
      const titleMaxW = CONTENT_WIDTH - badgeW - 30;
      const titleWrapped = wrapText(modTitle, fontBold, 9.6, titleMaxW);
      page.drawText(titleWrapped[0] || modTitle, {
        x: MARGIN_X + 9 + badgeW + 9,
        y: cardTop - headerH + 7.2,
        size: 9.6,
        font: fontBold,
        color: COLORS.slate900,
      });

      // Topic lines
      let ty = cardTop - headerH - 12;
      for (const topicLine of wrappedTopics) {
        if (topicLine.isFirst) {
          page.drawCircle({
            x: MARGIN_X + 17,
            y: ty + 2.8,
            size: 1.5,
            color: COLORS.blue,
          });
        }
        page.drawText(topicLine.text, {
          x: MARGIN_X + 25,
          y: ty,
          size: 8.8,
          font: fontRegular,
          color: COLORS.slate700,
        });
        ty -= 11.6;
      }

      cursorY = cardBottom - 6;
    }
  }

  // ---------- 4. Contact & Details Card at the End ----------
  cursorY -= 18;
  const contactCardHeight = 132;
  ensureSpace(contactCardHeight + 44);

  drawSectionHeading("Contact & Details");

  const cardTop = cursorY;
  const cardBottom = cardTop - contactCardHeight;

  page.drawRectangle({
    x: MARGIN_X,
    y: cardBottom,
    width: CONTENT_WIDTH,
    height: contactCardHeight,
    color: COLORS.slate50,
    borderColor: COLORS.slate300,
    borderWidth: 0.9,
  });

  // Left blue accent bar
  page.drawRectangle({
    x: MARGIN_X,
    y: cardBottom,
    width: 4.5,
    height: contactCardHeight,
    color: COLORS.blue,
  });

  // Portrait frame
  const photoBoxW = 88;
  const photoBoxH = 108;
  const photoX = MARGIN_X + 18;
  const photoY = cardBottom + (contactCardHeight - photoBoxH) / 2;

  page.drawRectangle({
    x: photoX - 2,
    y: photoY - 2,
    width: photoBoxW + 4,
    height: photoBoxH + 4,
    color: COLORS.white,
    borderColor: COLORS.slate300,
    borderWidth: 0.8,
  });

  if (contactPhoto) {
    const scale = Math.min(
      photoBoxW / contactPhoto.width,
      photoBoxH / contactPhoto.height
    );
    const drawW = contactPhoto.width * scale;
    const drawH = contactPhoto.height * scale;
    const drawX = photoX + (photoBoxW - drawW) / 2;
    const drawY = photoY + (photoBoxH - drawH) / 2;
    page.drawImage(contactPhoto, {
      x: drawX,
      y: drawY,
      width: drawW,
      height: drawH,
    });
  } else {
    page.drawText("MR", {
      x: photoX + 31,
      y: photoY + 50,
      size: 22,
      font: fontBold,
      color: COLORS.blue,
    });
  }

  // Contact text details
  const infoX = photoX + photoBoxW + 20;
  const infoMaxW = PAGE_WIDTH - MARGIN_X - infoX - 16;
  let iy = cardTop - 22;

  page.drawText(CONTACT_INFO.name, {
    x: infoX,
    y: iy,
    size: 13.5,
    font: fontBold,
    color: COLORS.slate900,
  });
  iy -= 15;

  for (const role of CONTACT_INFO.roles) {
    const rLines = wrapText(role, fontRegular, 8.6, infoMaxW);
    for (const rl of rLines) {
      page.drawText(rl, {
        x: infoX,
        y: iy,
        size: 8.6,
        font: fontRegular,
        color: COLORS.slate700,
      });
      iy -= 11.6;
    }
    iy -= 2.5;
  }

  // Divider line before phone & email
  iy -= 4;
  page.drawLine({
    start: { x: infoX, y: iy },
    end: { x: PAGE_WIDTH - MARGIN_X - 16, y: iy },
    thickness: 0.6,
    color: COLORS.slate300,
  });
  iy -= 15;

  const phonePrefix = "Phone: ";
  const phonePrefixW = fontBold.widthOfTextAtSize(phonePrefix, 9.2);
  page.drawText(phonePrefix, {
    x: infoX,
    y: iy,
    size: 9.2,
    font: fontBold,
    color: COLORS.slate900,
  });
  const phoneTextW = fontBold.widthOfTextAtSize(CONTACT_INFO.phone, 9.2);
  page.drawText(CONTACT_INFO.phone, {
    x: infoX + phonePrefixW,
    y: iy,
    size: 9.2,
    font: fontBold,
    color: COLORS.blue,
  });
  addUriLinkAnnotation(
    pdfDoc,
    page,
    [infoX + phonePrefixW, iy - 2, infoX + phonePrefixW + phoneTextW, iy + 10],
    `tel:${CONTACT_INFO.phone}`
  );

  iy -= 14;
  const emailPrefix = "Email: ";
  const emailPrefixW = fontBold.widthOfTextAtSize(emailPrefix, 9.2);
  page.drawText(emailPrefix, {
    x: infoX,
    y: iy,
    size: 9.2,
    font: fontBold,
    color: COLORS.slate900,
  });
  const emailTextW = fontBold.widthOfTextAtSize(CONTACT_INFO.email, 9.2);
  page.drawText(CONTACT_INFO.email, {
    x: infoX + emailPrefixW,
    y: iy,
    size: 9.2,
    font: fontBold,
    color: COLORS.blue,
  });
  addUriLinkAnnotation(
    pdfDoc,
    page,
    [infoX + emailPrefixW, iy - 2, infoX + emailPrefixW + emailTextW, iy + 10],
    `mailto:${CONTACT_INFO.email}`
  );

  // ---------- 5. Page Footers ----------
  const pages = pdfDoc.getPages();
  pages.forEach((p, idx) => {
    p.drawLine({
      start: { x: MARGIN_X, y: 38 },
      end: { x: PAGE_WIDTH - MARGIN_X, y: 38 },
      thickness: 0.5,
      color: COLORS.slate200,
    });
    p.drawText("Skill Jobs  |  Course Curriculum", {
      x: MARGIN_X,
      y: 25,
      size: 7.5,
      font: fontRegular,
      color: COLORS.slate500,
    });
    const pageLabel = `Page ${idx + 1} of ${pages.length}`;
    const labelW = fontRegular.widthOfTextAtSize(pageLabel, 7.5);
    p.drawText(pageLabel, {
      x: PAGE_WIDTH - MARGIN_X - labelW,
      y: 25,
      size: 7.5,
      font: fontRegular,
      color: COLORS.slate500,
    });
  });

  return pdfDoc.save();
}
