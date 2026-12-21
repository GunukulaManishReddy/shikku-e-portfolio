/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowUpRight } from 'lucide-react';
import { useCallback, useMemo, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { Navbar } from './components/Navbar';
import { PixelHeroCanvas } from './components/PixelHeroCanvas';
import { PortfolioArtwork } from './components/PortfolioArtworks';
import { PortfolioLightbox } from './components/PortfolioLightbox';
import { ProcessSection } from './components/ProcessSection';
import { ServiceIllustration } from './components/ServiceIllustrations';
import {
  BRAND_CONFIG,
  NAV_LINKS,
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  SERVICES,
  WHY_PIXPAVE_PILLARS,
  type PortfolioCategory,
  type PortfolioItem,
  type ServiceId,
} from './data/siteConfig';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');
  const [lightboxItem, setLightboxItem] = useState<PortfolioItem | null>(null);
  const [selectedService, setSelectedService] = useState<ServiceId | ''>('');
  const [founderImageFailed, setFounderImageFailed] = useState(false);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return PORTFOLIO_ITEMS;
    return PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleStartProject = useCallback(
    (serviceId?: ServiceId) => {
      if (serviceId) setSelectedService(serviceId);
      setLightboxItem(null);
      scrollToSection('contact');
    },
    [scrollToSection],
  );

  const handleLightboxNavigate = useCallback(
    (direction: 'prev' | 'next') => {
      if (!lightboxItem) return;
      const list = filteredItems.length > 0 ? filteredItems : PORTFOLIO_ITEMS;
      const currentIdx = list.findIndex((i) => i.id === lightboxItem.id);
      if (currentIdx === -1) return;
      const nextIdx =
        direction === 'next'
          ? (currentIdx + 1) % list.length
          : (currentIdx - 1 + list.length) % list.length;
      setLightboxItem(list[nextIdx]);
    },
    [filteredItems, lightboxItem],
  );

  const marqueeItems = [
    'Graphic Design',
    'Presentation Design',
    'Resume Design',
    'Document Services',
    'Social Media Services',
    'Brand Concepts',
  ];

  const currentYear = new Date().getFullYear();

  return (
    <div id="top" className="min-h-screen bg-[#060A18] text-[#F4F6FC] flex flex-col">
      <Navbar onStartProject={() => handleStartProject()} />

      <main className="flex-1">
        {/* ------------------------------------------------------------------ */}
        {/* 1. HERO SECTION                                                    */}
        {/* ------------------------------------------------------------------ */}
        <section className="relative pt-28 pb-16 md:pt-36 md:pb-20 bg-pixel-grid overflow-hidden">
          {/* Focused ambient lighting strictly behind hero right focal anchor */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 w-[640px] h-[640px] rounded-full bg-[#7C3AED]/16 blur-[140px]"
          />

          <div className="relative mx-auto max-w-[1240px] px-6 md:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left Typographic Anchor */}
              <div className="lg:col-span-6 flex flex-col justify-center animate-pixel-fade">
                <p className="text-sm font-medium text-[#B794FF] mb-5 tracking-[0.02em]">
                  {BRAND_CONFIG.tagline}
                </p>

                <h1 className="font-display font-bold tracking-[-0.032em] leading-[1.02] text-[#F4F6FC] text-[clamp(2.6rem,4.8vw,4.35rem)]">
                  {BRAND_CONFIG.heroHeadline}
                </h1>

                <p className="mt-6 text-base sm:text-lg text-[#A7B3CC] leading-relaxed max-w-[52ch]">
                  {BRAND_CONFIG.heroSupportingText}
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => scrollToSection('portfolio')}
                    className="min-h-[48px] px-7 py-3 rounded-lg bg-[#7C3AED] hover:bg-[#6D28D9] active:scale-[0.98] text-white text-sm sm:text-[15px] font-semibold transition-all duration-150 whitespace-nowrap cursor-pointer"
                  >
                    Explore Our Work
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStartProject()}
                    className="min-h-[48px] px-6 py-3 rounded-lg border border-[rgba(203,213,255,0.2)] hover:border-[rgba(203,213,255,0.4)] hover:bg-white/5 text-[#F4F6FC] text-sm sm:text-[15px] font-medium inline-flex items-center gap-2 transition-all duration-150 whitespace-nowrap cursor-pointer"
                  >
                    Let&apos;s Work Together
                    <ArrowUpRight className="w-4 h-4 text-[#B794FF]" />
                  </button>
                </div>
              </div>

              {/* Right Interactive Pixel-Paving Sculpture */}
              <div className="lg:col-span-6 flex items-stretch">
                <PixelHeroCanvas />
              </div>
            </div>

            {/* Full-width quiet discipline index strip below hero split */}
            <div className="mt-14 md:mt-16 pt-7 border-t border-[rgba(203,213,255,0.1)] grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-4 gap-x-6">
              {SERVICES.map((svc) => (
                <a
                  key={svc.id}
                  href="#services"
                  className="group flex items-baseline gap-2.5 text-sm text-[#A7B3CC] hover:text-[#F4F6FC] transition-colors"
                >
                  <span className="font-mono text-xs text-[#9D6BFF] tabular-nums">
                    {svc.index}
                  </span>
                  <span className="font-medium truncate">{svc.shortTitle}</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Subtle editorial marquee ribbon */}
        <div
          aria-hidden="true"
          className="border-y border-[rgba(203,213,255,0.09)] bg-[#080D1F] py-3.5 overflow-hidden select-none"
        >
          <div className="flex w-max animate-marquee-slow">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-10 pr-10 text-xs sm:text-sm font-medium text-[#8B9BB9] tracking-[0.04em]">
                {marqueeItems.map((label) => (
                  <span key={`${dup}-${label}`} className="flex items-center gap-10 whitespace-nowrap">
                    <span>{label}</span>
                    <span className="w-1.5 h-1.5 rounded-[1px] bg-[#7C3AED]" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* 2. ABOUT PIXELPAVE                                                 */}
        {/* ------------------------------------------------------------------ */}
        <section id="about" className="py-20 md:py-28 bg-[#060A18]">
          <div className="mx-auto max-w-[1240px] px-6 md:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              {/* Attached Founder Portrait */}
              <div className="lg:col-span-5">
                <div className="relative">
                  {/* Minimal geometric pixel accent corner */}
                  <div
                    aria-hidden="true"
                    className="hidden sm:grid grid-cols-2 gap-1.5 absolute -top-4 -left-4 z-10"
                  >
                    <span className="w-4 h-4 rounded-[2px] bg-[#7C3AED]" />
                    <span className="w-4 h-4 rounded-[2px] bg-[#9D6BFF]/60" />
                    <span className="w-4 h-4 rounded-[2px] bg-[#161F3E] border border-white/15" />
                  </div>

                  <div className="relative aspect-[4/4.3] rounded-2xl overflow-hidden bg-[#0E152D] border border-[rgba(203,213,255,0.12)]">
                    {!founderImageFailed ? (
                      <img
                        src={BRAND_CONFIG.founderImage.src}
                        alt={BRAND_CONFIG.founderImage.alt}
                        referrerPolicy="no-referrer"
                        onError={() => setFounderImageFailed(true)}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#131C3A] to-[#080D1F]">
                        <span className="font-display text-3xl font-bold tracking-[0.06em] text-white">
                          {BRAND_CONFIG.name}
                        </span>
                        <span className="mt-2 text-sm text-[#A7B3CC]">
                          {BRAND_CONFIG.founderImage.studioLine}
                        </span>
                      </div>
                    )}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#060A18]/92 via-[#060A18]/50 to-transparent pt-16 pb-5 px-6">
                      <p className="font-display text-base font-semibold text-[#F4F6FC]">
                        {BRAND_CONFIG.founderImage.roleLine}
                      </p>
                      <p className="text-xs text-[#CBD5E8]">
                        {BRAND_CONFIG.founderImage.studioLine}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Studio Introduction */}
              <div className="lg:col-span-7">
                <p className="text-sm font-medium text-[#B794FF] mb-3">About PixelPave</p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-bold tracking-[-0.025em] text-[#F4F6FC] leading-[1.08]">
                  {BRAND_CONFIG.aboutHeading}
                </h2>

                <div className="mt-6 space-y-4 text-base text-[#A7B3CC] leading-[1.7] max-w-[64ch]">
                  {BRAND_CONFIG.aboutParagraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-10 pt-7 border-t border-[rgba(203,213,255,0.1)] grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div>
                    <div className="font-display text-lg font-semibold text-[#F4F6FC]">
                      Design Craft
                    </div>
                    <p className="mt-1 text-sm text-[#9AA8C7]">
                      Thoughtful grids, modern typography, and balanced color hierarchy.
                    </p>
                  </div>
                  <div>
                    <div className="font-display text-lg font-semibold text-[#F4F6FC]">
                      Practical Reliability
                    </div>
                    <p className="mt-1 text-sm text-[#9AA8C7]">
                      Organized editable deliverables prepared for web and print use.
                    </p>
                  </div>
                  <div>
                    <div className="font-display text-lg font-semibold text-[#F4F6FC]">
                      Clear Collaboration
                    </div>
                    <p className="mt-1 text-sm text-[#9AA8C7]">
                      Straightforward communication built around your goals and timeline.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------ */}
        {/* 3. OUR SERVICES (Asymmetric Bento Grid)                            */}
        {/* ------------------------------------------------------------------ */}
        <section
          id="services"
          className="py-20 md:py-28 border-t border-[rgba(203,213,255,0.09)] bg-[#080D1F]"
        >
          <div className="mx-auto max-w-[1240px] px-6 md:px-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-[#B794FF] mb-3">Our Services</p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.025em] text-[#F4F6FC] leading-[1.1]">
                  Five focused disciplines built for everyday brand impact.
                </h2>
              </div>
              <p className="text-sm text-[#9AA8C7] max-w-xs">
                Available as individual deliverables or bundled for launches, campaigns, and rebrands.
              </p>
            </div>

            <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-6 gap-6">
              {SERVICES.map((service) => {
                const isWide = service.featured;
                return (
                  <article
                    key={service.id}
                    className={`group flex flex-col rounded-2xl bg-[#0D142B] border border-[rgba(203,213,255,0.1)] hover:border-[#7C3AED]/60 p-6 sm:p-7 transition-all duration-200 hover:-translate-y-1 ${
                      isWide ? 'md:col-span-3' : 'md:col-span-2'
                    }`}
                  >
                    {/* Unique Illustration Frame */}
                    <div
                      className={`w-full rounded-xl overflow-hidden mb-6 border border-[rgba(203,213,255,0.08)] transition-transform duration-300 group-hover:scale-[1.015] ${
                        isWide ? 'aspect-[360/176]' : 'aspect-[280/160]'
                      }`}
                    >
                      <ServiceIllustration serviceId={service.id} />
                    </div>

                    <div className="flex items-baseline gap-2.5 text-xs font-mono text-[#B794FF] tabular-nums mb-2">
                      <span>{service.index}.</span>
                      <span className="font-sans text-[#9AA8C7] font-normal">
                        {service.idealFor}
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F4F6FC] tracking-tight">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 text-sm text-[#A7B3CC] leading-relaxed">
                      {service.description}
                    </p>

                    <ul className="mt-5 pt-4 border-t border-[rgba(203,213,255,0.08)] space-y-1.5 text-xs sm:text-[13px] text-[#CBD5E8]">
                      {service.deliverables.map((d) => (
                        <li key={d} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 w-1.5 h-1.5 rounded-[1px] bg-[#9D6BFF] shrink-0"
                          />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-6">
                      <button
                        type="button"
                        onClick={() => handleStartProject(service.id)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C4B5FD] hover:text-white transition-colors cursor-pointer"
                      >
                        Inquire about {service.shortTitle}
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------ */}
        {/* 4. FEATURED PORTFOLIO (10 Sample Demonstration Concepts)           */}
        {/* ------------------------------------------------------------------ */}
        <section
          id="portfolio"
          className="py-20 md:py-28 border-t border-[rgba(203,213,255,0.09)] bg-[#060A18]"
        >
          <div className="mx-auto max-w-[1240px] px-6 md:px-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-[#B794FF] mb-3">
                  Featured Portfolio · Original Sample Concepts
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.025em] text-[#F4F6FC] leading-[1.1]">
                  Craft demonstrations across campaigns, decks, print, and brand systems.
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#A7B3CC]">
                  Every piece below is an original fictional demonstration created to showcase PixelPave&apos;s visual quality and layout discipline—click any item to inspect full slides, frames, and palettes.
                </p>
              </div>
            </div>

            {/* Functional category filter buttons */}
            <div
              role="tablist"
              aria-label="Filter portfolio demonstrations by category"
              className="mt-9 flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#0B1124] border border-[rgba(203,213,255,0.1)] w-fit max-w-full"
            >
              {PORTFOLIO_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                const count =
                  category === 'All'
                    ? PORTFOLIO_ITEMS.length
                    : PORTFOLIO_ITEMS.filter((i) => i.category === category).length;
                return (
                  <button
                    key={category}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#7C3AED] text-white'
                        : 'text-[#A7B3CC] hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {category}
                    <span className={`ml-1.5 font-mono text-[11px] tabular-nums ${isActive ? 'text-white/80' : 'text-[#6E7D9B]'}`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Dynamic Editorial Showcase Grid */}
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
              {filteredItems.map((item, idx) => {
                // Intentional asymmetric rhythm when showing all 10 items
                const isWide =
                  activeCategory === 'All'
                    ? item.id === 'kinetix-pitch-deck' ||
                      item.id === 'aurelia-branding' ||
                      item.id === 'solis-roasters' ||
                      item.id === 'nordic-grid-deck'
                    : idx === 0 && filteredItems.length >= 2;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    className={`group text-left flex flex-col rounded-2xl bg-[#0B1124] border border-[rgba(203,213,255,0.1)] hover:border-[#9D6BFF]/60 overflow-hidden transition-all duration-200 hover:-translate-y-1 cursor-pointer ${
                      isWide ? 'lg:col-span-7' : 'lg:col-span-5'
                    }`}
                  >
                    <div
                      className={`w-full overflow-hidden border-b border-[rgba(203,213,255,0.08)] ${
                        isWide ? 'aspect-[16/9]' : 'aspect-[4/3]'
                      }`}
                    >
                      <div className="w-full h-full transition-transform duration-300 group-hover:scale-[1.02]">
                        <PortfolioArtwork item={item} mode="card" />
                      </div>
                    </div>

                    <div className="p-5 sm:p-6 flex flex-col gap-1.5 flex-1">
                      <div className="flex items-center justify-between gap-3 text-xs text-[#9AA8C7]">
                        <span className="truncate">
                          {item.category} · Portfolio Demonstration
                        </span>
                        <span className="font-mono tabular-nums shrink-0 text-[#7E8CA8]">
                          {item.year}
                        </span>
                      </div>
                      <div className="flex items-start justify-between gap-4 mt-1">
                        <div>
                          <h3 className="font-display text-lg sm:text-xl font-bold text-[#F4F6FC] tracking-tight group-hover:text-white">
                            {item.title}
                          </h3>
                          <p className="text-sm text-[#A7B3CC] mt-0.5">{item.subtitle}</p>
                        </div>
                        <span className="w-9 h-9 rounded-lg border border-[rgba(203,213,255,0.14)] group-hover:border-[#7C3AED] group-hover:bg-[#7C3AED] text-[#A7B3CC] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------ */}
        {/* 5. WHY PIXELPAVE?                                                  */}
        {/* ------------------------------------------------------------------ */}
        <section
          id="why-pixelpave"
          className="py-20 md:py-28 border-t border-[rgba(203,213,255,0.09)] bg-[#060A18]"
        >
          <div className="mx-auto max-w-[1240px] px-6 md:px-10">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#B794FF] mb-3">Why PixelPave?</p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.025em] text-[#F4F6FC] leading-[1.1]">
                Built for people who care how their ideas look and land.
              </h2>
            </div>

            <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[rgba(203,213,255,0.1)]">
              {WHY_PIXPAVE_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="p-7 sm:p-9 border-r border-b border-[rgba(203,213,255,0.1)] hover:bg-[#0B1124]/80 transition-colors duration-200"
                >
                  <div className="flex items-center gap-3 mb-5">
                    <span className="w-2 h-2 rounded-[1px] bg-[#7C3AED]" aria-hidden="true" />
                    <span className="font-mono text-xs text-[#9AA8C7] tabular-nums">
                      {pillar.index}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#F4F6FC] tracking-tight">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#A7B3CC] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------ */}
        {/* 6. OUR PROCESS (Discover -> Plan -> Create -> Refine -> Deliver)   */}
        {/* ------------------------------------------------------------------ */}
        <ProcessSection />

        {/* ------------------------------------------------------------------ */}
        {/* 7. CONTACT SECTION                                                 */}
        {/* ------------------------------------------------------------------ */}
        <ContactSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />
      </main>

      {/* -------------------------------------------------------------------- */}
      {/* 8. FOOTER                                                            */}
      {/* -------------------------------------------------------------------- */}
      <footer className="border-t border-[rgba(203,213,255,0.1)] bg-[#050814] py-14">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[rgba(203,213,255,0.08)]">
            <div className="md:col-span-5">
              <a
                href="#top"
                className="font-display text-2xl font-bold tracking-[0.06em] text-[#F4F6FC]"
              >
                {BRAND_CONFIG.name}
              </a>
              <p className="mt-2 text-sm text-[#B794FF] font-medium">
                {BRAND_CONFIG.footerTagline}
              </p>
              <p className="mt-3 text-sm text-[#8B9BB9] max-w-sm leading-relaxed">
                Creative design, presentations, ATS-friendly resumes, document styling, and social media content crafted with clarity and care.
              </p>
            </div>

            <div className="md:col-span-3">
              <h4 className="font-display text-sm font-semibold text-[#F4F6FC] mb-4">
                Navigation
              </h4>
              <ul className="space-y-2.5 text-sm text-[#9AA8C7]">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="hover:text-white transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#contact" className="hover:text-white transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h4 className="font-display text-sm font-semibold text-[#F4F6FC] mb-4">
                Social Channels
              </h4>
              <ul className="space-y-2.5 text-sm text-[#9AA8C7]">
                {BRAND_CONFIG.socialLinks.map((social) => (
                  <li key={social.label} className="flex items-center justify-between gap-4 border-b border-[rgba(203,213,255,0.06)] pb-2">
                    <a
                      href={social.href}
                      {...(social.external
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                      className="text-[#CBD5E8] hover:text-white transition-colors inline-flex items-center gap-1"
                    >
                      {social.label}
                      {social.external && (
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#7E8CA8]" aria-hidden="true" />
                      )}
                    </a>
                    <span className="font-mono text-xs text-[#7E8CA8] truncate">
                      {social.handle}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#7E8CA8]">
            <p>
              © {currentYear} {BRAND_CONFIG.name}. All rights reserved.
            </p>
            <p>Portfolio items shown are original fictional demonstration concepts.</p>
          </div>
        </div>
      </footer>

      {/* Interactive Lightbox Viewer */}
      <PortfolioLightbox
        item={lightboxItem}
        onClose={() => setLightboxItem(null)}
        onNavigate={handleLightboxNavigate}
        onRequestSimilar={(serviceId) => handleStartProject(serviceId)}
      />
    </div>
  );
}
