import React, { Suspense, lazy, useMemo, useState } from 'react';
import { AuditAndCompetitors } from './components/AuditAndCompetitors';
import { BookingModal } from './components/BookingModal';
import { ChapterFourExplorer } from './components/ChapterFourExplorer';
import { DiscoveryAndContent } from './components/DiscoveryAndContent';
import { Footer } from './components/Footer';
import { HeroAndChapterOne } from './components/HeroAndChapterOne';
import { RoadmapAndInvestment } from './components/RoadmapAndInvestment';
import { TopBar } from './components/TopBar';
import { OPTIONAL_ADDONS } from './data/proposalData';

const MausqiIntro3D = lazy(() =>
  import('./components/MausqiIntro3D').then((m) => ({ default: m.MausqiIntro3D }))
);

function shouldSkipIntroOnLoad(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.get('autostart') === '1';
}

export default function App() {
  const [showIntro, setShowIntro] = useState<boolean>(() => !shouldSkipIntroOnLoad());
  const [selectedAddOnIds, setSelectedAddOnIds] = useState<string[]>([
    'addon-table-collateral',
  ]);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [isExportingPdf, setIsExportingPdf] = useState(false);

  const selectedAddOnTitles = useMemo(
    () =>
      OPTIONAL_ADDONS.filter((a) => selectedAddOnIds.includes(a.id)).map(
        (a) => a.title
      ),
    [selectedAddOnIds]
  );

  const handleToggleAddOn = (id: string) => {
    setSelectedAddOnIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleDownloadPdf = async () => {
    if (isExportingPdf) return;
    setIsExportingPdf(true);
    try {
      const { generateProposalPdf } = await import('./utils/pdfExport');
      await generateProposalPdf(selectedAddOnIds);
    } finally {
      setIsExportingPdf(false);
    }
  };

  const handleExploreArchitecture = () => {
    document
      .getElementById('chapter-04')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      data-state={showIntro ? 'intro' : 'proposal'}
      className="min-h-screen bg-[#210406] text-[#F5EBD0]"
    >
      {showIntro && (
        <Suspense
          fallback={
            <div
              className="fixed inset-0 z-50 bg-[#210406]"
              aria-hidden="true"
            />
          }
        >
          <MausqiIntro3D
            onComplete={() => {
              setShowIntro(false);
              window.scrollTo({ top: 0, behavior: 'auto' });
            }}
          />
        </Suspense>
      )}

      <TopBar onBookCall={() => setBookingOpen(true)} />

      <main>
        <HeroAndChapterOne
          onDownloadPdf={handleDownloadPdf}
          onExploreArchitecture={handleExploreArchitecture}
        />
        <AuditAndCompetitors />
        <ChapterFourExplorer />
        <DiscoveryAndContent />
        <RoadmapAndInvestment
          selectedAddOnIds={selectedAddOnIds}
          onToggleAddOn={handleToggleAddOn}
          onBookCall={() => setBookingOpen(true)}
          onDownloadPdf={handleDownloadPdf}
          isExportingPdf={isExportingPdf}
        />
      </main>

      <Footer
        onReplayIntro={() => {
          window.scrollTo({ top: 0, behavior: 'auto' });
          setShowIntro(true);
        }}
        onBookCall={() => setBookingOpen(true)}
      />

      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        selectedAddOnTitles={selectedAddOnTitles}
      />
    </div>
  );
}
