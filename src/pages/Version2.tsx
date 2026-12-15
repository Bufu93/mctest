import { useState, useEffect } from "react";
import { PageContent } from "./VersionPage";
import { imgXIcon, imgImageSquare3 } from "./VersionPage";

const imgServiceIcon = `${import.meta.env.BASE_URL}assets/e3949.svg`;
const imgClinicIcon = `${import.meta.env.BASE_URL}assets/6e020.svg`;
const imgSpecialistIcon = `${import.meta.env.BASE_URL}assets/0ea93.svg`;
const imgUserIcon = `${import.meta.env.BASE_URL}assets/79ae6.svg`;
const imgPersonIcon = `${import.meta.env.BASE_URL}assets/41cff.svg`;
const imgCalendarDots = `${import.meta.env.BASE_URL}assets/a2b9d.svg`;
const imgFlask = `${import.meta.env.BASE_URL}assets/b76e8.svg`;
const imgHandHeart = `${import.meta.env.BASE_URL}assets/62092.svg`;
const imgChevronRight = `${import.meta.env.BASE_URL}assets/99617.svg`;
const imgMagnifyingGlass = `${import.meta.env.BASE_URL}assets/e2169.svg`;
const imgFilter = `${import.meta.env.BASE_URL}assets/496b8.svg`;
const imgSpecialistPlaceholder = `${import.meta.env.BASE_URL}assets/516b7.svg`;
const imgExperience = `${import.meta.env.BASE_URL}assets/34911.svg`;
const imgSheetXIcon = `${import.meta.env.BASE_URL}assets/a4dce.svg`;
const imgRouteSpecialist = `${import.meta.env.BASE_URL}assets/f0181.svg`;
const imgRouteChevron = `${import.meta.env.BASE_URL}assets/44919.svg`;
const imgRouteAmbulance = `${import.meta.env.BASE_URL}assets/718a5.svg`;
const imgRouteSyringe = `${import.meta.env.BASE_URL}assets/2792c.svg`;
const imgRouteBarbell = `${import.meta.env.BASE_URL}assets/94ca8.svg`;
const imgRouteTooth = `${import.meta.env.BASE_URL}assets/b9f36.svg`;
const imgQuickSpecialist = `${import.meta.env.BASE_URL}assets/7bf61.svg`;
const imgQuickAmbulance = `${import.meta.env.BASE_URL}assets/d6f75.svg`;
const imgQuickFlask = `${import.meta.env.BASE_URL}assets/fa4c1.svg`;

const services = [
  "Консультация аллерголога первичная в амбулатории",
  "Консультация аллерголога по стоматологическим материалам повторная с оценкой стоматологической пробы",
  "Аллерген-специфическая иммунотерапия (АСИТ) (1 процедура у специалиста)",
  "Аллергопробы (1 проба)",
  "Определение оксида азота в выдыхаемом воздухе",
  "Проведение аллерген-специфической иммунотерапии (АСИТ) подкожной (1 процедура) в амбулатории",
  "Тест с аутологичной сывороткой в амбулатории",
  "Установка аппликационного теста со стоматологическими материалами (независимо от вида материала)",
  "Эндоназальный тест с аллергеном (включая стоимость аллергена)",
];

const specializations = [
  "Алгология", "Аллергология", "Анастезиология", "Аритмология", "Венерология",
  "Гастроэнтерология", "Гематология", "Герниология", "Гинекология", "Гирудотерапия",
  "Дерматология", "Диетология", "Иммунология", "Имплантология", "Инфекционные заболевания",
  "Кардиология", "Клиническая психология", "Компьютерная томография", "Косметология",
  "ЛОР - хирургия", "Логопедия", "Маммология-онкология", "Мануальная терапия", "Массаж",
  "Медицинский педикюр и маникюр",
];

const clinics = [
  "Ленская ул., д.17",
  "Большой Сампсониевский пр., д.",
  "Богатырский пр., д. 49, к. 1",
  "Брянцева ул., д. 13, к. 1",
  "Валерия Гаврилина ул., д. 11, к.1",
  "Гастелло ул., д. 22",
  "Гражданский пр., д. 92, к. 1",
  "Дальневосточный пр., д. 33, к.1",
  "Кима пр., д. 28",
  "Коллонтай ул., д. 4",
  "Коломяжский пр., д. 28",
  "Маршака пр., д. 4",
  "Маршала Казакова ул., д.72, корп.1",
  "Моравский пер., д. 3, к. 2",
  "Пограничника Гарькавого ул., д. 15, к. 3",
];

const specialists = [
  {
    id: 0,
    name: "Иванов Иван Иванович",
    specialty: "Уролог, Нейроуролог, Руководитель сектора нейроурологии",
    experience: "Стаж: 21 год",
    price: "4 150 ₽",
    times: ["10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00"],
  },
  ...Array.from({ length: 3 }, (_, index) => ({
    id: index + 1,
    name: "Петров Иван Иванович",
    specialty: "Уролог, Нейроуролог, Руководитель сектора нейроурологии",
    experience: "Стаж: 21 год",
    price: "4 150 ₽",
    times: ["10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00"],
  })),
];

