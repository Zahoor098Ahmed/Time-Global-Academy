import { CourseSearch, FilterSelect, CategoryButton, SiteLink, CourseCount, CourseItem, CourseGrid } from "../interactions.jsx";

export default function Page() {
  return (
    <main className={"flex-1"}>
      <section className={"relative overflow-hidden border-b border-border bg-brand-surface"}>
        <div aria-hidden={"true"} className={"pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-cyan/20 blur-3xl"} />
        <div aria-hidden={"true"} className={"pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-brand-orange/15 blur-3xl"} />
        <div className={"relative mx-auto max-w-7xl px-6 py-14 sm:py-16"}>
          <p className={"text-xs font-semibold uppercase tracking-[0.18em] text-brand-cyan-ink"}>
            {"Course catalogue"}
          </p>
          <h1 className={"mt-3 max-w-3xl font-heading text-4xl font-extrabold leading-tight sm:text-5xl"}>
            {"Find the right class for your child"}
          </h1>
          <p className={"mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground"}>
            {"Every course is small-group, project-based and taught by a working professional. Filter by category, age group or how you want to attend."}
          </p>
          <div className={"relative mt-7 max-w-xl"}>
            <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-search absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"}>
              <circle cx={"11"} cy={"11"} r={"8"} />
              <path d={"m21 21-4.3-4.3"} />
            </svg>
            <CourseSearch className={"flex w-full border px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm h-12 rounded-full border-border bg-background ps-11"} placeholder={"Search courses, tools or topics…"} aria-label={"Search courses"} />
          </div>
        </div>
      </section>
      <section className={"mx-auto max-w-7xl px-4 py-12 sm:px-6"}>
        <div className={"flex flex-wrap gap-2"}>
          <CategoryButton type={"button"} className={"rounded-full border px-4 py-2 text-xs font-semibold transition-colors border-transparent bg-brand-deep text-brand-on-deep"}>
            {"All"}
          </CategoryButton>
          <CategoryButton type={"button"} className={"rounded-full border px-4 py-2 text-xs font-semibold transition-colors border-border bg-card text-muted-foreground hover:border-brand-cyan/60 hover:text-foreground"}>
            {"AI Tools"}
          </CategoryButton>
          <CategoryButton type={"button"} className={"rounded-full border px-4 py-2 text-xs font-semibold transition-colors border-border bg-card text-muted-foreground hover:border-brand-cyan/60 hover:text-foreground"}>
            {"Coding for Kids"}
          </CategoryButton>
          <CategoryButton type={"button"} className={"rounded-full border px-4 py-2 text-xs font-semibold transition-colors border-border bg-card text-muted-foreground hover:border-brand-cyan/60 hover:text-foreground"}>
            {"Robotics"}
          </CategoryButton>
          <CategoryButton type={"button"} className={"rounded-full border px-4 py-2 text-xs font-semibold transition-colors border-border bg-card text-muted-foreground hover:border-brand-cyan/60 hover:text-foreground"}>
            {"Web Development"}
          </CategoryButton>
          <CategoryButton type={"button"} className={"rounded-full border px-4 py-2 text-xs font-semibold transition-colors border-border bg-card text-muted-foreground hover:border-brand-cyan/60 hover:text-foreground"}>
            {"App Development"}
          </CategoryButton>
          <CategoryButton type={"button"} className={"rounded-full border px-4 py-2 text-xs font-semibold transition-colors border-border bg-card text-muted-foreground hover:border-brand-cyan/60 hover:text-foreground"}>
            {"Graphic Design"}
          </CategoryButton>
          <CategoryButton type={"button"} className={"rounded-full border px-4 py-2 text-xs font-semibold transition-colors border-border bg-card text-muted-foreground hover:border-brand-cyan/60 hover:text-foreground"}>
            {"Video Editing"}
          </CategoryButton>
          <CategoryButton type={"button"} className={"rounded-full border px-4 py-2 text-xs font-semibold transition-colors border-border bg-card text-muted-foreground hover:border-brand-cyan/60 hover:text-foreground"}>
            {"Cyber Safety"}
          </CategoryButton>
          <CategoryButton type={"button"} className={"rounded-full border px-4 py-2 text-xs font-semibold transition-colors border-border bg-card text-muted-foreground hover:border-brand-cyan/60 hover:text-foreground"}>
            {"Freelancing"}
          </CategoryButton>
          <CategoryButton type={"button"} className={"rounded-full border px-4 py-2 text-xs font-semibold transition-colors border-border bg-card text-muted-foreground hover:border-brand-cyan/60 hover:text-foreground"}>
            {"Digital Skills"}
          </CategoryButton>
        </div>
        <div className={"mt-6 flex flex-wrap items-center gap-3"}>
          <FilterSelect control={"Filter by age group"} className={"flex h-9 items-center justify-between whitespace-nowrap border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background data-[placeholder]:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1 w-[150px] rounded-full"} />
          <FilterSelect control={"Filter by mode"} className={"flex h-9 items-center justify-between whitespace-nowrap border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background data-[placeholder]:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1 w-[150px] rounded-full"} />
          <FilterSelect control={"Sort courses"} className={"flex h-9 items-center justify-between whitespace-nowrap border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background data-[placeholder]:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1 w-[180px] rounded-full"} />
          <CourseCount />
        </div>
        <CourseGrid className={"mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"}>
          <CourseItem className={"h-full"} slug={"junior-coders-scratch"}>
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
          </CourseItem>
          <CourseItem className={"h-full"} slug={"cyber-smart-kids"}>
            <article className={"group flex h-full flex-col overflow-hidden rounded-4xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift"}>
              <SiteLink className={"relative block aspect-[16/10] overflow-hidden bg-muted"} href={"/courses/cyber-smart-kids"}>
                <img src={"/images/photo-1550751827-4bd374c3f58b-1200.jpg"} alt={"Cyber Smart Kids"} className={"h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"} />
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
                  {"Cyber Safety"}
                </p>
                <h3 className={"mt-2 font-heading text-lg font-semibold leading-snug"}>
                  <SiteLink className={"transition-colors hover:text-brand-cyan-ink"} href={"/courses/cyber-smart-kids"}>
                    {"Cyber Smart Kids"}
                  </SiteLink>
                </h3>
                <p className={"mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground"}>
                  {"Short, friendly lessons that teach young children how to stay safe, kind and private online."}
                </p>
                <div className={"mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground"}>
                  <span className={"inline-flex items-center gap-1.5"}>
                    <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-clock h-3.5 w-3.5"}>
                      <circle cx={"12"} cy={"12"} r={"10"} />
                      <polyline points={"12 6 12 12 16 14"} />
                    </svg>
                    {"4 weeks"}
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
                    {"4.9"}
                  </span>
                </div>
                <div className={"mt-auto flex items-center justify-between gap-3 pt-5"}>
                  <p className={"font-heading text-base font-bold"}>
                    {"Rs "}
                    {"6,000"}
                  </p>
                  <SiteLink className={"inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 shadow h-8 px-3 text-xs rounded-full bg-primary text-primary-foreground hover:bg-primary/90"} href={"/admissions?course=cyber-smart-kids"}>
                    {"Enroll"}
                  </SiteLink>
                </div>
              </div>
            </article>
          </CourseItem>
          <CourseItem className={"h-full"} slug={"ai-explorers-chatgpt"}>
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
                  {"AI Tools"}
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
          </CourseItem>
          <CourseItem className={"h-full"} slug={"canva-ai-design-studio"}>
            <article className={"group flex h-full flex-col overflow-hidden rounded-4xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift"}>
              <SiteLink className={"relative block aspect-[16/10] overflow-hidden bg-muted"} href={"/courses/canva-ai-design-studio"}>
                <img src={"/images/photo-1618005182384-a83a8bd57fbe-1200.jpg"} alt={"Canva & AI Design Studio"} className={"h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"} />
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
                  {"Graphic Design"}
                </p>
                <h3 className={"mt-2 font-heading text-lg font-semibold leading-snug"}>
                  <SiteLink className={"transition-colors hover:text-brand-cyan-ink"} href={"/courses/canva-ai-design-studio"}>
                    {"Canva & AI Design Studio"}
                  </SiteLink>
                </h3>
                <p className={"mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground"}>
                  {"Posters, thumbnails and birthday cards that look genuinely good — using Canva with a little help from AI."}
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
                    {"8,000"}
                  </p>
                  <SiteLink className={"inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 shadow h-8 px-3 text-xs rounded-full bg-primary text-primary-foreground hover:bg-primary/90"} href={"/admissions?course=canva-ai-design-studio"}>
                    {"Enroll"}
                  </SiteLink>
                </div>
              </div>
            </article>
          </CourseItem>
          <CourseItem className={"h-full"} slug={"python-playground-teens"}>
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
          </CourseItem>
          <CourseItem className={"h-full"} slug={"web-wizards-html-css-js"}>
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
          </CourseItem>
          <CourseItem className={"h-full"} slug={"ai-video-creator-lab"}>
            <article className={"group flex h-full flex-col overflow-hidden rounded-4xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift"}>
              <SiteLink className={"relative block aspect-[16/10] overflow-hidden bg-muted"} href={"/courses/ai-video-creator-lab"}>
                <img src={"/images/photo-1531482615713-2afd69097998-1200.jpg"} alt={"AI Video Creator Lab"} className={"h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"} />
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
                  {"Video Editing"}
                </p>
                <h3 className={"mt-2 font-heading text-lg font-semibold leading-snug"}>
                  <SiteLink className={"transition-colors hover:text-brand-cyan-ink"} href={"/courses/ai-video-creator-lab"}>
                    {"AI Video Creator Lab"}
                  </SiteLink>
                </h3>
                <p className={"mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground"}>
                  {"Plan, shoot, edit and publish short videos — with AI tools for captions, cuts and voiceovers."}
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
                    {"4.8"}
                  </span>
                </div>
                <div className={"mt-auto flex items-center justify-between gap-3 pt-5"}>
                  <p className={"font-heading text-base font-bold"}>
                    {"Rs "}
                    {"14,000"}
                  </p>
                  <SiteLink className={"inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 shadow h-8 px-3 text-xs rounded-full bg-primary text-primary-foreground hover:bg-primary/90"} href={"/admissions?course=ai-video-creator-lab"}>
                    {"Enroll"}
                  </SiteLink>
                </div>
              </div>
            </article>
          </CourseItem>
          <CourseItem className={"h-full"} slug={"robotics-lab-first-bot"}>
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
          </CourseItem>
          <CourseItem className={"h-full"} slug={"creative-ai-midjourney"}>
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
          </CourseItem>
          <CourseItem className={"h-full"} slug={"app-makers-build-launch"}>
            <article className={"group flex h-full flex-col overflow-hidden rounded-4xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift"}>
              <SiteLink className={"relative block aspect-[16/10] overflow-hidden bg-muted"} href={"/courses/app-makers-build-launch"}>
                <img src={"/images/photo-1522202176988-66273c2fd55f-1200.jpg"} alt={"App Makers: Build & Launch"} className={"h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"} />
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
                  {"App Development"}
                </p>
                <h3 className={"mt-2 font-heading text-lg font-semibold leading-snug"}>
                  <SiteLink className={"transition-colors hover:text-brand-cyan-ink"} href={"/courses/app-makers-build-launch"}>
                    {"App Makers: Build & Launch"}
                  </SiteLink>
                </h3>
                <p className={"mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground"}>
                  {"Students plan, prototype and build a mobile app — then test it with real users and prepare it for launch."}
                </p>
                <div className={"mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground"}>
                  <span className={"inline-flex items-center gap-1.5"}>
                    <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-clock h-3.5 w-3.5"}>
                      <circle cx={"12"} cy={"12"} r={"10"} />
                      <polyline points={"12 6 12 12 16 14"} />
                    </svg>
                    {"14 weeks"}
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
                    {"4.7"}
                  </span>
                </div>
                <div className={"mt-auto flex items-center justify-between gap-3 pt-5"}>
                  <p className={"font-heading text-base font-bold"}>
                    {"Rs "}
                    {"22,000"}
                  </p>
                  <SiteLink className={"inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 shadow h-8 px-3 text-xs rounded-full bg-primary text-primary-foreground hover:bg-primary/90"} href={"/admissions?course=app-makers-build-launch"}>
                    {"Enroll"}
                  </SiteLink>
                </div>
              </div>
            </article>
          </CourseItem>
          <CourseItem className={"h-full"} slug={"freelance-launchpad-ai"}>
            <article className={"group flex h-full flex-col overflow-hidden rounded-4xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift"}>
              <SiteLink className={"relative block aspect-[16/10] overflow-hidden bg-muted"} href={"/courses/freelance-launchpad-ai"}>
                <img src={"/images/photo-1581091226825-a6a2a5aee158-1200.jpg"} alt={"Freelance Launchpad with AI"} className={"h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"} />
                <span className={"absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-[11px] font-semibold text-foreground backdrop-blur"}>
                  {"Ages "}
                  {"Adults"}
                </span>
                <span className={"absolute right-4 top-4 rounded-full bg-brand-orange px-3 py-1 text-[11px] font-semibold text-brand-orange-ink"}>
                  {"Intermediate"}
                </span>
              </SiteLink>
              <div className={"flex flex-1 flex-col p-5"}>
                <p className={"text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-cyan-ink"}>
                  {"Freelancing"}
                </p>
                <h3 className={"mt-2 font-heading text-lg font-semibold leading-snug"}>
                  <SiteLink className={"transition-colors hover:text-brand-cyan-ink"} href={"/courses/freelance-launchpad-ai"}>
                    {"Freelance Launchpad with AI"}
                  </SiteLink>
                </h3>
                <p className={"mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground"}>
                  {"For parents and adults: turn digital skills into income using AI to work faster, price better and win clients."}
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
                    {"25,000"}
                  </p>
                  <SiteLink className={"inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 shadow h-8 px-3 text-xs rounded-full bg-primary text-primary-foreground hover:bg-primary/90"} href={"/admissions?course=freelance-launchpad-ai"}>
                    {"Enroll"}
                  </SiteLink>
                </div>
              </div>
            </article>
          </CourseItem>
          <CourseItem className={"h-full"} slug={"data-ai-foundations"}>
            <article className={"group flex h-full flex-col overflow-hidden rounded-4xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift"}>
              <SiteLink className={"relative block aspect-[16/10] overflow-hidden bg-muted"} href={"/courses/data-ai-foundations"}>
                <img src={"/images/photo-1526374965328-7f61d4dc18c5-1200.jpg"} alt={"Data & AI Foundations"} className={"h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"} />
                <span className={"absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-[11px] font-semibold text-foreground backdrop-blur"}>
                  {"Ages "}
                  {"Adults"}
                </span>
                <span className={"absolute right-4 top-4 rounded-full bg-brand-orange px-3 py-1 text-[11px] font-semibold text-brand-orange-ink"}>
                  {"Advanced"}
                </span>
              </SiteLink>
              <div className={"flex flex-1 flex-col p-5"}>
                <p className={"text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-cyan-ink"}>
                  {"Digital Skills"}
                </p>
                <h3 className={"mt-2 font-heading text-lg font-semibold leading-snug"}>
                  <SiteLink className={"transition-colors hover:text-brand-cyan-ink"} href={"/courses/data-ai-foundations"}>
                    {"Data & AI Foundations"}
                  </SiteLink>
                </h3>
                <p className={"mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground"}>
                  {"A serious foundation in data analysis and applied AI for students and professionals planning a tech career."}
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
                    {"4.7"}
                  </span>
                </div>
                <div className={"mt-auto flex items-center justify-between gap-3 pt-5"}>
                  <p className={"font-heading text-base font-bold"}>
                    {"Rs "}
                    {"28,000"}
                  </p>
                  <SiteLink className={"inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 shadow h-8 px-3 text-xs rounded-full bg-primary text-primary-foreground hover:bg-primary/90"} href={"/admissions?course=data-ai-foundations"}>
                    {"Enroll"}
                  </SiteLink>
                </div>
              </div>
            </article>
          </CourseItem>
        </CourseGrid>
      </section>
    </main>
  );
}
