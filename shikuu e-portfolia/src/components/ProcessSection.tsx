import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { PROCESS_STEPS } from '../data/siteConfig';

export function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = PROCESS_STEPS[activeIndex];

  return (
    <section
      id="process"
      className="py-20 md:py-28 border-t border-[rgba(203,213,255,0.09)] bg-[#080D1F]"
    >
      <div className="mx-auto max-w-[1240px] px-6 md:px-10">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#B794FF] mb-3">Our Process</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.025em] text-[#F4F6FC] leading-[1.1]">
            From first thought to final file, clearly structured.
          </h2>
          <p className="mt-4 text-base text-[#A7B3CC] leading-relaxed">
            A calm five-step workflow keeps every project transparent, collaborative, and right on schedule. Select any stage to inspect what happens inside.
          </p>
        </div>

        {/* Horizontal 5-step interactive bar */}
        <div className="mt-12 md:mt-16">
          <div
            role="tablist"
            aria-label="PixelPave creative process stages"
            className="grid grid-cols-2 sm:grid-cols-5 gap-3"
          >
            {PROCESS_STEPS.map((step, idx) => {
              const isActive = idx === activeIndex;
              const isCompleted = idx < activeIndex;
              return (
                <button
                  key={step.index}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`group relative text-left p-5 rounded-xl border transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#121A36] border-[#7C3AED] text-[#F4F6FC]'
                      : 'bg-[#0B1124] border-[rgba(203,213,255,0.1)] text-[#A7B3CC] hover:border-[rgba(203,213,255,0.22)] hover:text-[#F4F6FC]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        isActive ? 'text-[#B794FF]' : isCompleted ? 'text-[#9D6BFF]' : 'text-[#7E8CA8]'
                      }`}
                    >
                      {step.index}
                    </span>
                    {idx < PROCESS_STEPS.length - 1 && (
                      <ArrowRight
                        aria-hidden="true"
                        className={`hidden sm:block w-3.5 h-3.5 transition-transform duration-200 ${
                          isActive
                            ? 'text-[#B794FF] translate-x-0.5'
                            : 'text-[#52607D] group-hover:translate-x-0.5'
                        }`}
                      />
                    )}
                  </div>
                  <div className="font-display text-lg font-semibold tracking-tight">
                    {step.title}
                  </div>
                  {/* Subtle bottom progress bar inside each step */}
                  <div className="mt-4 h-[2px] w-full bg-white/8 rounded overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 ${
                        isActive || isCompleted ? 'bg-[#7C3AED] w-full' : 'bg-transparent w-0'
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Stage Detail Panel */}
          <div
            role="tabpanel"
            aria-label={`${current.title} stage details`}
            className="mt-6 rounded-2xl bg-[#0D142B] border border-[rgba(203,213,255,0.12)] p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            <div className="lg:col-span-7">
              <div className="text-xs font-mono text-[#B794FF] mb-2 tabular-nums">
                Stage {current.index} of 05 · {current.title}
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F6FC] tracking-tight">
                {current.title}
              </h3>
              <p className="mt-3 text-base text-[#CBD5E8] leading-relaxed max-w-2xl">
                {current.summary}
              </p>
              <p className="mt-5 text-sm text-[#9AA8C7]">
                <span className="text-[#F4F6FC] font-medium">Stage outcome:</span> {current.outcome}
              </p>
            </div>

            <div className="lg:col-span-5 lg:pl-8 lg:border-l border-[rgba(203,213,255,0.1)]">
              <div className="text-xs font-medium text-[#9AA8C7] mb-3.5">
                Key Focus Areas
              </div>
              <ul className="space-y-3">
                {current.focusPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-3 text-sm text-[#D1D9EE]">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 w-2 h-2 rounded-[2px] bg-[#7C3AED] shrink-0"
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
