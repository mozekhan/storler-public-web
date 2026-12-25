// Generates public/docs/Storler-User-Manual.pdf directly from lib/user-manual-data.json
// Uses pdfkit from storler-server so storler-public-web adds zero runtime dependencies.
import fs from "fs";
import path from "path";
import { createRequire } from "module";

const require = createRequire(import.meta.url);
const PDFDocument = require(
  path.resolve(
    process.cwd(),
    "../../storler-server/Store-Management-Server/node_modules/pdfkit"
  )
);

const rootDir = process.cwd();
const dataPath = path.join(rootDir, "lib/user-manual-data.json");
const outPath = path.join(rootDir, "public/docs/Storler-User-Manual.pdf");
const logoPath = path.join(rootDir, "public/storler-brand-assets/png/storler-icon-256.png");

const manual = JSON.parse(fs.readFileSync(dataPath, "utf8"));
fs.mkdirSync(path.dirname(outPath), { recursive: true });

const PURPLE = "#5145CD";
const DARK = "#17152F";
const EMERALD = "#059669";
const SLATE = "#334155";
const MUTED = "#64748B";
const BORDER = "#E2E8F0";

// Built-in PDFKit Helvetica uses WinAnsi encoding; normalize non-WinAnsi symbols so zero garbled glyphs appear.
const pdfSafe = (text) =>
  String(text || "")
    .replace(/₦/g, "NGN ")
    .replace(/→/g, "->")
    .replace(/−/g, "-")
    .replace(/[—–]/g, "-")
    .replace(/×/g, "x")
    .replace(/·/g, "|")
    .replace(/•/g, "-")
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'");

const doc = new PDFDocument({
  size: "A4",
  margins: { top: 54, bottom: 52, left: 48, right: 48 },
  bufferPages: true,
  info: {
    Title: manual.meta.title,
    Author: "Storler",
    Subject: manual.meta.subtitle,
    Keywords: "Storler, User Manual, POS, Inventory, Barcode, Warehouse, Thermal Printer",
  },
});

const stream = fs.createWriteStream(outPath);
doc.pipe(stream);

// ===================== COVER PAGE =====================
doc.rect(0, 0, doc.page.width, doc.page.height).fill(DARK);
doc.rect(0, 0, doc.page.width, 10).fill(PURPLE);
doc.rect(0, doc.page.height - 10, doc.page.width, 10).fill(EMERALD);

if (fs.existsSync(logoPath)) {
  doc.image(logoPath, doc.page.width / 2 - 44, 130, { width: 88 });
}

doc
  .fillColor("#A5B4FC")
  .font("Helvetica-Bold")
  .fontSize(11)
  .text("OFFICIAL CUSTOMER DOCUMENTATION", 52, 244, {
    align: "center",
    characterSpacing: 2,
  });

doc
  .fillColor("#FFFFFF")
  .font("Helvetica-Bold")
  .fontSize(34)
  .text("Storler User Manual", 52, 272, { align: "center" });

doc
  .fillColor("#34D399")
  .font("Helvetica-Bold")
  .fontSize(14)
  .text(manual.meta.subtitle, 52, 322, { align: "center" });

doc
  .fillColor("#CBD5E1")
  .font("Helvetica")
  .fontSize(12)
  .text(
    "A complete, beginner-friendly step-by-step guide to running products, barcodes, inventory, Mobile POS, verified payments, warehouse release, Bluetooth printers, staff permissions, reports, and business data exports.",
    86,
    364,
    { align: "center", width: doc.page.width - 172, lineGap: 5 }
  );

// Metadata Box on Cover
const boxY = 520;
doc
  .roundedRect(96, boxY, doc.page.width - 192, 118, 12)
  .fill("#221E48");

doc
  .fillColor("#E2E8F0")
  .font("Helvetica-Bold")
  .fontSize(11)
  .text(`Version: ${manual.meta.version}`, 120, boxY + 22)
  .text(`Publication Date: ${manual.meta.updatedDate}`, 120, boxY + 44)
  .text(`Website: ${manual.meta.website}`, 120, boxY + 66)
  .text(`Support: ${manual.meta.supportEmail}`, 120, boxY + 88);

// ===================== TABLE OF CONTENTS (Fits cleanly on 1 page) =====================
doc.addPage();
doc
  .fillColor(PURPLE)
  .font("Helvetica-Bold")
  .fontSize(9.5)
  .text("STORLER USER MANUAL", { characterSpacing: 1.5 });
doc
  .fillColor(DARK)
  .font("Helvetica-Bold")
  .fontSize(20)
  .text("Table of Contents");