const weekDayLabels = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

function addDays(date: Date, days: number) {
  const nextDate = new Date(date);
  nextDate.setDate(nextDate.getDate() + days);
  return nextDate;
}

function startOfWeek(date: Date) {
  const start = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const day = start.getDay();
  start.setDate(start.getDate() - (day === 0 ? 6 : day - 1));
  return start;
}

function isSameDay(left: Date, right: Date) {
  return left.getFullYear() === right.getFullYear()
    && left.getMonth() === right.getMonth()
    && left.getDate() === right.getDate();
}

function formatMonthYear(date: Date) {
  const label = date.toLocaleDateString("ru-RU", { month: "long", year: "numeric" });
  return label.charAt(0).toUpperCase() + label.slice(1);
}

function formatAppointmentDate(date: Date) {
  return date.toLocaleDateString("ru-RU", { day: "numeric", month: "long" });
}

const quickRoutes = [
  { label: "Выбрать специалиста", icon: imgRouteSpecialist },
  { label: "Ближайшая запись", icon: imgCalendarDots },
  { label: "Сдать анализы", icon: imgFlask },
  { label: "Выбрать услугу", icon: imgHandHeart },
  { label: "Выездные услуги", icon: imgRouteAmbulance },
  { label: "Вакцинация от чумы", icon: imgRouteSyringe },
  { label: "Спортивный врач", icon: imgRouteBarbell },
  { label: "Стоматолог", icon: imgRouteTooth },
];

type SheetTab = "spec" | "service" | "analysis";

