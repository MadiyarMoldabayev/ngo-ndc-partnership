'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

/* ─── Animated Counter Hook ─── */
function useAnimatedCounter(target: number, duration = 2000, trigger = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    let start = 0;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [trigger, target, duration]);
  return count;
}

/* ─── Scroll Reveal Hook ─── */
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

/* ─── Circular Progress Component ─── */
function CircularProgress({ percent, label, color }: { percent: number; label: string; color: string }) {
  const r = useReveal();
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (circumference * (r.visible ? percent : 0)) / 100;

  return (
    <div ref={r.ref} className="flex flex-col items-center gap-3">
      <svg width="140" height="140" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r={radius} fill="none" stroke="#e2e8f0" strokeWidth="10" />
        <circle
          cx="60" cy="60" r={radius} fill="none"
          stroke={color} strokeWidth="10" strokeLinecap="round"
          strokeDasharray={circumference} strokeDashoffset={offset}
          transform="rotate(-90 60 60)"
          style={{ transition: 'stroke-dashoffset 1.8s ease-out' }}
        />
        <text x="60" y="60" textAnchor="middle" dominantBaseline="central"
          className="text-2xl font-bold" fill="#064e3b" fontSize="24">
          {r.visible ? percent : 0}%
        </text>
      </svg>
      <span className="text-sm text-gray-600 text-center max-w-[160px]">{label}</span>
    </div>
  );
}

/* ─── Accordion Item ─── */
function AccordionItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-emerald-100">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 px-1 text-left gap-4 group"
      >
        <span className="font-semibold text-gray-800 group-hover:text-emerald-700 transition">{q}</span>
        <span className={`text-emerald-600 text-2xl transition-transform duration-300 ${open ? 'rotate-45' : ''}`}>+</span>
      </button>
      <div
        className="overflow-hidden transition-all duration-400 ease-in-out"
        style={{ maxHeight: open ? '300px' : '0px', opacity: open ? 1 : 0 }}
      >
        <p className="pb-5 px-1 text-gray-600 leading-relaxed">{a}</p>
      </div>
    </div>
  );
}

