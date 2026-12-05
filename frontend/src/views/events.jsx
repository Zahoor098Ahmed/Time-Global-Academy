import { SiteLink } from "../interactions.jsx";

export default function Page() {
  return (
    <main className={"flex-1"}>
      <section className={"relative overflow-hidden border-b border-border bg-brand-surface"}>
        <div aria-hidden={"true"} className={"pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-cyan/20 blur-3xl"} />
        <div aria-hidden={"true"} className={"pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-brand-orange/15 blur-3xl"} />
        <div className={"relative mx-auto max-w-7xl px-6 py-14 sm:py-16"}>
          <p className={"text-xs font-semibold uppercase tracking-[0.18em] text-brand-cyan-ink"}>
            {"Events"}
          </p>
          <h1 className={"mt-3 max-w-3xl font-heading text-4xl font-extrabold leading-tight sm:text-5xl"}>
            {"Camps, workshops and competitions"}
          </h1>
          <p className={"mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground"}>
            {"Short, high-energy programmes where students build something real in a few days — and meet other kids who love the same things."}
          </p>
        </div>
      </section>
      <section className={"mx-auto max-w-7xl px-4 py-12 sm:px-6"}>
        <div className={"grid gap-6 sm:grid-cols-2 lg:grid-cols-3"}>
          <div className={"h-full"}>
            <div className={"flex h-full flex-col overflow-hidden rounded-4xl border border-border bg-card shadow-soft"}>
              <div className={"relative h-44"}>
                <img src={"/images/photo-1522202176988-66273c2fd55f-1200.jpg"} alt={"Parents' AI Evening"} className={"h-full w-full object-cover"} />
                <div className={"inline-flex items-center border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent shadow absolute left-4 top-4 rounded-full bg-brand-orange text-brand-orange-ink hover:bg-brand-orange/90"}>
                  {"Workshop"}
                </div>
              </div>
              <div className={"flex flex-1 flex-col p-5"}>
                <h2 className={"font-heading text-lg font-bold leading-snug"}>
                  {"Parents' AI Evening"}
                </h2>
                <p className={"mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground"}>
                  {"A frank session on what AI does to homework, screen time and safety — with live demos and open questions."}
                </p>
                <div className={"mt-4 space-y-1.5 text-xs text-muted-foreground"}>
                  <p className={"flex items-center gap-2"}>
                    <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-calendar-days h-3.5 w-3.5 shrink-0"}>
                      <path d={"M8 2v4"} />
                      <path d={"M16 2v4"} />
                      <rect width={"18"} height={"18"} x={"3"} y={"4"} rx={"2"} />
                      <path d={"M3 10h18"} />
                      <path d={"M8 14h.01"} />
                      <path d={"M12 14h.01"} />
                      <path d={"M16 14h.01"} />
                      <path d={"M8 18h.01"} />
                      <path d={"M12 18h.01"} />
                      <path d={"M16 18h.01"} />
                    </svg>
                    {"Dec 12, 2026"}
                    {" · "}
                    {"6:00 – 7:30 PM"}
                  </p>
                  <p className={"flex items-center gap-2"}>
                    <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-map-pin h-3.5 w-3.5 shrink-0"}>
                      <path d={"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"} />
                      <circle cx={"12"} cy={"10"} r={"3"} />
                    </svg>
                    {" "}
                    {"Online (Zoom)"}
                  </p>
                  <p className={"flex items-center gap-2"}>
                    <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-users h-3.5 w-3.5 shrink-0"}>
                      <path d={"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"} />
                      <circle cx={"9"} cy={"7"} r={"4"} />
                      <path d={"M22 21v-2a4 4 0 0 0-3-3.87"} />
                      <path d={"M16 3.13a4 4 0 0 1 0 7.75"} />
                    </svg>
                    {" "}
                    {"100"}
                    {" seats"}
                  </p>
                </div>
                <div className={"mt-auto flex items-center justify-between gap-3 pt-5"}>
                  <span className={"font-heading text-base font-bold"}>
                    {"Free"}
                  </span>
                  <SiteLink className={"inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 shadow h-8 px-3 text-xs rounded-full bg-brand-cyan text-brand-orange-ink hover:bg-brand-cyan/90"} href={"/admissions?course=Parents%27+AI+Evening&type=demo"}>
                    {"Register interest"}
                  </SiteLink>
                </div>
              </div>
            </div>
          </div>
          <div className={"h-full"}>
            <div className={"flex h-full flex-col overflow-hidden rounded-4xl border border-border bg-card shadow-soft"}>
              <div className={"relative h-44"}>
                <img src={"/images/photo-1531482615713-2afd69097998-1200.jpg"} alt={"Winter AI Bootcamp"} className={"h-full w-full object-cover"} />
                <div className={"inline-flex items-center border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent shadow absolute left-4 top-4 rounded-full bg-brand-orange text-brand-orange-ink hover:bg-brand-orange/90"}>
                  {"Bootcamp"}
                </div>
              </div>
              <div className={"flex flex-1 flex-col p-5"}>
                <h2 className={"font-heading text-lg font-bold leading-snug"}>
                  {"Winter AI Bootcamp"}
                </h2>
                <p className={"mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground"}>
                  {"Five mornings of AI tools, prompt craft and a final showcase project. Ages 10–14, no experience needed."}
                </p>
                <div className={"mt-4 space-y-1.5 text-xs text-muted-foreground"}>
                  <p className={"flex items-center gap-2"}>
                    <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-calendar-days h-3.5 w-3.5 shrink-0"}>
                      <path d={"M8 2v4"} />
                      <path d={"M16 2v4"} />
                      <rect width={"18"} height={"18"} x={"3"} y={"4"} rx={"2"} />
                      <path d={"M3 10h18"} />
                      <path d={"M8 14h.01"} />
                      <path d={"M12 14h.01"} />
                      <path d={"M16 14h.01"} />
                      <path d={"M8 18h.01"} />
                      <path d={"M12 18h.01"} />
                      <path d={"M16 18h.01"} />
                    </svg>
                    {"Dec 20, 2026"}
                    {" · "}
                    {"10:00 AM – 1:00 PM"}
                  </p>
                  <p className={"flex items-center gap-2"}>
                    <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-map-pin h-3.5 w-3.5 shrink-0"}>
                      <path d={"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"} />
                      <circle cx={"12"} cy={"10"} r={"3"} />
                    </svg>
                    {" "}
                    {"Time Global Tech Campus, Karachi"}
                  </p>
                  <p className={"flex items-center gap-2"}>
                    <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-users h-3.5 w-3.5 shrink-0"}>
                      <path d={"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"} />
                      <circle cx={"9"} cy={"7"} r={"4"} />
                      <path d={"M22 21v-2a4 4 0 0 0-3-3.87"} />
                      <path d={"M16 3.13a4 4 0 0 1 0 7.75"} />
                    </svg>
                    {" "}
                    {"24"}
                    {" seats"}
                  </p>
                </div>
                <div className={"mt-auto flex items-center justify-between gap-3 pt-5"}>
                  <span className={"font-heading text-base font-bold"}>
                    {"Rs 6,500"}
                  </span>
                  <SiteLink className={"inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 shadow h-8 px-3 text-xs rounded-full bg-brand-cyan text-brand-orange-ink hover:bg-brand-cyan/90"} href={"/admissions?course=Winter+AI+Bootcamp&type=demo"}>
                    {"Register interest"}
                  </SiteLink>
                </div>
              </div>
            </div>
          </div>
          <div className={"h-full"}>
            <div className={"flex h-full flex-col overflow-hidden rounded-4xl border border-border bg-card shadow-soft"}>
              <div className={"relative h-44"}>
                <img src={"/images/photo-1485827404703-89b55fcc595e-1200.jpg"} alt={"Robot Soccer Cup"} className={"h-full w-full object-cover"} />
                <div className={"inline-flex items-center border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent shadow absolute left-4 top-4 rounded-full bg-brand-orange text-brand-orange-ink hover:bg-brand-orange/90"}>
                  {"Competition"}
                </div>
              </div>
              <div className={"flex flex-1 flex-col p-5"}>
                <h2 className={"font-heading text-lg font-bold leading-snug"}>
                  {"Robot Soccer Cup"}
                </h2>
                <p className={"mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground"}>
                  {"Teams of two build and program a robot that plays football. Trophies, certificates and a very loud audience."}
                </p>
                <div className={"mt-4 space-y-1.5 text-xs text-muted-foreground"}>
                  <p className={"flex items-center gap-2"}>
                    <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-calendar-days h-3.5 w-3.5 shrink-0"}>
                      <path d={"M8 2v4"} />
                      <path d={"M16 2v4"} />
                      <rect width={"18"} height={"18"} x={"3"} y={"4"} rx={"2"} />
                      <path d={"M3 10h18"} />
                      <path d={"M8 14h.01"} />
                      <path d={"M12 14h.01"} />
                      <path d={"M16 14h.01"} />
                      <path d={"M8 18h.01"} />
                      <path d={"M12 18h.01"} />
                      <path d={"M16 18h.01"} />
                    </svg>
                    {"Jan 16, 2027"}
                    {" · "}
                    {"11:00 AM – 4:00 PM"}
                  </p>
                  <p className={"flex items-center gap-2"}>
                    <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-map-pin h-3.5 w-3.5 shrink-0"}>
                      <path d={"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"} />
                      <circle cx={"12"} cy={"10"} r={"3"} />
                    </svg>
                    {" "}
                    {"Time Global Tech Campus, Karachi"}
                  </p>
                  <p className={"flex items-center gap-2"}>
                    <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-users h-3.5 w-3.5 shrink-0"}>
                      <path d={"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"} />
                      <circle cx={"9"} cy={"7"} r={"4"} />
                      <path d={"M22 21v-2a4 4 0 0 0-3-3.87"} />
                      <path d={"M16 3.13a4 4 0 0 1 0 7.75"} />
                    </svg>
                    {" "}
                    {"60"}
                    {" seats"}
                  </p>
                </div>
                <div className={"mt-auto flex items-center justify-between gap-3 pt-5"}>
                  <span className={"font-heading text-base font-bold"}>
                    {"Free to watch"}
                  </span>
                  <SiteLink className={"inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 shadow h-8 px-3 text-xs rounded-full bg-brand-cyan text-brand-orange-ink hover:bg-brand-cyan/90"} href={"/admissions?course=Robot+Soccer+Cup&type=demo"}>
                    {"Register interest"}
                  </SiteLink>
                </div>
              </div>
            </div>
          </div>
          <div className={"h-full"}>
            <div className={"flex h-full flex-col overflow-hidden rounded-4xl border border-border bg-card shadow-soft"}>
              <div className={"relative h-44"}>
                <img src={"/images/photo-1503676260728-1c00da094a0b-1200.jpg"} alt={"Summer Code Camp 2027"} className={"h-full w-full object-cover"} />
                <div className={"inline-flex items-center border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent shadow absolute left-4 top-4 rounded-full bg-brand-orange text-brand-orange-ink hover:bg-brand-orange/90"}>
                  {"Summer Camp"}
                </div>
              </div>
              <div className={"flex flex-1 flex-col p-5"}>
                <h2 className={"font-heading text-lg font-bold leading-snug"}>
                  {"Summer Code Camp 2027"}
                </h2>
                <p className={"mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground"}>
                  {"Four weeks of coding, robotics and creative AI for ages 8–16. Early-bird seats open now."}
                </p>
                <div className={"mt-4 space-y-1.5 text-xs text-muted-foreground"}>
                  <p className={"flex items-center gap-2"}>
                    <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-calendar-days h-3.5 w-3.5 shrink-0"}>
                      <path d={"M8 2v4"} />
                      <path d={"M16 2v4"} />
                      <rect width={"18"} height={"18"} x={"3"} y={"4"} rx={"2"} />
                      <path d={"M3 10h18"} />
                      <path d={"M8 14h.01"} />
                      <path d={"M12 14h.01"} />
                      <path d={"M16 14h.01"} />
                      <path d={"M8 18h.01"} />
                      <path d={"M12 18h.01"} />
                      <path d={"M16 18h.01"} />
                    </svg>
                    {"Jun 15, 2027"}
                    {" · "}
                    {"9:00 AM – 12:00 PM, Mon–Thu"}
                  </p>
                  <p className={"flex items-center gap-2"}>
                    <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-map-pin h-3.5 w-3.5 shrink-0"}>
                      <path d={"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"} />
                      <circle cx={"12"} cy={"10"} r={"3"} />
                    </svg>
                    {" "}
                    {"Time Global Tech Campus, Karachi"}
                  </p>
                  <p className={"flex items-center gap-2"}>
                    <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-users h-3.5 w-3.5 shrink-0"}>
                      <path d={"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"} />
                      <circle cx={"9"} cy={"7"} r={"4"} />
                      <path d={"M22 21v-2a4 4 0 0 0-3-3.87"} />
                      <path d={"M16 3.13a4 4 0 0 1 0 7.75"} />
                    </svg>
                    {" "}
                    {"40"}
                    {" seats"}
                  </p>
                </div>
                <div className={"mt-auto flex items-center justify-between gap-3 pt-5"}>
                  <span className={"font-heading text-base font-bold"}>
                    {"Rs 18,000"}
                  </span>
                  <SiteLink className={"inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 shadow h-8 px-3 text-xs rounded-full bg-brand-cyan text-brand-orange-ink hover:bg-brand-cyan/90"} href={"/admissions?course=Summer+Code+Camp+2027&type=demo"}>
                    {"Register interest"}
                  </SiteLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