doc.moveDown(0.5);

for (const ch of manual.chapters) {
  const y = doc.y;
  doc
    .fillColor(PURPLE)
    .font("Helvetica-Bold")
    .fontSize(9.2)
    .text(`Chapter ${ch.number}`, 48, y, { width: 62 });
  doc
    .fillColor(DARK)
    .font("Helvetica-Bold")
    .fontSize(9.2)
    .text(pdfSafe(ch.title), 114, y, { width: doc.page.width - 162 });
  doc
    .fillColor(MUTED)
    .font("Helvetica")
    .fontSize(7.8)
    .text(pdfSafe(ch.summary), 114, doc.y + 0.5, { width: doc.page.width - 162 });
  doc.moveDown(0.22);
}

// ===================== 23 CHAPTERS =====================
const contentBottom = () => doc.page.height - doc.page.margins.bottom - 4;

const startFreshPage = () => {
  if (doc.y > doc.page.margins.top + 4) {
    doc.addPage();
  }
};

const ensureSpace = (needed = 60) => {
  if (doc.y + needed > contentBottom()) {
    doc.addPage();
  }
};

for (const ch of manual.chapters) {
  startFreshPage();

  // Chapter Banner
  doc
    .fillColor(PURPLE)
    .font("Helvetica-Bold")
    .fontSize(9.5)
    .text(`CHAPTER ${ch.number}`, { characterSpacing: 1.4 });
  doc
    .fillColor(DARK)
    .font("Helvetica-Bold")
    .fontSize(18)
    .text(pdfSafe(ch.title));
  doc
    .fillColor(MUTED)
    .font("Helvetica")
    .fontSize(9.8)
    .text(pdfSafe(ch.summary), { lineGap: 2 });

  doc
    .moveTo(48, doc.y + 6)
    .lineTo(doc.page.width - 48, doc.y + 6)
    .strokeColor(BORDER)
    .lineWidth(1)
    .stroke();
  doc.moveDown(0.8);

  // Paragraphs
  for (const p of ch.paragraphs || []) {
    ensureSpace(45);
    doc
      .fillColor(SLATE)
      .font("Helvetica")
      .fontSize(9.8)
      .text(pdfSafe(p), { lineGap: 3 });
    doc.moveDown(0.45);
  }

  // Optional Screenshot (compact height so chapters stay cleanly on 1 page without 1-line spillover)
  if (ch.screenshot) {
    const imgFile = path.join(rootDir, "public", ch.screenshot.replace(/^\//, ""));
    if (fs.existsSync(imgFile)) {
      ensureSpace(195);
      const imgW = 102;
      const imgH = 178;
      const x = (doc.page.width - imgW) / 2;
      const y = doc.y + 2;
      doc
        .roundedRect(x - 4, y - 4, imgW + 8, imgH + 8, 8)
        .strokeColor(BORDER)
        .lineWidth(1)
        .stroke();
      doc.image(imgFile, x, y, { fit: [imgW, imgH], align: "center", valign: "center" });
      doc.y = y + imgH + 7;
      if (ch.screenshotCaption) {
        doc
          .fillColor(MUTED)
          .font("Helvetica-Oblique")
          .fontSize(8.4)
          .text(pdfSafe(ch.screenshotCaption), 68, doc.y, {
            width: doc.page.width - 136,
            align: "center",
          });
      }
      doc.moveDown(0.55);
    }
  }

  // Numbered Steps
  if (ch.steps && ch.steps.length > 0) {
    ensureSpace(45);
    doc
      .fillColor(DARK)
      .font("Helvetica-Bold")
      .fontSize(11)
      .text(pdfSafe(ch.stepsTitle || "Step-by-Step Instructions"));
    doc.moveDown(0.3);

    ch.steps.forEach((step, idx) => {
      ensureSpace(32);
      const y = doc.y;
      doc
        .fillColor(PURPLE)
        .font("Helvetica-Bold")
        .fontSize(9.5)
        .text(`${idx + 1}.`, 48, y, { width: 18 });
      doc
        .fillColor(SLATE)
        .font("Helvetica")
        .fontSize(9.4)
        .text(pdfSafe(step), 68, y, { width: doc.page.width - 116, lineGap: 2.2 });
      doc.moveDown(0.3);
    });
  }

  // FAQs (Chapter 22)
  if (ch.faqs && ch.faqs.length > 0) {
    for (const item of ch.faqs) {
      ensureSpace(42);
      doc
        .fillColor(DARK)
        .font("Helvetica-Bold")
        .fontSize(9.6)
        .text(`Q: ${pdfSafe(item.q)}`, { lineGap: 1.5 });
      doc
        .fillColor(SLATE)
        .font("Helvetica")
        .fontSize(9.1)
        .text(`A: ${pdfSafe(item.a)}`, { lineGap: 2 });
      doc.moveDown(0.32);
    }
  }

  // Glossary (Chapter 23)
  if (ch.glossary && ch.glossary.length > 0) {
    for (const g of ch.glossary) {
      ensureSpace(34);
      doc
        .fillColor(PURPLE)
        .font("Helvetica-Bold")
        .fontSize(9.4)
        .text(pdfSafe(g.term));
      doc
        .fillColor(SLATE)
        .font("Helvetica")
        .fontSize(8.8)
        .text(pdfSafe(g.def), { lineGap: 1.8 });
      doc.moveDown(0.25);
    }
  }

  // Tip Callout
  if (ch.tip) {
    const tipText = `Tip: ${pdfSafe(ch.tip)}`;
    const tipH = doc.heightOfString(tipText, { width: doc.page.width - 118, lineGap: 2.2 }) + 14;
    ensureSpace(tipH + 10);
    doc.moveDown(0.15);
    const tipY = doc.y;
    doc
      .roundedRect(48, tipY, doc.page.width - 96, tipH, 7)
      .fill("#ECFDF5");
    doc
      .fillColor("#065F46")
      .font("Helvetica-Bold")
      .fontSize(9)
      .text(tipText, 59, tipY + 7, { width: doc.page.width - 118, lineGap: 2.2 });
    doc.y = tipY + tipH + 6;
  }

  // Troubleshooting Callout
  if (ch.troubleshooting && ch.troubleshooting.length > 0) {
    ensureSpace(50);
    doc.moveDown(0.15);
    doc
      .fillColor("#B45309")
      .font("Helvetica-Bold")
      .fontSize(10)
      .text("Troubleshooting");
    doc.moveDown(0.2);
    for (const t of ch.troubleshooting) {
      ensureSpace(26);
      doc
        .fillColor(SLATE)
        .font("Helvetica")
        .fontSize(9.1)
        .text(`- ${pdfSafe(t)}`, 56, doc.y, { width: doc.page.width - 104, lineGap: 2 });
      doc.moveDown(0.22);
    }
  }
}

// ===================== RUNNING HEADERS & PAGE NUMBERS =====================
// Temporarily zero top/bottom margins and pass lineBreak: false so PDFKit never spawns blank overflow pages.
const range = doc.bufferedPageRange();
const totalPages = range.count;
for (let i = 1; i < totalPages; i++) {
  doc.switchToPage(i);
  const savedTop = doc.page.margins.top;
  const savedBottom = doc.page.margins.bottom;
  doc.page.margins.top = 0;
  doc.page.margins.bottom = 0;

  // Header
  doc
    .fillColor(MUTED)
    .font("Helvetica")
    .fontSize(8.5)
    .text(`Storler User Manual (v${manual.meta.version})`, 52, 28, {
      align: "left",
      width: 260,
      lineBreak: false,
    });
  doc
    .fillColor(MUTED)
    .font("Helvetica")
    .fontSize(8.5)
    .text(manual.meta.website, doc.page.width - 252, 28, {
      align: "right",
      width: 200,
      lineBreak: false,
    });

  // Footer
  doc
    .moveTo(52, doc.page.height - 42)
    .lineTo(doc.page.width - 52, doc.page.height - 42)
    .strokeColor(BORDER)
    .lineWidth(0.75)
    .stroke();
  doc
    .fillColor(MUTED)
    .font("Helvetica")
    .fontSize(8.5)
    .text(
      `Support: ${manual.meta.supportEmail}  |  ${manual.meta.subtitle}`,
      52,
      doc.page.height - 34,
      { width: 340, lineBreak: false }
    );
  doc
    .fillColor(MUTED)
    .font("Helvetica-Bold")
    .fontSize(8.5)
    .text(`Page ${i + 1} of ${totalPages}`, doc.page.width - 152, doc.page.height - 34, {
      align: "right",
      width: 100,
      lineBreak: false,
    });

  doc.page.margins.top = savedTop;
  doc.page.margins.bottom = savedBottom;
}

doc.end();

stream.on("finish", () => {
  const stats = fs.statSync(outPath);
  console.log(`Generated ${outPath} (${totalPages} pages, ${(stats.size / 1024).toFixed(1)} KB)`);
});
