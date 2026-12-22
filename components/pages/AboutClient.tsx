'use client';
import { useEffect, useState } from 'react';
import StandardShell from '@/components/StandardShell';
import SignOff from '@/components/SignOff';
import Sheet from '@/components/Sheet';
import AboutStory from '@/components/about/AboutStory';
import AboutStats from '@/components/about/AboutStats';
import AboutStack from '@/components/about/AboutStack';
import AboutGithub from '@/components/about/AboutGithub';
import AboutChannels from '@/components/about/AboutChannels';
import AboutVoices from '@/components/about/AboutVoices';
import AboutHero from '@/components/about/AboutHero';
import CvViewer, { preloadCv } from '@/components/about/CvViewer';
import { initAbout } from '@/lib/scripts/about';
import { initStackComb } from '@/lib/scripts/stack-comb';
import SectionPill from '@/components/pages/showcase/launch/SectionPill';

/** The About page's sections, in order, for the floating section pill. */
const SECTIONS = [
  { id: 'about-hello', nav: 'Hello' },
  { id: 'about-crafts', nav: 'What I do' },
  { id: 'about-journey', nav: 'Story so far' },
  { id: 'about-stack', nav: 'Tech stack' },
  { id: 'about-github', nav: 'GitHub' },
  { id: 'about-gaming', nav: 'Gaming' },
  { id: 'words', nav: 'Testimonials' },
];

const CV_SRC = '/docs/Ruchira_Edirisinghe_CV.pdf';
const CV_FILE = 'Ruchira_Edirisinghe_CV.pdf';

export default function AboutClient() {
  const [isCvModalOpen, setIsCvModalOpen] = useState(false);
  const [isCvViewerOpen, setIsCvViewerOpen] = useState(false);

  useEffect(() => {
    const disposers = [initAbout(), initStackComb()];
    return () => disposers.forEach((d) => d && d());
  }, []);

  // Warm up the viewer while the CV popup is open, so "View PDF" opens fast.
  useEffect(() => {
    if (isCvModalOpen) preloadCv(CV_SRC).catch(() => {});
  }, [isCvModalOpen]);

  return (
    <StandardShell
      active="about"
      dataPage="about"
      tagline={<>Getting to know more about<br className="tagline-br" /> <span className="tagline-name">Ruchira Edirisinghe</span></>}
    >
      <main className="page">
          <p className="section-label">Get to know me</p>
          <h1 className="page-title">About Me</h1>
      
          <div className="ab-hero">
            <AboutHero onCv={() => setIsCvModalOpen(true)} />

            <Sheet open={isCvModalOpen} onClose={() => setIsCvModalOpen(false)} labelledBy="cv-title" describedBy="cv-desc">
              <button type="button" className="xg-x" aria-label="Close" onClick={() => setIsCvModalOpen(false)}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
              </button>
              <div className="xg-orb" aria-hidden="true">
                <span className="xg-orb-ring" />
                <svg className="xg-orb-icon" viewBox="0 0 24 24">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <path d="M14 2v6h6M12 18v-6M9 15l3 3 3-3" />
                </svg>
              </div>
              <p className="xg-kicker">Curriculum Vitae</p>
              <h2 id="cv-title" className="xg-title">Ruchira Edirisinghe</h2>
              <p className="xg-detail">UI/UX Engineer &amp; Game Developer</p>
              <p id="cv-desc" className="xg-desc">
                Have a look at my CV <strong>right here</strong>, or save a copy as a PDF.
              </p>
              <div className="xg-dest">
                <svg className="xg-lock" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5" /></svg>
                <span>Ruchira_Edirisinghe_CV.pdf</span>
              </div>
              <div className="xg-actions">
                <button
                  type="button"
                  className="xg-btn"
                  onClick={() => { setIsCvModalOpen(false); setIsCvViewerOpen(true); }}
                >
                  View PDF
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>
                </button>
                <a
                  className="xg-btn is-go"
                  href={CV_SRC}
                  download={CV_FILE}
                  data-autofocus
                  onClick={() => setIsCvModalOpen(false)}
                >
                  Download
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>
                </a>
              </div>
            </Sheet>
            <CvViewer
              open={isCvViewerOpen}
              onClose={() => setIsCvViewerOpen(false)}
              src={CV_SRC}
              fileName={CV_FILE}
              title="Ruchira Edirisinghe's CV"
            />

          </div>
          <p className="ab-kicker ab-ticker-k">Teams &amp; brands I&rsquo;ve worked with</p>
          <div className="logo-ticker-wrap">
            <div className="logo-ticker-inner" id="logo-ticker-inner">
              
              <div className="ticker-set" id="ticker-set-a">
                <img className="ticker-logo" src="/Images/logobar/trex-labs.webp" alt="Trex Labs" decoding="async" />
                <img className="ticker-logo" src="/Images/logobar/zuse-technologies.webp" alt="ZUSE Technologies" decoding="async" />
                <img className="ticker-logo" src="/Images/logobar/zen-creatives.webp" alt="Zen Creatives" decoding="async" />
                <img className="ticker-logo" src="/Images/logobar/eleetra.webp" alt="Eleetra" decoding="async" />
                <img className="ticker-logo" src="/Images/logobar/livecode.webp" alt="LiveCode" decoding="async" />
                <img className="ticker-logo" src="/Images/logobar/runtime-terror.webp" alt="Runtime Terror" decoding="async" />
                <img className="ticker-logo" src="/Images/logobar/sl-cyber-designs.webp" alt="SL Cyber Designs" decoding="async" />
                <img className="ticker-logo" src="/Images/logobar/takg-solutions.webp" alt="TAKG Solutions" decoding="async" />
                <img className="ticker-logo" src="/Images/logobar/wrc.webp" alt="WRC" decoding="async" />
              </div>

              <div className="ticker-set" aria-hidden="true">
                <img className="ticker-logo" src="/Images/logobar/trex-labs.webp" alt="" decoding="async" />
                <img className="ticker-logo" src="/Images/logobar/zuse-technologies.webp" alt="" decoding="async" />
                <img className="ticker-logo" src="/Images/logobar/zen-creatives.webp" alt="" decoding="async" />
                <img className="ticker-logo" src="/Images/logobar/eleetra.webp" alt="" decoding="async" />
                <img className="ticker-logo" src="/Images/logobar/livecode.webp" alt="" decoding="async" />
                <img className="ticker-logo" src="/Images/logobar/runtime-terror.webp" alt="" decoding="async" />
                <img className="ticker-logo" src="/Images/logobar/sl-cyber-designs.webp" alt="" decoding="async" />
                <img className="ticker-logo" src="/Images/logobar/takg-solutions.webp" alt="" decoding="async" />
                <img className="ticker-logo" src="/Images/logobar/wrc.webp" alt="" decoding="async" />
              </div>
            </div>
          </div>
      

          <AboutStory />
          <AboutStats />
          <AboutStack />
          <AboutGithub />
          <AboutChannels />
          <AboutVoices />

          <SignOff className="about-signoff" />
        </main>

        <SectionPill items={SECTIONS} prefix="" after=".logo-ticker-wrap" back={false} />

      {/* Extra top fade chrome specific to the About page (not part of StandardShell) */}
      <div id="nav-fade-mask"></div>


    </StandardShell>
  );
}
