import type { PortfolioItem } from '../data/siteConfig';

interface PortfolioArtworkProps {
  item: PortfolioItem;
  mode?: 'card' | 'modal';
  activeSlide?: number;
}

/**
 * Museum-grade typographic & vector specimen renderers for all 10
 * fictional portfolio demonstration concepts.
 */
export function PortfolioArtwork({
  item,
  mode = 'card',
  activeSlide = 0,
}: PortfolioArtworkProps) {
  const isModal = mode === 'modal';

  switch (item.id) {
    case 'solis-roasters':
      return <SolisCampaign isModal={isModal} activeSlide={activeSlide} />;
    case 'verve-loom':
      return <VerveCampaign isModal={isModal} activeSlide={activeSlide} />;
    case 'nocturne-bakehouse':
      return <NocturneCampaign isModal={isModal} activeSlide={activeSlide} />;
    case 'soundform-poster':
      return <SoundformPoster isModal={isModal} />;
    case 'forma-poster':
      return <FormaPoster isModal={isModal} />;
    case 'kinetix-pitch-deck':
      return <KinetixDeck isModal={isModal} activeSlide={activeSlide} />;
    case 'nordic-grid-deck':
      return <NordicDeck isModal={isModal} activeSlide={activeSlide} />;
    case 'executive-minimal-resume':
      return <ExecutiveResume isModal={isModal} />;
    case 'modern-split-resume':
      return <CreativeResume isModal={isModal} />;
    case 'aurelia-branding':
      return <AureliaBrandBoard isModal={isModal} />;
    default:
      return (
        <div className="w-full h-full bg-[#0E152D] flex items-center justify-center p-8 text-center">
          <span className="font-display text-xl text-white">{item.title}</span>
        </div>
      );
  }
}

