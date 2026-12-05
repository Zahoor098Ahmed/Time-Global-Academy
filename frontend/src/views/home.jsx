import { Copy, TestimonialCard, TestimonialControls, SiteLink } from "../interactions.jsx";

export default function Page() {
  return (
    <main className={"flex-1"}>
      <section className={"relative overflow-hidden bg-brand-surface"}>
        <div aria-hidden={"true"} className={"pointer-events-none absolute -left-40 -top-24 h-96 w-96 rounded-full bg-brand-cyan/25 blur-3xl"} />
        <div aria-hidden={"true"} className={"pointer-events-none absolute -right-24 top-32 h-[26rem] w-[26rem] rounded-full bg-brand-orange/20 blur-3xl"} />
        <div className={"relative mx-auto grid max-w-7xl items-center gap-14 px-6 pb-20 pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:pb-28 lg:pt-20"}>
          <div>
            <span className={"inline-flex items-center gap-2 rounded-full border border-border bg-background/80 px-4 py-1.5 text-xs font-semibold text-foreground shadow-soft"}>
              <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-sparkles h-3.5 w-3.5 text-brand-orange"}>
                <path d={"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"} />
                <path d={"M20 3v4"} />
                <path d={"M22 5h-4"} />
                <path d={"M4 17v2"} />
                <path d={"M5 18H3"} />
              </svg>
              <Copy ur={"ٹائم گلوبل ٹیک کا منصوبہ"}>{"A Time Global Tech initiative"}</Copy>
            </span>
            <h1 className={"mt-6 font-heading text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl"}>
              <Copy ur={"اے آئی اور نئی ٹیکنالوجیز"}>{"Learn AI & New Technologies"}</Copy>
              {" "}
              <span className={"text-gradient"}>
                <Copy ur={"آسان انداز میں سیکھیں"}>{"the Smart Way"}</Copy>
              </span>
            </h1>
            <p className={"mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"}>
              <Copy ur={"بچوں اور طلبہ کے لیے اے آئی، کوڈنگ، روبوٹکس اور ڈیجیٹل اسکلز کی آسان اور مزیدار کلاسز — آن لائن یا ہمارے شہر میں آن سائٹ۔"}>{"Simple, fun and hands-on classes in AI, coding, robotics and digital skills for kids and students — online, or onsite right here in the city."}</Copy>
            </p>
            <div className={"mt-8 flex flex-wrap items-center gap-3"}>
              <SiteLink className={"inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 shadow h-10 rounded-full bg-brand-orange px-7 text-brand-orange-ink shadow-lift hover:bg-brand-orange/90"} href={"/admissions"}>
                <Copy ur={"ابھی داخلہ لیں"}>{"Enroll Now"}</Copy>
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-arrow-right ms-2 h-4 w-4"}>
                  <path d={"M5 12h14"} />
                  <path d={"m12 5 7 7-7 7"} />
                </svg>
              </SiteLink>
              <SiteLink className={"inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 shadow-sm hover:text-accent-foreground h-10 rounded-full border-2 border-primary/15 bg-background px-7 hover:border-primary/30 hover:bg-secondary"} href={"/courses"}>
                <Copy ur={"کورسز دیکھیں"}>{"Explore Courses"}</Copy>
              </SiteLink>
            </div>
            <div className={"mt-9 flex flex-wrap items-center gap-4"}>
              <div className={"flex -space-x-2"}>
                <img src={"/images/photo-1494790108377-be9c29b29330-80.jpg"} alt={""} className={"h-9 w-9 rounded-full border-2 border-background object-cover"} />
                <img src={"/images/photo-1507003211169-0a1dd7228f2d-80.jpg"} alt={""} className={"h-9 w-9 rounded-full border-2 border-background object-cover"} />
                <img src={"/images/photo-1544005313-94ddf0286df2-80.jpg"} alt={""} className={"h-9 w-9 rounded-full border-2 border-background object-cover"} />
                <img src={"/images/photo-1500648767791-00dcc994a43e-80.jpg"} alt={""} className={"h-9 w-9 rounded-full border-2 border-background object-cover"} />
              </div>
              <p className={"text-sm text-muted-foreground"}>
                <span className={"font-semibold text-foreground"}>
                  {"2,400+"}
                </span>
                {" families already learning with us"}
              </p>
            </div>
          </div>
          <div className={"relative mx-auto w-full max-w-lg lg:max-w-none"}>
            <div className={"relative overflow-hidden rounded-5xl border border-border bg-card p-2 shadow-lift"}>
              <img src={"/images/photo-1503676260728-1c00da094a0b-1200.jpg"} alt={"Students learning AI together in a bright classroom"} className={"h-[360px] w-full rounded-[2.3rem] object-cover sm:h-[440px]"} />
            </div>
            <div className={"absolute -bottom-6 start-4 flex items-center gap-3 rounded-3xl border border-border bg-card/95 px-4 py-3 shadow-lift backdrop-blur sm:start-8"}>
              <span className={"grid h-9 w-9 place-items-center rounded-2xl bg-brand-cyan/15 text-brand-cyan-ink"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-badge-check h-[18px] w-[18px]"}>
                  <path d={"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"} />
                  <path d={"m9 12 2 2 4-4"} />
                </svg>
              </span>
              <div>
                <p className={"text-xs font-semibold text-foreground"}>
                  {"Certificate included"}
                </p>
                <p className={"text-[11px] text-muted-foreground"}>
                  {"Verifiable on completion"}
                </p>
              </div>
            </div>
            <div className={"absolute -top-5 end-2 flex items-center gap-2 rounded-full border border-border bg-card/95 px-4 py-2 shadow-lift backdrop-blur sm:end-6"}>
              <span className={"relative flex h-2 w-2"}>
                <span className={"absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-cyan opacity-75"} />
                <span className={"relative inline-flex h-2 w-2 rounded-full bg-brand-cyan"} />
              </span>
              <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-video h-3.5 w-3.5 text-brand-cyan-ink"}>
                <path d={"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"} />
                <rect x={"2"} y={"6"} width={"14"} height={"12"} rx={"2"} />
              </svg>
              <p className={"text-[11px] font-semibold text-foreground"}>
                {"Live small-group classes"}
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className={"bg-foreground text-background"}>
        <div className={"mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-12 sm:grid-cols-4"}>
          <div className={"text-center sm:text-start"}>
            <p className={"font-heading text-3xl font-extrabold sm:text-4xl"}>
              <span>
                {"2,400"}
                {"+"}
              </span>
            </p>
            <p className={"mt-1 text-xs font-medium uppercase tracking-[0.14em] opacity-70"}>
              <Copy ur={"تربیت یافتہ طلبہ"}>{"Students trained"}</Copy>
            </p>
          </div>
          <div className={"text-center sm:text-start"}>
            <p className={"font-heading text-3xl font-extrabold sm:text-4xl"}>
              <span>
                {"24"}
              </span>
            </p>
            <p className={"mt-1 text-xs font-medium uppercase tracking-[0.14em] opacity-70"}>
              <Copy ur={"کورسز"}>{"Courses"}</Copy>
            </p>
          </div>
          <div className={"text-center sm:text-start"}>
            <p className={"font-heading text-3xl font-extrabold sm:text-4xl"}>
              <span>
                {"18"}
              </span>
            </p>
            <p className={"mt-1 text-xs font-medium uppercase tracking-[0.14em] opacity-70"}>
              <Copy ur={"ماہر اساتذہ"}>{"Expert instructors"}</Copy>
            </p>
          </div>
          <div className={"text-center sm:text-start"}>
            <p className={"font-heading text-3xl font-extrabold sm:text-4xl"}>
              <span>
                {"96"}
                {"%"}
              </span>
            </p>
            <p className={"mt-1 text-xs font-medium uppercase tracking-[0.14em] opacity-70"}>
              <Copy ur={"کامیابی کی شرح"}>{"Success rate"}</Copy>
            </p>
          </div>
        </div>
      </section>
      <section className={"mx-auto max-w-7xl px-6 py-20"}>
        <div className={"flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end"}>
          <div className={"max-w-2xl "}>
            <p className={"mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-cyan-ink"}>
              {"Popular right now"}
            </p>
            <h2 className={"font-heading text-3xl font-bold sm:text-4xl"}>
              {"Courses kids actually ask for"}
            </h2>
            <p className={"mt-4 text-base leading-relaxed text-muted-foreground"}>
              {"Small batches, real projects, and a certificate at the end of every course."}
            </p>
          </div>
          <SiteLink className={"inline-flex shrink-0 items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-secondary"} href={"/courses"}>
            {"All courses"}
            <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-arrow-right h-4 w-4"}>
              <path d={"M5 12h14"} />
              <path d={"m12 5 7 7-7 7"} />
            </svg>
          </SiteLink>
        </div>
        <div className={"mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"}>
          <div className={"h-full"}>
            <article className={"group flex h-full flex-col overflow-hidden rounded-4xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift"}>
              <SiteLink className={"relative block aspect-[16/10] overflow-hidden bg-muted"} href={"/courses/ai-explorers-chatgpt"}>
                <img src={"/images/photo-1620712943543-bcc4688e7485-1200.jpg"} alt={"AI Explorers: ChatGPT & Beyond"} className={"h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"} />
                <span className={"absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-[11px] font-semibold text-foreground backdrop-blur"}>
                  {"Ages "}
                  {"10-13"}
                </span>
                <span className={"absolute right-4 top-4 rounded-full bg-brand-orange px-3 py-1 text-[11px] font-semibold text-brand-orange-ink"}>
                  {"Beginner"}
                </span>
              </SiteLink>
              <div className={"flex flex-1 flex-col p-5"}>
                <p className={"text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-cyan-ink"}>
                  <Copy ur={"اے آئی ٹولز"}>{"AI Tools"}</Copy>
                </p>
                <h3 className={"mt-2 font-heading text-lg font-semibold leading-snug"}>
                  <SiteLink className={"transition-colors hover:text-brand-cyan-ink"} href={"/courses/ai-explorers-chatgpt"}>
                    {"AI Explorers: ChatGPT & Beyond"}
                  </SiteLink>
                </h3>
                <p className={"mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground"}>
                  {"Kids learn how AI assistants think, how to ask great questions, and how to use ChatGPT and Gemini for school projects — safely and honestly."}
                </p>
                <div className={"mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground"}>
                  <span className={"inline-flex items-center gap-1.5"}>
                    <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-clock h-3.5 w-3.5"}>
                      <circle cx={"12"} cy={"12"} r={"10"} />
                      <polyline points={"12 6 12 12 16 14"} />
                    </svg>
                    {"8 weeks"}
                  </span>
                  <span className={"inline-flex items-center gap-1.5"}>
                    <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-monitor h-3.5 w-3.5"}>
                      <rect width={"20"} height={"14"} x={"2"} y={"3"} rx={"2"} />
                      <line x1={"8"} x2={"16"} y1={"21"} y2={"21"} />
                      <line x1={"12"} x2={"12"} y1={"17"} y2={"21"} />
                    </svg>
                    {"Online"}
                  </span>
                  <span className={"inline-flex items-center gap-1.5"}>
                    <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-star h-3.5 w-3.5 fill-brand-orange text-brand-orange"}>
                      <path d={"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"} />
                    </svg>
                    {"4.9"}
                  </span>
                </div>
                <div className={"mt-auto flex items-center justify-between gap-3 pt-5"}>
                  <p className={"font-heading text-base font-bold"}>
                    {"Rs "}
                    {"12,000"}
                  </p>
                  <SiteLink className={"inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 shadow h-8 px-3 text-xs rounded-full bg-primary text-primary-foreground hover:bg-primary/90"} href={"/admissions?course=ai-explorers-chatgpt"}>
                    {"Enroll"}
                  </SiteLink>
                </div>
              </div>
            </article>
          </div>
          <div className={"h-full"}>
            <article className={"group flex h-full flex-col overflow-hidden rounded-4xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift"}>
              <SiteLink className={"relative block aspect-[16/10] overflow-hidden bg-muted"} href={"/courses/junior-coders-scratch"}>
                <img src={"/images/photo-1503676260728-1c00da094a0b-1200.jpg"} alt={"Junior Coders: Scratch Adventures"} className={"h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"} />
                <span className={"absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-[11px] font-semibold text-foreground backdrop-blur"}>
                  {"Ages "}
                  {"6-9"}
                </span>
                <span className={"absolute right-4 top-4 rounded-full bg-brand-orange px-3 py-1 text-[11px] font-semibold text-brand-orange-ink"}>
                  {"Beginner"}
                </span>
              </SiteLink>
              <div className={"flex flex-1 flex-col p-5"}>
                <p className={"text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-cyan-ink"}>
                  {"Coding for Kids"}
                </p>
                <h3 className={"mt-2 font-heading text-lg font-semibold leading-snug"}>
                  <SiteLink className={"transition-colors hover:text-brand-cyan-ink"} href={"/courses/junior-coders-scratch"}>
                    {"Junior Coders: Scratch Adventures"}
                  </SiteLink>
                </h3>
                <p className={"mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground"}>
                  {"A playful first step into coding. Young learners drag colourful blocks to make games, animations and stories of their own."}
                </p>
                <div className={"mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground"}>
                  <span className={"inline-flex items-center gap-1.5"}>
                    <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-clock h-3.5 w-3.5"}>
                      <circle cx={"12"} cy={"12"} r={"10"} />
                      <polyline points={"12 6 12 12 16 14"} />
                    </svg>
                    {"10 weeks"}
                  </span>
                  <span className={"inline-flex items-center gap-1.5"}>
                    <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-monitor h-3.5 w-3.5"}>
                      <rect width={"20"} height={"14"} x={"2"} y={"3"} rx={"2"} />
                      <line x1={"8"} x2={"16"} y1={"21"} y2={"21"} />
                      <line x1={"12"} x2={"12"} y1={"17"} y2={"21"} />
                    </svg>
                    {"Both"}
                  </span>
                  <span className={"inline-flex items-center gap-1.5"}>
                    <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-star h-3.5 w-3.5 fill-brand-orange text-brand-orange"}>
                      <path d={"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"} />
                    </svg>
                    {"4.8"}
                  </span>
                </div>
                <div className={"mt-auto flex items-center justify-between gap-3 pt-5"}>
                  <p className={"font-heading text-base font-bold"}>
                    {"Rs "}
                    {"9,000"}
                  </p>
                  <SiteLink className={"inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 shadow h-8 px-3 text-xs rounded-full bg-primary text-primary-foreground hover:bg-primary/90"} href={"/admissions?course=junior-coders-scratch"}>
                    {"Enroll"}
                  </SiteLink>
                </div>
              </div>
            </article>
          </div>
          <div className={"h-full"}>
            <article className={"group flex h-full flex-col overflow-hidden rounded-4xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift"}>
              <SiteLink className={"relative block aspect-[16/10] overflow-hidden bg-muted"} href={"/courses/robotics-lab-first-bot"}>
                <img src={"/images/photo-1485827404703-89b55fcc595e-1200.jpg"} alt={"Robotics Lab: Build Your First Bot"} className={"h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"} />
                <span className={"absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-[11px] font-semibold text-foreground backdrop-blur"}>
                  {"Ages "}
                  {"10-13"}
                </span>
                <span className={"absolute right-4 top-4 rounded-full bg-brand-orange px-3 py-1 text-[11px] font-semibold text-brand-orange-ink"}>
                  {"Intermediate"}
                </span>
              </SiteLink>
              <div className={"flex flex-1 flex-col p-5"}>
                <p className={"text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-cyan-ink"}>
                  {"Robotics"}
                </p>
                <h3 className={"mt-2 font-heading text-lg font-semibold leading-snug"}>
                  <SiteLink className={"transition-colors hover:text-brand-cyan-ink"} href={"/courses/robotics-lab-first-bot"}>
                    {"Robotics Lab: Build Your First Bot"}
                  </SiteLink>
                </h3>
                <p className={"mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground"}>
                  {"Hands-on robotics in our city lab. Students wire sensors, write the code, and watch their robot solve real challenges."}
                </p>
                <div className={"mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground"}>
                  <span className={"inline-flex items-center gap-1.5"}>
                    <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-clock h-3.5 w-3.5"}>
                      <circle cx={"12"} cy={"12"} r={"10"} />
                      <polyline points={"12 6 12 12 16 14"} />
                    </svg>
                    {"12 weeks"}
                  </span>
                  <span className={"inline-flex items-center gap-1.5"}>
                    <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-map-pin h-3.5 w-3.5"}>
                      <path d={"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"} />
                      <circle cx={"12"} cy={"10"} r={"3"} />
                    </svg>
                    {"Onsite"}
                  </span>
                  <span className={"inline-flex items-center gap-1.5"}>
                    <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-star h-3.5 w-3.5 fill-brand-orange text-brand-orange"}>
                      <path d={"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"} />
                    </svg>
                    {"4.9"}
                  </span>
                </div>
                <div className={"mt-auto flex items-center justify-between gap-3 pt-5"}>
                  <p className={"font-heading text-base font-bold"}>
                    {"Rs "}
                    {"18,000"}
                  </p>
                  <SiteLink className={"inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 shadow h-8 px-3 text-xs rounded-full bg-primary text-primary-foreground hover:bg-primary/90"} href={"/admissions?course=robotics-lab-first-bot"}>
                    {"Enroll"}
                  </SiteLink>
                </div>
              </div>
            </article>
          </div>
          <div className={"h-full"}>
            <article className={"group flex h-full flex-col overflow-hidden rounded-4xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift"}>
              <SiteLink className={"relative block aspect-[16/10] overflow-hidden bg-muted"} href={"/courses/python-playground-teens"}>
                <img src={"/images/photo-1461749280684-dccba630e2f6-1200.jpg"} alt={"Python Playground for Teens"} className={"h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"} />
                <span className={"absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-[11px] font-semibold text-foreground backdrop-blur"}>
                  {"Ages "}
                  {"14-17"}
                </span>
                <span className={"absolute right-4 top-4 rounded-full bg-brand-orange px-3 py-1 text-[11px] font-semibold text-brand-orange-ink"}>
                  {"Beginner"}
                </span>
              </SiteLink>
              <div className={"flex flex-1 flex-col p-5"}>
                <p className={"text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-cyan-ink"}>
                  {"Coding for Kids"}
                </p>
                <h3 className={"mt-2 font-heading text-lg font-semibold leading-snug"}>
                  <SiteLink className={"transition-colors hover:text-brand-cyan-ink"} href={"/courses/python-playground-teens"}>
                    {"Python Playground for Teens"}
                  </SiteLink>
                </h3>
                <p className={"mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground"}>
                  {"Real programming, made friendly. Teens write Python programs, build small tools and learn how software actually works."}
                </p>
                <div className={"mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground"}>
                  <span className={"inline-flex items-center gap-1.5"}>
                    <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-clock h-3.5 w-3.5"}>
                      <circle cx={"12"} cy={"12"} r={"10"} />
                      <polyline points={"12 6 12 12 16 14"} />
                    </svg>
                    {"12 weeks"}
                  </span>
                  <span className={"inline-flex items-center gap-1.5"}>
                    <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-monitor h-3.5 w-3.5"}>
                      <rect width={"20"} height={"14"} x={"2"} y={"3"} rx={"2"} />
                      <line x1={"8"} x2={"16"} y1={"21"} y2={"21"} />
                      <line x1={"12"} x2={"12"} y1={"17"} y2={"21"} />
                    </svg>
                    {"Online"}
                  </span>
                  <span className={"inline-flex items-center gap-1.5"}>
                    <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-star h-3.5 w-3.5 fill-brand-orange text-brand-orange"}>
                      <path d={"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"} />
                    </svg>
                    {"4.8"}
                  </span>
                </div>
                <div className={"mt-auto flex items-center justify-between gap-3 pt-5"}>
                  <p className={"font-heading text-base font-bold"}>
                    {"Rs "}
                    {"15,000"}
                  </p>
                  <SiteLink className={"inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 shadow h-8 px-3 text-xs rounded-full bg-primary text-primary-foreground hover:bg-primary/90"} href={"/admissions?course=python-playground-teens"}>
                    {"Enroll"}
                  </SiteLink>
                </div>
              </div>
            </article>
          </div>
          <div className={"h-full"}>
            <article className={"group flex h-full flex-col overflow-hidden rounded-4xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift"}>
              <SiteLink className={"relative block aspect-[16/10] overflow-hidden bg-muted"} href={"/courses/web-wizards-html-css-js"}>
                <img src={"/images/photo-1498050108023-c5249f4df085-1200.jpg"} alt={"Web Wizards: HTML, CSS & JavaScript"} className={"h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"} />
                <span className={"absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-[11px] font-semibold text-foreground backdrop-blur"}>
                  {"Ages "}
                  {"14-17"}
                </span>
                <span className={"absolute right-4 top-4 rounded-full bg-brand-orange px-3 py-1 text-[11px] font-semibold text-brand-orange-ink"}>
                  {"Intermediate"}
                </span>
              </SiteLink>
              <div className={"flex flex-1 flex-col p-5"}>
                <p className={"text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-cyan-ink"}>
                  {"Web Development"}
                </p>
                <h3 className={"mt-2 font-heading text-lg font-semibold leading-snug"}>
                  <SiteLink className={"transition-colors hover:text-brand-cyan-ink"} href={"/courses/web-wizards-html-css-js"}>
                    {"Web Wizards: HTML, CSS & JavaScript"}
                  </SiteLink>
                </h3>
                <p className={"mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground"}>
                  {"From blank page to live website. Students design, build and publish a real site with modern, responsive code."}
                </p>
                <div className={"mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground"}>
                  <span className={"inline-flex items-center gap-1.5"}>
                    <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-clock h-3.5 w-3.5"}>
                      <circle cx={"12"} cy={"12"} r={"10"} />
                      <polyline points={"12 6 12 12 16 14"} />
                    </svg>
                    {"16 weeks"}
                  </span>
                  <span className={"inline-flex items-center gap-1.5"}>
                    <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-monitor h-3.5 w-3.5"}>
                      <rect width={"20"} height={"14"} x={"2"} y={"3"} rx={"2"} />
                      <line x1={"8"} x2={"16"} y1={"21"} y2={"21"} />
                      <line x1={"12"} x2={"12"} y1={"17"} y2={"21"} />
                    </svg>
                    {"Online"}
                  </span>
                  <span className={"inline-flex items-center gap-1.5"}>
                    <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-star h-3.5 w-3.5 fill-brand-orange text-brand-orange"}>
                      <path d={"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"} />
                    </svg>
                    {"4.9"}
                  </span>
                </div>
                <div className={"mt-auto flex items-center justify-between gap-3 pt-5"}>
                  <p className={"font-heading text-base font-bold"}>
                    {"Rs "}
                    {"20,000"}
                  </p>
                  <SiteLink className={"inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 shadow h-8 px-3 text-xs rounded-full bg-primary text-primary-foreground hover:bg-primary/90"} href={"/admissions?course=web-wizards-html-css-js"}>
                    {"Enroll"}
                  </SiteLink>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className={"bg-brand-surface py-20"}>
        <div className={"mx-auto max-w-7xl px-6"}>
          <div className={"mx-auto max-w-2xl text-center "}>
            <p className={"mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-cyan-ink"}>
              {"Why choose us"}
            </p>
            <h2 className={"font-heading text-3xl font-bold sm:text-4xl"}>
              {"Serious technology, taught gently"}
            </h2>
            <p className={"mt-4 text-base leading-relaxed text-muted-foreground"}>
              {"We are a Time Global Tech division, so the teaching comes from people who build this stuff for a living — but the classroom stays friendly."}
            </p>
          </div>
          <div className={"mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"}>
            <div className={"h-full"}>
              <div className={"flex h-full gap-4 rounded-4xl border border-border bg-card p-6 shadow-soft transition-shadow hover:shadow-lift"}>
                <span className={"grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-cyan/15 text-brand-cyan-ink"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-graduation-cap h-5 w-5"}>
                    <path d={"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"} />
                    <path d={"M22 10v6"} />
                    <path d={"M6 12.5V16a6 3 0 0 0 12 0v-3.5"} />
                  </svg>
                </span>
                <div>
                  <h3 className={"font-heading text-base font-semibold"}>
                    {"Expert trainers"}
                  </h3>
                  <p className={"mt-1.5 text-sm leading-relaxed text-muted-foreground"}>
                    {"Working engineers and designers who teach part-time and know the industry first-hand."}
                  </p>
                </div>
              </div>
            </div>
            <div className={"h-full"}>
              <div className={"flex h-full gap-4 rounded-4xl border border-border bg-card p-6 shadow-soft transition-shadow hover:shadow-lift"}>
                <span className={"grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-cyan/15 text-brand-cyan-ink"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-hammer h-5 w-5"}>
                    <path d={"m15 12-8.373 8.373a1 1 0 1 1-3-3L12 9"} />
                    <path d={"m18 15 4-4"} />
                    <path d={"m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172V7l-2.26-2.26a6 6 0 0 0-4.202-1.756L9 2.96l.92.82A6.18 6.18 0 0 1 12 8.4V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5"} />
                  </svg>
                </span>
                <div>
                  <h3 className={"font-heading text-base font-semibold"}>
                    {"Hands-on projects"}
                  </h3>
                  <p className={"mt-1.5 text-sm leading-relaxed text-muted-foreground"}>
                    {"Every course ends with something real your child built, tested and can show off."}
                  </p>
                </div>
              </div>
            </div>
            <div className={"h-full"}>
              <div className={"flex h-full gap-4 rounded-4xl border border-border bg-card p-6 shadow-soft transition-shadow hover:shadow-lift"}>
                <span className={"grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-cyan/15 text-brand-cyan-ink"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-smile h-5 w-5"}>
                    <circle cx={"12"} cy={"12"} r={"10"} />
                    <path d={"M8 14s1.5 2 4 2 4-2 4-2"} />
                    <line x1={"9"} x2={"9.01"} y1={"9"} y2={"9"} />
                    <line x1={"15"} x2={"15.01"} y1={"9"} y2={"9"} />
                  </svg>
                </span>
                <div>
                  <h3 className={"font-heading text-base font-semibold"}>
                    {"Kid-friendly teaching"}
                  </h3>
                  <p className={"mt-1.5 text-sm leading-relaxed text-muted-foreground"}>
                    {"Small groups, simple language and lots of encouragement — no jargon, no pressure."}
                  </p>
                </div>
              </div>
            </div>
            <div className={"h-full"}>
              <div className={"flex h-full gap-4 rounded-4xl border border-border bg-card p-6 shadow-soft transition-shadow hover:shadow-lift"}>
                <span className={"grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-cyan/15 text-brand-cyan-ink"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-badge-check h-5 w-5"}>
                    <path d={"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"} />
                    <path d={"m9 12 2 2 4-4"} />
                  </svg>
                </span>
                <div>
                  <h3 className={"font-heading text-base font-semibold"}>
                    {"Certificates"}
                  </h3>
                  <p className={"mt-1.5 text-sm leading-relaxed text-muted-foreground"}>
                    {"A verifiable certificate after every completed course, ready to download and share."}
                  </p>
                </div>
              </div>
            </div>
            <div className={"h-full"}>
              <div className={"flex h-full gap-4 rounded-4xl border border-border bg-card p-6 shadow-soft transition-shadow hover:shadow-lift"}>
                <span className={"grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-cyan/15 text-brand-cyan-ink"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-clock h-5 w-5"}>
                    <circle cx={"12"} cy={"12"} r={"10"} />
                    <polyline points={"12 6 12 12 16 14"} />
                  </svg>
                </span>
                <div>
                  <h3 className={"font-heading text-base font-semibold"}>
                    {"Flexible timings"}
                  </h3>
                  <p className={"mt-1.5 text-sm leading-relaxed text-muted-foreground"}>
                    {"Weekday evenings and weekend batches, online or onsite, so school always comes first."}
                  </p>
                </div>
              </div>
            </div>
            <div className={"h-full"}>
              <div className={"flex h-full gap-4 rounded-4xl border border-border bg-card p-6 shadow-soft transition-shadow hover:shadow-lift"}>
                <span className={"grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-cyan/15 text-brand-cyan-ink"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-wallet h-5 w-5"}>
                    <path d={"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"} />
                    <path d={"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"} />
                  </svg>
                </span>
                <div>
                  <h3 className={"font-heading text-base font-semibold"}>
                    {"Affordable fees"}
                  </h3>
                  <p className={"mt-1.5 text-sm leading-relaxed text-muted-foreground"}>
                    {"Clear pricing with instalment options and sibling discounts — no hidden charges."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className={"mx-auto max-w-7xl px-6 py-20"}>
        <div className={"mx-auto max-w-2xl text-center "}>
          <p className={"mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-cyan-ink"}>
            {"The learning path"}
          </p>
          <h2 className={"font-heading text-3xl font-bold sm:text-4xl"}>
            {"From curious to capable"}
          </h2>
          <p className={"mt-4 text-base leading-relaxed text-muted-foreground"}>
            {"A clear route from first clicks to real, launchable projects — with a step that fits every age."}
          </p>
        </div>
        <div className={"relative mt-12 grid gap-6 lg:grid-cols-3"}>
          <div aria-hidden={"true"} className={"absolute inset-x-6 top-14 hidden h-px bg-gradient-to-r from-transparent via-border to-transparent lg:block"} />
          <div className={"relative h-full"}>
            <div className={"h-full rounded-4xl border border-border bg-card p-7 shadow-soft"}>
              <div className={"flex items-center justify-between"}>
                <span className={"rounded-full bg-secondary px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground"}>
                  {"Ages 6 – 9"}
                </span>
                <span className={"grid h-9 w-9 place-items-center rounded-full bg-brand-deep font-heading text-sm font-bold text-brand-on-deep"}>
                  {"1"}
                </span>
              </div>
              <h3 className={"mt-5 font-heading text-xl font-bold"}>
                {"Beginner"}
              </h3>
              <p className={"text-sm font-semibold text-brand-cyan-ink"}>
                {"Explore & play"}
              </p>
              <p className={"mt-3 text-sm leading-relaxed text-muted-foreground"}>
                {"Curiosity first. Kids meet technology through games, stories and simple block coding."}
              </p>
              <ul className={"mt-5 space-y-2"}>
                <li className={"flex items-center gap-2 text-sm text-foreground/80"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-check h-3.5 w-3.5 shrink-0 text-brand-cyan-ink"}>
                    <path d={"M20 6 9 17l-5-5"} />
                  </svg>
                  {"Scratch Jr & Scratch"}
                </li>
                <li className={"flex items-center gap-2 text-sm text-foreground/80"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-check h-3.5 w-3.5 shrink-0 text-brand-cyan-ink"}>
                    <path d={"M20 6 9 17l-5-5"} />
                  </svg>
                  {"Cyber safety basics"}
                </li>
                <li className={"flex items-center gap-2 text-sm text-foreground/80"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-check h-3.5 w-3.5 shrink-0 text-brand-cyan-ink"}>
                    <path d={"M20 6 9 17l-5-5"} />
                  </svg>
                  {"Digital drawing"}
                </li>
                <li className={"flex items-center gap-2 text-sm text-foreground/80"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-check h-3.5 w-3.5 shrink-0 text-brand-cyan-ink"}>
                    <path d={"M20 6 9 17l-5-5"} />
                  </svg>
                  {"First robot demo"}
                </li>
              </ul>
            </div>
          </div>
          <div className={"relative h-full"}>
            <div className={"h-full rounded-4xl border border-border bg-card p-7 shadow-soft"}>
              <div className={"flex items-center justify-between"}>
                <span className={"rounded-full bg-secondary px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground"}>
                  {"Ages 10 – 13"}
                </span>
                <span className={"grid h-9 w-9 place-items-center rounded-full bg-brand-deep font-heading text-sm font-bold text-brand-on-deep"}>
                  {"2"}
                </span>
              </div>
              <h3 className={"mt-5 font-heading text-xl font-bold"}>
                {"Intermediate"}
              </h3>
              <p className={"text-sm font-semibold text-brand-cyan-ink"}>
                {"Build & question"}
              </p>
              <p className={"mt-3 text-sm leading-relaxed text-muted-foreground"}>
                {"Students start making real things: prompts, small games, robots and posters."}
              </p>
              <ul className={"mt-5 space-y-2"}>
                <li className={"flex items-center gap-2 text-sm text-foreground/80"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-check h-3.5 w-3.5 shrink-0 text-brand-cyan-ink"}>
                    <path d={"M20 6 9 17l-5-5"} />
                  </svg>
                  {"AI tools & prompting"}
                </li>
                <li className={"flex items-center gap-2 text-sm text-foreground/80"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-check h-3.5 w-3.5 shrink-0 text-brand-cyan-ink"}>
                    <path d={"M20 6 9 17l-5-5"} />
                  </svg>
                  {"Python foundations"}
                </li>
                <li className={"flex items-center gap-2 text-sm text-foreground/80"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-check h-3.5 w-3.5 shrink-0 text-brand-cyan-ink"}>
                    <path d={"M20 6 9 17l-5-5"} />
                  </svg>
                  {"Robotics with sensors"}
                </li>
                <li className={"flex items-center gap-2 text-sm text-foreground/80"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-check h-3.5 w-3.5 shrink-0 text-brand-cyan-ink"}>
                    <path d={"M20 6 9 17l-5-5"} />
                  </svg>
                  {"Design with Canva AI"}
                </li>
              </ul>
            </div>
          </div>
          <div className={"relative h-full"}>
            <div className={"h-full rounded-4xl border border-border bg-card p-7 shadow-soft"}>
              <div className={"flex items-center justify-between"}>
                <span className={"rounded-full bg-secondary px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground"}>
                  {"Ages 14 – 17"}
                </span>
                <span className={"grid h-9 w-9 place-items-center rounded-full bg-brand-deep font-heading text-sm font-bold text-brand-on-deep"}>
                  {"3"}
                </span>
              </div>
              <h3 className={"mt-5 font-heading text-xl font-bold"}>
                {"Advanced"}
              </h3>
              <p className={"text-sm font-semibold text-brand-cyan-ink"}>
                {"Create & launch"}
              </p>
              <p className={"mt-3 text-sm leading-relaxed text-muted-foreground"}>
                {"Teens work like junior professionals — building, testing and publishing real projects."}
              </p>
              <ul className={"mt-5 space-y-2"}>
                <li className={"flex items-center gap-2 text-sm text-foreground/80"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-check h-3.5 w-3.5 shrink-0 text-brand-cyan-ink"}>
                    <path d={"M20 6 9 17l-5-5"} />
                  </svg>
                  {"Web & app development"}
                </li>
                <li className={"flex items-center gap-2 text-sm text-foreground/80"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-check h-3.5 w-3.5 shrink-0 text-brand-cyan-ink"}>
                    <path d={"M20 6 9 17l-5-5"} />
                  </svg>
                  {"Data and AI models"}
                </li>
                <li className={"flex items-center gap-2 text-sm text-foreground/80"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-check h-3.5 w-3.5 shrink-0 text-brand-cyan-ink"}>
                    <path d={"M20 6 9 17l-5-5"} />
                  </svg>
                  {"Video and creative AI"}
                </li>
                <li className={"flex items-center gap-2 text-sm text-foreground/80"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-check h-3.5 w-3.5 shrink-0 text-brand-cyan-ink"}>
                    <path d={"M20 6 9 17l-5-5"} />
                  </svg>
                  {"Freelance readiness"}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section className={"bg-brand-surface py-20"}>
        <div className={"mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-[0.8fr_1.2fr]"}>
          <div>
            <div className={"max-w-2xl "}>
              <p className={"mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-cyan-ink"}>
                {"Parents & students"}
              </p>
              <h2 className={"font-heading text-3xl font-bold sm:text-4xl"}>
                {"What families say"}
              </h2>
              <p className={"mt-4 text-base leading-relaxed text-muted-foreground"}>
                {"Real feedback from the people who sit in our classes and drive their children to them."}
              </p>
            </div>
            <TestimonialControls />
          </div>
          <TestimonialCard />
        </div>
      </section>
      <section className={"mx-auto max-w-7xl px-6 py-20"}>
        <div className={"flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end"}>
          <div className={"max-w-2xl "}>
            <p className={"mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-cyan-ink"}>
              {"From the blog"}
            </p>
            <h2 className={"font-heading text-3xl font-bold sm:text-4xl"}>
              {"Guidance for parents and students"}
            </h2>
            <p className={"mt-4 text-base leading-relaxed text-muted-foreground"}>
              {"Short, practical reads on AI at home, screen time and the skills that will matter."}
            </p>
          </div>
          <SiteLink className={"inline-flex shrink-0 items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-secondary"} href={"/blog"}>
            {"All articles"}
            <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-arrow-right h-4 w-4"}>
              <path d={"M5 12h14"} />
              <path d={"m12 5 7 7-7 7"} />
            </svg>
          </SiteLink>
        </div>
        <div className={"mt-10 grid gap-6 md:grid-cols-3"}>
          <div className={"h-full"}>
            <article className={"group flex h-full flex-col overflow-hidden rounded-4xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"}>
              <SiteLink className={"block aspect-[16/10] overflow-hidden bg-muted"} href={"/blog/ai-homework-honestly"}>
                <img src={"/images/photo-1503676260728-1c00da094a0b-1200.jpg"} alt={"How to use AI for homework — honestly"} className={"h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"} />
              </SiteLink>
              <div className={"flex flex-1 flex-col p-6"}>
                <p className={"text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-cyan-ink"}>
                  {"Parenting Guides"}
                </p>
                <h3 className={"mt-2 font-heading text-lg font-semibold leading-snug"}>
                  <SiteLink className={"transition-colors hover:text-brand-cyan-ink"} href={"/blog/ai-homework-honestly"}>
                    {"How to use AI for homework — honestly"}
                  </SiteLink>
                </h3>
                <p className={"mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground"}>
                  {"AI can explain a concept in three different ways at 9pm. Here is how to use it as a tutor, not a shortcut."}
                </p>
                <p className={"mt-auto pt-4 text-xs text-muted-foreground"}>
                  {"Nov 18, 2026"}
                  {" · "}
                  {"5 min read"}
                </p>
              </div>
            </article>
          </div>
          <div className={"h-full"}>
            <article className={"group flex h-full flex-col overflow-hidden rounded-4xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"}>
              <SiteLink className={"block aspect-[16/10] overflow-hidden bg-muted"} href={"/blog/screen-time-that-works"}>
                <img src={"/images/photo-1522202176988-66273c2fd55f-1200.jpg"} alt={"Screen time rules that actually work"} className={"h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"} />
              </SiteLink>
              <div className={"flex flex-1 flex-col p-6"}>
                <p className={"text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-cyan-ink"}>
                  {"Parenting Guides"}
                </p>
                <h3 className={"mt-2 font-heading text-lg font-semibold leading-snug"}>
                  <SiteLink className={"transition-colors hover:text-brand-cyan-ink"} href={"/blog/screen-time-that-works"}>
                    {"Screen time rules that actually work"}
                  </SiteLink>
                </h3>
                <p className={"mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground"}>
                  {"Rigid limits fail. Clear categories, agreed in advance, do not. A practical guide for tired parents."}
                </p>
                <p className={"mt-auto pt-4 text-xs text-muted-foreground"}>
                  {"Nov 4, 2026"}
                  {" · "}
                  {"4 min read"}
                </p>
              </div>
            </article>
          </div>
          <div className={"h-full"}>
            <article className={"group flex h-full flex-col overflow-hidden rounded-4xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"}>
              <SiteLink className={"block aspect-[16/10] overflow-hidden bg-muted"} href={"/blog/what-is-a-prompt"}>
                <img src={"/images/photo-1620712943543-bcc4688e7485-1200.jpg"} alt={"What is a prompt? A kid's guide"} className={"h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"} />
              </SiteLink>
              <div className={"flex flex-1 flex-col p-6"}>
                <p className={"text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-cyan-ink"}>
                  {"Tech Tips for Kids"}
                </p>
                <h3 className={"mt-2 font-heading text-lg font-semibold leading-snug"}>
                  <SiteLink className={"transition-colors hover:text-brand-cyan-ink"} href={"/blog/what-is-a-prompt"}>
                    {"What is a prompt? A kid's guide"}
                  </SiteLink>
                </h3>
                <p className={"mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground"}>
                  {"The single skill behind every AI tool, explained with a sandwich."}
                </p>
                <p className={"mt-auto pt-4 text-xs text-muted-foreground"}>
                  {"Oct 27, 2026"}
                  {" · "}
                  {"3 min read"}
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className={"mx-auto max-w-7xl px-6 pb-20"}>
        <div className={"relative overflow-hidden rounded-5xl bg-brand-deep px-8 py-14 text-brand-on-deep shadow-lift sm:px-14"}>
          <div aria-hidden={"true"} className={"pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-brand-cyan/30 blur-3xl"} />
          <div aria-hidden={"true"} className={"pointer-events-none absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-brand-orange/25 blur-3xl"} />
          <div className={"relative grid items-center gap-8 lg:grid-cols-[1.4fr_0.6fr]"}>
            <div>
              <p className={"inline-flex items-center gap-2 rounded-full bg-brand-on-deep/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em]"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-calendar-days h-3.5 w-3.5"}>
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
                {"Free demo class"}
              </p>
              <h2 className={"mt-4 font-heading text-3xl font-bold sm:text-4xl"}>
                {"Sit in on a real class before you decide"}
              </h2>
              <p className={"mt-4 max-w-xl text-sm leading-relaxed opacity-80"}>
                {"One free 45-minute session with the actual instructor, no payment and no commitment. Your child tries the tools, you meet the teacher, and you both see how it feels."}
              </p>
            </div>
            <div className={"flex flex-col gap-3"}>
              <SiteLink className={"inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 shadow h-10 px-8 rounded-full bg-brand-orange text-brand-orange-ink hover:bg-brand-orange/90"} href={"/admissions?type=demo"}>
                {"Book a free demo"}
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-arrow-right ms-2 h-4 w-4"}>
                  <path d={"M5 12h14"} />
                  <path d={"m12 5 7 7-7 7"} />
                </svg>
              </SiteLink>
              <a href={"tel:+923001234567"} className={"inline-flex items-center justify-center gap-2 rounded-full border border-brand-on-deep/25 px-5 py-3 text-sm font-semibold transition-colors hover:bg-brand-on-deep/10"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-phone h-4 w-4"}>
                  <path d={"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"} />
                </svg>
                {"+92 300 1234567"}
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
