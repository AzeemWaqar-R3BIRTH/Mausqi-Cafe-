import { jsPDF } from 'jspdf';
import {
  AGENCY_INFO,
  AUDIT_OPPORTUNITIES,
  AUDIT_STRENGTHS,
  CHAPTER_ONE_CONTRAST,
  CLIENT_PROFILE,
  COMPETITORS,
  CONTENT_DELIVERABLES,
  GROWTH_STATIONS,
  PACKAGE_INCLUSIONS,
  ROADMAP_PHASES,
  STRATEGIC_REVEAL,
  formatPkr,
  resolvePublicAsset,
} from '../data/proposalData';

interface LoadedImage {
  dataUrl: string;
  width: number;
  height: number;
}

async function loadImageAsDataUrl(url: string): Promise<LoadedImage | null> {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const blob = await res.blob();
    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(String(reader.result));
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
    const dims = await new Promise<{ width: number; height: number }>((resolve) => {
      const img = new Image();
      img.onload = () => resolve({ width: img.naturalWidth, height: img.naturalHeight });
      img.onerror = () => resolve({ width: 200, height: 100 });
      img.src = dataUrl;
    });
    return { dataUrl, ...dims };
  } catch {
    return null;
  }
}

export async function buildProposalPdfDocument(): Promise<jsPDF> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4',
    compress: true,
  });

  const pageWidth = doc.internal.pageSize.getWidth(); // 595.28
  const pageHeight = doc.internal.pageSize.getHeight(); // 841.89
  const margin = 44;
  const contentWidth = pageWidth - margin * 2; // 507.28

  const OXBLOOD: [number, number, number] = [65, 9, 12];
  const MIDNIGHT: [number, number, number] = [33, 4, 6];
  const PARCHMENT: [number, number, number] = [250, 244, 232];
  const CREAM_CARD: [number, number, number] = [255, 253, 249];
  const SAND_CARD: [number, number, number] = [242, 232, 215];
  const BRASS: [number, number, number] = [217, 168, 108];
  const BRASS_DARK: [number, number, number] = [168, 114, 53];
  const TEXT_DARK: [number, number, number] = [41, 7, 9];
  const TEXT_BODY: [number, number, number] = [77, 36, 38];
  const TEXT_MUTED: [number, number, number] = [107, 73, 75];
  const IVORY: [number, number, number] = [245, 235, 208];
  const IVORY_MUTED: [number, number, number] = [201, 185, 163];
  const TEAL: [number, number, number] = [9, 70, 67];

  const [mausqiLight, mausqiDark, rexLight, rexOxblood] = await Promise.all([
    loadImageAsDataUrl(resolvePublicAsset('assets/logos/mausqi-light.png')),
    loadImageAsDataUrl(resolvePublicAsset('assets/logos/mausqi-dark.png')),
    loadImageAsDataUrl(resolvePublicAsset('assets/logos/rex-light.png')),
    loadImageAsDataUrl(resolvePublicAsset('assets/logos/rex-oxblood.png')),
  ]);

  const drawLightChrome = (pageNum: number, sectionLabel: string) => {
    doc.setFillColor(...PARCHMENT);
    doc.rect(0, 0, pageWidth, pageHeight, 'F');

    // Subtle top accent bar
    doc.setFillColor(...OXBLOOD);
    doc.rect(0, 0, pageWidth, 6, 'F');

    if (mausqiDark) {
      const h = 24;
      const w = (mausqiDark.width / mausqiDark.height) * h;
      doc.addImage(mausqiDark.dataUrl, 'PNG', margin, 22, w, h);
    } else {
      doc.setFont('times', 'bold');
      doc.setFontSize(13);
      doc.setTextColor(...OXBLOOD);
      doc.text(CLIENT_PROFILE.name, margin, 38);
    }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(...BRASS_DARK);
    doc.text(sectionLabel.toUpperCase(), pageWidth - margin, 38, {
      align: 'right',
    });

    doc.setDrawColor(...BRASS);
    doc.setLineWidth(0.75);
    doc.line(margin, 54, pageWidth - margin, 54);

    // Clean bottom footer
    doc.setDrawColor(65, 9, 12);
    doc.setLineWidth(0.4);
    doc.line(margin, pageHeight - 44, pageWidth - margin, pageHeight - 44);

    if (rexOxblood) {
      const rh = 13;
      const rw = (rexOxblood.width / rexOxblood.height) * rh;
      doc.addImage(rexOxblood.dataUrl, 'PNG', margin, pageHeight - 33, rw, rh);
    }

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...TEXT_MUTED);
    doc.text(
      `${AGENCY_INFO.website}  ·  ${AGENCY_INFO.email}  ·  Page ${pageNum} of 4`,
      pageWidth - margin,
      pageHeight - 23,
      { align: 'right' }
    );
  };

  // =========================================================================
  // PAGE 1: EXECUTIVE COVER PAGE
  // =========================================================================
  doc.setFillColor(...MIDNIGHT);
  doc.rect(0, 0, pageWidth, pageHeight, 'F');

  // Double brass architectural frame
  doc.setDrawColor(...BRASS);
  doc.setLineWidth(1.2);
  doc.rect(24, 24, pageWidth - 48, pageHeight - 48);
  doc.setLineWidth(0.4);
  doc.rect(30, 30, pageWidth - 60, pageHeight - 60);

  if (mausqiLight) {
    const mh = 112;
    const mw = (mausqiLight.width / mausqiLight.height) * mh;
    doc.addImage(mausqiLight.dataUrl, 'PNG', margin + 8, 86, mw, mh);
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...BRASS);
  doc.text('DIGITAL GROWTH PROPOSAL', margin + 8, 242);

  doc.setFont('times', 'bold');
  doc.setFontSize(34);
  doc.setTextColor(...IVORY);
  const coverTitle = doc.splitTextToSize(
    'Turning Late Night Phase 8 Demand Into Seated Tables',
    contentWidth - 16
  );
  doc.text(coverTitle, margin + 8, 282, { lineHeightFactor: 1.15 });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(...IVORY_MUTED);
  const coverSub = doc.splitTextToSize(
    `Prepared for ${CLIENT_PROFILE.name} (${CLIENT_PROFILE.handle}) · ${CLIENT_PROFILE.address} · Open ${CLIENT_PROFILE.operatingHours}.`,
    contentWidth - 28
  );
  doc.text(coverSub, margin + 8, 378, { lineHeightFactor: 1.45 });

  // Cover Highlight Package Strip
  doc.setFillColor(...OXBLOOD);
  doc.setDrawColor(...BRASS);
  doc.setLineWidth(0.6);
  doc.roundedRect(margin + 8, 466, contentWidth - 16, 86, 6, 6, 'FD');

  const thirdW = (contentWidth - 16) / 3;
  const coverStats = [
    { label: 'MONTHLY PACKAGE', value: formatPkr(CLIENT_PROFILE.monthlyRetainerPkr) },
    { label: 'REELS INCLUDED', value: '12 Reels / Mo' },
    { label: 'FEED POSTS', value: '8 Static / Carousel' },
  ];
  coverStats.forEach((stat, idx) => {
    const sx = margin + 8 + idx * thirdW + 18;
    if (idx > 0) {
      doc.setDrawColor(217, 168, 108);
      doc.setLineWidth(0.35);
      doc.line(margin + 8 + idx * thirdW, 482, margin + 8 + idx * thirdW, 536);
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...BRASS);
    doc.text(stat.label, sx, 496);
    doc.setFont('times', 'bold');
    doc.setFontSize(16);
    doc.setTextColor(...IVORY);
    doc.text(stat.value, sx, 522);
  });

  // Compact Chapter 01 Contrast Box on Cover Bottom
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...BRASS);
  doc.text('KEY COMMERCIAL PRIORITIES', margin + 8, 594);

  CHAPTER_ONE_CONTRAST.immediateGains.slice(0, 4).forEach((gain, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const gx = margin + 8 + col * ((contentWidth - 16) / 2);
    const gy = 616 + row * 40;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...IVORY);
    doc.text(`0${i + 1}  ${gain.title}`, gx, gy);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...IVORY_MUTED);
    const line = doc.splitTextToSize(gain.detail, (contentWidth - 36) / 2);
    doc.text(line.slice(0, 2), gx + 16, gy + 12, { lineHeightFactor: 1.3 });
  });

  // Cover Footer Lockup
  doc.setDrawColor(...BRASS);
  doc.setLineWidth(0.6);
  doc.line(margin + 8, pageHeight - 134, pageWidth - margin - 8, pageHeight - 134);

  if (rexLight) {
    const rh = 22;
    const rw = (rexLight.width / rexLight.height) * rh;
    doc.addImage(rexLight.dataUrl, 'PNG', margin + 8, pageHeight - 114, rw, rh);
  }

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...IVORY);
  doc.text(
    `Prepared by ${AGENCY_INFO.name}  ·  ${AGENCY_INFO.website}`,
    margin + 8,
    pageHeight - 76
  );
  doc.setTextColor(...IVORY_MUTED);
  doc.setFontSize(8.5);
  doc.text(
    `${AGENCY_INFO.email}  ·  WhatsApp: ${AGENCY_INFO.phoneDisplay}  ·  ${AGENCY_INFO.instagramHandle}`,
    margin + 8,
    pageHeight - 60
  );

  // =========================================================================
  // PAGE 2: BRAND AUDIT & COMPETITIVE LANDSCAPE
  // =========================================================================
  doc.addPage();
  drawLightChrome(2, 'Brand Audit & Competitive Landscape');

  let y = 78;
  doc.setFont('times', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(...OXBLOOD);
  doc.text('Brand Audit & Local Position', margin, y);
  y += 14;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(...TEXT_MUTED);
  doc.text(
    'Verified venue strengths, launch stage gaps, and DHA Phase 8 peer comparison.',
    margin,
    y
  );
  y += 18;

  // Two side by side audit cards
  const colGap = 14;
  const halfW = (contentWidth - colGap) / 2;
  const auditBoxH = 228;

  // Left card: Strengths
  doc.setFillColor(...CREAM_CARD);
  doc.setDrawColor(210, 196, 178);
  doc.setLineWidth(0.5);
  doc.roundedRect(margin, y, halfW, auditBoxH, 5, 5, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...TEAL);
  doc.text('ASSETS ALREADY BUILT', margin + 14, y + 20);

  let ly = y + 38;
  AUDIT_STRENGTHS.forEach((s) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...TEXT_DARK);
    doc.text(s.title, margin + 14, ly);
    ly += 11;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...TEXT_BODY);
    const wrapped = doc.splitTextToSize(s.detail, halfW - 28);
    doc.text(wrapped, margin + 14, ly, { lineHeightFactor: 1.32 });
    ly += wrapped.length * 10.6 + 10;
  });

  // Right card: Opportunities
  const rx = margin + halfW + colGap;
  doc.setFillColor(...SAND_CARD);
  doc.setDrawColor(210, 196, 178);
  doc.roundedRect(rx, y, halfW, auditBoxH, 5, 5, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...BRASS_DARK);
  doc.text('STRATEGIC OPPORTUNITIES', rx + 14, y + 20);

  let ry = y + 38;
  AUDIT_OPPORTUNITIES.forEach((o) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...TEXT_DARK);
    doc.text(o.title, rx + 14, ry);
    ry += 11;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...TEXT_BODY);
    const wrapped = doc.splitTextToSize(o.detail, halfW - 28);
    doc.text(wrapped, rx + 14, ry, { lineHeightFactor: 1.32 });
    ry += wrapped.length * 10.6 + 10;
  });

  y += auditBoxH + 24;

  // Competitive Landscape Table
  doc.setFont('times', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(...OXBLOOD);
  doc.text('DHA Phase 8 Competitive Landscape', margin, y);
  y += 14;

  // Table header
  doc.setFillColor(...OXBLOOD);
  doc.rect(margin, y, contentWidth, 22, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...BRASS);
  doc.text('PEER VENUE', margin + 10, y + 14);
  doc.text('CATEGORY', margin + 142, y + 14);
  doc.text('COUNTER POSITIONING FOR MAUSQI CAFÉ', margin + 276, y + 14);
  y += 22;

  COMPETITORS.forEach((c, idx) => {
    const areaLine = doc.splitTextToSize(c.area, 126);
    const rowLines = doc.splitTextToSize(c.rexCounterStrategy, contentWidth - 288);
    const catLines = doc.splitTextToSize(c.category, 124);
    const maxLines = Math.max(rowLines.length, catLines.length, areaLine.length + 1, 3);
    const rowH = maxLines * 10.6 + 15;

    doc.setFillColor(...(idx % 2 === 0 ? CREAM_CARD : SAND_CARD));
    doc.setDrawColor(220, 208, 192);
    doc.setLineWidth(0.35);
    doc.rect(margin, y, contentWidth, rowH, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...TEXT_DARK);
    doc.text(c.name, margin + 10, y + 14);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.3);
    doc.setTextColor(...TEXT_MUTED);
    doc.text(areaLine, margin + 10, y + 25, { lineHeightFactor: 1.25 });

    doc.setFontSize(7.8);
    doc.setTextColor(...TEXT_BODY);
    doc.text(catLines, margin + 142, y + 14, { lineHeightFactor: 1.3 });

    doc.setFontSize(8);
    doc.setTextColor(...TEXT_DARK);
    doc.text(rowLines, margin + 276, y + 14, { lineHeightFactor: 1.3 });

    y += rowH;
  });

  // Core Positioning Takeaway Box
  y += 20;
  doc.setFillColor(...OXBLOOD);
  doc.roundedRect(margin, y, contentWidth, 80, 6, 6, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...BRASS);
  doc.text('CORE STRATEGIC INSIGHT', margin + 16, y + 20);
  doc.setFont('times', 'bold');
  doc.setFontSize(15);
  doc.setTextColor(...IVORY);
  doc.text(STRATEGIC_REVEAL.title, margin + 16, y + 39);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...IVORY_MUTED);
  const insightLines = doc.splitTextToSize(STRATEGIC_REVEAL.detail, contentWidth - 32);
  doc.text(insightLines, margin + 16, y + 54, { lineHeightFactor: 1.3 });

  // =========================================================================
  // PAGE 3: EIGHT LAYER GROWTH SYSTEM & MONTHLY DELIVERABLES
  // =========================================================================
  doc.addPage();
  drawLightChrome(3, 'Growth System & Monthly Deliverables');

  y = 78;
  doc.setFont('times', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(...OXBLOOD);
  doc.text('The Eight Layer Growth Architecture', margin, y);
  y += 14;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(...TEXT_MUTED);
  doc.text(
    'Every layer connects together under one monthly package with no separate service charges.',
    margin,
    y
  );
  y += 20;

  // 2 column grid of 8 layers
  const cardGapX = 14;
  const cardGapY = 12;
  const cardW = (contentWidth - cardGapX) / 2;
  const cardH = 108;

  GROWTH_STATIONS.forEach((st, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const cx = margin + col * (cardW + cardGapX);
    const cy = y + row * (cardH + cardGapY);

    doc.setFillColor(...CREAM_CARD);
    doc.setDrawColor(210, 196, 178);
    doc.setLineWidth(0.5);
    doc.roundedRect(cx, cy, cardW, cardH, 5, 5, 'FD');

    // Brass top accent line
    doc.setFillColor(...BRASS);
    doc.rect(cx, cy, cardW, 3, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...BRASS_DARK);
    doc.text(
      `LAYER ${st.index}  ·  ${st.categoryLabel.toUpperCase()}`,
      cx + 12,
      cy + 18
    );

    doc.setFont('times', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(...OXBLOOD);
    doc.text(st.name, cx + 12, cy + 35);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...TEXT_BODY);
    const strat = doc.splitTextToSize(st.executionStrategy, cardW - 24);
    doc.text(strat.slice(0, 3), cx + 12, cy + 50, { lineHeightFactor: 1.3 });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.6);
    doc.setTextColor(...TEXT_DARK);
    const impact = doc.splitTextToSize(
      `Outcome: ${st.commercialContribution}`,
      cardW - 24
    );
    doc.text(impact.slice(0, 2), cx + 12, cy + 84, { lineHeightFactor: 1.28 });
  });

  y += 4 * (cardH + cardGapY) + 18;

  // Monthly Deliverables Strip
  doc.setFont('times', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(...OXBLOOD);
  doc.text('Monthly Content Deliverables', margin, y);
  y += 14;

  const delGap = 10;
  const delW = (contentWidth - delGap * 3) / 4;
  const delH = 98;

  CONTENT_DELIVERABLES.forEach((item, idx) => {
    const dx = margin + idx * (delW + delGap);
    doc.setFillColor(...(idx === 0 || idx === 1 ? OXBLOOD : SAND_CARD));
    doc.setDrawColor(...BRASS);
    doc.setLineWidth(0.5);
    doc.roundedRect(dx, y, delW, delH, 5, 5, 'FD');

    const isDark = idx === 0 || idx === 1;
    doc.setFont('times', 'bold');
    doc.setFontSize(22);
    doc.setTextColor(...(isDark ? BRASS : OXBLOOD));
    doc.text(item.metric, dx + 12, y + 32);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...(isDark ? IVORY : TEXT_DARK));
    const lblLines = doc.splitTextToSize(item.label, delW - 24);
    doc.text(lblLines, dx + 12, y + 48, { lineHeightFactor: 1.2 });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    doc.setTextColor(...(isDark ? IVORY_MUTED : TEXT_BODY));
    const detLines = doc.splitTextToSize(item.detail, delW - 24);
    doc.text(detLines.slice(0, 3), dx + 12, y + 66, { lineHeightFactor: 1.28 });
  });

  // Note below deliverables
  y += delH + 18;
  doc.setFillColor(...SAND_CARD);
  doc.roundedRect(margin, y, contentWidth, 42, 5, 5, 'F');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...TEXT_DARK);
  const delNote = doc.splitTextToSize(
    'Production Note: All 12 Reels and 8 Static / Carousel Posts are captured inside Mausqi Café across afternoon and evening lighting windows. No stock visuals or invented assets are used.',
    contentWidth - 28
  );
  doc.text(delNote, margin + 14, y + 17, { lineHeightFactor: 1.38 });

  // =========================================================================
  // PAGE 4: EXECUTION ROADMAP & COMMERCIAL INVESTMENT
  // =========================================================================
  doc.addPage();
  drawLightChrome(4, 'Execution Roadmap & Commercial Investment');

  y = 78;
  doc.setFont('times', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(...OXBLOOD);
  doc.text('Execution Roadmap', margin, y);
  y += 14;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(...TEXT_MUTED);
  doc.text(
    'Three structured phases moving Mausqi Café from foundational clarity to sustained local demand.',
    margin,
    y
  );
  y += 18;

  // 3 equal Phase columns (no timeframe labels)
  const pGap = 12;
  const pW = (contentWidth - pGap * 2) / 3;
  const pH = 190;

  ROADMAP_PHASES.forEach((p, idx) => {
    const px = margin + idx * (pW + pGap);
    doc.setFillColor(...CREAM_CARD);
    doc.setDrawColor(210, 196, 178);
    doc.setLineWidth(0.5);
    doc.roundedRect(px, y, pW, pH, 5, 5, 'FD');

    doc.setFillColor(...OXBLOOD);
    doc.rect(px, y, pW, 4, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(...BRASS_DARK);
    doc.text(p.phase.toUpperCase(), px + 12, y + 20);

    doc.setFont('times', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(...OXBLOOD);
    const titleL = doc.splitTextToSize(p.title, pW - 24);
    doc.text(titleL, px + 12, y + 36, { lineHeightFactor: 1.15 });

    let my = y + 36 + titleL.length * 14 + 4;
    doc.setDrawColor(217, 168, 108);
    doc.setLineWidth(0.4);
    doc.line(px + 12, my, px + pW - 12, my);
    my += 12;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(...TEXT_BODY);
    p.milestones.forEach((m) => {
      const mLines = doc.splitTextToSize(`· ${m}`, pW - 24);
      doc.text(mLines, px + 12, my, { lineHeightFactor: 1.28 });
      my += mLines.length * 10.2 + 5;
    });
  });

  y += pH + 26;

  // Commercial Investment Section (Single Flat PKR 350,000 Package)
  doc.setFont('times', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(...OXBLOOD);
  doc.text('Commercial Investment', margin, y);
  y += 14;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(...TEXT_MUTED);
  doc.text(
    'One all inclusive monthly package covering creative production, social media, local discovery, and paid management.',
    margin,
    y
  );
  y += 18;

  // Inclusions List Card (No individual prices!)
  const incBoxH = 200;
  doc.setFillColor(...CREAM_CARD);
  doc.setDrawColor(210, 196, 178);
  doc.roundedRect(margin, y, contentWidth, incBoxH, 5, 5, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...BRASS_DARK);
  doc.text('INCLUDED IN THE MONTHLY PACKAGE', margin + 16, y + 20);

  const halfIncW = (contentWidth - 44) / 2;
  PACKAGE_INCLUSIONS.forEach((item, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const ix = margin + 16 + col * (halfIncW + 16);
    const iy = y + 40 + row * 40;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    doc.setTextColor(...TEXT_DARK);
    doc.text(`${item.index}  ${item.name}`, ix, iy);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.6);
    doc.setTextColor(...TEXT_MUTED);
    const det = doc.splitTextToSize(item.detail, halfIncW - 14);
    doc.text(det, ix + 14, iy + 11, { lineHeightFactor: 1.28 });
  });

  y += incBoxH + 18;

  // Prominent Deep Oxblood Package Total Box
  doc.setFillColor(...MIDNIGHT);
  doc.setDrawColor(...BRASS);
  doc.setLineWidth(1);
  doc.roundedRect(margin, y, contentWidth, 98, 6, 6, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...BRASS);
  doc.text('MONTHLY PROFESSIONAL RETAINER', margin + 20, y + 26);

  doc.setFont('times', 'bold');
  doc.setFontSize(30);
  doc.setTextColor(...IVORY);
  doc.text(`${formatPkr(CLIENT_PROFILE.monthlyRetainerPkr)} / month`, margin + 20, y + 60);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...IVORY_MUTED);
  doc.text(
    'Includes 12 Reels, 8 Static / Carousel Posts, 2 Shoots, Stories, Paid Management & Local SEO.',
    margin + 20,
    y + 80
  );

  // Brief Commercial Terms below box
  y += 116;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.setTextColor(...TEXT_BODY);
  doc.text(
    'Terms: Paid advertising budget is separate and paid directly to Meta or TikTok at actual spend. Retainer is billed in advance',
    margin,
    y
  );
  doc.text(
    'prior to shoot scheduling. All raw media, edited Reels, and brand assets produced remain Mausqi Café property.',
    margin,
    y + 12
  );

  y += 30;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...OXBLOOD);
  doc.text(
    `Next Step: Schedule a walkthrough with Rex Media  ·  WhatsApp ${AGENCY_INFO.phoneDisplay}  ·  ${AGENCY_INFO.email}`,
    margin,
    y
  );

  return doc;
}

export async function generateProposalPdf(): Promise<void> {
  const doc = await buildProposalPdfDocument();
  doc.save('Mausqi Cafe Digital Growth Proposal Rex Media.pdf');
}
