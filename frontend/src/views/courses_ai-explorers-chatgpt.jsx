import { FAQButton, SiteLink } from "../interactions.jsx";

export default function Page() {
  return (
    <main className={"flex-1"}>
      <section className={"border-b border-border bg-brand-surface"}>
        <div className={"mx-auto max-w-7xl px-4 py-8 sm:px-6"}>
          <SiteLink className={"inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"} href={"/courses"}>
            <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-arrow-left h-4 w-4"}>
              <path d={"m12 19-7-7 7-7"} />
              <path d={"M19 12H5"} />
            </svg>
            {" All courses"}
          </SiteLink>
          <div className={"mt-6 grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-start"}>
            <div>
              <div className={"flex flex-wrap items-center gap-2"}>
                <div className={"inline-flex items-center border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent shadow rounded-full bg-brand-cyan/15 text-brand-cyan-ink hover:bg-brand-cyan/20"}>
                  {"AI Tools"}
                </div>
                <div className={"inline-flex items-center border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 text-foreground rounded-full"}>
                  {"Ages "}
                  {"10-13"}
                </div>
                <div className={"inline-flex items-center border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 text-foreground rounded-full"}>
                  {"Beginner"}
                </div>
              </div>
              <h1 className={"mt-4 font-heading text-3xl font-extrabold leading-tight sm:text-4xl"}>
                {"AI Explorers: ChatGPT & Beyond"}
              </h1>
              <p className={"mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground"}>
                {"Kids learn how AI assistants think, how to ask great questions, and how to use ChatGPT and Gemini for school projects — safely and honestly."}
              </p>
              <div className={"mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm"}>
                <span className={"inline-flex items-center gap-2"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-star h-4 w-4 fill-brand-orange text-brand-orange"}>
                    <path d={"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"} />
                  </svg>
                  <strong>
                    {"4.9"}
                  </strong>
                  <span className={"text-muted-foreground"}>
                    {"rating"}
                  </span>
                </span>
                <span className={"inline-flex items-center gap-2 text-muted-foreground"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-users h-4 w-4"}>
                    <path d={"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"} />
                    <circle cx={"9"} cy={"7"} r={"4"} />
                    <path d={"M22 21v-2a4 4 0 0 0-3-3.87"} />
                    <path d={"M16 3.13a4 4 0 0 1 0 7.75"} />
                  </svg>
                  {" "}
                  {"420"}
                  {" students taught"}
                </span>
                <span className={"inline-flex items-center gap-2 text-muted-foreground"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-clock h-4 w-4"}>
                    <circle cx={"12"} cy={"12"} r={"10"} />
                    <polyline points={"12 6 12 12 16 14"} />
                  </svg>
                  {" "}
                  {"8 weeks"}
                </span>
                <span className={"inline-flex items-center gap-2 text-muted-foreground"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-monitor-smartphone h-4 w-4"}>
                    <path d={"M18 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8"} />
                    <path d={"M10 19v-3.96 3.15"} />
                    <path d={"M7 19h5"} />
                    <rect width={"6"} height={"10"} x={"16"} y={"12"} rx={"2"} />
                  </svg>
                  {" "}
                  {"Online"}
                </span>
              </div>
            </div>
            <div className={"overflow-hidden rounded-4xl border border-border bg-card shadow-soft"}>
              <div className={"relative h-44 w-full"}>
                <img src={"/images/photo-1620712943543-bcc4688e7485-1200.jpg"} alt={"AI Explorers: ChatGPT & Beyond"} className={"h-full w-full object-cover"} />
              </div>
              <div className={"p-6"}>
                <p className={"text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground"}>
                  {"Course fee"}
                </p>
                <p className={"mt-1 font-heading text-3xl font-extrabold"}>
                  {"Rs 12,000"}
                </p>
                <p className={"mt-1 text-xs text-muted-foreground"}>
                  {"Instalments available · sibling discount"}
                </p>
                <div className={"mt-5 space-y-2"}>
                  <SiteLink className={"inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 shadow h-10 px-8 w-full rounded-full bg-brand-orange text-brand-orange-ink hover:bg-brand-orange/90"} href={"/admissions?course=ai-explorers-chatgpt"}>
                    {"Enrol now"}
                  </SiteLink>
                  <SiteLink className={"inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-input bg-transparent shadow-sm hover:bg-accent hover:text-accent-foreground h-10 px-8 w-full rounded-full"} href={"/admissions?course=AI+Explorers%3A+ChatGPT+%26+Beyond&type=demo"}>
                    {"Book a free demo"}
                  </SiteLink>
                </div>
                <p className={"mt-4 flex items-start gap-2 text-xs text-muted-foreground"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-calendar-clock mt-0.5 h-3.5 w-3.5 shrink-0"}>
                    <path d={"M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5"} />
                    <path d={"M16 2v4"} />
                    <path d={"M8 2v4"} />
                    <path d={"M3 10h5"} />
                    <path d={"M17.5 17.5 16 16.3V14"} />
                    <circle cx={"16"} cy={"16"} r={"6"} />
                  </svg>
                  {"Tue & Thu, 5:00 – 6:00 PM"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className={"mx-auto max-w-7xl px-4 py-12 sm:px-6"}>
        <div className={"grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-start"}>
          <div className={"space-y-10"}>
            <div>
              <h2 className={"font-heading text-2xl font-bold"}>
                {"What your child will be able to do"}
              </h2>
              <ul className={"mt-4 grid gap-3 sm:grid-cols-2"}>
                <li className={"flex items-start gap-3 rounded-2xl bg-secondary p-4"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-brand-cyan-ink"}>
                    <path d={"M20 6 9 17l-5-5"} />
                  </svg>
                  <span className={"text-sm leading-relaxed"}>
                    {"Write clear, useful prompts"}
                  </span>
                </li>
                <li className={"flex items-start gap-3 rounded-2xl bg-secondary p-4"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-brand-cyan-ink"}>
                    <path d={"M20 6 9 17l-5-5"} />
                  </svg>
                  <span className={"text-sm leading-relaxed"}>
                    {"Use AI for research the right way"}
                  </span>
                </li>
                <li className={"flex items-start gap-3 rounded-2xl bg-secondary p-4"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-brand-cyan-ink"}>
                    <path d={"M20 6 9 17l-5-5"} />
                  </svg>
                  <span className={"text-sm leading-relaxed"}>
                    {"Spot AI mistakes and fake answers"}
                  </span>
                </li>
                <li className={"flex items-start gap-3 rounded-2xl bg-secondary p-4"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-brand-cyan-ink"}>
                    <path d={"M20 6 9 17l-5-5"} />
                  </svg>
                  <span className={"text-sm leading-relaxed"}>
                    {"Build a mini AI study helper"}
                  </span>
                </li>
              </ul>
            </div>
            <div>
              <h2 className={"font-heading text-2xl font-bold"}>
                {"Weekly syllabus"}
              </h2>
              <div className={"mt-4"} data-orientation={"vertical"}>
                <div data-state={"closed"} data-orientation={"vertical"} className={"border-b"}>
                  <h3 data-orientation={"vertical"} data-state={"closed"} className={"flex"}>
                    <FAQButton type={"button"} data-orientation={"vertical"} id={"radix-_R_6ip9aq_"} className={"flex flex-1 items-center justify-between py-4 transition-all hover:underline [&[data-state=open]>svg]:rotate-180 text-start text-sm font-semibold"}>
                      <span className={"me-3 shrink-0 rounded-full bg-brand-cyan/15 px-2.5 py-1 text-[11px] font-bold text-brand-cyan-ink"}>
                        {"Week "}
                        {"1"}
                      </span>
                      {"What is AI, really?"}
                      <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-chevron-down h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200"}>
                        <path d={"m6 9 6 6 6-6"} />
                      </svg>
                    </FAQButton>
                  </h3>
                </div>
                <div data-state={"closed"} data-orientation={"vertical"} className={"border-b"}>
                  <h3 data-orientation={"vertical"} data-state={"closed"} className={"flex"}>
                    <FAQButton type={"button"} data-orientation={"vertical"} id={"radix-_R_aip9aq_"} className={"flex flex-1 items-center justify-between py-4 transition-all hover:underline [&[data-state=open]>svg]:rotate-180 text-start text-sm font-semibold"}>
                      <span className={"me-3 shrink-0 rounded-full bg-brand-cyan/15 px-2.5 py-1 text-[11px] font-bold text-brand-cyan-ink"}>
                        {"Week "}
                        {"2"}
                      </span>
                      {"Prompt basics"}
                      <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-chevron-down h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200"}>
                        <path d={"m6 9 6 6 6-6"} />
                      </svg>
                    </FAQButton>
                  </h3>
                </div>
                <div data-state={"closed"} data-orientation={"vertical"} className={"border-b"}>
                  <h3 data-orientation={"vertical"} data-state={"closed"} className={"flex"}>
                    <FAQButton type={"button"} data-orientation={"vertical"} id={"radix-_R_eip9aq_"} className={"flex flex-1 items-center justify-between py-4 transition-all hover:underline [&[data-state=open]>svg]:rotate-180 text-start text-sm font-semibold"}>
                      <span className={"me-3 shrink-0 rounded-full bg-brand-cyan/15 px-2.5 py-1 text-[11px] font-bold text-brand-cyan-ink"}>
                        {"Week "}
                        {"3"}
                      </span>
                      {"AI for school projects"}
                      <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-chevron-down h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200"}>
                        <path d={"m6 9 6 6 6-6"} />
                      </svg>
                    </FAQButton>
                  </h3>
                </div>
                <div data-state={"closed"} data-orientation={"vertical"} className={"border-b"}>
                  <h3 data-orientation={"vertical"} data-state={"closed"} className={"flex"}>
                    <FAQButton type={"button"} data-orientation={"vertical"} id={"radix-_R_iip9aq_"} className={"flex flex-1 items-center justify-between py-4 transition-all hover:underline [&[data-state=open]>svg]:rotate-180 text-start text-sm font-semibold"}>
                      <span className={"me-3 shrink-0 rounded-full bg-brand-cyan/15 px-2.5 py-1 text-[11px] font-bold text-brand-cyan-ink"}>
                        {"Week "}
                        {"4"}
                      </span>
                      {"Images and creativity"}
                      <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-chevron-down h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200"}>
                        <path d={"m6 9 6 6 6-6"} />
                      </svg>
                    </FAQButton>
                  </h3>
                </div>
                <div data-state={"closed"} data-orientation={"vertical"} className={"border-b"}>
                  <h3 data-orientation={"vertical"} data-state={"closed"} className={"flex"}>
                    <FAQButton type={"button"} data-orientation={"vertical"} id={"radix-_R_mip9aq_"} className={"flex flex-1 items-center justify-between py-4 transition-all hover:underline [&[data-state=open]>svg]:rotate-180 text-start text-sm font-semibold"}>
                      <span className={"me-3 shrink-0 rounded-full bg-brand-cyan/15 px-2.5 py-1 text-[11px] font-bold text-brand-cyan-ink"}>
                        {"Week "}
                        {"5"}
                      </span>
                      {"Safety and fairness"}
                      <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-chevron-down h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200"}>
                        <path d={"m6 9 6 6 6-6"} />
                      </svg>
                    </FAQButton>
                  </h3>
                </div>
                <div data-state={"closed"} data-orientation={"vertical"} className={"border-b"}>
                  <h3 data-orientation={"vertical"} data-state={"closed"} className={"flex"}>
                    <FAQButton type={"button"} data-orientation={"vertical"} id={"radix-_R_qip9aq_"} className={"flex flex-1 items-center justify-between py-4 transition-all hover:underline [&[data-state=open]>svg]:rotate-180 text-start text-sm font-semibold"}>
                      <span className={"me-3 shrink-0 rounded-full bg-brand-cyan/15 px-2.5 py-1 text-[11px] font-bold text-brand-cyan-ink"}>
                        {"Week "}
                        {"6"}
                      </span>
                      {"Mini project"}
                      <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-chevron-down h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200"}>
                        <path d={"m6 9 6 6 6-6"} />
                      </svg>
                    </FAQButton>
                  </h3>
                </div>
              </div>
            </div>
            <div>
              <h2 className={"font-heading text-2xl font-bold"}>
                {"Tools covered"}
              </h2>
              <div className={"mt-4 flex flex-wrap gap-2"}>
                <span className={"rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium"}>
                  {"ChatGPT"}
                </span>
                <span className={"rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium"}>
                  {"Gemini"}
                </span>
                <span className={"rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium"}>
                  {"Canva AI"}
                </span>
                <span className={"rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium"}>
                  {"NotebookLM"}
                </span>
              </div>
            </div>
          </div>
          <aside className={"space-y-6"}>
            <div className={"rounded-4xl border border-border bg-card p-6 shadow-soft"}>
              <h3 className={"font-heading text-lg font-bold"}>
                {"Your instructor"}
              </h3>
              <div className={"mt-4 flex items-center gap-4"}>
                <div className={"relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-secondary"}>
                  <img src={"/images/photo-1494790108377-be9c29b29330-400.jpg"} alt={"Ayesha Khan"} className={"h-full w-full object-cover"} />
                </div>
                <div>
                  <p className={"font-semibold"}>
                    {"Ayesha Khan"}
                  </p>
                  <p className={"text-xs text-muted-foreground"}>
                    {"AI Curriculum Lead"}
                  </p>
                </div>
              </div>
              <p className={"mt-4 text-sm leading-relaxed text-muted-foreground"}>
                {"Small groups, patient teaching and a real project at the end of every course."}
              </p>
            </div>
            <div className={"rounded-4xl bg-brand-deep p-6 text-brand-on-deep"}>
              <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-badge-check h-7 w-7 text-brand-cyan"}>
                <path d={"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"} />
                <path d={"m9 12 2 2 4-4"} />
              </svg>
              <h3 className={"mt-3 font-heading text-lg font-bold"}>
                {"Certificate included"}
              </h3>
              <p className={"mt-2 text-sm leading-relaxed opacity-80"}>
                {"Every completed course ends with a verifiable certificate showing the projects your child built."}
              </p>
              <SiteLink className={"mt-4 inline-flex text-sm font-semibold text-brand-cyan underline-offset-4 hover:underline"} href={"/admissions?type=demo"}>
                {"Try a class first"}
              </SiteLink>
            </div>
          </aside>
        </div>
        <div className={"mt-16"}>
          <h2 className={"font-heading text-2xl font-bold"}>
            {"More "}
            {"AI Tools"}
            {" courses"}
          </h2>
          <div className={"mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"}>
            <article className={"group flex h-full flex-col overflow-hidden rounded-4xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift"}>
              <SiteLink className={"relative block aspect-[16/10] overflow-hidden bg-muted"} href={"/courses/creative-ai-midjourney"}>
                <img src={"/images/photo-1618005182384-a83a8bd57fbe-1200.jpg"} alt={"Creative AI with Midjourney"} className={"h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"} />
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
                  {"AI Tools"}
                </p>
                <h3 className={"mt-2 font-heading text-lg font-semibold leading-snug"}>
                  <SiteLink className={"transition-colors hover:text-brand-cyan-ink"} href={"/courses/creative-ai-midjourney"}>
                    {"Creative AI with Midjourney"}
                  </SiteLink>
                </h3>
                <p className={"mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground"}>
                  {"Teens learn to create striking AI artwork and understand the ethics of images made by machines."}
                </p>
                <div className={"mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground"}>
                  <span className={"inline-flex items-center gap-1.5"}>
                    <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-clock h-3.5 w-3.5"}>
                      <circle cx={"12"} cy={"12"} r={"10"} />
                      <polyline points={"12 6 12 12 16 14"} />
                    </svg>
                    {"6 weeks"}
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
                    {"11,000"}
                  </p>
                  <SiteLink className={"inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 shadow h-8 px-3 text-xs rounded-full bg-primary text-primary-foreground hover:bg-primary/90"} href={"/admissions?course=creative-ai-midjourney"}>
                    {"Enroll"}
                  </SiteLink>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
