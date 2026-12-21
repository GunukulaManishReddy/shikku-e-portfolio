import type { ServiceId } from '../data/siteConfig';

interface ServiceIllustrationProps {
  serviceId: ServiceId;
}

export function ServiceIllustration({ serviceId }: ServiceIllustrationProps) {
  switch (serviceId) {
    case 'graphic-design':
      return (
        <svg
          viewBox="0 0 360 176"
          fill="none"
          aria-hidden="true"
          className="w-full h-full"
        >
          {/* Poster grid background */}
          <rect x="0" y="0" width="360" height="176" rx="12" fill="#0B1126" />
          <path d="M0 44H360M0 88H360M0 132H360M90 0V176M180 0V176M270 0V176" stroke="rgba(203,213,255,0.06)" />

          {/* Back angled poster frame */}
          <g transform="rotate(-5 140 88)">
            <rect x="44" y="24" width="110" height="132" rx="8" fill="#151D3B" stroke="rgba(203,213,255,0.16)" />
            <rect x="56" y="38" width="44" height="6" rx="3" fill="#64748B" />
            <rect x="56" y="52" width="86" height="58" rx="4" fill="#231D4E" />
            <circle cx="99" cy="81" r="18" fill="#7C3AED" fillOpacity="0.6" />
            <rect x="56" y="122" width="70" height="5" rx="2.5" fill="rgba(244,246,252,0.4)" />
            <rect x="56" y="133" width="48" height="4" rx="2" fill="rgba(167,179,204,0.3)" />
          </g>

          {/* Front crisp white poster */}
          <g transform="translate(0,0)">
            <rect x="134" y="18" width="118" height="140" rx="8" fill="#F4F6FC" />
            <rect x="148" y="32" width="38" height="5" rx="2.5" fill="#060A18" />
            <rect x="148" y="42" width="22" height="4" rx="2" fill="#7C3AED" />
            <rect x="148" y="56" width="90" height="62" rx="4" fill="#0E152D" />
            <rect x="160" y="68" width="20" height="20" rx="3" fill="#7C3AED" />
            <rect x="184" y="68" width="20" height="20" rx="3" fill="#9D6BFF" />
            <rect x="184" y="92" width="20" height="16" rx="3" fill="#F4F6FC" />
            <circle cx="218" cy="82" r="10" fill="#DDD6FE" />
            <rect x="148" y="130" width="84" height="5" rx="2.5" fill="#0F172A" />
            <rect x="148" y="140" width="54" height="4" rx="2" fill="#64748B" />
          </g>

          {/* Thumbnail accent block */}
          <rect x="268" y="42" width="66" height="44" rx="6" fill="#7C3AED" />
          <polygon points="295,55 310,64 295,73" fill="#FFFFFF" />
          <rect x="268" y="98" width="66" height="44" rx="6" fill="#172142" stroke="rgba(203,213,255,0.16)" />
          <rect x="278" y="110" width="14" height="14" rx="2" fill="#9D6BFF" />
          <rect x="297" y="110" width="26" height="5" rx="2.5" fill="rgba(244,246,252,0.5)" />
          <rect x="297" y="120" width="18" height="4" rx="2" fill="rgba(167,179,204,0.35)" />
        </svg>
      );

    case 'presentation-design':
      return (
        <svg
          viewBox="0 0 360 176"
          fill="none"
          aria-hidden="true"
          className="w-full h-full"
        >
          <rect x="0" y="0" width="360" height="176" rx="12" fill="#0B1126" />
          <path d="M0 44H360M0 88H360M0 132H360M90 0V176M180 0V176M270 0V176" stroke="rgba(203,213,255,0.06)" />

          {/* Stacked trailing slides */}
          <rect x="80" y="34" width="218" height="122" rx="8" fill="#141C38" stroke="rgba(203,213,255,0.1)" />
          <rect x="64" y="26" width="218" height="122" rx="8" fill="#1C264A" stroke="rgba(203,213,255,0.16)" />

          {/* Main 16:9 presentation slide */}
          <rect x="48" y="18" width="218" height="122" rx="8" fill="#F4F6FC" />
          <rect x="62" y="32" width="54" height="6" rx="3" fill="#0F172A" />
          <rect x="62" y="43" width="38" height="4" rx="2" fill="#7C3AED" />

          {/* Clean vector bar chart */}
          <rect x="62" y="102" width="18" height="22" rx="2" fill="#CBD5E1" />
          <rect x="88" y="90" width="18" height="34" rx="2" fill="#94A3B8" />
          <rect x="114" y="76" width="18" height="48" rx="2" fill="#A78BFA" />
          <rect x="140" y="60" width="18" height="64" rx="2" fill="#7C3AED" />
          <line x1="60" y1="124" x2="162" y2="124" stroke="#0F172A" strokeOpacity="0.2" strokeWidth="1" />

          {/* Slide right narrative panel */}
          <rect x="176" y="54" width="76" height="70" rx="5" fill="#0E152D" />
          <rect x="186" y="66" width="44" height="5" rx="2.5" fill="#F4F6FC" />
          <rect x="186" y="78" width="54" height="4" rx="2" fill="rgba(167,179,204,0.55)" />
          <rect x="186" y="88" width="48" height="4" rx="2" fill="rgba(167,179,204,0.4)" />
          <rect x="186" y="103" width="24" height="10" rx="3" fill="#7C3AED" />

          {/* Slide counter markers */}
          <rect x="282" y="34" width="34" height="20" rx="4" fill="#7C3AED" />
          <rect x="282" y="62" width="34" height="20" rx="4" fill="#182246" stroke="rgba(203,213,255,0.16)" />
          <rect x="282" y="90" width="34" height="20" rx="4" fill="#182246" stroke="rgba(203,213,255,0.16)" />
        </svg>
      );

    case 'resume-design':
      return (
        <svg
          viewBox="0 0 280 160"
          fill="none"
          aria-hidden="true"
          className="w-full h-full"
        >
          <rect x="0" y="0" width="280" height="160" rx="12" fill="#0B1126" />
          <rect x="64" y="16" width="106" height="132" rx="6" fill="#F8FAFC" />
          {/* Resume header */}
          <rect x="64" y="16" width="106" height="24" rx="6" fill="#0F172A" />
          <rect x="64" y="30" width="106" height="10" fill="#0F172A" />
          <rect x="76" y="25" width="46" height="5" rx="2.5" fill="#F8FAFC" />
          <rect x="76" y="33" width="28" height="3" rx="1.5" fill="#A78BFA" />
          {/* Clean ATS lines */}
          <rect x="76" y="50" width="30" height="4" rx="2" fill="#7C3AED" />
          <rect x="76" y="59" width="82" height="3" rx="1.5" fill="#334155" />
          <rect x="76" y="66" width="76" height="3" rx="1.5" fill="#94A3B8" />
          <rect x="76" y="73" width="66" height="3" rx="1.5" fill="#94A3B8" />
          <line x1="76" y1="84" x2="158" y2="84" stroke="#E2E8F0" />
          <rect x="76" y="92" width="38" height="4" rx="2" fill="#0F172A" />
          <rect x="76" y="101" width="80" height="3" rx="1.5" fill="#64748B" />
          <rect x="76" y="108" width="72" height="3" rx="1.5" fill="#94A3B8" />
          <rect x="76" y="120" width="30" height="4" rx="2" fill="#0F172A" />
          <rect x="76" y="129" width="22" height="7" rx="2" fill="#EDE9FE" />
          <rect x="103" y="129" width="22" height="7" rx="2" fill="#EDE9FE" />
          <rect x="130" y="129" width="22" height="7" rx="2" fill="#EDE9FE" />

          {/* Companion check badge tile */}
          <rect x="184" y="40" width="44" height="44" rx="8" fill="#7C3AED" />
          <path d="M197 62L203 68L216 55" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="184" y="96" width="44" height="28" rx="6" fill="#172042" stroke="rgba(203,213,255,0.16)" />
          <rect x="193" y="106" width="26" height="3" rx="1.5" fill="#A78BFA" />
          <rect x="193" y="113" width="18" height="3" rx="1.5" fill="rgba(244,246,252,0.4)" />
        </svg>
      );

    case 'document-services':
      return (
        <svg
          viewBox="0 0 280 160"
          fill="none"
          aria-hidden="true"
          className="w-full h-full"
        >
          <rect x="0" y="0" width="280" height="160" rx="12" fill="#0B1126" />
          {/* Secondary PDF sheet */}
          <rect x="112" y="24" width="102" height="122" rx="6" fill="#192347" stroke="rgba(203,213,255,0.18)" />
          <rect x="128" y="42" width="50" height="6" rx="3" fill="#9D6BFF" />
          <rect x="128" y="56" width="70" height="4" rx="2" fill="rgba(244,246,252,0.35)" />
          <rect x="128" y="66" width="60" height="4" rx="2" fill="rgba(244,246,252,0.22)" />

          {/* Primary Word document sheet */}
          <rect x="64" y="16" width="102" height="124" rx="6" fill="#F4F6FC" />
          <rect x="78" y="30" width="38" height="6" rx="2" fill="#0F172A" />
          <rect x="78" y="43" width="74" height="3" rx="1.5" fill="#64748B" />
          <rect x="78" y="50" width="68" height="3" rx="1.5" fill="#94A3B8" />
          {/* Styled table block */}
          <rect x="78" y="63" width="74" height="34" rx="3" fill="#EEF2FF" stroke="#C7D2FE" />
          <line x1="78" y1="74" x2="152" y2="74" stroke="#C7D2FE" />
          <line x1="78" y1="85" x2="152" y2="85" stroke="#C7D2FE" />
          <line x1="115" y1="63" x2="115" y2="97" stroke="#C7D2FE" />
          <rect x="78" y="106" width="70" height="3" rx="1.5" fill="#64748B" />
          <rect x="78" y="114" width="58" height="3" rx="1.5" fill="#94A3B8" />
          <rect x="78" y="122" width="44" height="3" rx="1.5" fill="#7C3AED" />

          {/* Conversion arrow block */}
          <rect x="148" y="96" width="42" height="28" rx="6" fill="#7C3AED" />
          <path d="M161 110H177M177 110L172 105M177 110L172 115" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'social-media-services':
      return (
        <svg
          viewBox="0 0 280 160"
          fill="none"
          aria-hidden="true"
          className="w-full h-full"
        >
          <rect x="0" y="0" width="280" height="160" rx="12" fill="#0B1126" />
          {/* 3-card feed calendar rhythm */}
          <rect x="34" y="26" width="64" height="82" rx="8" fill="#172042" stroke="rgba(203,213,255,0.16)" />
          <rect x="42" y="34" width="48" height="44" rx="4" fill="#291E5A" />
          <circle cx="66" cy="56" r="11" fill="#9D6BFF" fillOpacity="0.85" />
          <rect x="42" y="86" width="42" height="4" rx="2" fill="rgba(244,246,252,0.55)" />
          <rect x="42" y="94" width="28" height="3" rx="1.5" fill="rgba(167,179,204,0.4)" />

          <rect x="108" y="18" width="64" height="82" rx="8" fill="#F4F6FC" />
          <rect x="116" y="26" width="48" height="44" rx="4" fill="#7C3AED" />
          <rect x="128" y="38" width="10" height="10" rx="2" fill="#FFFFFF" />
          <rect x="142" y="38" width="10" height="10" rx="2" fill="#DDD6FE" />
          <rect x="142" y="52" width="10" height="10" rx="2" fill="#FFFFFF" />
          <rect x="116" y="78" width="44" height="4" rx="2" fill="#0F172A" />
          <rect x="116" y="86" width="30" height="3" rx="1.5" fill="#64748B" />

          <rect x="182" y="26" width="64" height="82" rx="8" fill="#172042" stroke="rgba(203,213,255,0.16)" />
          <rect x="190" y="34" width="48" height="44" rx="4" fill="#132A48" />
          <path d="M198 66L208 54L218 62L230 48" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="190" y="86" width="38" height="4" rx="2" fill="rgba(244,246,252,0.55)" />
          <rect x="190" y="94" width="26" height="3" rx="1.5" fill="rgba(167,179,204,0.4)" />

          {/* Bottom schedule bar */}
          <rect x="34" y="122" width="212" height="22" rx="6" fill="#121A36" stroke="rgba(203,213,255,0.12)" />
          <rect x="44" y="130" width="28" height="6" rx="3" fill="#7C3AED" />
          <rect x="80" y="130" width="44" height="6" rx="3" fill="#3B2F70" />
          <rect x="132" y="130" width="36" height="6" rx="3" fill="#22305A" />
          <rect x="176" y="130" width="60" height="6" rx="3" fill="#9D6BFF" fillOpacity="0.65" />
        </svg>
      );
  }
}
