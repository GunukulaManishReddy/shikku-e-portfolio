import { ArrowLeft, ArrowRight, Check, Copy, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { PortfolioItem, ServiceId } from '../data/siteConfig';
import { PortfolioArtwork } from './PortfolioArtworks';

interface PortfolioLightboxProps {
  item: PortfolioItem | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
  onRequestSimilar: (serviceId: ServiceId) => void;
}

export function PortfolioLightbox({
  item,
  onClose,
  onNavigate,
  onRequestSimilar,
}: PortfolioLightboxProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  useEffect(() => {
    setActiveSlide(0);
    setCopiedHex(null);
  }, [item?.id]);

  useEffect(() => {
    if (!item) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onNavigate('prev');
      if (e.key === 'ArrowRight') onNavigate('next');
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [item, onClose, onNavigate]);

  if (!item) return null;

  const slideCount = item.slideCount ?? 1;

  const handleCopyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      window.setTimeout(() => setCopiedHex((curr) => (curr === hex ? null : curr)), 1600);
    } catch {
      // Clipboard API unavailable in restricted contexts — silently skip
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8 bg-[#040712]/88 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[1120px] max-h-[92vh] rounded-2xl bg-[#0A1024] border border-[rgba(203,213,255,0.16)] overflow-hidden flex flex-col shadow-2xl"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-[rgba(203,213,255,0.1)]">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-[#9AA8C7] truncate">
              <span className="text-[#B794FF]">{item.category}</span>
              <span aria-hidden="true">·</span>
              <span className="truncate">{item.sampleLabel}</span>
            </div>
            <h3
              id="lightbox-title"
              className="font-display text-lg sm:text-xl font-bold text-[#F4F6FC] truncate"
            >
              {item.title}
            </h3>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('prev')}
              aria-label="Previous portfolio item"
              className="w-10 h-10 rounded-lg border border-[rgba(203,213,255,0.14)] text-[#D1D9EE] hover:text-white hover:bg-white/5 inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('next')}
              aria-label="Next portfolio item"
              className="w-10 h-10 rounded-lg border border-[rgba(203,213,255,0.14)] text-[#D1D9EE] hover:text-white hover:bg-white/5 inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="w-10 h-10 rounded-lg border border-[rgba(203,213,255,0.14)] text-[#D1D9EE] hover:text-white hover:bg-white/10 inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 overflow-y-auto lightbox-scroll flex-1">
          {/* Interactive Preview Stage */}
          <div className="lg:col-span-7 flex flex-col bg-[#060A18] border-b lg:border-b-0 lg:border-r border-[rgba(203,213,255,0.1)]">
            <div className="flex-1 min-h-[340px] sm:min-h-[440px]">
              <PortfolioArtwork item={item} mode="modal" activeSlide={activeSlide} />
            </div>

            {slideCount > 1 && (
              <div className="px-5 py-3.5 border-t border-[rgba(203,213,255,0.1)] flex items-center justify-between gap-4">
                <span className="text-xs text-[#9AA8C7] font-mono tabular-nums">
                  {item.category === 'Presentations' ? 'Slide' : 'Frame'} 0{activeSlide + 1} / 0
                  {slideCount}
                </span>
                <div className="flex items-center gap-1.5">
                  {Array.from({ length: slideCount }).map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                        activeSlide === idx
                          ? 'bg-[#7C3AED] text-white'
                          : 'bg-white/5 text-[#A7B3CC] hover:text-white hover:bg-white/10'
                      }`}
                    >
                      0{idx + 1}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Specimen Notes */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-6">
              <div>
                <p className="text-xs text-[#9AA8C7] mb-1">
                  {item.format} · {item.year}
                </p>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#CBD5E8]">
                  {item.summary}
                </p>
              </div>

              <div>
                <h4 className="font-display text-sm font-semibold text-[#F4F6FC] mb-2.5">
                  Key Design Decisions
                </h4>
                <ul className="space-y-2 text-sm text-[#A7B3CC]">
                  {item.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 rounded-[1px] bg-[#9D6BFF] shrink-0"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-display text-sm font-semibold text-[#F4F6FC] mb-2.5">
                  Concept Color System
                </h4>
                <div className="flex flex-wrap gap-2.5">
                  {item.palette.map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      onClick={() => handleCopyHex(hex)}
                      title={`Copy ${hex}`}
                      className="flex items-center gap-2 pr-3 pl-1.5 py-1.5 rounded-lg bg-[#111831] border border-[rgba(203,213,255,0.12)] hover:border-[#9D6BFF]/60 text-xs font-mono text-[#D1D9EE] transition-colors cursor-pointer"
                    >
                      <span
                        className="w-5 h-5 rounded-sm border border-white/15 shrink-0"
                        style={{ backgroundColor: hex }}
                      />
                      <span>{copiedHex === hex ? 'Copied' : hex}</span>
                      {copiedHex === hex ? (
                        <Check className="w-3 h-3 text-[#B794FF]" />
                      ) : (
                        <Copy className="w-3 h-3 text-[#7E8CA8]" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div className="text-xs text-[#7E8CA8] pt-3 border-t border-[rgba(203,213,255,0.08)]">
                Craft Focus: {item.tools}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={() => onRequestSimilar(item.serviceId)}
                className="flex-1 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                Request Similar Work
              </button>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] px-5 py-2.5 rounded-lg border border-[rgba(203,213,255,0.16)] text-[#D1D9EE] hover:text-white hover:bg-white/5 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
              >
                Back to Gallery
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