function BottomSheet({
  open,
  kind,
  onClose,
  onSpecializationSelect,
  onServiceSelect,
  selectedSpecialization,
  selectedClinics,
  onClinicToggle,
  onSpecialistSelect,
  showClinicContinueAction,
  guidedServiceSelection,
}: {
  open: boolean;
  kind: SheetKind | null;
  onClose: () => void;
  onSpecializationSelect?: (specialization: string) => void;
  onServiceSelect?: (service: string) => void;
  selectedSpecialization: string;
  selectedClinics: string[];
  onClinicToggle: (clinic: string) => void;
  onSpecialistSelect: (specialist: string, time: string, date: Date) => void;
  showClinicContinueAction: boolean;
  guidedServiceSelection: boolean;
}) {
  const [activeTab, setActiveTab] = useState<SheetTab>("spec");
  const [clinicView, setClinicView] = useState<"list" | "map">("list");
  const [weekIndex, setWeekIndex] = useState(0);
  const [selectedDate, setSelectedDate] = useState(() => new Date());
  const [query, setQuery] = useState("");
  const today = new Date();
  const firstWeekStart = startOfWeek(today);
  const weeks = Array.from({ length: 8 }, (_, index) =>
    Array.from({ length: 7 }, (__, dayIndex) => addDays(firstWeekStart, index * 7 + dayIndex)),
  );
  const visibleWeek = weeks[weekIndex];

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    if (open) {
      setQuery("");
      if (kind === "service" && guidedServiceSelection && !selectedSpecialization) {
        setActiveTab("spec");
      }
    }
  }, [guidedServiceSelection, kind, open, selectedSpecialization]);

  // Reset search when tab changes
  const handleTabChange = (tab: SheetTab) => { setActiveTab(tab); setQuery(""); };
  const handleServiceItemSelect = (item: string) => {
    if (guidedServiceSelection && activeTab === "spec") {
      onSpecializationSelect?.(item);
      setActiveTab("service");
      setQuery("");
      return;
    }

    if (activeTab === "service") {
      onServiceSelect?.(item);
    }
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col transition-all duration-300 md:items-center md:justify-center md:p-6 ${open ? "pointer-events-auto" : "pointer-events-none"}`}
    >
      <div className={`hidden md:block absolute inset-0 bg-black/40 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`} />
      {/* Sheet */}
      <div
        className={`relative bg-white w-full h-dvh flex flex-col transition-transform duration-300 ease-out md:h-auto md:max-h-[80dvh] md:max-w-2xl md:rounded-[32px] md:shadow-2xl ${open ? "translate-y-0 md:opacity-100" : "translate-y-full md:opacity-0"}`}
      >
        {/* Close button — always visible */}
        <div className="flex-none flex items-center justify-end px-3 pt-4 pb-2">
          <button
            className="bg-[#f6f7f9] flex items-center justify-center p-[10px] rounded-[12px] hover:bg-[#eceef2] transition-colors"
            onClick={onClose}
          >
            <img alt="Close" className="w-5 h-5" src={imgXIcon} />
          </button>
        </div>

        {kind === "service" && (
          <>
            {/* Fixed header — tabs + search */}
            <div className="flex-none bg-white flex flex-col gap-4 px-3 pb-2">
              <div className="bg-[#f6f7f9] flex gap-1 items-center p-1 rounded-[12px] w-full">
                {(["spec", "service", "analysis"] as SheetTab[]).map((tab) => {
                  const label = tab === "spec" ? "Специализации" : tab === "service" ? "Услуги" : "Анализы";
                  const disabled = guidedServiceSelection
                    && (tab === "analysis" || (tab === "service" && !selectedSpecialization));
                  return (
                    <button
                      key={tab}
                      type="button"
                      disabled={disabled}
                      onClick={() => handleTabChange(tab)}
                      className={`flex flex-1 items-center justify-center px-[10px] py-[6px] rounded-[8px] transition-colors ${activeTab === tab ? "bg-white" : ""} ${disabled ? "cursor-not-allowed opacity-40" : ""}`}
                    >
                      <span className={`font-medium text-[16px] leading-[24px] whitespace-nowrap ${activeTab === tab ? "text-[#1f2229]" : "text-[#69788e]"}`} style={{ fontFamily: "Inter" }}>
                        {label}
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className="bg-[#f6f7f9] flex items-center gap-1 px-3 py-[10px] rounded-[12px] w-full">
                <img alt="" className="w-5 h-5 shrink-0" src={imgMagnifyingGlass} />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={activeTab === "spec" ? "Введите название специализации" : activeTab === "service" ? "Введите название услуги" : "Введите название анализа"}
                  className="bg-transparent flex-1 font-normal text-[16px] leading-[24px] text-[#1f2229] placeholder-[#69788e] outline-none min-w-0"
                  style={{ fontFamily: "Inter" }}
                />
                {query && (
                  <button onClick={() => setQuery("")} className="shrink-0 opacity-50 hover:opacity-100 transition-opacity">
                    <img alt="Clear" className="w-4 h-4" src={imgXIcon} />
                  </button>
                )}
              </div>
            </div>
            {/* Scrollable list */}
            <div className="flex-1 overflow-y-auto">
              <div className="flex flex-col gap-0.5 px-3 py-2">
                {(() => {
                  const list = activeTab === "service" ? services : specializations;
                  const filtered = query.trim() ? list.filter((i) => i.toLowerCase().includes(query.toLowerCase())) : list;
                  return filtered.length > 0 ? filtered.map((item) => (
                    <button
                      key={item}
                      onClick={() => handleServiceItemSelect(item)}
                      className="bg-white flex items-center px-3 py-[10px] rounded-[12px] w-full text-left hover:bg-[#f6f7f9] transition-colors"
                    >
                      <span className="font-medium text-[16px] leading-[24px] text-[#1f2229]" style={{ fontFamily: "Inter" }}>{item}</span>
                    </button>
                  )) : (
                    <p className="font-normal text-[16px] leading-[24px] text-[#69788e] px-3 py-[10px]" style={{ fontFamily: "Inter" }}>Ничего не найдено</p>
                  );
                })()}
              </div>
            </div>
          </>
        )}

        {kind === "clinic" && (
          <>
            <div className="flex-none bg-[#fefefe] px-3 pb-2">
              <div className="flex w-full items-center gap-1 rounded-[12px] bg-[#f6f7f9] p-1">
                {(["list", "map"] as const).map((view) => (
                  <button
                    type="button"
                    key={view}
                    onClick={() => setClinicView(view)}
                    className={`flex min-w-0 flex-1 items-center justify-center rounded-[8px] px-[10px] py-[6px] ${
                      clinicView === view ? "bg-[#fefefe]" : ""
                    }`}
                  >
                    <span
                      className={`whitespace-nowrap text-[16px] font-medium leading-6 ${
                        clinicView === view ? "text-[#1f2229]" : "text-[#69788e]"
                      }`}
                      style={{ fontFamily: '"Inter:Medium", Inter, sans-serif' }}
                    >
                      {view === "list" ? "Списком" : "На карте"}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-3 pb-8">
              {clinicView === "list" && (
                <div className="flex flex-col gap-0.5">
                  {clinics.map((clinic) => {
                    const checked = selectedClinics.includes(clinic);

                    return (
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        key={clinic}
                        onClick={() => onClinicToggle(clinic)}
                        className="flex w-full items-start gap-2 rounded-[12px] bg-[#fefefe] px-3 py-[10px] text-left"
                      >
                        <span className="flex shrink-0 items-center justify-center py-0.5">
                          <span
                            className={`flex h-5 w-5 items-center justify-center rounded-[4px] border-[1.5px] ${
                              checked ? "border-[#1f2229] bg-[#1f2229]" : "border-[#d2d4d9]"
                            }`}
                          >
                            {checked && (
                              <svg width="12" height="9" viewBox="0 0 12 9" fill="none" aria-hidden="true">
                                <path
                                  d="M1 4L4.5 7.5L11 1"
                                  stroke="white"
                                  strokeWidth="1.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            )}
                          </span>
                        </span>
                        <span
                          className="min-w-0 flex-1 text-[16px] font-medium leading-6 text-[#1f2229]"
                          style={{ fontFamily: '"Inter:Medium", Inter, sans-serif' }}
                        >
                          {clinic}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
            {showClinicContinueAction && selectedClinics.length > 0 && (
              <div className="flex-none bg-white px-3 pb-4 pt-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex w-full items-center justify-center rounded-[18px] bg-black px-6 py-4 text-center text-[14px] font-medium leading-5 text-white"
                  style={{ fontFamily: '"Inter:Medium", Inter, sans-serif' }}
                >
                  Продолжить
                </button>
              </div>
            )}
          </>
        )}

        {kind === "specialist" && (
          <>
            <div className="flex-none bg-white px-3 pb-4">
              <div className="flex items-center gap-2">
                <label className="flex min-w-0 flex-1 items-center gap-2 rounded-[12px] border-0 bg-[#f6f7f9] px-3 py-[10px]">
                  <img alt="" className="h-5 w-5 shrink-0" src={imgMagnifyingGlass} />
                  <input
                    type="text"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Введите имя врача"
                    className="min-w-0 flex-1 bg-transparent text-[14px] font-normal leading-5 text-black outline-none placeholder:text-[#999]"
                    style={{ fontFamily: '"Inter:Regular", Inter, sans-serif' }}
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      className="shrink-0"
                      aria-label="Очистить поиск"
                    >
                      <img alt="" className="h-5 w-5" src={imgSheetXIcon} />
                    </button>
                  )}
                </label>
                <button
                  type="button"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] border-0 bg-[#f6f7f9] transition-colors hover:bg-[#eceef2]"
                  aria-label="Фильтры специалистов"
                >
                  <img alt="" className="h-5 w-5" src={imgFilter} />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-3 pb-8">
              <div className="flex flex-col gap-8">
                <div className="flex flex-col items-center gap-3">
                  <p
                    className="text-[16px] font-semibold leading-6 text-black"
                    style={{ fontFamily: '"Inter:Medium", Inter, sans-serif' }}
                  >
                    {formatMonthYear(visibleWeek[3])}
                  </p>
                  <div
                    className="flex w-full snap-x snap-mandatory overflow-x-auto"
                    onScroll={(event) => {
                      const width = event.currentTarget.clientWidth;
                      if (width > 0) {
                        const nextWeekIndex = Math.round(event.currentTarget.scrollLeft / width);
                        if (nextWeekIndex !== weekIndex) {
                          setWeekIndex(nextWeekIndex);
                          setSelectedDate(addDays(today, nextWeekIndex * 7));
                        }
                      }
                    }}
                  >
                    {weeks.map((week, index) => (
                      <div
                        key={week[0].toISOString()}
                        className="flex w-full shrink-0 snap-start items-center justify-between"
                        aria-label={`Неделя ${index + 1}`}
                      >
                        {week.map((date, dayIndex) => {
                          const isSelected = isSameDay(date, selectedDate);

                          return (
                            <button
                              type="button"
                              key={date.toISOString()}
                              className="flex flex-col items-center gap-0.5"
                              onClick={() => setSelectedDate(date)}
                              aria-label={date.toLocaleDateString("ru-RU", {
                                weekday: "long",
                                day: "numeric",
                                month: "long",
                              })}
                            >
                              <span
                                className="text-center text-[12px] font-normal leading-4 tracking-[0.2px] text-[#69788e]"
                                style={{ fontFamily: '"Inter:Regular", Inter, sans-serif' }}
                              >
                                {weekDayLabels[dayIndex]}
                              </span>
                              <span
                                className={`flex h-[30px] w-[30px] items-center justify-center rounded-full text-center text-[16px] font-medium leading-6 ${
                                  isSelected ? "bg-[#1f1f1f] text-white" : "text-[#69788e]"
                                }`}
                                style={{ fontFamily: '"Inter:Medium", Inter, sans-serif' }}
                              >
                                {date.getDate()}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </div>

              {(() => {
                const normalizedQuery = query.trim().toLowerCase();
                const filtered = normalizedQuery
                  ? specialists.filter(({ name, specialty }) =>
                      `${name} ${specialty}`.toLowerCase().includes(normalizedQuery),
                    )
                  : specialists;

                return filtered.length > 0 ? (
                  <div className="flex flex-col items-center gap-6">
                    {filtered.map((specialist) => (
                      <article
                        key={specialist.id}
                        className="flex w-full flex-col items-center gap-4"
                      >
                        <div className="flex w-full flex-col items-start gap-3">
                          <div className="flex w-full items-start justify-between">
                            <div className="flex h-[148px] w-[148px] shrink-0 items-center justify-center overflow-hidden rounded-[32px] bg-[#f6f7f9]">
                              <img alt="" src={imgSpecialistPlaceholder} />
                            </div>
                            <span
                              className="shrink-0 rounded-[12px] bg-[#1f1f1f] px-2 py-1.5 text-[14px] font-medium leading-5 text-white"
                              style={{ fontFamily: '"Inter:Medium", Inter, sans-serif' }}
                            >
                              {specialist.price}
                            </span>
                          </div>
                          <div className="flex w-full flex-col items-start gap-0.5 px-2">
                            <p
                              className="w-full text-[14px] font-medium leading-5 text-black"
                              style={{ fontFamily: '"Inter:Medium", Inter, sans-serif' }}
                            >
                              {specialist.name}
                            </p>
                            <p
                              className="w-full text-[12px] font-normal leading-4 tracking-[0.2px] text-black"
                              style={{ fontFamily: '"Inter:Regular", Inter, sans-serif' }}
                            >
                              {specialist.specialty}
                            </p>
                            <div className="flex items-center gap-1 pt-1">
                              <img alt="" className="h-4 w-4 shrink-0" src={imgExperience} />
                              <span
                                className="whitespace-nowrap text-[12px] font-medium leading-4 tracking-[0.2px] text-[#69788e]"
                                style={{ fontFamily: '"Inter:Medium", Inter, sans-serif' }}
                              >
                                {specialist.experience}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex w-full flex-wrap items-start gap-2">
                          {specialist.times.map((time) => (
                            <button
                              type="button"
                              key={time}
                              onClick={() => onSpecialistSelect(specialist.name, time, selectedDate)}
                              className="shrink-0 rounded-[12px] bg-[#f6f7f9] px-4 py-3 text-center text-[14px] font-medium leading-5 text-black transition-colors hover:bg-[#eceef2]"
                              style={{ fontFamily: '"Inter:Medium", Inter, sans-serif' }}
                            >
                              {time}
                            </button>
                          ))}
                        </div>
                      </article>
                    ))}
                  </div>
                ) : (
                  <p
                    className="px-2 py-[10px] text-[16px] font-normal leading-6 text-[#69788e]"
                    style={{ fontFamily: '"Inter:Regular", Inter, sans-serif' }}
                  >
                    Ничего не найдено
                  </p>
                );
              })()}
              </div>
            </div>
          </>
        )}

        {kind === "routes" && (
          <div className="flex-1 overflow-y-auto">
            <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 py-6">
              {quickRoutes.map(({ label, icon }) => (
                <button
                  type="button"
                  key={label}
                  className="flex w-full items-center gap-2 rounded-[32px] bg-white px-4 text-left transition-colors hover:bg-[#f6f7f9]"
                >
                  <span className="flex min-w-0 flex-1 items-center gap-2">
                    <span className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[12px] bg-[#f6f7f9]">
                      <img alt="" className="h-6 w-6" src={icon} />
                    </span>
                    <span
                      className="min-w-0 flex-1 break-words text-[16px] font-medium leading-6 text-black"
                      style={{ fontFamily: '"Inter:Medium", Inter, sans-serif' }}
                    >
                      {label}
                    </span>
                  </span>
                  <img alt="" className="h-6 w-6 shrink-0" src={imgRouteChevron} />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

type SheetKind = "service" | "clinic" | "specialist" | "routes";

type SelectedAppointment = {
  specialist: string;
  time: string;
  date: Date;
};

export default function Version2({ progressiveServiceSelection = false }: { progressiveServiceSelection?: boolean }) {
  const [activeTab, setActiveTab] = useState<"adult" | "child">("adult");
  const [dmsChecked, setDmsChecked] = useState(false);
  const [sheetKind, setSheetKind] = useState<SheetKind | null>(null);
  const [selectedSpecialization, setSelectedSpecialization] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [selectedClinics, setSelectedClinics] = useState<string[]>([]);
  const [selectedAppointment, setSelectedAppointment] = useState<SelectedAppointment | null>(null);
  const sheetOpen = sheetKind !== null;
  const setSheetOpen = (open: boolean) => { if (!open) setSheetKind(null); };
  const handleSpecializationSelect = (specialization: string) => {
    setSelectedSpecialization(specialization);
    setSelectedService("");
    setSelectedClinics([]);
    setSelectedAppointment(null);
  };
  const handleServiceSelect = (service: string) => {
    if (progressiveServiceSelection && !selectedSpecialization) return;
    setSelectedService(service);
    setSelectedClinics([]);
    setSelectedAppointment(null);
    setSheetKind(null);
  };
  const handleClinicToggle = (clinic: string) => {
    setSelectedAppointment(null);
    setSelectedClinics((current) =>
      current.includes(clinic)
        ? current.filter((selectedClinic) => selectedClinic !== clinic)
        : [...current, clinic],
    );
  };
  const handleSpecialistSelect = (specialist: string, time: string, date: Date) => {
    setSelectedAppointment({ specialist, time, date });
    setSheetKind(null);
  };

  return (
    <PageContent>
      <section className="w-full px-4 max-w-2xl md:max-w-6xl mx-auto">
        <div className="flex flex-col gap-4 items-center w-full pt-[60px] pb-4 px-0 md:grid md:grid-cols-2 md:gap-16 md:items-center">
          <div className="flex flex-col gap-4 items-center w-full md:items-start">
          {/* Title */}
          <h1
            className="font-bold text-[32px] md:text-[48px] leading-[1.25] text-black text-center tracking-[-0.6px] w-full"
            style={{ fontFamily: "Inter" }}
          >
            Мы заботимся<br />о вашем здоровье
          </h1>

          {/* Tabs + Checkbox */}
          <div className="flex flex-col gap-3 items-start w-full px-5">
            {/* Tabs */}
            <div className="bg-[#eceef2] flex gap-1 items-center p-1 rounded-[12px] w-full">
              <button
                className={`flex flex-1 gap-2 items-center justify-center px-[10px] py-[6px] rounded-[8px] transition-colors ${activeTab === "adult" ? "bg-white" : ""}`}
                onClick={() => setActiveTab("adult")}
              >
                <img alt="" className="w-6 h-6 shrink-0" src={imgUserIcon} />
                <span
                  className={`font-medium text-[16px] leading-[24px] whitespace-nowrap ${activeTab === "adult" ? "text-[#1f2229]" : "text-[#69788e]"}`}
                  style={{ fontFamily: "Inter" }}
                >
                  Взрослый
                </span>
              </button>
              <button
                className={`flex flex-1 gap-2 items-center justify-center px-[10px] py-[6px] rounded-[8px] transition-colors ${activeTab === "child" ? "bg-white" : ""}`}
                onClick={() => setActiveTab("child")}
              >
                <img alt="" className="w-6 h-6 shrink-0" src={imgPersonIcon} />
                <span
                  className={`font-medium text-[16px] leading-[24px] whitespace-nowrap ${activeTab === "child" ? "text-[#1f2229]" : "text-[#69788e]"}`}
                  style={{ fontFamily: "Inter" }}
                >
                  Ребёнок
                </span>
              </button>
            </div>

            {/* Checkbox */}
            <button
              className="flex gap-2 items-center"
              onClick={() => setDmsChecked((v) => !v)}
            >
              <div
                className={`w-5 h-5 rounded-[6px] border-[1.5px] shrink-0 flex items-center justify-center transition-colors ${dmsChecked ? "bg-black border-black" : "border-[#d2d3d5]"}`}
              >
                {dmsChecked && (
                  <svg width="12" height="9" viewBox="0 0 12 9" fill="none">
                    <path d="M1 4L4.5 7.5L11 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </div>
              <span className="font-medium text-[14px] leading-[20px] text-black" style={{ fontFamily: "Inter" }}>
                Использовать полис ДМС
              </span>
            </button>
          </div>

          {/* InputCard */}
          <div className="bg-white flex flex-col items-center p-5 rounded-[38px] w-full">
            <div className="flex flex-col gap-2 w-full">
              {/* Service input */}
              {selectedService ? (
                <div className="flex h-[61px] w-full items-center justify-between rounded-[18px] border border-[#efefef] bg-[#fefefe] py-[7px] pl-4 pr-3">
                  <button
                    type="button"
                    className="flex min-w-0 flex-1 items-center gap-3 text-left"
                    onClick={() => setSheetKind("service")}
                  >
                    <img alt="" className="h-6 w-6 shrink-0" src={`${import.meta.env.BASE_URL}assets/5df9c.svg`} />
                    <span className="flex min-w-0 flex-1 flex-col items-start justify-center">
                      <span
                        className="w-full truncate text-[12px] font-normal leading-[18px] text-[#69788e]"
                        style={{ fontFamily: '"Inter:Regular", Inter, sans-serif' }}
                      >
                        {progressiveServiceSelection ? selectedSpecialization : "Специализация"}
                      </span>
                      <span
                        className="w-full truncate text-[16px] font-medium leading-6 text-[#1f2229]"
                        style={{ fontFamily: '"Inter:Medium", Inter, sans-serif' }}
                      >
                        {selectedService}
                      </span>
                    </span>
                  </button>
                  <button
                    type="button"
                    className="mr-0.5 flex shrink-0 items-center rounded-full bg-[#f6f7f9] p-1 transition-colors hover:bg-[#eceef2]"
                    onClick={() => {
                      setSelectedSpecialization("");
                      setSelectedService("");
                      setSelectedClinics([]);
                      setSelectedAppointment(null);
                    }}
                    aria-label="Очистить выбранную услугу"
                  >
                    <img alt="" className="h-2 w-2" src={`${import.meta.env.BASE_URL}assets/56290.svg`} />
                  </button>
                </div>
              ) : (
                <button
                  className="bg-[#f6f7f9] border border-[#f6f7f9] flex items-center justify-between px-4 py-[18px] rounded-[18px] w-full text-left"
                  onClick={() => setSheetKind("service")}
                >
                  <div className="flex gap-3 items-center">
                    <img alt="" className="w-6 h-6 shrink-0" src={imgServiceIcon} />
                    <span className="font-medium text-[16px] leading-[24px] text-[#69788e]" style={{ fontFamily: "Inter" }}>
                      Выберите услугу
                    </span>
                  </div>
                </button>
              )}

              {/* Divider */}
              {!progressiveServiceSelection && (
                <div className="flex gap-3 items-center w-full">
                  <div className="bg-[#f6f7f9] flex-1 h-px rounded-full" />
                  <span className="font-normal text-[12px] leading-[16px] tracking-[0.2px] text-[#69788e] text-center" style={{ fontFamily: "Inter" }}>или</span>
                  <div className="bg-[#f6f7f9] flex-1 h-px rounded-full" />
                </div>
              )}

              {/* Clinic input */}
              {progressiveServiceSelection && selectedService && (
                selectedClinics.length > 0 ? (
                  <div className="flex h-[61px] w-full items-center justify-between rounded-[18px] border border-[#efefef] bg-[#fefefe] py-[7px] pl-4 pr-3">
                    <button
                      type="button"
                      className="flex min-w-0 flex-1 items-center gap-3 text-left"
                      onClick={() => setSheetKind("clinic")}
                    >
                      <img alt="" className="h-6 w-6 shrink-0" src={imgClinicIcon} />
                      <span
                        className="min-w-0 flex-1 truncate text-[16px] font-medium leading-6 text-[#1f2229]"
                        style={{ fontFamily: '"Inter:Medium", Inter, sans-serif' }}
                      >
                        {selectedClinics.length === 1
                          ? selectedClinics[0]
                          : `Выбрано ${selectedClinics.length} клиник`}
                      </span>
                    </button>
                    <button
                      type="button"
                      className="mr-0.5 flex shrink-0 items-center rounded-full bg-[#f6f7f9] p-1 transition-colors hover:bg-[#eceef2]"
                      onClick={() => {
                        setSelectedClinics([]);
                        setSelectedAppointment(null);
                      }}
                      aria-label="Очистить выбранные клиники"
                    >
                      <img alt="" className="h-2 w-2" src={`${import.meta.env.BASE_URL}assets/56290.svg`} />
                    </button>
                  </div>
                ) : (
                  <button
                    className="bg-[#f6f7f9] border border-[#f6f7f9] flex items-center justify-between px-4 py-[18px] rounded-[18px] w-full text-left"
                    onClick={() => setSheetKind("clinic")}
                  >
                    <div className="flex gap-3 items-center">
                      <img alt="" className="w-6 h-6 shrink-0" src={imgClinicIcon} />
                      <span className="font-medium text-[16px] leading-[24px] text-[#69788e]" style={{ fontFamily: "Inter" }}>
                        Выберите клинику
                      </span>
                    </div>
                  </button>
                )
              )}

              {/* Specialist input */}
              {(!progressiveServiceSelection || selectedClinics.length > 0) && (
                selectedAppointment ? (
                  <div className="flex h-[61px] w-full items-center justify-between rounded-[18px] border border-[#efefef] bg-[#fefefe] py-[7px] pl-4 pr-3">
                    <button
                      type="button"
                      className="flex min-w-0 flex-1 items-center gap-3 text-left"
                      onClick={() => setSheetKind("specialist")}
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center bg-transparent">
                        <span
                          aria-hidden="true"
                          className="block h-6 w-6 bg-[#69788e]"
                          style={{
                            WebkitMask: `url(${imgSpecialistPlaceholder}) center / 24px 24px no-repeat`,
                            mask: `url(${imgSpecialistPlaceholder}) center / 24px 24px no-repeat`,
                          }}
                        />
                      </span>
                      <span className="flex min-w-0 flex-1 flex-col items-start justify-center">
                        <span
                          className="w-full truncate text-[12px] font-normal leading-[18px] text-[#69788e]"
                          style={{ fontFamily: '"Inter:Regular", Inter, sans-serif' }}
                        >
                          {selectedAppointment.time}, {formatAppointmentDate(selectedAppointment.date)}
                        </span>
                        <span
                          className="w-full truncate text-[16px] font-medium leading-6 text-[#1f2229]"
                          style={{ fontFamily: '"Inter:Medium", Inter, sans-serif' }}
                        >
                          {selectedAppointment.specialist}
                        </span>
                      </span>
                    </button>
                    <button
                      type="button"
                      className="mr-0.5 flex shrink-0 items-center rounded-full bg-[#f6f7f9] p-1 transition-colors hover:bg-[#eceef2]"
                      onClick={() => setSelectedAppointment(null)}
                      aria-label="Очистить выбранного специалиста"
                    >
                      <img alt="" className="h-2 w-2" src={`${import.meta.env.BASE_URL}assets/56290.svg`} />
                    </button>
                  </div>
                ) : (
                  <button
                    className="bg-[#f6f7f9] border border-[#f6f7f9] flex items-center justify-between px-4 py-[18px] rounded-[18px] w-full text-left"
                    onClick={() => setSheetKind("specialist")}
                  >
                    <div className="flex gap-x-2 gap-y-3 items-center">
                      <img alt="" className="w-6 h-6 shrink-0" src={imgSpecialistIcon} />
                      <span className="font-medium text-[16px] leading-[24px] text-[#69788e]" style={{ fontFamily: "Inter" }}>
                        Выберите специалиста
                      </span>
                    </div>
                  </button>
                )
              )}
            </div>
            {progressiveServiceSelection
              && selectedService
              && selectedClinics.length > 0
              && selectedAppointment && (
                <button
                  type="button"
                  className="mt-4 flex w-full items-center justify-center rounded-[18px] bg-black px-6 py-4"
                >
                  <span
                    className="whitespace-nowrap text-center text-[16px] font-medium leading-6 text-white"
                    style={{ fontFamily: '"Inter:Medium", Inter, sans-serif' }}
                  >
                    Записаться
                  </span>
                </button>
              )}
          </div>
          </div>
          <div className="hidden md:flex w-full">
            <div className="aspect-square rounded-[42px] w-full bg-[#ebebeb] flex items-center justify-center overflow-hidden">
              <img alt="" className="w-16 h-16 opacity-40" src={imgImageSquare3} />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="w-full px-4 pb-[60px] max-w-2xl md:max-w-6xl mx-auto">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-4 md:grid md:grid-cols-3 md:items-stretch">
            {/* Top row — 2 cards */}
            <div className="flex items-start gap-4 md:contents">
              <div className="flex flex-1 flex-col items-end rounded-[32px] bg-white p-5">
                <div className="flex w-full flex-col items-start justify-center gap-2">
                  <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[12px] bg-[#f6f7f9]">
                    <img alt="" src={progressiveServiceSelection ? `${import.meta.env.BASE_URL}assets/bc0ba.svg` : imgQuickSpecialist} />
                  </div>
                  <p
                    className="w-full text-[16px] font-medium leading-6 text-black"
                    style={{ fontFamily: '"Inter:Medium", Inter, sans-serif' }}
                  >
                    {progressiveServiceSelection ? <>Список<br />врачей</> : "Выбрать специалиста"}
                  </p>
                </div>
              </div>
              <div className="flex flex-1 self-stretch flex-col items-end rounded-[32px] bg-white p-5">
                <div className="flex w-full flex-col items-start justify-center gap-2">
                  <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[12px] bg-[#f6f7f9]">
                    <img alt="" src={imgQuickAmbulance} />
                  </div>
                  <p
                    className="w-full text-[16px] font-medium leading-6 text-black"
                    style={{ fontFamily: '"Inter:Medium", Inter, sans-serif' }}
                  >
                    Выездные услуги
                  </p>
                </div>
              </div>
            </div>
            {/* Wide card */}
            <div className="flex w-full flex-col items-end rounded-[32px] bg-white py-5 pl-5 pr-10">
              <div className="flex w-full items-center gap-2">
                <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[12px] bg-[#f6f7f9]">
                  <img alt="" src={imgQuickFlask} />
                </div>
                <p
                  className="shrink-0 whitespace-nowrap text-[16px] font-medium leading-6 text-black"
                  style={{ fontFamily: '"Inter:Medium", Inter, sans-serif' }}
                >
                  Сдать анализы
                </p>
              </div>
            </div>
          </div>

          {/* "All routes" button */}
          <button
            className="bg-[#eceef2] flex gap-1 items-center justify-center px-7 py-3.5 rounded-[18px] w-full md:w-fit md:self-center hover:bg-[#e2e4e8] transition-colors"
            onClick={() => setSheetKind("routes")}
          >
            <span className="font-medium text-[16px] leading-[24px] text-black text-center" style={{ fontFamily: "Inter" }}>Все быстрые маршруты</span>
            <img alt="" className="w-6 h-6" src={imgChevronRight} />
          </button>
        </div>
      </section>

      <BottomSheet
        open={sheetOpen}
        kind={sheetKind}
        onClose={() => setSheetOpen(false)}
        onSpecializationSelect={progressiveServiceSelection ? handleSpecializationSelect : undefined}
        onServiceSelect={progressiveServiceSelection ? handleServiceSelect : undefined}
        selectedSpecialization={selectedSpecialization}
        selectedClinics={selectedClinics}
        onClinicToggle={handleClinicToggle}
        onSpecialistSelect={handleSpecialistSelect}
        showClinicContinueAction={progressiveServiceSelection}
        guidedServiceSelection={progressiveServiceSelection}
      />
    </PageContent>
  );
}
