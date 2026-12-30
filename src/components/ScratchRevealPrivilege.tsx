import React, { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';
import { STRATEGIC_REVEAL, computeScratchPercent } from '../data/proposalData';

interface ScratchRevealPrivilegeProps {
  revealed: boolean;
  onRevealChange: (revealed: boolean) => void;
}

export const ScratchRevealPrivilege: React.FC<ScratchRevealPrivilegeProps> = ({
  revealed,
  onRevealChange,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const strokeCountRef = useRef(0);
  const [scratchPct, setScratchPct] = useState(0);

  const paintFoil = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    const width = Math.max(280, Math.floor(rect.width));
    const height = Math.max(200, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';

    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#E3B679');
    grad.addColorStop(0.35, '#C48D48');
    grad.addColorStop(0.7, '#DEB073');
    grad.addColorStop(1, '#A77233');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = 'rgba(255, 248, 232, 0.14)';
    ctx.lineWidth = 1;
    for (let y = 6; y < height; y += 5) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    ctx.strokeStyle = 'rgba(33, 4, 6, 0.42)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(14, 14, width - 28, height - 28);
    ctx.strokeStyle = 'rgba(255, 248, 232, 0.35)';
    ctx.lineWidth = 1;
    ctx.strokeRect(20, 20, width - 40, height - 40);

    const cx = width / 2;
    const cy = height / 2;
    ctx.save();
    ctx.strokeStyle = 'rgba(33, 4, 6, 0.2)';
    ctx.lineWidth = 1.75;
    ctx.beginPath();
    ctx.moveTo(cx - 34, cy + 36);
    ctx.lineTo(cx - 34, cy - 2);
    ctx.bezierCurveTo(cx - 34, cy - 22, cx - 12, cy - 28, cx, cy - 40);
    ctx.bezierCurveTo(cx + 12, cy - 28, cx + 34, cy - 22, cx + 34, cy - 2);
    ctx.lineTo(cx + 34, cy + 36);
    ctx.stroke();
    ctx.restore();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#210406';
    ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('STRATEGIC SEAL · MAUSQI CAFÉ', cx, cy - 10);

    ctx.font = '600 25px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('Scratch to Reveal Positioning Edge', cx, cy + 20);

    ctx.fillStyle = 'rgba(33, 4, 6, 0.78)';
    ctx.font = '500 12px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Swipe across this brass seal', cx, cy + 44);
  }, []);

  useEffect(() => {
    if (!revealed) {
      paintFoil();
    }
  }, [revealed, paintFoil]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const ro = new ResizeObserver(() => {
      if (!revealed && scratchPct === 0) {
        paintFoil();
      }
    });
    ro.observe(container);
    return () => ro.disconnect();
  }, [revealed, scratchPct, paintFoil]);

  const measureProgress = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    try {
      const img = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const pct = computeScratchPercent(img.data, 12);
      setScratchPct(pct);
      if (pct >= 42) {
        onRevealChange(true);
      }
    } catch {
      // Ignore readback restriction gracefully
    }
  }, [onRevealChange]);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = canvas.width / Math.max(1, rect.width);
    const x = (clientX - rect.left) * dpr;
    const y = (clientY - rect.top) * dpr;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = 'destination-out';
    ctx.strokeStyle = 'rgba(0,0,0,1)';
    ctx.fillStyle = 'rgba(0,0,0,1)';
    ctx.lineWidth = 42 * dpr;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const prev = lastPointRef.current;
    if (prev) {
      ctx.beginPath();
      ctx.moveTo(prev.x, prev.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(x, y, 21 * dpr, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    lastPointRef.current = { x, y };
    strokeCountRef.current += 1;
    if (strokeCountRef.current % 6 === 0) {
      measureProgress();
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (revealed) return;
    e.preventDefault();
    isDrawingRef.current = true;
    lastPointRef.current = null;
    e.currentTarget.setPointerCapture(e.pointerId);
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || revealed) return;
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    measureProgress();
  };

  const handleReset = () => {
    setScratchPct(0);
    strokeCountRef.current = 0;
    onRevealChange(false);
    window.requestAnimationFrame(() => paintFoil());
  };

  return (
    <div
      data-testid="scratch-insight-card"
      data-scratched={revealed ? 'true' : 'false'}
      className="rounded-2xl border border-[#D9A86C]/30 bg-[#2A0608] p-6 text-[#F5EBD0] sm:p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#D9A86C]">
          {STRATEGIC_REVEAL.eyebrow}
        </p>
        <span className="font-mono-tabular text-xs text-[#C9B9A3]">
          {revealed ? 'Insight Revealed' : `${scratchPct}% Revealed`}
        </span>
      </div>

      <div
        ref={containerRef}
        className="relative mt-4 min-h-[200px] overflow-hidden rounded-xl border border-[#D9A86C]/35 bg-[#41090C]/75 p-6 select-none sm:p-7"
      >
        <div className="relative z-0 flex h-full flex-col justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#D9A86C]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{STRATEGIC_REVEAL.badge}</span>
          </span>

          <div>
            <h3 className="font-display text-2xl font-semibold leading-tight text-[#F5EBD0] sm:text-3xl">
              {STRATEGIC_REVEAL.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#E7D8BE]">
              {STRATEGIC_REVEAL.detail}
            </p>
          </div>

          <p className="border-t border-[#D9A86C]/20 pt-2.5 text-xs font-medium text-[#D9A86C]">
            {STRATEGIC_REVEAL.footerNote}
          </p>
        </div>

        <canvas
          ref={canvasRef}
          data-testid="scratch-foil-canvas"
          aria-label="Interactive brass scratch card concealing Mausqi Café core strategic insight"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{ touchAction: 'none' }}
          className={`absolute inset-0 z-10 h-full w-full cursor-crosshair transition-opacity duration-500 ${
            revealed ? 'pointer-events-none opacity-0' : 'opacity-100'
          }`}
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-[#C9B9A3]">
          {revealed
            ? 'Core positioning angle guiding all creative and local targeting.'
            : STRATEGIC_REVEAL.sealedPrompt}
        </p>
        {!revealed ? (
          <button
            type="button"
            onClick={() => {
              setScratchPct(100);
              onRevealChange(true);
            }}
            className="rounded-lg border border-[#D9A86C]/40 px-3.5 py-1.5 text-xs font-medium text-[#F5EBD0] transition-colors hover:border-[#D9A86C] hover:bg-[#41090C] whitespace-nowrap shrink-0"
          >
            Reveal Insight
          </button>
        ) : (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#D9A86C]/30 px-3.5 py-1.5 text-xs font-medium text-[#C9B9A3] transition-colors hover:border-[#D9A86C] hover:text-[#F5EBD0] whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Seal</span>
          </button>
        )}
      </div>
    </div>
  );
};
