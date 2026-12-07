import React, { useState, useEffect } from 'react';
import {
  ArrowUpRight,
  Github,
  Mail,
  Linkedin,
  Check,
  Copy,
  Terminal,
  Layers,
  Database,
  Server,
  Cpu,
  GitBranch,
  ShieldCheck,
  Camera,
  Music,
  Sprout,
  Film,
  MapPin,
  Calendar,
  Clock,
  Code2,
  Globe
} from 'lucide-react';

const CONTENT = {
  en: {
    nav: {
      experience: '/experience',
      projects: '/projects',
      vibe: '/vibe',
    },
    hero: {
      status: 'LIA / Backend Developer Intern @ Refina (Stockholm / Hybrid)',
      name: 'Ivan Kozyrev',
      title: 'Backend & Enterprise Software Developer',
      description:
        'I transition my background in industrial automation and complex systems into building reliable backend applications. Focus on clean architecture, object-oriented design, C#, ASP.NET Core, and relational databases.',
      github: 'GitHub Profile',
      linkedin: 'LinkedIn',
      contact: 'Get in Touch',
      copy: 'Copy email',
      copied: 'Copied to clipboard',
    },
    specs: {
      header: 'ENGINEERING_SPECS.CFG',
      items: [
        {
          code: '01 // PARADIGM',
          title: 'Clean Architecture & OOP',
          desc: 'Strict layer boundaries, high cohesion, domain-driven modeling.',
        },
        {
          code: '02 // RUNTIMES & FRAMEWORKS',
          title: 'C# (.NET 9 / ASP.NET) & Java 21',
          desc: 'Spring Boot 3, SignalR, strongly typed enterprise backends.',
        },
        {
          code: '03 // DATA INTEGRITY',
          title: 'PostgreSQL / PostGIS & EF Core',
          desc: 'ACID transactions, spatial queries, schema migrations.',
        },
        {
          code: '04 // SYSTEMS CULTURE',
          title: 'Industrial Reliability Mindset',
          desc: 'Fault isolation, deterministic workflows, zero guesswork.',
        },
      ],
      loc: 'LOC: STOCKHOLM / HYBRID',
      lia: 'LIA: 2027',
    },
    experience: {
      sectionLabel: 'EXPERIENCE & INDUSTRIAL BACKGROUND',
      cards: [
        {
          period: 'CURRENT // LIA',
          badge: 'INTERNSHIP',
          role: 'Backend Developer Intern (LIA)',
          org: 'Refina',
          place: 'Stockholm / Hybrid',
          focus: 'Focus: Backend services, APIs, relational databases, production workflows',
          desc: 'Currently completing LIA internship at Refina. Contributing to backend development, clean architecture, data handling, and collaborative engineering workflows in a production environment.',
          tags: ['LIA', 'Backend', 'Clean Architecture', 'APIs', 'Databases', 'Git Workflows'],
          isCurrent: true,
        },
        {
          period: '2025 — PRESENT',
          badge: 'EDUCATION / TRAINEESHIP',
          role: 'Backend Development Trainee',
          org: 'Utbildning Nord',
          place: 'Övertorneå / Sweden',
          focus: 'Focus: C#, ASP.NET Core, SQL, Java',
          desc: 'Building full-cycle apps, Git workflows, database migrations. Developing end-to-end enterprise solutions with structured validation, clean architecture layers, and relational schema management.',
          tags: ['C#', 'ASP.NET Core', 'SQL', 'Java', 'Database Migrations', 'Git Workflows', 'Clean Architecture'],
          isCurrent: false,
        },
        {
          period: 'PREVIOUS',
          badge: 'INDUSTRIAL SYSTEMS',
          role: 'Industrial Automation & Technical Media',
          org: 'Beloyarsk NPP • Northvolt',
          place: 'Nuclear & Gigafactory Environments',
          focus: 'Focus: High-consequence systems & physical infrastructure',
          desc: 'Maintained automation systems, strong culture of reliability, strict protocols, and troubleshooting complex physical setups. Cultivated a disciplined engineering mindset where safety, validation, and zero unplanned downtime are standard requirements.',
          tags: ['Automation Systems', 'Reliability Culture', 'Strict Protocols', 'Root Cause Analysis', 'Complex Physical Setups'],
          isCurrent: false,
        },
      ],
    },
    projects: {
      sectionLabel: 'FEATURED BACKEND PROJECTS',
      highlightsLabel: 'System Highlights',
      sourceLabel: 'Source',
      items: [
        {
          category: 'Backend & Real-time / .NET 9',
          title: 'Tunnelbana 3D',
          url: 'https://github.com/IvanK-9/tunnelbana3d',
          aria: 'View tunnelbana3d repository',
          desc: '3D-map and real-time transit backend for the Stockholm metro network. Combines a .NET 9 backend with spatial PostGIS queries and SignalR WebSocket streams feeding an interactive React Three Fiber client.',
          highlights: [
            { icon: Server, label: 'C# / .NET 9' },
            { icon: Database, label: 'PostGIS Spatial' },
            { icon: Terminal, label: 'SignalR Streams' },
            { icon: Layers, label: 'R3F 3D Client' },
          ],
          badges: ['.NET 9', 'PostGIS', 'SignalR', 'R3F'],
        },
        {
          category: 'Backend API / Java 21',
          title: 'Mini-Bank REST API',
          url: 'https://github.com/IvanK-9/mini-bank',
          aria: 'View mini-bank repository',
          desc: 'Transactional banking REST API engineered with Java 21 and Spring Boot 3. Handles account lifecycles, atomic fund transfers, and relational persistence in PostgreSQL with strict domain validation.',
          highlights: [
            { icon: Code2, label: 'Java 21' },
            { icon: Server, label: 'Spring Boot 3' },
            { icon: Database, label: 'PostgreSQL' },
            { icon: ShieldCheck, label: 'ACID Transfers' },
          ],
          badges: ['Java 21', 'Spring Boot 3', 'PostgreSQL', 'REST API'],
        },
        {
          category: 'Engineering Tooling / Python',
          title: 'testAR3na (Quality Gate)',
          url: 'https://github.com/IvanK-9/testAR3na',
          aria: 'View testAR3na repository',
          desc: 'Zero-dependency Python Quality Gate toolkit for automated pre-completion verification. Detects project manifests and enforces syntax, type, linter, and test-suite checks before release.',
          highlights: [
            { icon: ShieldCheck, label: 'Quality Gate' },
            { icon: Terminal, label: 'Python stdlib' },
            { icon: Cpu, label: 'Auto-Detection' },
            { icon: GitBranch, label: 'CI-Ready Exit Codes' },
          ],
          badges: ['Python', 'CLI', 'Quality Gate', 'Automation'],
        },
        {
          category: 'Systems & Data / Python',
          title: '3.7 TB Photo Archive Engine',
          url: 'https://github.com/IvanK-9/ivans-photo-archive',
          aria: 'View ivans-photo-archive repository',
          desc: 'Architecture, methodology, and tooling for safely indexing and deduplicating a 3.7 TB photo archive. Uses NTFS MFT metadata scanning for zero-disk-load verification and deterministic recovery.',
          highlights: [
            { icon: Database, label: 'NTFS MFT Index' },
            { icon: ShieldCheck, label: 'Zero-Disk-Load' },
            { icon: Code2, label: 'Hash Verification' },
            { icon: Layers, label: '3.7 TB Scale' },
          ],
          badges: ['Python', 'NTFS MFT', 'Data Integrity', 'Systems'],
        },
      ],
    },
    vibe: {
      sectionLabel: 'OFF-DUTY INTERESTS & VIBE',
      contextTag: 'HUMAN_CONTEXT',
      subtitle: 'Disciplined focus in software development balanced with creative and grounding offline pursuits.',
      hobbies: [
        {
          icon: Camera,
          title: 'Photography',
          sub: 'Concerts / Stage',
          desc: 'High-energy live lighting, dynamic compositions, timing.',
        },
        {
          icon: Music,
          title: 'Music',
          sub: 'Guitar / 90s Metal',
          desc: 'Precision riffs, timing, technical tone crafting.',
        },
        {
          icon: Sprout,
          title: 'Botany',
          sub: 'Houseplants',
          desc: 'Systematic care routines, humidity and growth tracking.',
        },
        {
          icon: Film,
          title: 'Cinema',
          sub: 'Cinematography & Directing',
          desc: 'Visual pacing, color theory, classic & modern narratives.',
        },
      ],
    },
    dispatch: {
      header: 'DISPATCH // STOCKHOLM',
      title: 'Open for 2027 LIA / Internships',
      desc: 'Available for software engineering roles in Stockholm or hybrid arrangements. Always interested in talking clean architecture, backend scaling, and dependable systems.',
      loc: 'LOC: Stockholm, Sweden (CET / UTC+1)',
      linkedinBtn: 'Connect on LinkedIn',
      copyBtn: 'Copy Direct Email',
      copiedBtn: 'Email Copied!',
      mailBtn: 'Launch Mail Client',
    },
    footer: {
      role: 'Backend & Enterprise Developer',
      loc: 'Stockholm, SE',
    },
  },
  ru: {
    nav: {
      experience: '/опыт',
      projects: '/проекты',
      vibe: '/интересы',
    },
    hero: {
      status: 'На практике (LIA) в Refina • Стокгольм / Гибрид',
      name: 'Иван Козырев',
      title: 'Backend & Enterprise Software Developer',
      description:
        'Переношу опыт из промышленной автоматизации и сложных систем в разработку надёжного бэкенда. Фокус на чистой архитектуре, ООП, C#, ASP.NET Core и реляционных базах данных.',
      github: 'Профиль GitHub',
      linkedin: 'LinkedIn',
      contact: 'Написать',
      copy: 'Скопировать email',
      copied: 'Скопировано',
    },
    specs: {
      header: 'ENGINEERING_SPECS.CFG',
      items: [
        {
          code: '01 // ПАРАДИГМА',
          title: 'Clean Architecture & OOP',
          desc: 'Чёткие границы слоёв, высокая связность, доменное моделирование.',
        },
        {
          code: '02 // СТЕК И ЯЗЫКИ',
          title: 'C# (.NET 9 / ASP.NET) & Java 21',
          desc: 'Spring Boot 3, SignalR, строго типизированный enterprise-бэкенд.',
        },
        {
          code: '03 // ДАННЫЕ',
          title: 'PostgreSQL / PostGIS & EF Core',
          desc: 'ACID-транзакции, пространственные запросы, миграции схем.',
        },
        {
          code: '04 // КУЛЬТУРА СИСТЕМ',
          title: 'Инженерная надёжность',
          desc: 'Изоляция сбоев, предсказуемые процессы, нулевая терпимость к хаосу.',
        },
      ],
      loc: 'ЛОКАЦИЯ: СТОКГОЛЬМ / ГИБРИД',
      lia: 'LIA: 2027',
    },
    experience: {
      sectionLabel: 'ОПЫТ И ПРОМЫШЛЕННЫЙ БЭКГРАУНД',
      cards: [
        {
          period: 'СЕЙЧАС // LIA',
          badge: 'ПРАКТИКА',
          role: 'Backend Developer Intern (LIA)',
          org: 'Refina',
          place: 'Стокгольм / Гибрид',
          focus: 'Фокус: бэкенд-сервисы, API, реляционные БД, продакшн-процессы',
          desc: 'Прохожу практику (LIA) в Refina. Участвую в разработке и поддержке бэкенд-сервисов, работе с данными, API и командных инженерных процессах.',
          tags: ['LIA', 'Backend', 'Clean Architecture', 'APIs', 'Базы данных', 'Git Workflows'],
          isCurrent: true,
        },
        {
          period: '2025 — НАСТОЯЩЕЕ ВРЕМЯ',
          badge: 'ОБУЧЕНИЕ / СТАЖИРОВКА',
          role: 'Backend Development Trainee',
          org: 'Utbildning Nord',
          place: 'Эвертурнео / Швеция',
          focus: 'Фокус: C#, ASP.NET Core, SQL, Java',
          desc: 'Разработка full-cycle приложений, Git-воркфлоу и миграции БД. Создание enterprise-решений со строгой валидацией, слоями чистой архитектуры и управлением реляционными схемами.',
          tags: ['C#', 'ASP.NET Core', 'SQL', 'Java', 'Миграции БД', 'Git Workflows', 'Clean Architecture'],
          isCurrent: false,
        },
        {
          period: 'РАНЕЕ',
          badge: 'ПРОМЫШЛЕННЫЕ СИСТЕМЫ',
          role: 'Промышленная автоматизация и техническая среда',
          org: 'Белоярская АЭС • Northvolt',
          place: 'Атомная энергетика и гигафабрика',
          focus: 'Фокус: критически важные системы и физическая инфраструктура',
          desc: 'Обслуживание систем автоматизации, строгие протоколы безопасности и диагностика сложных физических установок. Сформировал инженерную дисциплину, где валидация и отсутствие простоев — базовый стандарт.',
          tags: ['Автоматизация', 'Культура надёжности', 'Строгие регламенты', 'Root Cause Analysis', 'Сложные установки'],
          isCurrent: false,
        },
      ],
    },
    projects: {
      sectionLabel: 'ИЗБРАННЫЕ BACKEND-ПРОЕКТЫ',
      highlightsLabel: 'Ключевые детали',
      sourceLabel: 'Код',
      items: [
        {
          category: 'Backend & Real-time / .NET 9',
          title: 'Tunnelbana 3D',
          url: 'https://github.com/IvanK-9/tunnelbana3d',
          aria: 'Открыть репозиторий tunnelbana3d',
          desc: '3D-карта и real-time бэкенд для сети метро Стокгольма. Сочетает серверную часть на .NET 9 с пространственными запросами PostGIS и потоками SignalR для интерактивного клиента на React Three Fiber.',
          highlights: [
            { icon: Server, label: 'C# / .NET 9' },
            { icon: Database, label: 'PostGIS Spatial' },
            { icon: Terminal, label: 'Потоки SignalR' },
            { icon: Layers, label: 'R3F 3D-клиент' },
          ],
          badges: ['.NET 9', 'PostGIS', 'SignalR', 'R3F'],
        },
        {
          category: 'Backend API / Java 21',
          title: 'Mini-Bank REST API',
          url: 'https://github.com/IvanK-9/mini-bank',
          aria: 'Открыть репозиторий mini-bank',
          desc: 'Транзакционный банковский REST API на Java 21 и Spring Boot 3. Управляет жизненным циклом счетов, атомарными переводами и хранением данных в PostgreSQL со строгой доменной валидацией.',
          highlights: [
            { icon: Code2, label: 'Java 21' },
            { icon: Server, label: 'Spring Boot 3' },
            { icon: Database, label: 'PostgreSQL' },
            { icon: ShieldCheck, label: 'ACID-переводы' },
          ],
          badges: ['Java 21', 'Spring Boot 3', 'PostgreSQL', 'REST API'],
        },
        {
          category: 'Инженерные утилиты / Python',
          title: 'testAR3na (Quality Gate)',
          url: 'https://github.com/IvanK-9/testAR3na',
          aria: 'Открыть репозиторий testAR3na',
          desc: 'Инструмент контроля качества кода на чистом Python без внешних зависимостей. Автоматически определяет тип проекта и запускает проверки синтаксиса, типов, линтеров и тестов перед релизом.',
          highlights: [
            { icon: ShieldCheck, label: 'Quality Gate' },
            { icon: Terminal, label: 'Python stdlib' },
            { icon: Cpu, label: 'Авто-детект' },
            { icon: GitBranch, label: 'CI Exit-коды' },
          ],
          badges: ['Python', 'CLI', 'Quality Gate', 'Automation'],
        },
        {
          category: 'Системы и данные / Python',
          title: '3.7 TB Photo Archive Engine',
          url: 'https://github.com/IvanK-9/ivans-photo-archive',
          aria: 'Открыть репозиторий ivans-photo-archive',
          desc: 'Архитектура, методология и инструментарий для безопасной индексации и дедупликации фотоархива объёмом 3.7 ТБ. Использует сканирование метаданных NTFS MFT для верификации без нагрузки на диск.',
          highlights: [
            { icon: Database, label: 'Индекс NTFS MFT' },
            { icon: ShieldCheck, label: 'Zero-Disk-Load' },
            { icon: Code2, label: 'Хеш-верификация' },
            { icon: Layers, label: 'Масштаб 3.7 ТБ' },
          ],
          badges: ['Python', 'NTFS MFT', 'Data Integrity', 'Systems'],
        },
      ],
    },
    vibe: {
      sectionLabel: 'ВНЕ РАБОТЫ И ИНТЕРЕСЫ',
      contextTag: 'HUMAN_CONTEXT',
      subtitle: 'Дисциплинированный подход в разработке в балансе с творческими и спокойными оффлайн-занятиями.',
      hobbies: [
        {
          icon: Camera,
          title: 'Фотография',
          sub: 'Концерты / Сцена',
          desc: 'Динамичный концертный свет, композиция и точный тайминг кадра.',
        },
        {
          icon: Music,
          title: 'Музыка',
          sub: 'Гитара / Метал 90-х',
          desc: 'Точные риффы, ритмика и работа со звуком.',
        },
        {
          icon: Sprout,
          title: 'Ботаника',
          sub: 'Комнатные растения',
          desc: 'Системный уход, контроль влажности и наблюдение за ростом.',
        },
        {
          icon: Film,
          title: 'Кино',
          sub: 'Операторская работа и режиссура',
          desc: 'Визуальный ритм, теория цвета, классика и современное кино.',
        },
      ],
    },
    dispatch: {
      header: 'СВЯЗЬ // СТОКГОЛЬМ',
      title: 'Открыт к LIA / стажировке в 2027',
      desc: 'Рассматриваю позиции в разработке ПО в Стокгольме или в гибридном формате. Всегда рад обсудить чистую архитектуру, масштабирование бэкенда и надёжные системы.',
      loc: 'ЛОКАЦИЯ: Стокгольм, Швеция (CET / UTC+1)',
      linkedinBtn: 'Связаться в LinkedIn',
      copyBtn: 'Скопировать Email',
      copiedBtn: 'Email скопирован!',
      mailBtn: 'Открыть почтовый клиент',
    },
    footer: {
      role: 'Backend & Enterprise Developer',
      loc: 'Стокгольм, SE',
    },
  },
};

