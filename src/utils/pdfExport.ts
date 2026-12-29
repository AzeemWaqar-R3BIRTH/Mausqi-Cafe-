import { jsPDF } from 'jspdf';
import {
  AGENCY_INFO,
  AUDIT_OPPORTUNITIES,
  AUDIT_STRENGTHS,
  CLIENT_PROFILE,
  COMPETITORS,
  GROWTH_STATIONS,
  OPTIONAL_ADDONS,
  ROADMAP_PHASES,
  SERVICE_ALLOCATIONS,
  calculateInvestment,
  formatPkr,
  resolvePublicAsset,
} from '../data/proposalData';

async function loadImageAsDataUrl(
  url: string
): Promise<{ dataUrl: string; width: number; height: number } | null> {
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

export async function generateProposalPdf(selectedAddOnIds: string[]): Promise<void> {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 48;
  const contentWidth = pageWidth - margin * 2;

  const [mausqiLight, mausqiDark, rexLight, rexOxblood] = await Promise.all([
    loadImageAsDataUrl(resolvePublicAsset('assets/logos/mausqi-light.png')),
    loadImageAsDataUrl(resolvePublicAsset('assets/logos/mausqi-dark.png')),
    loadImageAsDataUrl(resolvePublicAsset('assets/logos/rex-light.png')),
    loadImageAsDataUrl(resolvePublicAsset('assets/logos/rex-oxblood.png')),
  ]);

  const drawLightPageChrome = (pageNum: number, sectionLabel: string) => {
    doc.setFillColor(250, 244, 232); // #FAF4E8
    doc.rect(0, 0, pageWidth, pageHeight, 'F');
    doc.setDrawColor(217, 168, 108); // #D9A86C
    doc.setLineWidth(0.75);
    doc.line(margin, 54, pageWidth - margin, 54);

    if (mausqiDark) {
      const h = 24;
      const w = (mausqiDark.width / mausqiDark.height) * h;
      doc.addImage(mausqiDark.dataUrl, 'PNG', margin, 22, w, h);
    } else {
      doc.setFont('times', 'bold');
      doc.setFontSize(12);
      doc.setTextColor(65, 9, 12);
      doc.text('Mausqi Café', margin, 40);
    }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(168, 114, 53);
    doc.text(sectionLabel.toUpperCase(), pageWidth - margin, 40, {
      align: 'right',
    });

    // Footer
    doc.setDrawColor(65, 9, 12);
    doc.setLineWidth(0.35);
    doc.line(margin, pageHeight - 44, pageWidth - margin, pageHeight - 44);
    if (rexOxblood) {
      const rh = 13;
      const rw = (rexOxblood.width / rexOxblood.height) * rh;
      doc.addImage(rexOxblood.dataUrl, 'PNG', margin, pageHeight - 34, rw, rh);
    }
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(107, 73, 75);
    doc.text(
      `${AGENCY_INFO.website}  ·  ${AGENCY_INFO.email}  ·  Page ${pageNum}`,
      pageWidth - margin,
      pageHeight - 24,
      { align: 'right' }
    );
  };

  // PAGE 1: DEEP OXBLOOD COVER PAGE
  doc.setFillColor(33, 4, 6); // #210406
  doc.rect(0, 0, pageWidth, pageHeight, 'F');
  doc.setDrawColor(217, 168, 108);
  doc.setLineWidth(1.2);
  doc.rect(28, 28, pageWidth - 56, pageHeight - 56);

  if (mausqiLight) {
    const mh = 96;
    const mw = (mausqiLight.width / mausqiLight.height) * mh;
    doc.addImage(mausqiLight.dataUrl, 'PNG', margin, 90, mw, mh);
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(217, 168, 108);
  doc.text('BESPOKE COMMERCIAL DIGITAL GROWTH PROPOSAL', margin, 236);

  doc.setFont('times', 'bold');
  doc.setFontSize(32);
  doc.setTextColor(245, 235, 208);
  const titleLines = doc.splitTextToSize(
    'Turning Late-Night DHA Phase 8 Curiosity Into Destination Table Demand',
    contentWidth
  );
  doc.text(titleLines, margin, 276);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(201, 185, 163);
  const introLines = doc.splitTextToSize(
    `Prepared exclusively for ${CLIENT_PROFILE.name} (${CLIENT_PROFILE.handle}) · ${CLIENT_PROFILE.address} · Operating ${CLIENT_PROFILE.operatingHours}`,
    contentWidth
  );
  doc.text(introLines, margin, 368);

  doc.setDrawColor(217, 168, 108);
  doc.setLineWidth(0.75);
  doc.line(margin, pageHeight - 165, pageWidth - margin, pageHeight - 165);

  if (rexLight) {
    const rh = 24;
    const rw = (rexLight.width / rexLight.height) * rh;
    doc.addImage(rexLight.dataUrl, 'PNG', margin, pageHeight - 140, rw, rh);
  }

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(245, 235, 208);
  doc.text(
    `Prepared by ${AGENCY_INFO.name}  ·  ${AGENCY_INFO.website}`,
    margin,
    pageHeight - 92
  );
  doc.setTextColor(201, 185, 163);
  doc.text(
    `${AGENCY_INFO.email}  ·  WhatsApp / Call: ${AGENCY_INFO.phoneDisplay}  ·  ${AGENCY_INFO.instagramHandle}`,
    margin,
    pageHeight - 76
  );

  // PAGE 2: BRAND AUDIT & COMPETITIVE LANDSCAPE
  doc.addPage();
  drawLightPageChrome(2, 'Chapter 02–03 · Audit & Competitive Landscape');

  let y = 84;
  doc.setFont('times', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(65, 9, 12);
  doc.text('Brand Audit: Assets Built & Strategic Opportunities', margin, y);
  y += 22;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(9, 70, 67);
  doc.text('VERIFIED STRENGTHS', margin, y);
  y += 14;

  AUDIT_STRENGTHS.forEach((s) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(41, 7, 9);
    doc.text(`• ${s.title}`, margin, y);
    y += 12;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(77, 36, 38);
    const wrapped = doc.splitTextToSize(s.detail, contentWidth - 12);
    doc.text(wrapped, margin + 10, y);
    y += wrapped.length * 11 + 6;
  });

  y += 6;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(168, 114, 53);
  doc.text('STRATEGIC GROWTH OPPORTUNITIES', margin, y);
  y += 14;

  AUDIT_OPPORTUNITIES.forEach((o) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(41, 7, 9);
    doc.text(`• ${o.title} (${o.status})`, margin, y);
    y += 12;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(77, 36, 38);
    const wrapped = doc.splitTextToSize(o.detail, contentWidth - 12);
    doc.text(wrapped, margin + 10, y);
    y += wrapped.length * 11 + 6;
  });

  y += 10;
  doc.setFont('times', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(65, 9, 12);
  doc.text('DHA Phase 8 Local Competitors & Counter-Positioning', margin, y);
  y += 16;

  COMPETITORS.slice(0, 4).forEach((c) => {
    if (y > pageHeight - 90) return;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(41, 7, 9);
    doc.text(`${c.name} — ${c.area}`, margin, y);
    y += 11;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(77, 36, 38);
    const wrapped = doc.splitTextToSize(
      `Counter Strategy: ${c.rexCounterStrategy}`,
      contentWidth - 10
    );
    doc.text(wrapped, margin + 8, y);
    y += wrapped.length * 10.5 + 6;
  });

  // PAGE 3: EIGHT-LAYER GROWTH ARCHITECTURE
  doc.addPage();
  drawLightPageChrome(3, 'Chapter 04 · Eight-Layer Growth Architecture');
  y = 84;
  doc.setFont('times', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(65, 9, 12);
  doc.text('The Eight-Layer Growth System for Mausqi Café', margin, y);
  y += 22;

  GROWTH_STATIONS.forEach((st) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(65, 9, 12);
    doc.text(`${st.index}. ${st.name}  [${st.categoryLabel}]`, margin, y);
    y += 13;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(41, 7, 9);
    const strat = doc.splitTextToSize(
      `${st.executionStrategy}  |  Commercial Impact: ${st.commercialContribution}`,
      contentWidth - 10
    );
    doc.text(strat, margin + 8, y);
    y += strat.length * 11 + 12;
  });

  // PAGE 4: 90-DAY ROADMAP & COMMERCIAL INVESTMENT
  doc.addPage();
  drawLightPageChrome(4, 'Chapter 07–08 · 90-Day Plan & Commercial Investment');
  y = 84;

  doc.setFont('times', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(65, 9, 12);
  doc.text('90-Day Execution Cadence', margin, y);
  y += 20;

  ROADMAP_PHASES.forEach((p) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(168, 114, 53);
    doc.text(`${p.month}: ${p.title}`, margin, y);
    y += 12;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(41, 7, 9);
    const text = doc.splitTextToSize(
      `${p.focus} Deliverables: ${p.milestones.join(' · ')}`,
      contentWidth - 10
    );
    doc.text(text, margin + 8, y);
    y += text.length * 11 + 10;
  });

  y += 10;
  doc.setFont('times', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(65, 9, 12);
  doc.text('Commercial Investment Summary', margin, y);
  y += 18;

  const pricing = calculateInvestment(
    CLIENT_PROFILE.monthlyRetainerPkr,
    3,
    selectedAddOnIds,
    OPTIONAL_ADDONS
  );

  SERVICE_ALLOCATIONS.forEach((a) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(41, 7, 9);
    doc.text(`${a.index}. ${a.name} — ${a.deliverableSummary}`, margin, y);
    doc.text(`${a.sharePercent}%`, pageWidth - margin, y, { align: 'right' });
    y += 14;
  });

  y += 10;
  doc.setFillColor(65, 9, 12);
  doc.roundedRect(margin, y, contentWidth, 94, 6, 6, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(217, 168, 108);
  doc.text('SELECTED PARTNERSHIP TOTALS (PKR)', margin + 16, y + 22);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(245, 235, 208);
  doc.text(
    `Core Monthly Retainer: ${formatPkr(pricing.monthlyRetainerPkr)} / month`,
    margin + 16,
    y + 40
  );
  doc.text(
    `Effective Monthly Investment (incl. monthly add-ons): ${formatPkr(pricing.effectiveMonthlyPkr)} / month`,
    margin + 16,
    y + 56
  );
  doc.text(
    `Total 90-Day Sprint Commitment (incl. one-time add-ons): ${formatPkr(pricing.totalSprintPkr)}`,
    margin + 16,
    y + 72
  );

  doc.setFontSize(8.5);
  doc.setTextColor(107, 73, 75);
  doc.text(
    `Recommended Separate Media Spend: ${formatPkr(CLIENT_PROFILE.recommendedAdSpendMinPkr)} – ${formatPkr(CLIENT_PROFILE.recommendedAdSpendMaxPkr)} / month paid directly to Meta/Google.`,
    margin,
    y + 114
  );

  doc.save('Mausqi-Cafe-Digital-Growth-Proposal-Rex-Media.pdf');
}
