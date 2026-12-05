import { CategoryButton, SiteLink, BlogItem } from "../interactions.jsx";

export default function Page() {
  return (
    <main className={"flex-1"}>
      <section className={"relative overflow-hidden border-b border-border bg-brand-surface"}>
        <div aria-hidden={"true"} className={"pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-cyan/20 blur-3xl"} />
        <div aria-hidden={"true"} className={"pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-brand-orange/15 blur-3xl"} />
        <div className={"relative mx-auto max-w-7xl px-6 py-14 sm:py-16"}>
          <p className={"text-xs font-semibold uppercase tracking-[0.18em] text-brand-cyan-ink"}>
            {"Journal"}
          </p>
          <h1 className={"mt-3 max-w-3xl font-heading text-4xl font-extrabold leading-tight sm:text-5xl"}>
            {"Guides for parents who are figuring this out too"}
          </h1>
          <p className={"mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground"}>
            {"No hype, no jargon. Just clear answers about AI, screen time and the skills worth teaching now."}
          </p>
          <div className={"mt-7 flex flex-wrap gap-2"}>
            <CategoryButton type={"button"} className={"rounded-full border px-4 py-2 text-xs font-semibold transition-colors border-transparent bg-brand-deep text-brand-on-deep"}>
              {"All"}
            </CategoryButton>
            <CategoryButton type={"button"} className={"rounded-full border px-4 py-2 text-xs font-semibold transition-colors border-border bg-background text-muted-foreground hover:border-brand-cyan/60 hover:text-foreground"}>
              {"Parenting Guides"}
            </CategoryButton>
            <CategoryButton type={"button"} className={"rounded-full border px-4 py-2 text-xs font-semibold transition-colors border-border bg-background text-muted-foreground hover:border-brand-cyan/60 hover:text-foreground"}>
              {"Tech Tips for Kids"}
            </CategoryButton>
            <CategoryButton type={"button"} className={"rounded-full border px-4 py-2 text-xs font-semibold transition-colors border-border bg-background text-muted-foreground hover:border-brand-cyan/60 hover:text-foreground"}>
              {"AI News"}
            </CategoryButton>
            <CategoryButton type={"button"} className={"rounded-full border px-4 py-2 text-xs font-semibold transition-colors border-border bg-background text-muted-foreground hover:border-brand-cyan/60 hover:text-foreground"}>
              {"Tutorials"}
            </CategoryButton>
          </div>
        </div>
      </section>
      <section className={"mx-auto max-w-7xl px-4 py-12 sm:px-6"}>
        <BlogItem className={""} slug={"ai-homework-honestly"}>
          <SiteLink className={"group grid overflow-hidden rounded-4xl border border-border bg-card shadow-soft transition-shadow hover:shadow-lift md:grid-cols-2"} href={"/blog/ai-homework-honestly"}>
            <div className={"relative h-56 md:h-full md:min-h-[320px]"}>
              <img src={"/images/photo-1503676260728-1c00da094a0b-1200.jpg"} alt={"How to use AI for homework — honestly"} className={"h-full w-full object-cover"} />
            </div>
            <div className={"flex flex-col justify-center p-6 sm:p-9"}>
              <div className={"inline-flex items-center border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent shadow w-fit rounded-full bg-brand-cyan/15 text-brand-cyan-ink hover:bg-brand-cyan/20"}>
                {"Parenting Guides"}
              </div>
              <h2 className={"mt-4 font-heading text-2xl font-extrabold leading-tight sm:text-3xl"}>
                {"How to use AI for homework — honestly"}
              </h2>
              <p className={"mt-3 text-sm leading-relaxed text-muted-foreground"}>
                {"AI can explain a concept in three different ways at 9pm. Here is how to use it as a tutor, not a shortcut."}
              </p>
              <p className={"mt-5 text-xs text-muted-foreground"}>
                {"Ayesha Khan"}
                {" · "}
                {"Nov 18, 2026"}
                {" · "}
                {"5 min read"}
              </p>
              <span className={"mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-cyan-ink"}>
                {"Read the article"}
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-1"}>
                  <path d={"M5 12h14"} />
                  <path d={"m12 5 7 7-7 7"} />
                </svg>
              </span>
            </div>
          </SiteLink>
        </BlogItem>
        <div className={"mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"}>
          <BlogItem className={"h-full"} slug={"screen-time-that-works"}>
            <SiteLink className={"group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-shadow hover:shadow-lift"} href={"/blog/screen-time-that-works"}>
              <div className={"relative h-44"}>
                <img src={"/images/photo-1522202176988-66273c2fd55f-1200.jpg"} alt={"Screen time rules that actually work"} className={"h-full w-full object-cover"} />
              </div>
              <div className={"flex flex-1 flex-col p-5"}>
                <p className={"text-[11px] font-bold uppercase tracking-[0.14em] text-brand-cyan-ink"}>
                  {"Parenting Guides"}
                </p>
                <h3 className={"mt-2 font-heading text-lg font-bold leading-snug"}>
                  {"Screen time rules that actually work"}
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
            </SiteLink>
          </BlogItem>
          <BlogItem className={"h-full"} slug={"what-is-a-prompt"}>
            <SiteLink className={"group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-shadow hover:shadow-lift"} href={"/blog/what-is-a-prompt"}>
              <div className={"relative h-44"}>
                <img src={"/images/photo-1620712943543-bcc4688e7485-1200.jpg"} alt={"What is a prompt? A kid's guide"} className={"h-full w-full object-cover"} />
              </div>
              <div className={"flex flex-1 flex-col p-5"}>
                <p className={"text-[11px] font-bold uppercase tracking-[0.14em] text-brand-cyan-ink"}>
                  {"Tech Tips for Kids"}
                </p>
                <h3 className={"mt-2 font-heading text-lg font-bold leading-snug"}>
                  {"What is a prompt? A kid's guide"}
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
            </SiteLink>
          </BlogItem>
          <BlogItem className={"h-full"} slug={"robotics-first-robot"}>
            <SiteLink className={"group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-shadow hover:shadow-lift"} href={"/blog/robotics-first-robot"}>
              <div className={"relative h-44"}>
                <img src={"/images/photo-1485827404703-89b55fcc595e-1200.jpg"} alt={"Your child's first robot: what to buy"} className={"h-full w-full object-cover"} />
              </div>
              <div className={"flex flex-1 flex-col p-5"}>
                <p className={"text-[11px] font-bold uppercase tracking-[0.14em] text-brand-cyan-ink"}>
                  {"Tutorials"}
                </p>
                <h3 className={"mt-2 font-heading text-lg font-bold leading-snug"}>
                  {"Your child's first robot: what to buy"}
                </h3>
                <p className={"mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground"}>
                  {"You do not need an expensive kit. You need three parts, one afternoon and a lot of tape."}
                </p>
                <p className={"mt-auto pt-4 text-xs text-muted-foreground"}>
                  {"Oct 12, 2026"}
                  {" · "}
                  {"6 min read"}
                </p>
              </div>
            </SiteLink>
          </BlogItem>
          <BlogItem className={"h-full"} slug={"ai-jobs-for-teens"}>
            <SiteLink className={"group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-shadow hover:shadow-lift"} href={"/blog/ai-jobs-for-teens"}>
              <div className={"relative h-44"}>
                <img src={"/images/photo-1526374965328-7f61d4dc18c5-1200.jpg"} alt={"What AI means for the jobs your teen will do"} className={"h-full w-full object-cover"} />
              </div>
              <div className={"flex flex-1 flex-col p-5"}>
                <p className={"text-[11px] font-bold uppercase tracking-[0.14em] text-brand-cyan-ink"}>
                  {"AI News"}
                </p>
                <h3 className={"mt-2 font-heading text-lg font-bold leading-snug"}>
                  {"What AI means for the jobs your teen will do"}
                </h3>
                <p className={"mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground"}>
                  {"A calm look at which skills stay valuable — and which tasks are already automated."}
                </p>
                <p className={"mt-auto pt-4 text-xs text-muted-foreground"}>
                  {"Sep 29, 2026"}
                  {" · "}
                  {"7 min read"}
                </p>
              </div>
            </SiteLink>
          </BlogItem>
          <BlogItem className={"h-full"} slug={"safe-ai-for-kids"}>
            <SiteLink className={"group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-shadow hover:shadow-lift"} href={"/blog/safe-ai-for-kids"}>
              <div className={"relative h-44"}>
                <img src={"/images/photo-1550751827-4bd374c3f58b-1200.jpg"} alt={"Safe AI use: a checklist for families"} className={"h-full w-full object-cover"} />
              </div>
              <div className={"flex flex-1 flex-col p-5"}>
                <p className={"text-[11px] font-bold uppercase tracking-[0.14em] text-brand-cyan-ink"}>
                  {"Parenting Guides"}
                </p>
                <h3 className={"mt-2 font-heading text-lg font-bold leading-snug"}>
                  {"Safe AI use: a checklist for families"}
                </h3>
                <p className={"mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground"}>
                  {"Six questions to ask before your child opens an AI tool on their own."}
                </p>
                <p className={"mt-auto pt-4 text-xs text-muted-foreground"}>
                  {"Sep 15, 2026"}
                  {" · "}
                  {"4 min read"}
                </p>
              </div>
            </SiteLink>
          </BlogItem>
        </div>
      </section>
    </main>
  );
}
