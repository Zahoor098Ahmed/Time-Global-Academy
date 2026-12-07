import { PublicProjects } from "../PublicContent.jsx";
import { CmsText } from "../ContentContext.jsx";
import { Quiz, SiteLink } from "../interactions.jsx";

export default function Page() {
  return (
    <main className={"flex-1"}>
      <section className={"relative overflow-hidden border-b border-border bg-brand-surface"}>
        <div aria-hidden={"true"} className={"pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-cyan/20 blur-3xl"} />
        <div aria-hidden={"true"} className={"pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-brand-orange/15 blur-3xl"} />
        <div className={"relative mx-auto max-w-7xl px-6 py-14 sm:py-16"}>
          <p className={"text-xs font-semibold uppercase tracking-[0.18em] text-brand-cyan-ink"}>
            <CmsText id="kids-zone-7590cf5a13">{"Kids zone"}</CmsText>
          </p>
          <h1 className={"mt-3 max-w-3xl font-heading text-4xl font-extrabold leading-tight sm:text-5xl"}>
            <CmsText id="kids-zone-a57a2245ad">{"Play first. Learn without noticing."}</CmsText>
          </h1>
          <p className={"mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground"}>
            <CmsText id="kids-zone-00106a180a">{"A quick tech quiz, some genuinely strange facts, and real projects built by students your age. No login, no sign-up — just start."}</CmsText>
          </p>
        </div>
      </section>
      <section className={"mx-auto max-w-7xl px-4 py-12 sm:px-6"}>
        <div className={"grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start"}>
          <div>
            <h2 className={"font-heading text-2xl font-extrabold"}>
              <CmsText id="kids-zone-59880b0102">{"The big tech quiz"}</CmsText>
            </h2>
            <p className={"mt-2 text-sm leading-relaxed text-muted-foreground"}>
              <CmsText id="kids-zone-1778c96591">{"Eight questions on AI, robots, coding and staying safe online. Get one wrong and you learn why — that is the whole point."}</CmsText>
            </p>
            <div className={"mt-5 space-y-3"}>
              <div className={"flex gap-3 rounded-3xl border border-border bg-card p-4 shadow-soft"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-lightbulb mt-0.5 h-4 w-4 shrink-0 text-brand-orange"}>
                  <path d={"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"} />
                  <path d={"M9 18h6"} />
                  <path d={"M10 22h4"} />
                </svg>
                <p className={"text-sm leading-relaxed text-muted-foreground"}>
                  <CmsText id="kids-zone-dc54e8c080">{"The first computer bug was a real moth, found inside a machine in 1947."}</CmsText>
                </p>
              </div>
              <div className={"flex gap-3 rounded-3xl border border-border bg-card p-4 shadow-soft"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-lightbulb mt-0.5 h-4 w-4 shrink-0 text-brand-orange"}>
                  <path d={"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"} />
                  <path d={"M9 18h6"} />
                  <path d={"M10 22h4"} />
                </svg>
                <p className={"text-sm leading-relaxed text-muted-foreground"}>
                  <CmsText id="kids-zone-f77dc6b653">{"A single AI model can be trained on more words than a person reads in 2,000 lifetimes."}</CmsText>
                </p>
              </div>
              <div className={"flex gap-3 rounded-3xl border border-border bg-card p-4 shadow-soft"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-lightbulb mt-0.5 h-4 w-4 shrink-0 text-brand-orange"}>
                  <path d={"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"} />
                  <path d={"M9 18h6"} />
                  <path d={"M10 22h4"} />
                </svg>
                <p className={"text-sm leading-relaxed text-muted-foreground"}>
                  <CmsText id="kids-zone-50ae3f4f66">{"Your phone has more computing power than the guidance computer that landed humans on the Moon."}</CmsText>
                </p>
              </div>
              <div className={"flex gap-3 rounded-3xl border border-border bg-card p-4 shadow-soft"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-lightbulb mt-0.5 h-4 w-4 shrink-0 text-brand-orange"}>
                  <path d={"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"} />
                  <path d={"M9 18h6"} />
                  <path d={"M10 22h4"} />
                </svg>
                <p className={"text-sm leading-relaxed text-muted-foreground"}>
                  <CmsText id="kids-zone-d064051a8f">{"The word 'robot' comes from a Czech play written in 1920."}</CmsText>
                </p>
              </div>
            </div>
          </div>
          <Quiz />
        </div>
      </section>
      <section className={"border-y border-border bg-brand-surface py-14"}>
        <div className={"mx-auto max-w-7xl px-4 sm:px-6"}>
          <div className={"flex flex-wrap items-end justify-between gap-4"}>
            <div>
              <p className={"text-xs font-semibold uppercase tracking-[0.18em] text-brand-cyan-ink"}>
                <CmsText id="kids-zone-529d1d9882">{"Student projects"}</CmsText>
              </p>
              <h2 className={"mt-2 font-heading text-2xl font-extrabold sm:text-3xl"}>
                <CmsText id="kids-zone-48df04b477">{"Built by students, not by us"}</CmsText>
              </h2>
            </div>
            <SiteLink className={"inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-input bg-transparent shadow-sm hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2 rounded-full"} href={"/courses"}>
              {"Make your own"}
            </SiteLink>
          </div>
          <PublicProjects />
        </div>
      </section>
      <section className={"mx-auto max-w-7xl px-4 py-14 sm:px-6"}>
        <div className={"rounded-4xl bg-brand-deep p-7 text-brand-on-deep sm:p-10"}>
          <h2 className={"font-heading text-2xl font-extrabold sm:text-3xl"}>
            <CmsText id="kids-zone-7b6df40cea">{"Want to build something like this?"}</CmsText>
          </h2>
          <p className={"mt-3 max-w-2xl text-sm leading-relaxed opacity-80 sm:text-base"}>
            <CmsText id="kids-zone-e8307050a2">{"Every project on this page started with one class. Pick a course that matches what you like — games, robots, design or video — and bring a friend."}</CmsText>
          </p>
          <div className={"mt-6 flex flex-wrap gap-3"}>
            <SiteLink className={"inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 shadow h-9 px-4 py-2 rounded-full bg-brand-cyan text-brand-orange-ink hover:bg-brand-cyan/90"} href={"/courses"}>
              {"Explore courses"}
            </SiteLink>
            <SiteLink className={"inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border shadow-sm hover:text-accent-foreground h-9 px-4 py-2 rounded-full border-brand-on-deep/30 bg-transparent text-brand-on-deep hover:bg-brand-on-deep/10"} href={"/admissions?type=demo"}>
              {"Try a free class"}
            </SiteLink>
          </div>
        </div>
      </section>
    </main>
  );
}