export default function App() {
  const [lang, setLang] = useState('en');
  const [copied, setCopied] = useState(false);
  const [stockholmTime, setStockholmTime] = useState('');
  const emailAddress = "ivan.kozyrev@edunord.se";
  const linkedInUrl = "https://www.linkedin.com/in/ivankozyrev/";

  const t = CONTENT[lang];

  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date();
        const formatter = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Europe/Stockholm',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        });
        setStockholmTime(formatter.format(now));
      } catch (e) {
        setStockholmTime('CET');
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'en' ? 'ru' : 'en'));
  };

  return (
    <div className="min-h-screen bg-[#0c0d0e] text-zinc-300 font-sans selection:bg-emerald-500/20 selection:text-emerald-300 relative overflow-x-hidden">
      {/* Background Engineering Hairline Grid Pattern */}
      <div className="fixed inset-0 bg-grid-pattern pointer-events-none opacity-40 z-0" />

      {/* Top Engineering App Bar */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#0c0d0e]/85 border-b border-zinc-800/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded border border-zinc-800 bg-zinc-900/80 text-zinc-200">
              IK // DEV
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              sys.status: nominal
            </span>
            <span className="hidden md:inline-flex items-center gap-1 font-mono text-xs text-zinc-400 pl-2 border-l border-zinc-800">
              <Clock className="w-3 h-3 text-emerald-400" />
              <span>{stockholmTime ? `${stockholmTime} CET` : 'Stockholm (CET)'}</span>
            </span>
          </div>

          <nav className="flex items-center gap-1 sm:gap-2">
            <a
              href="#experience"
              className="hidden sm:inline-block px-2 sm:px-2.5 py-1 text-xs font-mono text-zinc-400 hover:text-white transition-colors duration-150 rounded hover:bg-zinc-850"
            >
              {t.nav.experience}
            </a>
            <a
              href="#projects"
              className="hidden sm:inline-block px-2 sm:px-2.5 py-1 text-xs font-mono text-zinc-400 hover:text-white transition-colors duration-150 rounded hover:bg-zinc-850"
            >
              {t.nav.projects}
            </a>
            <a
              href="#vibe"
              className="hidden sm:inline-block px-2 sm:px-2.5 py-1 text-xs font-mono text-zinc-400 hover:text-white transition-colors duration-150 rounded hover:bg-zinc-850"
            >
              {t.nav.vibe}
            </a>
            <div className="w-px h-4 bg-zinc-800 mx-1 hidden sm:block" />

            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-zinc-800 bg-zinc-900/80 hover:border-zinc-700 text-xs font-mono text-zinc-300 hover:text-white transition-colors duration-150"
              aria-label="Switch language"
              title={lang === 'en' ? 'Переключить на русский' : 'Switch to English'}
            >
              <Globe className="w-3 h-3 text-emerald-400" />
              <span>{lang === 'en' ? 'EN' : 'RU'}</span>
            </button>

            <a
              href="https://github.com/IvanK-9"
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-850 rounded transition-colors duration-150"
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 text-zinc-400 hover:text-[#0a66c2] hover:bg-zinc-850 rounded transition-colors duration-150"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${emailAddress}`}
              className="p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-850 rounded transition-colors duration-150"
              aria-label="Email Ivan"
            >
              <Mail className="w-4 h-4" />
            </a>
          </nav>
        </div>
      </header>

      {/* Main Content Bento Container */}
      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6 sm:space-y-8">
        
        {/* =========================================================================
            BENTO ROW 1: HERO & CORE ARCHITECTURAL SPEC
           ========================================================================= */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          
          {/* Main Hero Card (8 cols) */}
          <div className="lg:col-span-8 p-6 sm:p-8 rounded-2xl bg-[#121417]/90 border border-zinc-800/80 hover:border-zinc-700 transition-colors duration-150 flex flex-col justify-between relative overflow-hidden group">
            
            {/* Subtle ambient gradient */}
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

            <div>
              {/* Availability Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl sm:rounded-full bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm font-mono mb-6 max-w-full flex-wrap">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
                </span>
                <span>☀️ {t.hero.status}</span>
              </div>

              {/* Title & Name */}
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-2">
                {t.hero.name}
              </h1>
              
              <p className="font-mono text-sm sm:text-base text-zinc-400 font-medium tracking-wide flex items-center gap-2 mb-6">
                <Terminal className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{t.hero.title}</span>
              </p>

              {/* Description */}
              <p className="text-zinc-300 text-base sm:text-lg leading-relaxed max-w-2xl font-normal">
                {t.hero.description}
              </p>
            </div>

            {/* Action Buttons & Links */}
            <div className="mt-8 pt-6 border-t border-zinc-800/70 flex flex-wrap items-center gap-3">
              <a
                href="https://github.com/IvanK-9"
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-zinc-100 text-zinc-950 font-medium text-sm hover:bg-white transition-all duration-150 shadow-sm"
              >
                <Github className="w-4 h-4" />
                <span>{t.hero.github}</span>
                <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-150" />
              </a>

              <a
                href={linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-200 hover:text-white hover:border-zinc-700 text-sm font-medium transition-colors duration-150"
              >
                <Linkedin className="w-4 h-4 text-[#0a66c2] group-hover/btn:text-white transition-colors duration-150" />
                <span>{t.hero.linkedin}</span>
                <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-150" />
              </a>

              <a
                href={`mailto:${emailAddress}`}
                className="group/btn inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-200 hover:text-white hover:border-zinc-700 text-sm font-medium transition-colors duration-150"
              >
                <Mail className="w-4 h-4 text-zinc-400 group-hover/btn:text-white" />
                <span>{t.hero.contact}</span>
                <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-150" />
              </a>

              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-lg bg-zinc-900/60 border border-zinc-800 text-xs font-mono text-zinc-400 hover:text-zinc-200 hover:border-zinc-700 transition-colors duration-150"
                title={t.hero.copy}
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400 font-mono">{t.hero.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-zinc-400" />
                    <span>{t.hero.copy}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Side Spec Card: Core Architecture & Mindset (4 cols) */}
          <div className="lg:col-span-4 p-6 sm:p-7 rounded-2xl bg-[#121417]/90 border border-zinc-800/80 hover:border-zinc-700 transition-colors duration-150 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-800/80">
                <span className="font-mono text-xs text-zinc-400 uppercase tracking-widest flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-zinc-300" />
                  {t.specs.header}
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
              </div>

              <div className="space-y-4">
                {t.specs.items.map((item) => (
                  <div key={item.code} className="group/item">
                    <div className="text-xs font-mono text-emerald-400/90 mb-0.5">{item.code}</div>
                    <div className="text-sm font-semibold text-white">{item.title}</div>
                    <p className="text-xs text-zinc-400 mt-0.5">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center justify-between text-xs font-mono text-zinc-400">
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3 text-emerald-400" />
                {t.specs.loc}
              </span>
              <span>{t.specs.lia}</span>
            </div>
          </div>

        </section>


        {/* =========================================================================
            BENTO ROW 2: EXPERIENCE SECTION
           ========================================================================= */}
        <section id="experience" className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-emerald-400 font-semibold tracking-wider">01 //</span>
            <h2 className="font-mono text-xs uppercase tracking-widest text-zinc-400 font-medium">
              {t.experience.sectionLabel}
            </h2>
            <div className="flex-1 h-px bg-zinc-800/70 ml-2" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {t.experience.cards.map((card) => (
              <div
                key={card.role}
                className="p-6 sm:p-7 rounded-2xl bg-[#121417]/90 border border-zinc-800/80 hover:border-zinc-700 transition-colors duration-150 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    {card.isCurrent ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded font-mono text-xs bg-emerald-950/40 text-emerald-400 border border-emerald-500/20">
                        <Calendar className="w-3 h-3" />
                        {card.period}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded font-mono text-xs bg-zinc-900 text-zinc-400 border border-zinc-800">
                        <ShieldCheck className="w-3 h-3 text-zinc-400" />
                        {card.period}
                      </span>
                    )}
                    <span className="font-mono text-xs text-zinc-400">{card.badge}</span>
                  </div>

                  <h3
                    className={`text-lg sm:text-xl font-bold text-white transition-colors duration-150 ${
                      card.isCurrent ? 'group-hover:text-emerald-300' : 'group-hover:text-zinc-200'
                    }`}
                  >
                    {card.role}
                  </h3>

                  <div className="text-xs font-mono text-zinc-400 mt-0.5 mb-3 flex items-center gap-1.5">
                    <span className="text-zinc-300">{card.org}</span>
                    <span>•</span>
                    <span>{card.place}</span>
                  </div>

                  <div
                    className={`p-3 rounded-lg bg-zinc-900/60 border border-zinc-800/70 mb-4 font-mono text-xs ${
                      card.isCurrent ? 'text-emerald-400/90' : 'text-zinc-400'
                    }`}
                  >
                    {card.focus}
                  </div>

                  <p className="text-sm text-zinc-300 leading-relaxed">{card.desc}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-800/70 flex flex-wrap gap-1.5">
                  {card.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded text-xs font-mono bg-zinc-900 border border-zinc-800 text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>


        {/* =========================================================================
            BENTO ROW 3: PROJECTS SECTION
           ========================================================================= */}
        <section id="projects" className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-emerald-400 font-semibold tracking-wider">02 //</span>
            <h2 className="font-mono text-xs uppercase tracking-widest text-zinc-400 font-medium">
              {t.projects.sectionLabel}
            </h2>
            <div className="flex-1 h-px bg-zinc-800/70 ml-2" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {t.projects.items.map((project) => (
              <div
                key={project.title}
                className="p-6 sm:p-7 rounded-2xl bg-[#121417]/90 border border-zinc-800/80 hover:border-zinc-700 transition-colors duration-150 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                      <span className="font-mono text-xs text-emerald-400 font-medium">
                        {project.category}
                      </span>
                    </div>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-zinc-400 hover:text-white p-1 rounded transition-colors duration-150 inline-flex items-center gap-1 text-xs font-mono"
                      aria-label={project.aria}
                    >
                      <Github className="w-3.5 h-3.5" />
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150" />
                    </a>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 group-hover:text-emerald-300 transition-colors duration-150">
                    {project.title}
                  </h3>

                  <p className="text-sm text-zinc-300 leading-relaxed mb-5">{project.desc}</p>

                  {/* Technical Specifications */}
                  <div className="space-y-2 mb-6">
                    <div className="text-xs font-mono text-zinc-400 uppercase tracking-wider mb-1">
                      {t.projects.highlightsLabel}
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                      {project.highlights.map(({ icon: Icon, label }) => (
                        <div
                          key={label}
                          className="p-2 rounded bg-zinc-900/60 border border-zinc-800/80 text-zinc-300 flex items-center gap-1.5"
                        >
                          <Icon className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                          <span>{label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-zinc-800/70 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {project.badges.map((badge) => (
                      <span
                        key={badge}
                        className="px-2 py-0.5 rounded text-xs font-mono bg-zinc-900 border border-zinc-800 text-zinc-400"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-mono text-zinc-400 hover:text-white transition-colors duration-150"
                  >
                    <span>{t.projects.sourceLabel}</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>


        {/* =========================================================================
            BENTO ROW 4: VIBE / HOBBIES & DIRECT CONTACT
           ========================================================================= */}
        <section id="vibe" className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          
          {/* Hobbies / Vibe Card (8 cols) */}
          <div className="lg:col-span-8 p-6 sm:p-7 rounded-2xl bg-[#121417]/90 border border-zinc-800/80 hover:border-zinc-700 transition-colors duration-150">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-800/80">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-emerald-400 font-semibold tracking-wider">03 //</span>
                <span className="font-mono text-xs uppercase tracking-widest text-zinc-400 font-medium">
                  {t.vibe.sectionLabel}
                </span>
              </div>
              <span className="font-mono text-xs text-zinc-400">{t.vibe.contextTag}</span>
            </div>

            <p className="text-sm text-zinc-400 mb-5">{t.vibe.subtitle}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {t.vibe.hobbies.map(({ icon: Icon, title, sub, desc }) => (
                <div
                  key={title}
                  className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/80 hover:border-zinc-700 transition-colors duration-150 flex items-start gap-3.5 group/hobby"
                >
                  <div className="p-2.5 rounded-lg bg-zinc-850 border border-zinc-800 text-zinc-300 group-hover/hobby:text-emerald-400 transition-colors duration-150">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">{title}</h4>
                    <p className="text-xs font-mono text-zinc-400 mt-0.5">{sub}</p>
                    <p className="text-xs text-zinc-400 mt-1">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Contact & Dispatch Card (4 cols) */}
          <div className="lg:col-span-4 p-6 sm:p-7 rounded-2xl bg-[#121417]/90 border border-zinc-800/80 hover:border-zinc-700 transition-colors duration-150 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-800/80">
                <span className="font-mono text-xs text-zinc-400 uppercase tracking-widest flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                  {t.dispatch.header}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] px-2 py-0.5 rounded bg-emerald-950/50 border border-emerald-500/30 text-emerald-300">
                  <Clock className="w-3 h-3 text-emerald-400" />
                  <span>{stockholmTime ? `${stockholmTime} CET` : 'CET / UTC+1'}</span>
                </span>
              </div>

              <h3 className="text-lg font-bold text-white mb-2">{t.dispatch.title}</h3>
              
              <p className="text-xs text-zinc-400 leading-relaxed mb-4">{t.dispatch.desc}</p>

              <div className="p-2.5 rounded-lg bg-zinc-900/60 border border-zinc-800/80 font-mono text-xs text-zinc-400 mb-4 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0"></span>
                <span>{t.dispatch.loc}</span>
              </div>

              <div className="p-3 rounded-lg bg-zinc-900/80 border border-zinc-800 font-mono text-xs text-zinc-200 break-all mb-4">
                {emailAddress}
              </div>
            </div>

            <div className="space-y-2">
              <a
                href={linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#0a66c2]/10 border border-[#0a66c2]/30 text-sky-300 hover:bg-[#0a66c2]/20 font-mono text-xs transition-colors duration-150"
              >
                <Linkedin className="w-3.5 h-3.5 text-[#0a66c2]" />
                <span>{t.dispatch.linkedinBtn}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <button
                onClick={handleCopyEmail}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/20 font-mono text-xs transition-colors duration-150"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{t.dispatch.copiedBtn}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{t.dispatch.copyBtn}</span>
                  </>
                )}
              </button>

              <a
                href={`mailto:${emailAddress}`}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700 font-mono text-xs transition-colors duration-150"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{t.dispatch.mailBtn}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </section>

      </main>

      {/* Swiss Minimalist Engineering Footer */}
      <footer className="relative z-10 border-t border-zinc-800/80 mt-12 bg-[#0c0d0e]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-400">
          <div className="flex items-center gap-2">
            <span className="text-zinc-300 font-medium">{t.hero.name}</span>
            <span>—</span>
            <span>{t.footer.role}</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-zinc-500">{t.footer.loc}</span>
            <span>•</span>
            <a
              href="https://github.com/IvanK-9"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-white transition-colors duration-150 flex items-center gap-1"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <span>•</span>
            <a
              href={linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-[#0a66c2] transition-colors duration-150 flex items-center gap-1"
            >
              <Linkedin className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>
            <span>•</span>
            <a
              href={`mailto:${emailAddress}`}
              className="text-zinc-400 hover:text-white transition-colors duration-150 flex items-center gap-1"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Email</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
