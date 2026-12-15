import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); observer.disconnect(); } },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, inView };
}

const assetPathPrefix = `${import.meta.env.BASE_URL}assets`;
const imgYoutubeLogo = `${assetPathPrefix}/80843.svg`;
const imgWhatsappLogo = `${assetPathPrefix}/6cc64.svg`;
const imgTelegramLogo = `${assetPathPrefix}/9c509.svg`;
const imgChatCircle = `${assetPathPrefix}/8641c.svg`;
const imgCaretRight = `${assetPathPrefix}/b4a50.svg`;
const imgListBullets = `${assetPathPrefix}/7d094.svg`;
const imgMapTrifold = `${assetPathPrefix}/e62aa.svg`;
const imgImageSquare = `${assetPathPrefix}/fc67b.svg`;
const imgImageSquare1 = `${assetPathPrefix}/22768.svg`;
const imgPhone = `${assetPathPrefix}/540e5.svg`;
const imgMagnifyingGlass = `${assetPathPrefix}/9167f.svg`;
const imgSignIn = `${assetPathPrefix}/15f58.svg`;
const imgList = `${assetPathPrefix}/e17af.svg`;
const imgImageSquare2 = `${assetPathPrefix}/c9090.svg`;
const imgImageSquare3 = `${assetPathPrefix}/c3c9a.svg`;

const imgXIcon = `${import.meta.env.BASE_URL}assets/67529.svg`;
const imgSearchMenu = `${import.meta.env.BASE_URL}assets/fd9a0.svg`;

const menuItems = [
  { label: "Version 1", to: "/" },
  { label: "Version 2", to: "/version2" },
  { label: "Version 3", to: "/version3" },
  { label: "Version 4", to: "/version4" },
];

const navItems = ["Врачи", "Услуги", "Анализы", "Филиалы", "Журнал"];

