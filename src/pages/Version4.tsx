import { PageContent, imgImageSquare3 } from "./VersionPage";

export default function Version4() {
  return (
    <PageContent>
      <section className="w-full">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row md:items-center gap-10 md:gap-16">
          <div className="flex flex-col gap-6 md:gap-8 flex-1">
            <h1
              className="font-bold text-[32px] md:text-[48px] lg:text-[56px] leading-[1.2] text-black tracking-[-0.6px] text-center md:text-left"
              style={{ fontFamily: "Inter" }}
            >
              Мы заботимся<br />о вашем здоровье
            </h1>
            <p
              className="font-normal text-[16px] md:text-[18px] leading-[24px] md:leading-[28px] text-[#757474] max-w-lg text-center md:text-left"
              style={{ fontFamily: "Inter" }}
            >
              600+ врачей, 27 отделений, приём на дому и полный день хирургия в собственном операционном комплексе.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <button className="bg-black flex items-center justify-center px-7 py-3.5 rounded-[18px] hover:opacity-90 transition-opacity sm:w-auto">
                <span className="font-medium text-[16px] leading-[24px] text-white text-center" style={{ fontFamily: "Inter" }}>
                  Записаться онлайн
                </span>
              </button>
              <button className="bg-[#ebebeb] flex items-center justify-center px-7 py-3.5 rounded-[18px] hover:bg-[#e0e0e0] transition-colors sm:w-auto">
                <span className="font-medium text-[16px] leading-[24px] text-black text-center" style={{ fontFamily: "Inter" }}>
                  Выездные услуги
                </span>
              </button>
            </div>
          </div>
          <div className="hidden md:flex flex-1 max-w-md">
            <div className="aspect-square rounded-[42px] w-full bg-[#ebebeb] flex items-center justify-center overflow-hidden">
              <img alt="" className="w-16 h-16 opacity-40" src={imgImageSquare3} />
            </div>
          </div>
        </div>
      </section>
    </PageContent>
  );
}