/* ─── Main Page ─── */
export default function NDCPartnership() {
  const [activeTab, setActiveTab] = useState(0);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setStatsVisible(true); obs.disconnect(); } },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const s1 = useAnimatedCounter(260, 2000, statsVisible);
  const s2 = useAnimatedCounter(140, 2000, statsVisible);
  const s3 = useAnimatedCounter(110, 2000, statsVisible);
  const s4 = useAnimatedCounter(70, 2000, statsVisible);

  const r1 = useReveal();
  const r2 = useReveal();
  const r3 = useReveal();
  const r4 = useReveal();
  const r5 = useReveal();
  const r6 = useReveal();

  const tabs = [
    {
      title: 'Техническая поддержка',
      content: 'Мы предоставляем экспертную поддержку странам в разработке, обновлении и реализации их национальных климатических планов (NDC). Наши специалисты работают в тесном контакте с правительствами, помогая трансформировать климатические амбиции в конкретные действия — от анализа политик до создания институциональных механизмов.',
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none">
          <path d="M16 4L4 10v12l12 6 12-6V10L16 4z" stroke="#059669" strokeWidth="2" fill="#d1fae5" />
          <path d="M16 22V10M10 16h12" stroke="#059669" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      title: 'Климатическое финансирование',
      content: 'Мобилизация финансовых ресурсов — ключевой элемент реализации климатических обязательств. Мы помогаем развивающимся странам получить доступ к Зелёному климатическому фонду (GCF), Адаптационному фонду и другим источникам финансирования, а также разрабатываем инвестиционные планы для привлечения частного капитала.',
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="16" r="12" stroke="#059669" strokeWidth="2" fill="#d1fae5" />
          <path d="M16 10v12M12 14h8M12 18h8" stroke="#059669" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      title: 'Обмен знаниями',
      content: 'Наша глобальная платформа обмена знаниями объединяет опыт более 260 участников. Мы проводим вебинары, публикуем аналитические отчёты и организуем конференции, где страны-члены могут делиться лучшими практиками климатического планирования, адаптации и смягчения последствий изменения климата.',
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none">
          <rect x="6" y="6" width="20" height="20" rx="3" stroke="#059669" strokeWidth="2" fill="#d1fae5" />
          <path d="M11 13h10M11 17h7" stroke="#059669" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      title: 'Долгосрочные стратегии',
      content: 'Содействие странам в разработке долгосрочных стратегий низкоуглеродного развития до 2050 года. Мы помогаем интегрировать климатические цели в национальные планы развития, обеспечивая согласованность экономического роста с Парижским соглашением и Целями устойчивого развития ООН.',
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none">
          <path d="M6 26L16 6l10 20H6z" stroke="#059669" strokeWidth="2" fill="#d1fae5" />
          <path d="M16 14v6M16 22v1" stroke="#059669" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
    },
  ];

  const partners = [
    'ПРООН', 'ФАО', 'ЮНИСЕФ', 'ЮНИТАР', 'Всемирный банк', 'GIZ', 'WRI', 'IRENA',
    'GGGI', 'ЮНЕП', 'ОЭСР', 'AfDB', 'ADB', 'ЕБРР', 'IEA', 'UNIDO',
  ];

  const faqItems = [
    { q: 'Что такое NDC Partnership?', a: 'NDC Partnership — это глобальная коалиция, созданная в ноябре 2016 года на COP22 в Марракеше (Марокко). Она объединяет более 260 участников — более 140 стран и более 110 институциональных партнёров — для содействия амбициозным климатическим действиям в рамках реализации Парижского соглашения и устойчивого развития.' },
    { q: 'Как Казахстан участвует в партнёрстве?', a: 'Казахстан стал членом NDC Partnership в мае 2023 года и подал запрос на поддержку в ноябре 2023 года. В ноябре 2025 года Казахстан представил NDC 3.0 — обязательство сократить выбросы парниковых газов на 15% безусловно и до 25% с международной поддержкой к 2030 году (по сравнению с 1990), определив путь к углеродной нейтральности к 2060 году.' },
    { q: 'Какие виды поддержки доступны для стран-членов?', a: 'Страны-члены получают доступ к технической экспертизе, помощи в разработке климатических планов, содействию в привлечении финансирования, обмену знаниями и передовыми практиками, а также координации действий между различными партнёрами. Партнёры Казахстана включают ПРООН, ФАО, ЮНИСЕФ, ЮНИТАР, Всемирный банк, GIZ, WRI, IRENA и GGGI.' },
    { q: 'Как организовано управление партнёрством?', a: 'NDC Partnership управляется Руководящим комитетом из представителей стран-членов. Группы поддержки управляются WRI (Вашингтон, США) и GIZ (Бонн, Германия), которые обеспечивают координацию и операционную деятельность партнёрства.' },
    { q: 'Какие результаты достигнуты партнёрством?', a: 'Партнёрство объединяет более 260 участников и помогло более чем 70 странам в обновлении и реализации их NDC, мобилизовало миллиарды долларов климатического финансирования и создало глобальную сеть экспертов для обмена знаниями и лучшими практиками.' },
  ];

  const revealClass = (visible: boolean, delay = '') =>
    `transition-all duration-700 ${delay} ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`;

  return (
    <div className="min-h-screen bg-white text-gray-900 overflow-x-hidden">
      {/* ─── Inline Keyframes ─── */}
      <style>{`
        @keyframes spin-slow { to { transform: rotate(360deg); } }
        @keyframes spin-reverse { to { transform: rotate(-360deg); } }
        @keyframes pulse-orb { 0%,100% { transform: scale(1); opacity: .35; } 50% { transform: scale(1.3); opacity: .6; } }
        @keyframes mesh-move { 0%,100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }
        @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
        @keyframes grow-tree { 0% { transform: scaleY(0); opacity: 0; } 100% { transform: scaleY(1); opacity: 1; } }
        @keyframes leaf-appear { 0% { transform: scale(0) rotate(-30deg); opacity: 0; } 100% { transform: scale(1) rotate(0); opacity: 1; } }
        @keyframes fade-up { 0% { opacity: 0; transform: translateY(30px); } 100% { opacity: 1; transform: translateY(0); } }
        .animate-spin-slow { animation: spin-slow 25s linear infinite; }
        .animate-spin-reverse { animation: spin-reverse 20s linear infinite; }
        .animate-pulse-orb { animation: pulse-orb 4s ease-in-out infinite; }
        .animate-mesh { animation: mesh-move 12s ease-in-out infinite; background-size: 300% 300%; }
        .animate-marquee { animation: marquee 30s linear infinite; }
        .animate-float { animation: float 5s ease-in-out infinite; }
        .animate-grow-tree { animation: grow-tree 1.5s ease-out forwards; transform-origin: bottom center; }
        .animate-leaf { animation: leaf-appear 0.8s ease-out forwards; }
        .animate-fade-up { animation: fade-up 0.8s ease-out forwards; }
      `}</style>

      {/* ═══════════ NAV ═══════════ */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-lg shadow-sm' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-emerald-500/20">
              NDC
            </div>
            <span className={`text-lg font-bold transition-colors ${scrolled ? 'text-gray-900' : 'text-white'}`}>
              NDC Partnership
            </span>
          </div>
          <div className={`hidden md:flex gap-8 text-sm font-medium ${scrolled ? 'text-gray-600' : 'text-emerald-100'}`}>
            {[
              { href: '#about', label: 'О партнёрстве' },
              { href: '#work', label: 'Деятельность' },
              { href: '#members', label: 'Участники' },
              { href: '#impact', label: 'Воздействие' },
              { href: '#contact', label: 'Контакты' },
            ].map(l => (
              <a key={l.href} href={l.href} className="hover:text-emerald-500 transition">{l.label}</a>
            ))}
          </div>
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenu(!mobileMenu)}
            aria-label="Меню"
          >
            <div className={`w-6 space-y-1.5 transition ${scrolled ? '[&>span]:bg-gray-800' : '[&>span]:bg-white'}`}>
              <span className={`block h-0.5 transition-all ${mobileMenu ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block h-0.5 transition-all ${mobileMenu ? 'opacity-0' : ''}`} />
              <span className={`block h-0.5 transition-all ${mobileMenu ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>
        {mobileMenu && (
          <div className="md:hidden bg-white/95 backdrop-blur-lg border-t px-6 py-4 space-y-3">
            {['О партнёрстве|#about', 'Деятельность|#work', 'Участники|#members', 'Воздействие|#impact', 'Контакты|#contact'].map(s => {
              const [label, href] = s.split('|');
              return <a key={href} href={href} onClick={() => setMobileMenu(false)} className="block text-gray-700 hover:text-emerald-600 transition">{label}</a>;
            })}
          </div>
        )}
      </nav>

      {/* ═══════════ HERO ═══════════ */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Animated gradient mesh background */}
        <div
          className="absolute inset-0 animate-mesh"
          style={{
            background: 'linear-gradient(135deg, #064e3b 0%, #065f46 20%, #047857 40%, #0d9488 60%, #064e3b 80%, #065f46 100%)',
          }}
        />

        {/* Pulsing orbs */}
        <div className="absolute top-20 left-[10%] w-72 h-72 rounded-full bg-emerald-400/30 blur-3xl animate-pulse-orb" />
        <div className="absolute bottom-20 right-[5%] w-96 h-96 rounded-full bg-teal-400/20 blur-3xl animate-pulse-orb" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 w-48 h-48 rounded-full bg-green-300/20 blur-2xl animate-pulse-orb" style={{ animationDelay: '1s' }} />

        <div className="relative max-w-7xl mx-auto px-6 py-32 w-full grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <div className="animate-fade-up">
            <div className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-emerald-200 text-sm font-medium mb-6 backdrop-blur-sm border border-white/10">
              Глобальная климатическая коалиция
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              Вместе ради
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-teal-200">
                климатического будущего
              </span>
            </h1>
            <p className="text-lg text-emerald-100/80 mb-10 leading-relaxed max-w-xl">
              NDC Partnership — глобальная коалиция, объединяющая более 260 участников: более 140 стран и более 110 институтов,
              содействующая амбициозным климатическим действиям для реализации Парижского соглашения и устойчивого развития.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#work" className="px-8 py-3.5 bg-white text-emerald-800 rounded-xl font-bold hover:bg-emerald-50 transition shadow-lg shadow-black/10">
                Наша деятельность
              </a>
              <a href="#about" className="px-8 py-3.5 border-2 border-emerald-300/40 text-white rounded-xl font-semibold hover:bg-white/10 transition backdrop-blur-sm">
                Подробнее
              </a>
            </div>
          </div>

          {/* Right: Animated Globe */}
          <div className="hidden md:flex justify-center items-center" style={{ animationDelay: '0.3s' }}>
            <div className="relative w-80 h-80 animate-float">
              {/* Outer ring */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-emerald-300/40 animate-spin-slow" />
              {/* Middle ring */}
              <div className="absolute inset-6 rounded-full border-2 border-dashed border-teal-300/50 animate-spin-reverse" />
              {/* Inner ring */}
              <div className="absolute inset-12 rounded-full border-2 border-dashed border-green-300/40 animate-spin-slow" style={{ animationDuration: '15s' }} />
              {/* Core ring */}
              <div className="absolute inset-[72px] rounded-full border-2 border-dashed border-emerald-200/50 animate-spin-reverse" style={{ animationDuration: '12s' }} />
              {/* Globe core */}
              <div className="absolute inset-[90px] rounded-full bg-gradient-to-br from-emerald-400/80 to-teal-500/80 backdrop-blur-sm shadow-2xl shadow-emerald-500/30 flex items-center justify-center">
                <svg className="w-16 h-16 text-white/90" viewBox="0 0 64 64" fill="none">
                  <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="1.5" />
                  <ellipse cx="32" cy="32" rx="14" ry="28" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M6 24h52M6 40h52" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M32 4v56" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
                </svg>
              </div>
              {/* Orbital dots */}
              {[0, 60, 120, 180, 240, 300].map((deg) => (
                <div key={deg} className="absolute inset-0 animate-spin-slow" style={{ animationDuration: '25s', transform: `rotate(${deg}deg)` }}>
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-emerald-300 shadow-lg shadow-emerald-400/50" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-emerald-200/60 text-xs">
          <span>Прокрутите вниз</span>
          <div className="w-5 h-8 rounded-full border-2 border-emerald-200/40 flex justify-center pt-1.5">
            <div className="w-1 h-2 rounded-full bg-emerald-200/60 animate-bounce" />
          </div>
        </div>
      </section>

      {/* ═══════════ STATS ═══════════ */}
      <section ref={statsRef} className="relative bg-gradient-to-b from-emerald-900 to-emerald-800 py-16 -mt-1">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: s1, suffix: '+', label: 'Участников' },
              { value: s2, suffix: '+', label: 'Стран-членов' },
              { value: s3, suffix: '+', label: 'Институциональных партнёров' },
              { value: s4, suffix: '+', label: 'Стран получили поддержку' },
            ].map((s) => (
              <div key={s.label} className="group">
                <div className="text-4xl md:text-5xl font-extrabold text-white mb-2">
                  {s.value}<span className="text-emerald-300">{s.suffix}</span>
                </div>
                <div className="text-emerald-200/70 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ ABOUT ═══════════ */}
      <section id="about" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div ref={r1.ref} className={revealClass(r1.visible)}>
            <div className="grid md:grid-cols-2 gap-16 items-start">
              <div>
                <span className="text-emerald-600 font-semibold text-sm tracking-wider uppercase mb-4 block">О партнёрстве</span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
                  Объединяя мир для климатических действий
                </h2>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    NDC Partnership было создано на COP22 в Марракеше (Марокко) в ноябре 2016 года. Партнёрство
                    объединяет более 260 участников — более 140 стран и более 110 институциональных партнёров — для совместной
                    работы над реализацией Определяемых на национальном уровне вкладов (ОНУВ/NDC).
                  </p>
                  <p>
                    Миссия партнёрства — содействие амбициозным климатическим действиям для реализации Парижского
                    соглашения и устойчивого развития. Казахстан стал членом в мае 2023 года и подал запрос на поддержку
                    в ноябре 2023. В ноябре 2025 года Казахстан представил NDC 3.0: обязательство сократить выбросы
                    парниковых газов на 15% безусловно и до 25% с международной поддержкой к 2030 году по сравнению
                    с 1990 — определив путь к углеродной нейтральности к 2060 году.
                  </p>
                </div>

                {/* Animated Tree/Leaf SVG */}
                <div className="mt-10 flex justify-center md:justify-start">
                  <svg width="120" height="160" viewBox="0 0 120 160" className={r1.visible ? '' : 'opacity-0'}>
                    {/* Trunk */}
                    <rect x="55" y="80" width="10" height="80" rx="5" fill="#065f46"
                      className={r1.visible ? 'animate-grow-tree' : ''} />
                    {/* Left branch leaves */}
                    <ellipse cx="35" cy="70" rx="25" ry="18" fill="#10b981"
                      className={r1.visible ? 'animate-leaf' : 'opacity-0'}
                      style={{ animationDelay: '0.6s' }} />
                    <ellipse cx="25" cy="45" rx="20" ry="15" fill="#34d399"
                      className={r1.visible ? 'animate-leaf' : 'opacity-0'}
                      style={{ animationDelay: '0.9s' }} />
                    {/* Right branch leaves */}
                    <ellipse cx="85" cy="65" rx="22" ry="16" fill="#059669"
                      className={r1.visible ? 'animate-leaf' : 'opacity-0'}
                      style={{ animationDelay: '0.7s' }} />
                    <ellipse cx="80" cy="40" rx="18" ry="14" fill="#6ee7b7"
                      className={r1.visible ? 'animate-leaf' : 'opacity-0'}
                      style={{ animationDelay: '1.0s' }} />
                    {/* Top leaf */}
                    <ellipse cx="60" cy="25" rx="22" ry="20" fill="#10b981"
                      className={r1.visible ? 'animate-leaf' : 'opacity-0'}
                      style={{ animationDelay: '1.2s' }} />
                  </svg>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-6">Управление</h3>
                <div className="space-y-4">
                  {[
                    { title: 'Руководящий комитет', desc: 'Стратегическое направление из представителей стран-членов', icon: '🏛️' },
                    { title: 'Сопредседатели', desc: 'Одна развитая и одна развивающаяся страна', icon: '🤝' },
                    { title: 'Группа поддержки (WRI)', desc: 'Вашингтон, США — координация работы', icon: '🇺🇸' },
                    { title: 'Группа поддержки (GIZ)', desc: 'Бонн, Германия — техническая поддержка', icon: '🇩🇪' },
                  ].map((item, i) => (
                    <div key={item.title}
                      className="p-5 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl border border-emerald-100 hover:shadow-md hover:shadow-emerald-100 transition-all duration-300"
                      style={{ transitionDelay: `${i * 100}ms` }}
                    >
                      <div className="flex items-start gap-4">
                        <span className="text-2xl">{item.icon}</span>
                        <div>
                          <div className="font-semibold text-gray-900">{item.title}</div>
                          <div className="text-sm text-gray-500 mt-1">{item.desc}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ WORK DIRECTIONS (TABBED) ═══════════ */}
      <section id="work" className="bg-gradient-to-b from-gray-50 to-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div ref={r2.ref} className={revealClass(r2.visible)}>
            <div className="text-center mb-14">
              <span className="text-emerald-600 font-semibold text-sm tracking-wider uppercase mb-4 block">Деятельность</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Направления работы</h2>
            </div>

            {/* Tab buttons */}
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {tabs.map((tab, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTab(i)}
                  className={`px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                    activeTab === i
                      ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/25'
                      : 'bg-white text-gray-600 hover:bg-emerald-50 border border-gray-200 hover:border-emerald-200'
                  }`}
                >
                  {tab.title}
                </button>
              ))}
            </div>

            {/* Tab content */}
            <div className="max-w-3xl mx-auto">
              <div className="bg-white rounded-3xl p-10 shadow-xl shadow-gray-100 border border-gray-100">
                <div className="flex items-center gap-4 mb-6">
                  {tabs[activeTab].icon}
                  <h3 className="text-2xl font-bold text-gray-900">{tabs[activeTab].title}</h3>
                </div>
                <p className="text-gray-600 leading-relaxed text-lg">{tabs[activeTab].content}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ MEMBERS (MARQUEE) ═══════════ */}
      <section id="members" className="py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-14">
          <div ref={r3.ref} className={revealClass(r3.visible)}>
            <div className="text-center">
              <span className="text-emerald-600 font-semibold text-sm tracking-wider uppercase mb-4 block">Участники</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">Ключевые партнёры</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                В состав партнёрства входят более 260 участников. Партнёры Казахстана включают ПРООН, ФАО, ЮНИСЕФ, ЮНИТАР, Всемирный банк, GIZ, WRI, IRENA и GGGI.
              </p>
            </div>
          </div>
        </div>

        {/* Infinite marquee */}
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10" />
          <div className="flex animate-marquee">
            {[...partners, ...partners].map((name, i) => (
              <div
                key={i}
                className="flex-shrink-0 mx-4 px-8 py-5 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100 flex items-center justify-center min-w-[180px] hover:shadow-lg hover:shadow-emerald-100 transition-shadow duration-300"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-600/10 flex items-center justify-center">
                    <span className="text-emerald-700 font-bold text-sm">{name.slice(0, 2)}</span>
                  </div>
                  <span className="text-gray-800 font-semibold whitespace-nowrap">{name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ IMPACT VISUALIZATION ═══════════ */}
      <section id="impact" className="bg-gradient-to-b from-emerald-900 to-emerald-950 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div ref={r4.ref} className={revealClass(r4.visible)}>
            <div className="text-center mb-16">
              <span className="text-emerald-300 font-semibold text-sm tracking-wider uppercase mb-4 block">Воздействие</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">Прогресс в снижении выбросов CO₂</h2>
              <p className="text-emerald-200/70 max-w-2xl mx-auto">
                Визуализация ключевых показателей прогресса стран-членов NDC Partnership в реализации климатических обязательств.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
              <CircularProgress percent={78} label="Стран обновили NDC" color="#34d399" />
              <CircularProgress percent={65} label="Реализация секторальных планов" color="#2dd4bf" />
              <CircularProgress percent={82} label="Привлечение климатического финансирования" color="#6ee7b7" />
              <CircularProgress percent={91} label="Интеграция в национальные стратегии" color="#a7f3d0" />
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ FAQ ACCORDION ═══════════ */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-6">
          <div ref={r5.ref} className={revealClass(r5.visible)}>
            <div className="text-center mb-14">
              <span className="text-emerald-600 font-semibold text-sm tracking-wider uppercase mb-4 block">Частые вопросы</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Вопросы и ответы</h2>
            </div>
            <div className="bg-white rounded-3xl shadow-xl shadow-gray-100 border border-gray-100 p-8 md:p-10">
              {faqItems.map((item, i) => (
                <AccordionItem key={i} q={item.q} a={item.a} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ CONTACT ═══════════ */}
      <section id="contact" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-800 via-emerald-900 to-teal-900" />
        {/* Decorative orbs */}
        <div className="absolute top-10 right-[10%] w-64 h-64 rounded-full bg-emerald-500/10 blur-3xl animate-pulse-orb" />
        <div className="absolute bottom-10 left-[5%] w-48 h-48 rounded-full bg-teal-400/10 blur-2xl animate-pulse-orb" style={{ animationDelay: '1.5s' }} />

        <div className="relative max-w-4xl mx-auto px-6 py-24">
          <div ref={r6.ref} className={revealClass(r6.visible)}>
            <div className="text-center">
              <span className="text-emerald-300 font-semibold text-sm tracking-wider uppercase mb-4 block">Связаться с нами</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6">Контакты</h2>
              <p className="text-emerald-200/70 mb-12 max-w-xl mx-auto">
                Для получения дополнительной информации о NDC Partnership и возможностях сотрудничества свяжитесь с нами. Группа поддержки: WRI (Вашингтон) и GIZ (Бонн).
              </p>
              <div className="grid sm:grid-cols-3 gap-4">
                {[
                  { label: 'Веб-сайт', value: 'ndcpartnership.org', icon: '🌐' },
                  { label: 'Электронная почта', value: 'info@ndcpartnership.org', icon: '✉️' },
                  { label: 'Twitter', value: '@NDCPartnership', icon: '📱' },
                ].map(c => (
                  <div key={c.label} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/15 transition-all duration-300">
                    <span className="text-2xl mb-3 block">{c.icon}</span>
                    <div className="text-emerald-200 text-xs uppercase tracking-wider mb-1">{c.label}</div>
                    <div className="text-white font-semibold">{c.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ FOOTER ═══════════ */}
      <footer className="bg-gray-950 text-gray-400">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid md:grid-cols-3 gap-8 mb-10">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white font-bold text-xs">
                  NDC
                </div>
                <span className="text-white font-bold text-lg">NDC Partnership</span>
              </div>
              <p className="text-sm leading-relaxed">
                Глобальная коалиция, объединяющая более 260 участников для содействия амбициозным климатическим действиям в рамках Парижского соглашения. Создана на COP22 в Марракеше в ноябре 2016 года.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Навигация</h4>
              <div className="space-y-2 text-sm">
                <a href="#about" className="block hover:text-emerald-400 transition">О партнёрстве</a>
                <a href="#work" className="block hover:text-emerald-400 transition">Деятельность</a>
                <a href="#members" className="block hover:text-emerald-400 transition">Участники</a>
                <a href="#impact" className="block hover:text-emerald-400 transition">Воздействие</a>
                <a href="#contact" className="block hover:text-emerald-400 transition">Контакты</a>
              </div>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Офисы</h4>
              <div className="space-y-3 text-sm">
                <div>
                  <div className="text-white font-medium">Вашингтон, США</div>
                  <div>World Resources Institute (WRI)</div>
                </div>
                <div>
                  <div className="text-white font-medium">Бонн, Германия</div>
                  <div>Deutsche Gesellschaft für Internationale Zusammenarbeit (GIZ)</div>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <span>&copy; 2026 NDC Partnership. Все права защищены.</span>
            <span>Объединяя мир ради климатического будущего</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
