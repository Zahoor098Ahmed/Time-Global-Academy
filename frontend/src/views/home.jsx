import HomeHero from "./HomeHero.jsx";
import { FeaturedCourses, PublicArticles } from "../PublicContent.jsx";
import { CmsText, SiteSetting, useContent } from "../ContentContext.jsx";
import { Copy, TestimonialCard, TestimonialControls, SiteLink } from "../interactions.jsx";

export default function Page() {
  const { courses } = useContent();
  return (
    <main className={"flex-1"}>
      <HomeHero />
      <section className="academy-stats bg-foreground text-background">
        <div className={"mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-12 sm:grid-cols-4"}>
          <div className={"text-center"}>
            <p className={"font-heading text-3xl font-extrabold sm:text-4xl"}>
              <span>
                <SiteSetting name="studentsTrained" />
                {"+"}
              </span>
            </p>
            <p className={"mt-1 text-xs font-medium uppercase tracking-[0.14em] opacity-70"}>
              <Copy ur={"تربیت یافتہ طلبہ"}>{"Students trained"}</Copy>
            </p>
          </div>
          <div className={"text-center"}>
            <p className={"font-heading text-3xl font-extrabold sm:text-4xl"}>
              <span>
                {courses.length}
              </span>
            </p>
            <p className={"mt-1 text-xs font-medium uppercase tracking-[0.14em] opacity-70"}>
              <Copy ur={"کورسز"}>{"Courses"}</Copy>
            </p>
          </div>
          <div className={"text-center"}>
            <p className={"font-heading text-3xl font-extrabold sm:text-4xl"}>
              <span>
                <SiteSetting name="instructorCount" />
              </span>
            </p>
            <p className={"mt-1 text-xs font-medium uppercase tracking-[0.14em] opacity-70"}>
              <Copy ur={"ماہر اساتذہ"}>{"Expert instructors"}</Copy>
            </p>
          </div>
          <div className={"text-center"}>
            <p className={"font-heading text-3xl font-extrabold sm:text-4xl"}>
              <span>
                <SiteSetting name="successRate" />
                {"%"}
              </span>
            </p>
            <p className={"mt-1 text-xs font-medium uppercase tracking-[0.14em] opacity-70"}>
              <Copy ur={"کامیابی کی شرح"}>{"Success rate"}</Copy>
            </p>
          </div>
        </div>
      </section>
      <div className="academy-paper academy-paper-catalogue">
        <section className={"mx-auto max-w-7xl px-6 py-20"}>
          <div className={"flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end"}>
            <div className={"max-w-2xl "}>
              <p className={"mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-cyan-ink"}>
                <CmsText id="home-962599197c">{"Popular right now"}</CmsText>
              </p>
              <h2 className={"font-heading text-3xl font-bold sm:text-4xl"}>
                <CmsText id="home-4fdd9a395d">{"Courses kids actually ask for"}</CmsText>
              </h2>
              <p className={"mt-4 text-base leading-relaxed text-muted-foreground"}>
                <CmsText id="home-b3eb8b8b89">{"Small batches, real projects, and a certificate at the end of every course."}</CmsText>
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
          <FeaturedCourses />
        </section>
      </div>
      <div className="academy-paper academy-paper-workbench">
        <section className={"py-20"}>
          <div className={"mx-auto max-w-7xl px-6"}>
            <div className={"mx-auto max-w-2xl text-center "}>
              <p className={"mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-cyan-ink"}>
                <CmsText id="home-8428a003cd">{"Why choose us"}</CmsText>
              </p>
              <h2 className={"font-heading text-3xl font-bold sm:text-4xl"}>
                <CmsText id="home-02dd562103">{"Serious technology, taught gently"}</CmsText>
              </h2>
              <p className={"mt-4 text-base leading-relaxed text-muted-foreground"}>
                <CmsText id="home-2314e2fce6">{"We are a Time Global Tech division, so the teaching comes from people who build this stuff for a living — but the classroom stays friendly."}</CmsText>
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
                      <CmsText id="home-4469b0e9a8">{"Expert trainers"}</CmsText>
                    </h3>
                    <p className={"mt-1.5 text-sm leading-relaxed text-muted-foreground"}>
                      <CmsText id="home-b436914b45">{"Working engineers and designers who teach part-time and know the industry first-hand."}</CmsText>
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
                      <CmsText id="home-148ad184fe">{"Hands-on projects"}</CmsText>
                    </h3>
                    <p className={"mt-1.5 text-sm leading-relaxed text-muted-foreground"}>
                      <CmsText id="home-60b86ab6b8">{"Every course ends with something real your child built, tested and can show off."}</CmsText>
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
                      <CmsText id="home-bb21d9a9f4">{"Kid-friendly teaching"}</CmsText>
                    </h3>
                    <p className={"mt-1.5 text-sm leading-relaxed text-muted-foreground"}>
                      <CmsText id="home-db574b7c21">{"Small groups, simple language and lots of encouragement — no jargon, no pressure."}</CmsText>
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
                      <CmsText id="home-b3e4eb01f1">{"Certificates"}</CmsText>
                    </h3>
                    <p className={"mt-1.5 text-sm leading-relaxed text-muted-foreground"}>
                      <CmsText id="home-bd59dec305">{"A verifiable certificate after every completed course, ready to download and share."}</CmsText>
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
                      <CmsText id="home-94486822e5">{"Flexible timings"}</CmsText>
                    </h3>
                    <p className={"mt-1.5 text-sm leading-relaxed text-muted-foreground"}>
                      <CmsText id="home-dc4b74a188">{"Evening and weekend batches run online and at our Karachi campus, so school always comes first."}</CmsText>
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
                      <CmsText id="home-7986275a4d">{"Affordable fees"}</CmsText>
                    </h3>
                    <p className={"mt-1.5 text-sm leading-relaxed text-muted-foreground"}>
                      <CmsText id="home-ef8623aadd">{"Clear pricing with instalment options and sibling discounts — no hidden charges."}</CmsText>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <div className="academy-paper academy-paper-learning">
        <section className={"mx-auto max-w-7xl px-6 py-20"}>
          <div className={"mx-auto max-w-2xl text-center "}>
            <p className={"mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-cyan-ink"}>
              <CmsText id="home-4d5f2b2f2b">{"The learning path"}</CmsText>
            </p>
            <h2 className={"font-heading text-3xl font-bold sm:text-4xl"}>
              <CmsText id="home-8f3f937eb1">{"From curious to capable"}</CmsText>
            </h2>
            <p className={"mt-4 text-base leading-relaxed text-muted-foreground"}>
              <CmsText id="home-e4ac2ccfa4">{"A clear route from first clicks to real, launchable projects — with a step that fits every age."}</CmsText>
            </p>
          </div>
          <div className={"relative mt-12 grid gap-6 lg:grid-cols-3"}>
            <div aria-hidden={"true"} className={"absolute inset-x-6 top-14 hidden h-px bg-gradient-to-r from-transparent via-border to-transparent lg:block"} />
            <div className={"relative h-full"}>
              <div className={"h-full rounded-4xl border border-border bg-card p-7 shadow-soft"}>
                <div className={"flex items-center justify-between"}>
                  <span className={"rounded-full bg-secondary px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground"}>
                    <CmsText id="home-779e628e86">{"Ages 6 – 9"}</CmsText>
                  </span>
                  <span className={"grid h-9 w-9 place-items-center rounded-full bg-brand-deep font-heading text-sm font-bold text-brand-on-deep"}>
                    {"1"}
                  </span>
                </div>
                <h3 className={"mt-5 font-heading text-xl font-bold"}>
                  <CmsText id="home-60575a6ebb">{"Beginner"}</CmsText>
                </h3>
                <p className={"text-sm font-semibold text-brand-cyan-ink"}>
                  <CmsText id="home-48ba70f098">{"Explore & play"}</CmsText>
                </p>
                <p className={"mt-3 text-sm leading-relaxed text-muted-foreground"}>
                  <CmsText id="home-80fc56a6a1">{"Curiosity first. Kids meet technology through games, stories and simple block coding."}</CmsText>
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
                    <CmsText id="home-510dd67d17">{"Ages 10 – 13"}</CmsText>
                  </span>
                  <span className={"grid h-9 w-9 place-items-center rounded-full bg-brand-deep font-heading text-sm font-bold text-brand-on-deep"}>
                    {"2"}
                  </span>
                </div>
                <h3 className={"mt-5 font-heading text-xl font-bold"}>
                  <CmsText id="home-b1cfe72fd2">{"Intermediate"}</CmsText>
                </h3>
                <p className={"text-sm font-semibold text-brand-cyan-ink"}>
                  <CmsText id="home-f905ff9322">{"Build & question"}</CmsText>
                </p>
                <p className={"mt-3 text-sm leading-relaxed text-muted-foreground"}>
                  <CmsText id="home-cad9fb0ae3">{"Students start making real things: prompts, small games, robots and posters."}</CmsText>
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
                    <CmsText id="home-0d2b125156">{"Ages 14 – 17"}</CmsText>
                  </span>
                  <span className={"grid h-9 w-9 place-items-center rounded-full bg-brand-deep font-heading text-sm font-bold text-brand-on-deep"}>
                    {"3"}
                  </span>
                </div>
                <h3 className={"mt-5 font-heading text-xl font-bold"}>
                  <CmsText id="home-4d06472695">{"Advanced"}</CmsText>
                </h3>
                <p className={"text-sm font-semibold text-brand-cyan-ink"}>
                  <CmsText id="home-8877b50375">{"Create & launch"}</CmsText>
                </p>
                <p className={"mt-3 text-sm leading-relaxed text-muted-foreground"}>
                  <CmsText id="home-5c8ec66ac9">{"Teens work like junior professionals — building, testing and publishing real projects."}</CmsText>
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
      </div>
      <div className="academy-paper academy-paper-families">
        <section className={"py-20"}>
          <div className={"mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-[0.8fr_1.2fr]"}>
            <div>
              <div className={"max-w-2xl "}>
                <p className={"mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-cyan-ink"}>
                  <CmsText id="home-4b098e9220">{"Parents & students"}</CmsText>
                </p>
                <h2 className={"font-heading text-3xl font-bold sm:text-4xl"}>
                  <CmsText id="home-1434a09150">{"What families say"}</CmsText>
                </h2>
                <p className={"mt-4 text-base leading-relaxed text-muted-foreground"}>
                  <CmsText id="home-79937f3be2">{"Real feedback from the people who sit in our classes and drive their children to them."}</CmsText>
                </p>
              </div>
              <TestimonialControls />
            </div>
            <TestimonialCard />
          </div>
        </section>
      </div>
      <div className="academy-paper academy-paper-journal">
        <section className={"mx-auto max-w-7xl px-6 py-20"}>
          <div className={"flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end"}>
            <div className={"max-w-2xl "}>
              <p className={"mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-cyan-ink"}>
                <CmsText id="home-3500071337">{"From the blog"}</CmsText>
              </p>
              <h2 className={"font-heading text-3xl font-bold sm:text-4xl"}>
                <CmsText id="home-78cd9b1e3a">{"Guidance for parents and students"}</CmsText>
              </h2>
              <p className={"mt-4 text-base leading-relaxed text-muted-foreground"}>
                <CmsText id="home-734289a02b">{"Short, practical reads on AI at home, screen time and the skills that will matter."}</CmsText>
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
          <PublicArticles featured />
        </section>
      </div>
      <section className={"mx-auto max-w-7xl px-6 pb-20"}>
        <div className="academy-lab-cta relative overflow-hidden rounded-5xl bg-brand-deep px-8 py-14 text-brand-on-deep shadow-lift sm:px-14">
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
                <CmsText id="home-d2e0b2a2e1">{"Sit in on a real class before you decide"}</CmsText>
              </h2>
              <p className={"mt-4 max-w-xl text-sm leading-relaxed opacity-80"}>
                <CmsText id="home-25be910016">{"One free 45-minute session with the actual instructor, no payment and no commitment. Your child tries the tools, you meet the teacher, and you both see how it feels."}</CmsText>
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