/* -------------------------------------------------------------------------- */
/* 1. SOLIS ROASTERS — Specialty Café Instagram Campaign                      */
/* -------------------------------------------------------------------------- */
function SolisCampaign({ isModal, activeSlide }: { isModal: boolean; activeSlide: number }) {
  const slides = [
    <div key="s1" className="w-full h-full bg-[#24160F] text-[#F4ECE1] p-5 flex flex-col justify-between relative overflow-hidden">
      <div className="flex items-center justify-between text-[10px] tracking-[0.14em] uppercase text-[#C58B59]">
        <span>Solis Roasters</span>
        <span>01 / 03</span>
      </div>
      <div className="my-auto relative z-10">
        <div className="w-16 h-16 rounded-full border border-[#C58B59]/50 mb-4 flex items-center justify-center">
          <div className="w-9 h-9 rounded-full bg-[#C58B59]" />
        </div>
        <h4 className={`font-display font-bold leading-[0.98] ${isModal ? 'text-4xl' : 'text-2xl'}`}>
          Morning<br />Slow Pour.
        </h4>
        <p className="mt-2.5 text-xs text-[#DFD0BC] max-w-[200px]">
          Single-origin Ethiopian roast. Tasting notes of bergamot and toasted cacao.
        </p>
      </div>
      <div className="flex items-center justify-between border-t border-[#F4ECE1]/15 pt-2.5 text-[10px] text-[#C58B59]">
        <span>Roast Drop · Autumn</span>
        <span>Sample Post</span>
      </div>
    </div>,
    <div key="s2" className="w-full h-full bg-[#F4ECE1] text-[#24160F] p-5 flex flex-col justify-between">
      <div className="flex items-center justify-between text-[10px] tracking-[0.12em] uppercase text-[#7C5131]">
        <span>Menu Note</span>
        <span>02 / 03</span>
      </div>
      <div className="space-y-3 my-auto">
        <div className="flex justify-between items-baseline border-b border-[#24160F]/15 pb-2">
          <span className="font-display text-lg font-semibold">Cortado</span>
          <span className="font-mono text-xs tabular-nums">120 ml</span>
        </div>
        <div className="flex justify-between items-baseline border-b border-[#24160F]/15 pb-2">
          <span className="font-display text-lg font-semibold">Honey Oat Latte</span>
          <span className="font-mono text-xs tabular-nums">240 ml</span>
        </div>
        <div className="flex justify-between items-baseline border-b border-[#24160F]/15 pb-2">
          <span className="font-display text-lg font-semibold">Cold Brew Tonic</span>
          <span className="font-mono text-xs tabular-nums">280 ml</span>
        </div>
      </div>
      <div className="text-[10px] text-[#7C5131] flex justify-between">
        <span>Fresh Daily · 7 AM</span>
        <span>Solis Concept</span>
      </div>
    </div>,
    <div key="s3" className="w-full h-full bg-[#C58B59] text-[#1A100A] p-5 flex flex-col justify-between">
      <div className="text-[10px] tracking-[0.14em] uppercase font-medium flex justify-between">
        <span>Brew Guide</span>
        <span>03 / 03</span>
      </div>
      <div className="my-auto">
        <p className="font-mono text-xs mb-1">1 : 16 Ratio · 93°C</p>
        <h4 className={`font-display font-bold leading-tight ${isModal ? 'text-4xl' : 'text-2xl'}`}>
          Three minutes<br />to calm.
        </h4>
      </div>
      <div className="h-10 bg-[#1A100A] text-[#F4ECE1] rounded-md px-3 flex items-center justify-between text-[11px] font-medium">
        <span>Save for your morning brew</span>
        <span>→</span>
      </div>
    </div>,
  ];

  if (isModal) {
    return (
      <div className="w-full h-full bg-[#19100B] p-6 sm:p-8 flex items-center justify-center">
        <div className="w-full max-w-[380px] aspect-[4/5] rounded-xl overflow-hidden shadow-2xl border border-white/10">
          {slides[activeSlide % slides.length]}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#160E09] p-4 grid grid-cols-3 gap-2.5">
      {slides.map((s, idx) => (
        <div key={idx} className="rounded-lg overflow-hidden h-full border border-white/10">
          <div className="w-full h-full scale-[1] origin-top-left">{idx === 0 ? (
            <div className="w-full h-full bg-[#24160F] text-[#F4ECE1] p-3 flex flex-col justify-between">
              <span className="text-[8px] uppercase tracking-widest text-[#C58B59]">Solis</span>
              <div>
                <div className="w-7 h-7 rounded-full bg-[#C58B59] mb-2" />
                <div className="font-display text-sm font-bold leading-tight">Slow<br />Pour.</div>
              </div>
              <span className="text-[8px] text-[#DFD0BC]/70">01 / Roast</span>
            </div>
          ) : idx === 1 ? (
            <div className="w-full h-full bg-[#F4ECE1] text-[#24160F] p-3 flex flex-col justify-between">
              <span className="text-[8px] uppercase tracking-widest text-[#7C5131]">Menu</span>
              <div className="space-y-1.5 text-[9px] font-medium">
                <div className="border-b border-[#24160F]/15 pb-1">Cortado</div>
                <div className="border-b border-[#24160F]/15 pb-1">Oat Latte</div>
                <div>Cold Tonic</div>
              </div>
              <span className="text-[8px] text-[#7C5131]">02 / Bar</span>
            </div>
          ) : (
            <div className="w-full h-full bg-[#C58B59] text-[#1A100A] p-3 flex flex-col justify-between">
              <span className="text-[8px] uppercase tracking-widest font-semibold">Guide</span>
              <div className="font-display text-sm font-bold leading-tight">1:16<br />93°C</div>
              <span className="text-[8px] font-medium">03 / Brew</span>
            </div>
          )}</div>
        </div>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. VERVE & LOOM — Minimalist Fashion Instagram Campaign                    */
/* -------------------------------------------------------------------------- */
function VerveCampaign({ isModal, activeSlide }: { isModal: boolean; activeSlide: number }) {
  const modalSlides = [
    <div key="v1" className="w-full h-full bg-[#EAE7E1] text-[#111114] p-7 flex flex-col justify-between">
      <div className="flex justify-between text-[10px] tracking-[0.2em] uppercase">
        <span>Verve &amp; Loom</span>
        <span>01 / 03</span>
      </div>
      <div className="my-auto flex flex-col items-center text-center">
        <div className="w-32 h-40 rounded-t-full bg-[#111114] mb-5 relative overflow-hidden">
          <div className="absolute inset-x-6 bottom-0 h-20 rounded-t-full bg-[#6E5CE6]/35" />
          <div className="absolute top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full border border-[#EAE7E1]/40" />
        </div>
        <h4 className="font-display text-3xl font-bold tracking-tight">Autumn Edit</h4>
        <p className="text-xs text-[#55524C] mt-1">Structured merino silhouettes.</p>
      </div>
      <div className="border-t border-[#111114]/15 pt-3 flex justify-between text-[10px] uppercase tracking-widest">
        <span>Capsule 04</span>
        <span>Concept Lookbook</span>
      </div>
    </div>,
    <div key="v2" className="w-full h-full bg-[#111114] text-[#EAE7E1] p-7 flex flex-col justify-between">
      <div className="flex justify-between text-[10px] tracking-[0.2em] uppercase text-[#9E9A92]">
        <span>Material Note</span>
        <span>02 / 03</span>
      </div>
      <div className="my-auto space-y-4">
        <div className="grid grid-cols-4 gap-2">
          <div className="h-14 bg-[#EAE7E1] rounded-sm" />
          <div className="h-14 bg-[#8C8881] rounded-sm" />
          <div className="h-14 bg-[#3B3936] rounded-sm" />
          <div className="h-14 bg-[#6E5CE6] rounded-sm" />
        </div>
        <h4 className="font-display text-3xl font-bold leading-tight">
          Woven for quiet<br />movement.
        </h4>
        <p className="text-xs text-[#B5B1AA]">Brushed wool, clean seams, relaxed drape.</p>
      </div>
      <div className="text-[10px] text-[#9E9A92]">Verve &amp; Loom · Sample Post</div>
    </div>,
    <div key="v3" className="w-full h-full bg-[#1D1833] text-[#F4F2F9] p-7 flex flex-col justify-between">
      <div className="flex justify-between text-[10px] tracking-[0.2em] uppercase text-[#B5A4FF]">
        <span>Drop Notice</span>
        <span>03 / 03</span>
      </div>
      <div className="my-auto">
        <p className="font-mono text-xs text-[#B5A4FF] mb-2">October Release</p>
        <h4 className="font-display text-4xl font-bold leading-[0.98]">
          Less noise.<br />Better form.
        </h4>
      </div>
      <div className="border-t border-white/15 pt-3 text-[11px] flex justify-between">
        <span>Preview in Bio</span>
        <span>→</span>
      </div>
    </div>,
  ];

  if (isModal) {
    return (
      <div className="w-full h-full bg-[#0F0E14] p-6 sm:p-8 flex items-center justify-center">
        <div className="w-full max-w-[380px] aspect-[4/5] rounded-xl overflow-hidden shadow-2xl border border-white/10">
          {modalSlides[activeSlide % modalSlides.length]}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#0E0E12] p-4 grid grid-cols-3 gap-2.5">
      <div className="rounded-lg bg-[#EAE7E1] text-[#111114] p-3 flex flex-col justify-between">
        <span className="text-[8px] uppercase tracking-[0.18em]">Verve</span>
        <div className="mx-auto w-10 h-14 rounded-t-full bg-[#111114] relative overflow-hidden">
          <div className="absolute inset-x-2 bottom-0 h-7 rounded-t-full bg-[#6E5CE6]/45" />
        </div>
        <span className="font-display text-[11px] font-bold">Autumn</span>
      </div>
      <div className="rounded-lg bg-[#1A1A20] text-[#EAE7E1] p-3 flex flex-col justify-between border border-white/10">
        <span className="text-[8px] uppercase tracking-[0.18em] text-[#9E9A92]">Weave</span>
        <div className="grid grid-cols-2 gap-1">
          <div className="h-6 bg-[#EAE7E1] rounded-[2px]" />
          <div className="h-6 bg-[#6E5CE6] rounded-[2px]" />
          <div className="h-6 bg-[#434147] rounded-[2px]" />
          <div className="h-6 bg-[#8C8881] rounded-[2px]" />
        </div>
        <span className="text-[8px] text-[#B5B1AA]">Palette</span>
      </div>
      <div className="rounded-lg bg-[#251E45] text-[#F4F2F9] p-3 flex flex-col justify-between">
        <span className="text-[8px] uppercase tracking-[0.18em] text-[#B5A4FF]">Drop</span>
        <div className="font-display text-sm font-bold leading-tight">Less<br />Noise.</div>
        <span className="text-[8px] text-[#B5A4FF]">Edit 04</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. NOCTURNE BAKEHOUSE — Evening Café Launch Series                         */
/* -------------------------------------------------------------------------- */
function NocturneCampaign({ isModal, activeSlide }: { isModal: boolean; activeSlide: number }) {
  const modalSlides = [
    <div key="n1" className="w-full h-full bg-[#0B1020] text-[#F5F3EE] p-7 flex flex-col justify-between relative overflow-hidden">
      <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-[#E3B26F]/20 blur-2xl" />
      <div className="relative flex justify-between text-[10px] tracking-[0.16em] uppercase text-[#E3B26F]">
        <span>Nocturne</span>
        <span>01 / 03</span>
      </div>
      <div className="relative my-auto">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#E3B26F] to-[#8F5D24] mb-5" />
        <h4 className="font-display text-4xl font-bold leading-[0.98]">
          Baked<br />After Dark.
        </h4>
        <p className="mt-3 text-xs text-[#C8C3B8] max-w-[220px]">
          Late-evening pastries, espresso martinis, and warm sourdough from 6 PM.
        </p>
      </div>
      <div className="relative border-t border-white/15 pt-3 text-[10px] text-[#E3B26F] flex justify-between">
        <span>Open Thu – Sun</span>
        <span>Concept Series</span>
      </div>
    </div>,
    <div key="n2" className="w-full h-full bg-[#1C1732] text-[#F5F3EE] p-7 flex flex-col justify-between">
      <div className="flex justify-between text-[10px] tracking-[0.16em] uppercase text-[#E3B26F]">
        <span>Pairing</span>
        <span>02 / 03</span>
      </div>
      <div className="my-auto space-y-3">
        <p className="font-display text-2xl font-bold">Cardamom Knot</p>
        <p className="text-xl text-[#E3B26F]">+</p>
        <p className="font-display text-2xl font-bold">Midnight Espresso</p>
      </div>
      <div className="text-[10px] text-[#C8C3B8]">Signature Evening Set</div>
    </div>,
    <div key="n3" className="w-full h-full bg-[#E3B26F] text-[#0B1020] p-7 flex flex-col justify-between">
      <div className="flex justify-between text-[10px] tracking-[0.16em] uppercase font-semibold">
        <span>Hours</span>
        <span>03 / 03</span>
      </div>
      <div className="my-auto">
        <p className="font-mono text-xs mb-1">Every Weekend</p>
        <h4 className="font-display text-4xl font-bold leading-none tabular-nums">18:00 —<br />00:30</h4>
      </div>
      <div className="text-[11px] font-medium">Find us at the corner pavilion →</div>
    </div>,
  ];

  if (isModal) {
    return (
      <div className="w-full h-full bg-[#070A15] p-6 sm:p-8 flex items-center justify-center">
        <div className="w-full max-w-[380px] aspect-[4/5] rounded-xl overflow-hidden shadow-2xl border border-white/10">
          {modalSlides[activeSlide % modalSlides.length]}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#070B18] p-4 grid grid-cols-3 gap-2.5">
      <div className="rounded-lg bg-[#10162D] text-[#F5F3EE] p-3 flex flex-col justify-between border border-[#E3B26F]/25">
        <span className="text-[8px] uppercase tracking-widest text-[#E3B26F]">Night</span>
        <div>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#E3B26F] to-[#8F5D24] mb-2" />
          <div className="font-display text-sm font-bold leading-tight">After<br />Dark.</div>
        </div>
        <span className="text-[8px] text-[#C8C3B8]">01 / Launch</span>
      </div>
      <div className="rounded-lg bg-[#1E1938] text-[#F5F3EE] p-3 flex flex-col justify-between border border-white/10">
        <span className="text-[8px] uppercase tracking-widest text-[#E3B26F]">Set</span>
        <div className="font-display text-[11px] font-bold leading-snug">
          Pastry<br />+<br />Espresso
        </div>
        <span className="text-[8px] text-[#C8C3B8]">02 / Pair</span>
      </div>
      <div className="rounded-lg bg-[#E3B26F] text-[#0B1020] p-3 flex flex-col justify-between">
        <span className="text-[8px] uppercase tracking-widest font-semibold">Open</span>
        <div className="font-display text-sm font-bold leading-tight tabular-nums">18:00<br />00:30</div>
        <span className="text-[8px] font-semibold">03 / Hours</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. SOUNDFORM ANNUAL — Promotional Poster                                   */
/* -------------------------------------------------------------------------- */
function SoundformPoster({ isModal }: { isModal: boolean }) {
  const bars = [26, 48, 72, 92, 62, 108, 128, 86, 114, 70, 96, 52, 78, 38, 60];
  return (
    <div className={`w-full h-full bg-[#09071A] text-[#F8FAFC] flex items-center justify-center ${isModal ? 'p-6 sm:p-8' : 'p-4'}`}>
      <div
        className={`relative overflow-hidden rounded-lg bg-[#0D0A24] border border-[#7C3AED]/40 flex flex-col justify-between ${
          isModal ? 'w-full max-w-[360px] aspect-[3/4] p-7' : 'w-full h-full p-5'
        }`}
      >
        <div className="flex items-start justify-between text-[10px] font-mono tabular-nums text-[#C4B5FD]">
          <span>SOUND · DESIGN</span>
          <span>NOV 14–16</span>
        </div>

        {/* Acoustic pixel-wave graphic */}
        <div className="my-auto flex items-end justify-between gap-1.5 h-[44%]">
          {bars.map((h, i) => (
            <div
              key={i}
              style={{ height: `${Math.min(100, h)}%` }}
              className={`flex-1 rounded-[2px] ${
                i % 5 === 0
                  ? 'bg-[#22D3EE]'
                  : i % 2 === 0
                    ? 'bg-[#7C3AED]'
                    : 'bg-[#A78BFA]/85'
              }`}
            />
          ))}
        </div>

        <div>
          <h4 className={`font-display font-bold tracking-[-0.03em] leading-[0.92] ${isModal ? 'text-4xl' : 'text-2xl'}`}>
            Soundform<br />Annual 26
          </h4>
          <div className="mt-3 pt-2.5 border-t border-white/15 flex items-center justify-between text-[10px] text-[#CBD5E1]">
            <span>Civic Sound Hall</span>
            <span>Sample Poster</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. FORMA ARCHITECTURE FORUM — Exhibition Poster                            */
/* -------------------------------------------------------------------------- */
function FormaPoster({ isModal }: { isModal: boolean }) {
  return (
    <div className={`w-full h-full bg-[#E6E1D7] text-[#16181F] flex items-center justify-center ${isModal ? 'p-6 sm:p-8' : 'p-4'}`}>
      <div
        className={`relative rounded-lg bg-[#F4F1EB] border border-[#16181F]/15 flex flex-col justify-between shadow-sm ${
          isModal ? 'w-full max-w-[360px] aspect-[3/4] p-7' : 'w-full h-full p-5'
        }`}
      >
        <div className="flex justify-between items-center text-[10px] tracking-[0.14em] uppercase text-[#4A5D52]">
          <span>Exhibition</span>
          <span className="font-mono tabular-nums">2026</span>
        </div>

        {/* Crisp isometric architectural vector */}
        <div className="my-auto flex items-center justify-center">
          <svg viewBox="0 0 220 140" className="w-full max-w-[240px]" aria-hidden="true">
            <polygon points="110,12 196,46 110,80 24,46" fill="#4A5D52" />
            <polygon points="24,46 110,80 110,126 24,92" fill="#16181F" />
            <polygon points="196,46 110,80 110,126 196,92" fill="#C2B7A3" />
            <polygon points="110,50 162,70 110,90 58,70" fill="#F4F1EB" />
            <line x1="24" y1="126" x2="196" y2="126" stroke="#16181F" strokeWidth="1.5" />
          </svg>
        </div>

        <div>
          <h4 className={`font-display font-bold tracking-tight leading-[0.96] ${isModal ? 'text-4xl' : 'text-2xl'}`}>
            Forma<br />Forum
          </h4>
          <p className="mt-1.5 text-[11px] text-[#4A5D52]">
            Light, Proportion &amp; Civic Space
          </p>
          <div className="mt-3 pt-2 border-t border-[#16181F]/15 flex justify-between text-[10px] font-mono tabular-nums text-[#475569]">
            <span>HALL 03</span>
            <span>POSTER SAMPLE</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. KINETIX PAY — Startup Pitch Deck (4 Interactive Slides)                 */
/* -------------------------------------------------------------------------- */
function KinetixDeck({ isModal, activeSlide }: { isModal: boolean; activeSlide: number }) {
  const slideIdx = isModal ? activeSlide % 4 : 0;

  return (
    <div className={`w-full h-full bg-[#070B19] flex items-center justify-center ${isModal ? 'p-6 sm:p-8' : 'p-4'}`}>
      <div
        className={`w-full rounded-xl overflow-hidden border border-[rgba(203,213,255,0.16)] shadow-2xl aspect-[16/10] flex flex-col justify-between ${
          slideIdx === 1 ? 'bg-[#F8FAFC] text-[#090F24]' : 'bg-[#0C1329] text-[#F8FAFC]'
        } ${isModal ? 'max-w-[660px] p-8 sm:p-10' : 'p-5'}`}
      >
        {slideIdx === 0 && (
          <>
            <div className="flex items-center justify-between text-[10px] font-mono tabular-nums text-[#9D6BFF]">
              <span>KINETIX PAY · SAMPLE PITCH</span>
              <span>01 / 04</span>
            </div>
            <div className="grid grid-cols-12 gap-4 items-end my-auto">
              <div className="col-span-7">
                <h4 className={`font-display font-bold leading-[1.02] tracking-tight ${isModal ? 'text-4xl sm:text-5xl' : 'text-xl sm:text-2xl'}`}>
                  Frictionless<br />Treasury for<br />Modern Teams.
                </h4>
                <p className={`mt-2 text-[#A7B3CC] ${isModal ? 'text-sm' : 'text-[11px]'}`}>
                  Sample investor deck architecture showing clean hierarchy and focal contrast.
                </p>
              </div>
              <div className="col-span-5 flex items-end justify-end gap-1.5 h-24">
                {[34, 52, 46, 70, 92].map((h, i) => (
                  <div
                    key={i}
                    style={{ height: `${h}%` }}
                    className={`w-full rounded-t-sm ${i === 4 ? 'bg-[#7C3AED]' : i === 3 ? 'bg-[#38BDF8]' : 'bg-[#1E294D]'}`}
                  />
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between text-[10px] text-[#7E8CA8] border-t border-white/10 pt-2.5">
              <span>Cover Slide Specimen</span>
              <span>Series A Layout Concept</span>
            </div>
          </>
        )}

        {slideIdx === 1 && (
          <>
            <div className="flex justify-between text-[10px] font-mono text-[#7C3AED]">
              <span>THE PROBLEM</span>
              <span>02 / 04</span>
            </div>
            <div className="my-auto grid grid-cols-3 gap-4">
              {[
                { n: '01', t: 'Fragmented Tools', d: 'Finance teams switch between disconnected spreadsheets and portals.' },
                { n: '02', t: 'Delayed Visibility', d: 'Manual reconciliations hide cash position until month-end close.' },
                { n: '03', t: 'Approval Friction', d: 'Slow sign-off chains stall vendor payments and growth plans.' },
              ].map((col) => (
                <div key={col.n} className="border-t-2 border-[#090F24] pt-3">
                  <span className="font-mono text-xs text-[#7C3AED]">{col.n}</span>
                  <p className="font-display font-bold text-base mt-1">{col.t}</p>
                  <p className="text-xs text-[#475569] mt-1.5 leading-relaxed">{col.d}</p>
                </div>
              ))}
            </div>
            <div className="text-[10px] text-[#64748B]">Sample Slide · Structured 3-Column Narrative</div>
          </>
        )}

        {slideIdx === 2 && (
          <>
            <div className="flex justify-between text-[10px] font-mono text-[#38BDF8]">
              <span>ILLUSTRATIVE GROWTH VISUAL</span>
              <span>03 / 04</span>
            </div>
            <div className="my-auto grid grid-cols-12 gap-6 items-end">
              <div className="col-span-5">
                <p className="text-xs text-[#A7B3CC]">Sample chart layout demonstrating clean vector bar hierarchy (illustrative placeholder shapes).</p>
                <p className="font-display text-3xl font-bold mt-3 text-white">Clear Visual<br />Storytelling.</p>
              </div>
              <div className="col-span-7 flex items-end gap-3 h-40 border-b border-white/15 pb-1">
                {['Q1', 'Q2', 'Q3', 'Q4', 'Q5'].map((q, idx) => (
                  <div key={q} className="flex-1 flex flex-col items-center justify-end gap-1.5 h-full">
                    <div
                      style={{ height: `${28 + idx * 17}%` }}
                      className={`w-full rounded-t ${idx === 4 ? 'bg-[#7C3AED]' : 'bg-[#38BDF8]/75'}`}
                    />
                    <span className="text-[10px] font-mono text-[#9AA8C7]">{q}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="text-[10px] text-[#7E8CA8]">Sample Slide · Data Visualization Frame</div>
          </>
        )}

        {slideIdx === 3 && (
          <>
            <div className="flex justify-between text-[10px] font-mono text-[#9D6BFF]">
              <span>PHASED ROADMAP</span>
              <span>04 / 04</span>
            </div>
            <div className="my-auto grid grid-cols-4 gap-3">
              {['Discovery', 'Core Build', 'Pilot Access', 'Scale Launch'].map((step, idx) => (
                <div key={step} className="rounded-lg bg-white/5 border border-white/10 p-4">
                  <span className="font-mono text-xs text-[#9D6BFF]">Phase 0{idx + 1}</span>
                  <p className="font-display font-bold text-base mt-2 text-white">{step}</p>
                  <div className="mt-4 h-1 w-full bg-white/10 rounded overflow-hidden">
                    <div className="h-full bg-[#7C3AED]" style={{ width: `${(idx + 1) * 25}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="text-[10px] text-[#7E8CA8]">Sample Slide · Closing Milestone Architecture</div>
          </>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 7. NORDIC GRID — Annual Strategy Presentation (4 Interactive Slides)       */
/* -------------------------------------------------------------------------- */
function NordicDeck({ isModal, activeSlide }: { isModal: boolean; activeSlide: number }) {
  const slideIdx = isModal ? activeSlide % 4 : 0;

  return (
    <div className={`w-full h-full bg-[#DCE3EE] flex items-center justify-center ${isModal ? 'p-6 sm:p-8' : 'p-4'}`}>
      <div
        className={`w-full rounded-xl overflow-hidden shadow-xl aspect-[16/10] flex flex-col justify-between ${
          slideIdx === 2 ? 'bg-[#0F172A] text-[#F8FAFC]' : 'bg-[#F8FAFC] text-[#0F172A] border border-[#0F172A]/10'
        } ${isModal ? 'max-w-[660px] p-8 sm:p-10' : 'p-5'}`}
      >
        {slideIdx === 0 && (
          <>
            <div className="flex justify-between text-[10px] font-mono text-[#3B82F6]">
              <span>NORDIC GRID</span>
              <span>01 / 04</span>
            </div>
            <div className="my-auto flex items-center justify-between gap-4">
              <div>
                <h4 className={`font-display font-bold tracking-tight leading-[1.02] ${isModal ? 'text-4xl sm:text-5xl' : 'text-xl sm:text-2xl'}`}>
                  Annual Strategy<br />&amp; Operations<br />Briefing.
                </h4>
                <p className={`mt-2 text-[#64748B] ${isModal ? 'text-sm' : 'text-[11px]'}`}>
                  Executive deck concept built for clarity in boardrooms and remote reviews.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-1.5 shrink-0">
                <div className="w-8 h-8 sm:w-12 sm:h-12 bg-[#0F172A] rounded-sm" />
                <div className="w-8 h-8 sm:w-12 sm:h-12 bg-[#3B82F6] rounded-sm" />
                <div className="w-8 h-8 sm:w-12 sm:h-12 bg-[#CBD5E1] rounded-sm" />
                <div className="w-8 h-8 sm:w-12 sm:h-12 bg-[#0F172A]/20 rounded-sm" />
              </div>
            </div>
            <div className="flex justify-between text-[10px] text-[#64748B] border-t border-[#0F172A]/10 pt-2.5">
              <span>Corporate Deck Specimen</span>
              <span>16:9 Widescreen</span>
            </div>
          </>
        )}

        {slideIdx === 1 && (
          <>
            <div className="flex justify-between text-[10px] font-mono text-[#3B82F6]">
              <span>STRATEGIC PILLARS</span>
              <span>02 / 04</span>
            </div>
            <div className="my-auto grid grid-cols-3 gap-4">
              {['Focus', 'Efficiency', 'Resilience'].map((p, idx) => (
                <div key={p} className="bg-[#EEF2F7] rounded-lg p-4">
                  <span className="font-mono text-xs text-[#3B82F6]">0{idx + 1}</span>
                  <p className="font-display font-bold text-lg mt-2">{p}</p>
                  <p className="text-xs text-[#475569] mt-1.5">Clear objective grouping and concise executive bullets.</p>
                </div>
              ))}
            </div>
            <div className="text-[10px] text-[#64748B]">Sample Slide · Pillar Framework</div>
          </>
        )}

        {slideIdx === 2 && (
          <>
            <div className="flex justify-between text-[10px] font-mono text-[#60A5FA]">
              <span>KEY TAKEAWAY</span>
              <span>03 / 04</span>
            </div>
            <div className="my-auto max-w-lg">
              <p className="font-display text-3xl sm:text-4xl font-bold leading-tight">
                Simplicity turns complex strategy into aligned execution.
              </p>
            </div>
            <div className="text-[10px] text-[#94A3B8]">Sample Slide · High-Contrast Statement Break</div>
          </>
        )}

        {slideIdx === 3 && (
          <>
            <div className="flex justify-between text-[10px] font-mono text-[#3B82F6]">
              <span>NEXT STEPS</span>
              <span>04 / 04</span>
            </div>
            <div className="my-auto space-y-2.5">
              {['Align quarterly owners & success definitions', 'Finalize regional rollout documentation', 'Schedule mid-quarter executive check-in'].map((line, idx) => (
                <div key={line} className="flex items-center gap-4 border-b border-[#0F172A]/10 pb-2.5">
                  <span className="font-mono text-xs text-[#3B82F6] tabular-nums">0{idx + 1}</span>
                  <span className="text-sm font-medium">{line}</span>
                </div>
              ))}
            </div>
            <div className="text-[10px] text-[#64748B]">Sample Slide · Action Summary</div>
          </>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 8. EXECUTIVE MINIMAL CV — Single-Column ATS Resume Sample                  */
/* -------------------------------------------------------------------------- */
function ExecutiveResume({ isModal }: { isModal: boolean }) {
  return (
    <div className={`w-full h-full bg-[#11172A] flex items-center justify-center ${isModal ? 'p-6 sm:p-8' : 'p-4'}`}>
      <div
        className={`bg-white text-[#0F172A] rounded-md shadow-2xl w-full flex flex-col ${
          isModal ? 'max-w-[420px] p-7 gap-4' : 'max-w-[260px] h-full p-4 gap-2.5 overflow-hidden'
        }`}
      >
        <div className="border-b border-[#0F172A] pb-2.5">
          <div className={`font-display font-bold tracking-tight ${isModal ? 'text-xl' : 'text-sm'}`}>
            SAMPLE APPLICANT
          </div>
          <div className={`text-[#475569] ${isModal ? 'text-xs' : 'text-[8px]'}`}>
            Operations Lead · City, Country · email@example.com
          </div>
        </div>

        <div>
          <div className={`font-semibold tracking-[0.08em] uppercase text-[#7C3AED] mb-1 ${isModal ? 'text-[10px]' : 'text-[7px]'}`}>
            Profile Summary
          </div>
          <div className="space-y-1">
            <div className="h-1.5 bg-[#334155]/25 rounded-full w-full" />
            <div className="h-1.5 bg-[#334155]/20 rounded-full w-[92%]" />
            <div className="h-1.5 bg-[#334155]/15 rounded-full w-[76%]" />
          </div>
        </div>

        <div>
          <div className={`font-semibold tracking-[0.08em] uppercase text-[#7C3AED] mb-1.5 ${isModal ? 'text-[10px]' : 'text-[7px]'}`}>
            Experience
          </div>
          <div className="space-y-2">
            <div>
              <div className="flex justify-between items-center">
                <span className={`font-semibold ${isModal ? 'text-xs' : 'text-[8px]'}`}>Senior Program Coordinator</span>
                <span className={`font-mono text-[#64748B] tabular-nums ${isModal ? 'text-[10px]' : 'text-[7px]'}`}>2023–2026</span>
              </div>
              <div className="mt-1 space-y-1">
                <div className="h-1.5 bg-[#334155]/20 rounded-full w-[96%]" />
                <div className="h-1.5 bg-[#334155]/15 rounded-full w-[82%]" />
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center">
                <span className={`font-semibold ${isModal ? 'text-xs' : 'text-[8px]'}`}>Operations Analyst</span>
                <span className={`font-mono text-[#64748B] tabular-nums ${isModal ? 'text-[10px]' : 'text-[7px]'}`}>2020–2023</span>
              </div>
              <div className="mt-1 space-y-1">
                <div className="h-1.5 bg-[#334155]/20 rounded-full w-[90%]" />
                <div className="h-1.5 bg-[#334155]/15 rounded-full w-[74%]" />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-auto pt-2 border-t border-[#E2E8F0]">
          <div className={`font-semibold tracking-[0.08em] uppercase text-[#7C3AED] mb-1 ${isModal ? 'text-[10px]' : 'text-[7px]'}`}>
            Education &amp; Core Skills
          </div>
          <div className={`text-[#475569] flex flex-wrap gap-x-2 gap-y-0.5 ${isModal ? 'text-[11px]' : 'text-[7px]'}`}>
            <span>Process Design</span>
            <span>·</span>
            <span>Stakeholder Reporting</span>
            <span>·</span>
            <span>Project Planning</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 9. PRODUCT & CREATIVE CV — Modern Structured Resume Sample                 */
/* -------------------------------------------------------------------------- */
function CreativeResume({ isModal }: { isModal: boolean }) {
  return (
    <div className={`w-full h-full bg-[#131026] flex items-center justify-center ${isModal ? 'p-6 sm:p-8' : 'p-4'}`}>
      <div
        className={`bg-[#FAFBFD] text-[#1E1B4B] rounded-md shadow-2xl overflow-hidden w-full flex flex-col ${
          isModal ? 'max-w-[420px]' : 'max-w-[260px] h-full'
        }`}
      >
        <div className={`bg-[#1E1B4B] text-white ${isModal ? 'px-7 py-5' : 'px-4 py-3'}`}>
          <div className={`font-display font-bold tracking-tight ${isModal ? 'text-xl' : 'text-sm'}`}>
            PORTFOLIO SAMPLE
          </div>
          <div className={`text-[#C4B5FD] mt-0.5 ${isModal ? 'text-xs' : 'text-[8px]'}`}>
            Product Designer · ATS-Friendly Layout
          </div>
        </div>

        <div className={`grid grid-cols-12 flex-1 ${isModal ? 'p-6 gap-5' : 'p-3.5 gap-3'}`}>
          <div className="col-span-4 border-r border-[#E2E8F0] pr-2.5 space-y-3">
            <div>
              <div className={`uppercase font-semibold tracking-wider text-[#6D28D9] mb-1 ${isModal ? 'text-[9px]' : 'text-[6.5px]'}`}>
                Skills
              </div>
              <div className="space-y-1 text-[#475569]" style={{ fontSize: isModal ? '10px' : '7px' }}>
                <div>UI Systems</div>
                <div>Research</div>
                <div>Prototyping</div>
                <div>Copywriting</div>
              </div>
            </div>
            <div>
              <div className={`uppercase font-semibold tracking-wider text-[#6D28D9] mb-1 ${isModal ? 'text-[9px]' : 'text-[6.5px]'}`}>
                Tools
              </div>
              <div className="space-y-1 text-[#475569]" style={{ fontSize: isModal ? '10px' : '7px' }}>
                <div>Figma</div>
                <div>PowerPoint</div>
                <div>Word / PDF</div>
              </div>
            </div>
          </div>

          <div className="col-span-8 space-y-3">
            <div>
              <div className={`uppercase font-semibold tracking-wider text-[#6D28D9] mb-1 ${isModal ? 'text-[9px]' : 'text-[6.5px]'}`}>
                Summary
              </div>
              <div className="space-y-1">
                <div className="h-1.5 bg-[#1E1B4B]/20 rounded-full w-full" />
                <div className="h-1.5 bg-[#1E1B4B]/15 rounded-full w-[86%]" />
              </div>
            </div>
            <div>
              <div className={`uppercase font-semibold tracking-wider text-[#6D28D9] mb-1 ${isModal ? 'text-[9px]' : 'text-[6.5px]'}`}>
                Selected Experience
              </div>
              <div className="space-y-2">
                <div>
                  <div className={`font-semibold ${isModal ? 'text-[11px]' : 'text-[7.5px]'}`}>Visual Designer</div>
                  <div className="mt-1 space-y-1">
                    <div className="h-1.5 bg-[#1E1B4B]/20 rounded-full w-[94%]" />
                    <div className="h-1.5 bg-[#1E1B4B]/15 rounded-full w-[78%]" />
                  </div>
                </div>
                <div>
                  <div className={`font-semibold ${isModal ? 'text-[11px]' : 'text-[7.5px]'}`}>Brand Coordinator</div>
                  <div className="mt-1 space-y-1">
                    <div className="h-1.5 bg-[#1E1B4B]/20 rounded-full w-[88%]" />
                    <div className="h-1.5 bg-[#1E1B4B]/15 rounded-full w-[68%]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 10. AURELIA STUDIO — Complete Business Branding Concept                    */
/* -------------------------------------------------------------------------- */
function AureliaBrandBoard({ isModal }: { isModal: boolean }) {
  return (
    <div className={`w-full h-full bg-[#090E1E] ${isModal ? 'p-6 sm:p-8 flex items-center justify-center' : 'p-4'}`}>
      <div className={`w-full h-full grid grid-cols-12 gap-3 ${isModal ? 'max-w-[660px] min-h-[380px]' : ''}`}>
        {/* Primary Logo Tile */}
        <div className="col-span-7 bg-[#E7DFD1] text-[#0B1020] rounded-xl p-5 flex flex-col justify-between">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#4A443A]">
            Identity Mark
          </span>
          <div className="my-auto flex items-center gap-3">
            <svg viewBox="0 0 48 48" className={isModal ? 'w-14 h-14' : 'w-10 h-10'} aria-hidden="true">
              <rect x="4" y="4" width="18" height="18" rx="3" fill="#0B1020" />
              <rect x="26" y="4" width="18" height="18" rx="3" fill="#7C3AED" />
              <rect x="4" y="26" width="18" height="18" rx="3" fill="#7C3AED" fillOpacity="0.45" />
              <circle cx="35" cy="35" r="9" fill="#0B1020" />
            </svg>
            <div>
              <div className={`font-display font-bold tracking-tight ${isModal ? 'text-3xl' : 'text-xl'}`}>
                Aurelia
              </div>
              <div className="text-[10px] uppercase tracking-[0.18em] text-[#4A443A]">
                Studio Concept
              </div>
            </div>
          </div>
          <span className="text-[10px] text-[#4A443A]">Geometric modular monogram</span>
        </div>

        {/* Palette & Stationery stack */}
        <div className="col-span-5 flex flex-col gap-3">
          <div className="flex-1 bg-[#111831] rounded-xl p-4 border border-white/10 flex flex-col justify-between">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#9AA8C7]">Color System</span>
            <div className="grid grid-cols-4 gap-1.5 mt-2">
              <div className="h-9 rounded bg-[#0B1020] border border-white/20" />
              <div className="h-9 rounded bg-[#7C3AED]" />
              <div className="h-9 rounded bg-[#E7DFD1]" />
              <div className="h-9 rounded bg-[#F8FAFC]" />
            </div>
          </div>
          <div className="flex-1 bg-[#7C3AED] text-white rounded-xl p-4 flex flex-col justify-between">
            <span className="text-[10px] font-mono uppercase tracking-wider text-white/75">Business Card</span>
            <div>
              <div className="font-display font-bold text-base">Aurelia Studio</div>
              <div className="text-[10px] text-white/80">Interiors &amp; Objects · Concept</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