function Header({ menuOpen, setMenuOpen }: { menuOpen: boolean; setMenuOpen: (v: boolean) => void }) {
  const [visible, setVisible] = useState(true);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      if (menuOpen) return;
      const y = window.scrollY;
      setVisible(y < lastY.current || y < 10);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`bg-white sticky top-0 z-50 border-b border-gray-100 w-full transition-transform duration-300 ${visible || menuOpen ? "translate-y-0" : "-translate-y-full"}`}
      >
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 shrink-0">
            <div className="bg-black rounded-full w-10 h-10" />
            {/* Desktop nav links */}
            <nav className="hidden md:flex items-center gap-6">
              {navItems.map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-[14px] font-medium text-[#1f2229] hover:text-black transition-colors whitespace-nowrap"
                  style={{ fontFamily: "Inter" }}
                >
                  {item}
                </a>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            {/* Mobile icons — updated when menu is open */}
            <div className="flex md:hidden items-center gap-2">
              {menuOpen ? (
                <>
                  <button className="bg-[#f6f7f9] flex items-center justify-center p-[10px] rounded-[12px]">
                    <img alt="Search" className="w-5 h-5" src={imgSearchMenu} />
                  </button>
                  <button
                    className="bg-[#f6f7f9] flex items-center justify-center p-[10px] rounded-[12px]"
                    onClick={() => setMenuOpen(false)}
                  >
                    <img alt="Close" className="w-5 h-5" src={imgXIcon} />
                  </button>
                </>
              ) : (
                <>
                  <button className="bg-[#f6f7f9] flex items-center justify-center p-[10px] rounded-[12px]">
                    <img alt="Phone" className="w-5 h-5" src={imgPhone} />
                  </button>
                  <button className="bg-[#f6f7f9] flex items-center justify-center p-[10px] rounded-[12px]">
                    <img alt="Search" className="w-5 h-5" src={imgMagnifyingGlass} />
                  </button>
                  <button className="bg-[#f6f7f9] flex items-center justify-center p-[10px] rounded-[12px]">
                    <img alt="Sign in" className="w-5 h-5" src={imgSignIn} />
                  </button>
                  <button
                    className="bg-[#f6f7f9] flex items-center justify-center p-[10px] rounded-[12px]"
                    onClick={() => setMenuOpen(true)}
                  >
                    <img alt="Menu" className="w-5 h-5" src={imgList} />
                  </button>
                </>
              )}
            </div>

            {/* Desktop actions */}
            <div className="hidden md:flex items-center gap-3">
              <button className="flex items-center gap-2 text-[14px] font-medium text-[#1f2229] hover:text-black transition-colors" style={{ fontFamily: "Inter" }}>
                <img alt="" className="w-5 h-5" src={imgPhone} />
                8 (812) 380-02-38
              </button>
              <button className="bg-[#f6f7f9] flex items-center justify-center p-[10px] rounded-[12px] hover:bg-[#eceef2] transition-colors">
                <img alt="Search" className="w-5 h-5" src={imgMagnifyingGlass} />
              </button>
              <button className="bg-black text-white text-[14px] font-medium px-5 py-2.5 rounded-[12px] hover:opacity-90 transition-opacity whitespace-nowrap" style={{ fontFamily: "Inter" }}>
                Войти
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Full-screen dropdown menu (mobile) */}
      <div
        className={`fixed inset-0 z-40 bg-white flex flex-col transition-all duration-300 md:hidden ${menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        style={{ paddingTop: "64px" }} // offset for header height
      >
        <div className="flex flex-col gap-4 p-4 w-full">
          {menuItems.map(({ label, to }) => (
            <Link
              key={label}
              to={to}
              className="bg-[#f6f7f9] flex items-center justify-center px-4 py-3 rounded-[12px] w-full hover:bg-[#eceef2] transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              <span className="font-medium text-[14px] leading-[20px] text-black text-center" style={{ fontFamily: "Inter" }}>{label}</span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}

function QuickActionItem({ label, icon = imgImageSquare2 }: { label: string; icon?: string }) {
  return (
    <button className="bg-white flex items-center pl-5 pr-8 py-5 rounded-[32px] w-full cursor-pointer hover:shadow-md transition-all text-left">
      <div className="flex gap-3 items-center w-full">
        <div className="bg-[#f6f7f9] rounded-full w-14 h-14 flex items-center justify-center shrink-0">
          <img alt="" className="w-6 h-6" src={icon} />
        </div>
        <p className="font-semibold text-[20px] leading-[28px] text-black" style={{ fontFamily: "Inter" }}>
          {label}
        </p>
      </div>
    </button>
  );
}

function AdvantageCard({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="bg-white flex flex-col gap-0.5 p-5 rounded-[32px] w-full h-fit">
      <p className="font-semibold text-[20px] leading-[28px] text-black" style={{ fontFamily: "Inter" }}>{title}</p>
      <p className="font-normal text-[16px] leading-[24px] text-[#757474]" style={{ fontFamily: "Inter" }}>{desc}</p>
    </div>
  );
}

function DoctorCard() {
  return (
    <div className="bg-[#ebebeb] overflow-hidden rounded-[32px] w-[140px] h-[140px] shrink-0 flex items-center justify-center">
      <img alt="" className="w-[30px] h-[30px]" src={imgImageSquare} />
    </div>
  );
}

function NewsCard({ title, subtitle, date }: { title: string; subtitle: string; date: string }) {
  return (
    <div className="bg-white flex flex-col p-5 rounded-[32px] w-full gap-6 h-full">
      <div className="flex flex-col gap-1 flex-1">
        <p className="font-semibold text-[20px] leading-[28px] text-black" style={{ fontFamily: "Inter" }}>{title}</p>
        <p className="font-normal text-[14px] leading-[20px] text-black" style={{ fontFamily: "Inter" }}>{subtitle}</p>
      </div>
      <div className="flex items-center justify-between">
        <p className="font-normal text-[14px] leading-[20px] text-[#808080]" style={{ fontFamily: "Inter" }}>{date}</p>
        <button className="bg-[#f6f7f9] flex items-center justify-center p-[10px] rounded-[12px] hover:bg-[#eceef2] transition-colors">
          <img alt="" className="w-5 h-5" src={imgCaretRight} />
        </button>
      </div>
    </div>
  );
}

function MapTabs() {
  return (
    <div className="bg-[#eceef2] flex gap-1 items-center p-1 rounded-[12px] w-full">
      <button className="bg-white flex flex-1 gap-2 items-center justify-center px-[10px] py-[6px] rounded-[8px] w-full">
        <img alt="" className="w-5 h-5" src={imgMapTrifold} />
        <span className="font-medium text-[14px] leading-[20px] text-[#1f2229] text-center" style={{ fontFamily: "Inter" }}>На карте</span>
      </button>
      <button className="flex flex-1 gap-2 items-center justify-center px-[10px] py-[6px] rounded-[8px] w-full">
        <img alt="" className="w-5 h-5" src={imgListBullets} />
        <span className="font-medium text-[14px] leading-[20px] text-[#69788e] text-center" style={{ fontFamily: "Inter" }}>Списком</span>
      </button>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-[#ebebeb] w-full">
      <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col gap-6">
        <div className="flex items-center justify-between w-full">
          <div className="bg-black rounded-full w-10 h-10 shrink-0" />
          <div className="flex gap-1.5 items-center">
            {[imgYoutubeLogo, imgWhatsappLogo, imgTelegramLogo, imgChatCircle].map((src, i) => (
              <button key={i} className="bg-white rounded-[12px] w-10 h-10 flex items-center justify-center hover:bg-gray-50 transition-colors">
                <img alt="" className="w-5 h-5" src={src} />
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-[12px] leading-[16px] tracking-[0.2px] text-black">
          <div className="flex flex-col gap-4">
            <p className="font-semibold" style={{ fontFamily: "Inter" }}>Пациентам</p>
            <div className="flex flex-col gap-2 font-normal" style={{ fontFamily: "Inter" }}>
              {["Врачи", "Услуги и цены", "Личный кабинет", "Отзывы"].map((t) => <p key={t}>{t}</p>)}
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <p className="font-semibold" style={{ fontFamily: "Inter" }}>Наш журнал</p>
            <div className="flex flex-col gap-2 font-normal" style={{ fontFamily: "Inter" }}>
              {["Блог врачей", "Статьи", "Видео", "Новости и акции"].map((t) => <p key={t}>{t}</p>)}
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <p className="font-semibold" style={{ fontFamily: "Inter" }}>Контакты</p>
            <div className="flex flex-col gap-2 font-normal" style={{ fontFamily: "Inter" }}>
              {["8 (812) 380-02-38", "Чат", "Филиалы", "Вызвать врача на дом"].map((t) => <p key={t}>{t}</p>)}
            </div>
          </div>
        </div>

        <p className="text-[#808080] font-normal text-[12px] leading-[16px] tracking-[0.2px] w-[196px]" style={{ fontFamily: "Inter" }}>
          Группа компаний · Медицинский центр «XXI век» © 1999 — 2026
        </p>
      </div>
    </footer>
  );
}

export default function Home() {
  const quickActions = [
    { label: "Ближайшая запись", icon: imgImageSquare1 },
    { label: "Найти врача", icon: imgImageSquare2 },
    { label: "Выбрать услугу", icon: imgImageSquare2 },
    { label: "Сдать анализы", icon: imgImageSquare2 },
    { label: "Вызов врача на дом", icon: imgImageSquare2 },
    { label: "Операции", icon: imgImageSquare2 },
    { label: "История болезни", icon: imgImageSquare2 },
    { label: "Не знаю, к кому записаться", icon: imgImageSquare2 },
  ];

  const symptoms = [
    "Болит спина",
    "Температура у ребёнка",
    "Кашель больше недели",
    "Скачет давление",
    "Нужна справка",
    "Плановый чек-ап",
  ];

  const news = [
    {
      title: "Статья",
      subtitle: "Шейверная аденотомия с использованием эндовидеооборудования — как проходит операция.",
      date: "14 мая 2026",
    },
    {
      title: "Блог",
      subtitle: "Почему важно проходить профилактические осмотры каждый год даже при хорошем самочувствии.",
      date: "8 мая 2026",
    },
    {
      title: "Новость",
      subtitle: "Открылся новый филиал на Петроградской стороне — современное оборудование и 40 специалистов.",
      date: "1 мая 2026",
    },
  ];

  const [menuOpen, setMenuOpen] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const [ctaVisible, setCtaVisible] = useState(false);
  const { ref: quickActionsRef, inView: quickActionsInView } = useInView();

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setCtaVisible(!entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="w-full min-h-dvh bg-[#f6f7f9] flex flex-col gap-0">
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      {/* Sticky bottom bar — hidden when menu is open */}
      <div
        className={`fixed bottom-0 left-0 w-full z-40 flex flex-col items-end pb-8 px-4 gap-3 transition-all duration-300 pointer-events-none ${menuOpen ? "opacity-0 pointer-events-none" : ""}`}
      >
        {/* Icon button — always shown when scrolled past hero */}
        <button
          className={`bg-white border border-[#f4f4f4] drop-shadow-[0px_4px_4px_rgba(0,0,0,0.1)] flex items-center justify-center p-[10px] rounded-[18px] w-[52px] h-[52px] hover:opacity-80 pointer-events-auto transition-all duration-300 ${!ctaVisible ? "fixed bottom-8 right-4 z-50" : ""}`}
        >
          <img alt="Chat" className="w-6 h-6" src={`${import.meta.env.BASE_URL}assets/32b79.svg`} />
        </button>
        {/* CTA button */}
        <button
          className={`bg-black flex items-center justify-center px-7 py-3.5 rounded-[18px] w-full md:max-w-2xl md:self-center hover:opacity-90 transition-all duration-300 pointer-events-auto ${ctaVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}`}
        >
          <span className="font-medium text-[16px] leading-[24px] text-white text-center" style={{ fontFamily: "Inter" }}>Записаться онлайн</span>
        </button>
      </div>

      {/* Hero */}
      <section ref={heroRef} className="w-full animate-fade-in-up">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row md:items-center gap-10 md:gap-16">
          <div className="flex flex-col gap-6 md:gap-8 flex-1">
            <div className="flex flex-col gap-4">
              <h1
                className="font-bold text-[32px] md:text-[48px] lg:text-[56px] leading-[1.2] text-black tracking-[-0.6px] text-center md:text-left"
                style={{ fontFamily: "Inter" }}
              >
                Мы заботимся<br />о вашем здоровье
              </h1>
              <p className="font-normal text-[16px] md:text-[18px] leading-[24px] md:leading-[28px] text-[#757474] max-w-lg text-center md:text-left" style={{ fontFamily: "Inter" }}>
                600+ врачей, 27 отделений, приём на дому и полный день хирургии в собственном операционном комплексе.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <button className="bg-black flex items-center justify-center px-7 py-3.5 rounded-[18px] hover:opacity-90 transition-opacity sm:w-auto">
                <span className="font-medium text-[16px] leading-[24px] text-white text-center" style={{ fontFamily: "Inter" }}>Записаться онлайн</span>
              </button>
              <button className="bg-[#ebebeb] flex items-center justify-center px-7 py-3.5 rounded-[18px] hover:bg-[#e0e0e0] transition-colors sm:w-auto">
                <span className="font-medium text-[16px] leading-[24px] text-black text-center" style={{ fontFamily: "Inter" }}>Выездные услуги</span>
              </button>
            </div>
          </div>
          {/* Hero image placeholder — desktop only */}
          <div className="hidden md:flex flex-1 max-w-md">
            <div className="bg-[#ebebeb] rounded-[42px] w-full aspect-square flex items-center justify-center">
              <img alt="" className="w-16 h-16 opacity-40" src={imgImageSquare3} />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="w-full">
        <div ref={quickActionsRef} className={`max-w-6xl mx-auto px-4 pb-16 md:pb-20 flex flex-col gap-8 transition-none ${quickActionsInView ? "animate-fade-in-up" : "opacity-0"}`}>
          <div className="flex flex-col gap-1">
            <h2 className="font-semibold text-[28px] md:text-[32px] leading-[36px] text-black tracking-[-0.4px]" style={{ fontFamily: "Inter" }}>
              Быстрые маршруты
            </h2>
            <p className="font-normal text-[16px] leading-[24px] text-[#757474]" style={{ fontFamily: "Inter" }}>
              Сократите путь: выберите то, с чем пришли, а не листайте меню услуг
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map(({ label, icon }, index) => (
              <div key={label} className={quickActionsInView ? "animate-fade-in-up-delayed" : "opacity-0"} style={{ animationDelay: `${0.1 + index * 0.07}s` }}>
                <QuickActionItem label={label} icon={icon} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="w-full">
        <div className="max-w-6xl mx-auto px-4 pb-0 flex flex-col gap-x-8 gap-y-4">
          <h2
            className="font-semibold text-[28px] md:text-[32px] leading-[36px] text-black text-center tracking-[-0.4px]"
            style={{ fontFamily: "Inter" }}
          >
            Медицинский центр<br />XXI век это
          </h2>
          <div className="flex flex-col md:grid md:grid-cols-3 gap-4 items-stretch pt-4">
            <AdvantageCard title="Свой врач" desc="Поможем найти специалиста, которому вы сможете доверять." />
            <AdvantageCard title="Всё рядом" desc="Врачи, анализы и диагностика в одном месте." />
            <AdvantageCard title="Удобно" desc="Выбирайте филиал и время, которые подходят именно вам." />
          </div>
          <div className="bg-[#ebebeb] h-[230px] md:h-[320px] rounded-[32px] w-full flex items-center justify-center overflow-hidden">
            <img alt="" className="w-16 h-16 opacity-40" src={imgImageSquare3} />
          </div>
        </div>
      </section>

      {/* Specialists */}
      <section className="w-full relative z-0">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-20 flex flex-col gap-8 items-center">
          <h2
            className="font-semibold text-[28px] md:text-[32px] leading-[36px] text-black text-center tracking-[-0.4px] max-w-lg"
            style={{ fontFamily: "Inter" }}
          >
            Не знаете, к какому врачу обратиться?
          </h2>
          <div className="flex flex-wrap gap-3 justify-center">
            {symptoms.map((label) => (
              <button
                key={label}
                className="bg-white flex items-center justify-center px-5 py-4 rounded-full hover:bg-gray-50 transition-colors cursor-pointer w-full md:w-auto"
              >
                <p className="font-semibold text-[18px] md:text-[20px] leading-[28px] text-black whitespace-nowrap" style={{ fontFamily: "Inter" }}>
                  {label}
                </p>
              </button>
            ))}
          </div>
          <div className="flex flex-col gap-6 items-center w-full">
            {/* Full-bleed infinite marquee carousel */}
            <div className="overflow-hidden" style={{ position: "relative", width: "100vw", marginLeft: "calc(-50vw + 50%)", marginRight: "-16px", zIndex: 30 }}>
              <div className="relative z-30 flex gap-4 animate-marquee" style={{ width: "max-content" }}>
                {[...Array(7)].map((_, i) => <DoctorCard key={i} />)}
                {[...Array(7)].map((_, i) => <DoctorCard key={`clone-${i}`} />)}
              </div>
            </div>
            <button className="flex gap-2 items-center hover:opacity-70 transition-opacity">
              <span className="font-medium text-[16px] leading-[24px] text-black text-center" style={{ fontFamily: "Inter" }}>
                Смотреть всех специалистов
              </span>
              <img alt="" className="w-5 h-5" src={imgCaretRight} />
            </button>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="w-full">
        <div className="max-w-6xl mx-auto px-4 pb-16 md:pb-20 flex flex-col gap-x-8 gap-y-4">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-x-4 gap-y-8">
            <div className="flex flex-col gap-1">
              <h2 className="font-semibold text-[28px] md:text-[32px] leading-[36px] text-black tracking-[-0.4px]" style={{ fontFamily: "Inter" }}>
                Адреса филиалов
              </h2>
              <p className="font-normal text-[16px] leading-[24px] text-[#757474]" style={{ fontFamily: "Inter" }}>
                27 отделений в Санкт-Петербурге и области
              </p>
            </div>
            <MapTabs />
          </div>
          <div className="bg-[#ebebeb] h-[300px] md:h-[440px] w-screen relative left-1/2 -translate-x-1/2" />
        </div>
      </section>

      {/* App */}
      <section className="w-full bg-white">
        <div className="max-w-6xl mx-auto px-4 py-10 md:py-16 flex flex-col md:flex-row md:items-center gap-10 md:gap-16">
          <div className="flex flex-col gap-6 flex-1">
            <div className="flex flex-col gap-1">
              <h2 className="font-semibold text-[28px] md:text-[32px] leading-[36px] text-black tracking-[-0.4px]" style={{ fontFamily: "Inter" }}>
                Удобное мобильное приложение
              </h2>
              <p className="font-normal text-[16px] leading-[24px] text-[#757474]" style={{ fontFamily: "Inter" }}>
                Записывайтесь на приёмы и следите за здоровьем в одном месте
              </p>
            </div>
            <div className="flex-1 max-w-sm md:hidden">
              <div className="aspect-square rounded-[42px] w-full flex items-center justify-center overflow-hidden">
                <img alt="" className="w-16 h-16 opacity-40" src={imgImageSquare3} />
              </div>
            </div>
            <button className="bg-[#f6f7f9] flex items-center justify-center px-7 py-3.5 rounded-[18px] hover:bg-[#e8e9eb] transition-colors w-full sm:w-fit">
              <span className="font-medium text-[16px] leading-[24px] text-black text-center" style={{ fontFamily: "Inter" }}>Скачать приложение</span>
            </button>
          </div>
          <div className="hidden md:flex flex-1 max-w-sm mx-auto md:mx-0">
            <div className="aspect-square rounded-[42px] w-full flex items-center justify-center overflow-hidden">
              <img alt="" className="w-16 h-16 opacity-40" src={imgImageSquare3} />
            </div>
          </div>
        </div>
      </section>

      {/* News */}
      <section className="w-full">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-20 flex flex-col gap-8 items-center">
          <h2
            className="font-semibold text-[28px] md:text-[32px] leading-[36px] text-black text-center tracking-[-0.4px]"
            style={{ fontFamily: "Inter" }}
          >
            Наш журнал
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
            {news.map((item) => (
              <NewsCard key={item.title} {...item} />
            ))}
          </div>
          <button className="flex gap-2 items-center hover:opacity-70 transition-opacity">
            <span className="font-medium text-[16px] leading-[24px] text-black text-center" style={{ fontFamily: "Inter" }}>
              Перейти в журнал
            </span>
            <img alt="" className="w-5 h-5" src={imgCaretRight} />
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
