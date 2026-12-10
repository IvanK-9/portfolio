import React, { useState, useEffect } from 'react';
import { CONTENT, CONTACT_INFO } from './data/content';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import VibeSection from './components/VibeSection';
import Footer from './components/Footer';

export default function App() {
  const [lang, setLang] = useState('en');
  const [copyStatus, setCopyStatus] = useState('idle');
  const [stockholmTime, setStockholmTime] = useState('');

  const t = CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date();
        const formatter = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Europe/Stockholm',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          timeZoneName: 'short',
          hour12: false,
        });
        setStockholmTime(formatter.format(now).replace(',', ''));
      } catch {
        setStockholmTime('CET / CEST');
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = async (e) => {
    e.preventDefault();
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard API unavailable');
      }
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('error');
    } finally {
      setTimeout(() => setCopyStatus('idle'), 2000);
    }
  };

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'en' ? 'ru' : 'en'));
  };

  return (
    <div className="min-h-screen bg-[#0c0d0e] text-zinc-300 font-sans selection:bg-emerald-500/20 selection:text-emerald-300 relative overflow-x-hidden">
      <div className="fixed inset-0 bg-grid-pattern pointer-events-none opacity-40 z-0" />

      <Header
        nav={t.nav}
        lang={lang}
        onToggleLang={toggleLanguage}
        stockholmTime={stockholmTime}
      />

      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6 sm:space-y-8">
        <HeroSection
          hero={t.hero}
          specs={t.specs}
          copyStatus={copyStatus}
          onCopyEmail={handleCopyEmail}
        />

        <ExperienceSection experience={t.experience} />

        <ProjectsSection projects={t.projects} />

        <VibeSection
          vibe={t.vibe}
          dispatch={t.dispatch}
          stockholmTime={stockholmTime}
          copyStatus={copyStatus}
          onCopyEmail={handleCopyEmail}
        />
      </main>

      <Footer name={t.hero.name} footer={t.footer} />
    </div>
  );
}
