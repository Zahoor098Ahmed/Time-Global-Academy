import { Quiz, SiteLink } from "../interactions.jsx";

export default function Page() {
  return (
    <main className={"flex-1"}>
      <section className={"relative overflow-hidden border-b border-border bg-brand-surface"}>
        <div aria-hidden={"true"} className={"pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-cyan/20 blur-3xl"} />
        <div aria-hidden={"true"} className={"pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-brand-orange/15 blur-3xl"} />
        <div className={"relative mx-auto max-w-7xl px-6 py-14 sm:py-16"}>
          <p className={"text-xs font-semibold uppercase tracking-[0.18em] text-brand-cyan-ink"}>
            {"Kids zone"}
          </p>
          <h1 className={"mt-3 max-w-3xl font-heading text-4xl font-extrabold leading-tight sm:text-5xl"}>
            {"Play first. Learn without noticing."}
          </h1>
          <p className={"mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground"}>
            {"A quick tech quiz, some genuinely strange facts, and real projects built by students your age. No login, no sign-up — just start."}
          </p>
        </div>
      </section>
      <section className={"mx-auto max-w-7xl px-4 py-12 sm:px-6"}>
        <div className={"grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start"}>
          <div>
            <h2 className={"font-heading text-2xl font-extrabold"}>
              {"The big tech quiz"}
            </h2>
            <p className={"mt-2 text-sm leading-relaxed text-muted-foreground"}>
              {"Eight questions on AI, robots, coding and staying safe online. Get one wrong and you learn why — that is the whole point."}
            </p>
            <div className={"mt-5 space-y-3"}>
              <div className={"flex gap-3 rounded-3xl border border-border bg-card p-4 shadow-soft"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-lightbulb mt-0.5 h-4 w-4 shrink-0 text-brand-orange"}>
                  <path d={"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"} />
                  <path d={"M9 18h6"} />
                  <path d={"M10 22h4"} />
                </svg>
                <p className={"text-sm leading-relaxed text-muted-foreground"}>
                  {"The first computer bug was a real moth, found inside a machine in 1947."}
                </p>
              </div>
              <div className={"flex gap-3 rounded-3xl border border-border bg-card p-4 shadow-soft"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-lightbulb mt-0.5 h-4 w-4 shrink-0 text-brand-orange"}>
                  <path d={"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"} />
                  <path d={"M9 18h6"} />
                  <path d={"M10 22h4"} />
                </svg>
                <p className={"text-sm leading-relaxed text-muted-foreground"}>
                  {"A single AI model can be trained on more words than a person reads in 2,000 lifetimes."}
                </p>
              </div>
              <div className={"flex gap-3 rounded-3xl border border-border bg-card p-4 shadow-soft"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-lightbulb mt-0.5 h-4 w-4 shrink-0 text-brand-orange"}>
                  <path d={"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"} />
                  <path d={"M9 18h6"} />
                  <path d={"M10 22h4"} />
                </svg>
                <p className={"text-sm leading-relaxed text-muted-foreground"}>
                  {"Your phone has more computing power than the guidance computer that landed humans on the Moon."}
                </p>
              </div>
              <div className={"flex gap-3 rounded-3xl border border-border bg-card p-4 shadow-soft"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-lightbulb mt-0.5 h-4 w-4 shrink-0 text-brand-orange"}>
                  <path d={"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"} />
                  <path d={"M9 18h6"} />
                  <path d={"M10 22h4"} />
                </svg>
                <p className={"text-sm leading-relaxed text-muted-foreground"}>
                  {"The word 'robot' comes from a Czech play written in 1920."}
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
                {"Student projects"}
              </p>
              <h2 className={"mt-2 font-heading text-2xl font-extrabold sm:text-3xl"}>
                {"Built by students, not by us"}
              </h2>
            </div>
            <SiteLink className={"inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-input bg-transparent shadow-sm hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2 rounded-full"} href={"/courses"}>
              {"Make your own"}
            </SiteLink>
          </div>
          <div className={"mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"}>
            <div className={"h-full"}>
              <div className={"flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft"}>
                <div className={"relative h-40"}>
                  <img src={"/images/photo-1485827404703-89b55fcc595e-800.jpg"} alt={"Water Saver Bot"} className={"h-full w-full object-cover"} />
                  <div className={"inline-flex items-center border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent shadow absolute left-3 top-3 rounded-full bg-background/90 text-foreground hover:bg-background"}>
                    {"Robotics"}
                  </div>
                </div>
                <div className={"flex flex-1 flex-col p-5"}>
                  <h3 className={"font-heading text-base font-bold"}>
                    {"Water Saver Bot"}
                  </h3>
                  <p className={"text-xs font-medium text-brand-cyan-ink"}>
                    {"Zoya, 11"}
                  </p>
                  <p className={"mt-2 text-sm leading-relaxed text-muted-foreground"}>
                    {"A robot that buzzes when the tap is left running for more than a minute."}
                  </p>
                </div>
              </div>
            </div>
            <div className={"h-full"}>
              <div className={"flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft"}>
                <div className={"relative h-40"}>
                  <img src={"/images/photo-1503676260728-1c00da094a0b-800.jpg"} alt={"Space Quiz Game"} className={"h-full w-full object-cover"} />
                  <div className={"inline-flex items-center border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent shadow absolute left-3 top-3 rounded-full bg-background/90 text-foreground hover:bg-background"}>
                    {"Scratch"}
                  </div>
                </div>
                <div className={"flex flex-1 flex-col p-5"}>
                  <h3 className={"font-heading text-base font-bold"}>
                    {"Space Quiz Game"}
                  </h3>
                  <p className={"text-xs font-medium text-brand-cyan-ink"}>
                    {"Hamza, 8"}
                  </p>
                  <p className={"mt-2 text-sm leading-relaxed text-muted-foreground"}>
                    {"A Scratch game with 20 questions about the solar system and a scoreboard."}
                  </p>
                </div>
              </div>
            </div>
            <div className={"h-full"}>
              <div className={"flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft"}>
                <div className={"relative h-40"}>
                  <img src={"/images/photo-1498050108023-c5249f4df085-800.jpg"} alt={"School Canteen Site"} className={"h-full w-full object-cover"} />
                  <div className={"inline-flex items-center border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent shadow absolute left-3 top-3 rounded-full bg-background/90 text-foreground hover:bg-background"}>
                    {"Web"}
                  </div>
                </div>
                <div className={"flex flex-1 flex-col p-5"}>
                  <h3 className={"font-heading text-base font-bold"}>
                    {"School Canteen Site"}
                  </h3>
                  <p className={"text-xs font-medium text-brand-cyan-ink"}>
                    {"Ali, 15"}
                  </p>
                  <p className={"mt-2 text-sm leading-relaxed text-muted-foreground"}>
                    {"A responsive website showing the weekly canteen menu and prices."}
                  </p>
                </div>
              </div>
            </div>
            <div className={"h-full"}>
              <div className={"flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft"}>
                <div className={"relative h-40"}>
                  <img src={"/images/photo-1618005182384-a83a8bd57fbe-800.jpg"} alt={"AI Poster Series"} className={"h-full w-full object-cover"} />
                  <div className={"inline-flex items-center border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent shadow absolute left-3 top-3 rounded-full bg-background/90 text-foreground hover:bg-background"}>
                    {"Design"}
                  </div>
                </div>
                <div className={"flex flex-1 flex-col p-5"}>
                  <h3 className={"font-heading text-base font-bold"}>
                    {"AI Poster Series"}
                  </h3>
                  <p className={"text-xs font-medium text-brand-cyan-ink"}>
                    {"Maryam, 13"}
                  </p>
                  <p className={"mt-2 text-sm leading-relaxed text-muted-foreground"}>
                    {"Three posters about saving water, designed with Canva AI."}
                  </p>
                </div>
              </div>
            </div>
            <div className={"h-full"}>
              <div className={"flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft"}>
                <div className={"relative h-40"}>
                  <img src={"/images/photo-1518770660439-4636190af475-800.jpg"} alt={"Line-Following Rover"} className={"h-full w-full object-cover"} />
                  <div className={"inline-flex items-center border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent shadow absolute left-3 top-3 rounded-full bg-background/90 text-foreground hover:bg-background"}>
                    {"Robotics"}
                  </div>
                </div>
                <div className={"flex flex-1 flex-col p-5"}>
                  <h3 className={"font-heading text-base font-bold"}>
                    {"Line-Following Rover"}
                  </h3>
                  <p className={"text-xs font-medium text-brand-cyan-ink"}>
                    {"Ahmed, 12"}
                  </p>
                  <p className={"mt-2 text-sm leading-relaxed text-muted-foreground"}>
                    {"A robot that follows a black tape track and stops at obstacles."}
                  </p>
                </div>
              </div>
            </div>
            <div className={"h-full"}>
              <div className={"flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft"}>
                <div className={"relative h-40"}>
                  <img src={"/images/photo-1620712943543-bcc4688e7485-800.jpg"} alt={"Homework Helper Chatbot"} className={"h-full w-full object-cover"} />
                  <div className={"inline-flex items-center border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent shadow absolute left-3 top-3 rounded-full bg-background/90 text-foreground hover:bg-background"}>
                    {"AI"}
                  </div>
                </div>
                <div className={"flex flex-1 flex-col p-5"}>
                  <h3 className={"font-heading text-base font-bold"}>
                    {"Homework Helper Chatbot"}
                  </h3>
                  <p className={"text-xs font-medium text-brand-cyan-ink"}>
                    {"Sara, 14"}
                  </p>
                  <p className={"mt-2 text-sm leading-relaxed text-muted-foreground"}>
                    {"A prompt-based study helper that quizzes students before exams."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className={"mx-auto max-w-7xl px-4 py-14 sm:px-6"}>
        <div className={"rounded-4xl bg-brand-deep p-7 text-brand-on-deep sm:p-10"}>
          <h2 className={"font-heading text-2xl font-extrabold sm:text-3xl"}>
            {"Want to build something like this?"}
          </h2>
          <p className={"mt-3 max-w-2xl text-sm leading-relaxed opacity-80 sm:text-base"}>
            {"Every project on this page started with one class. Pick a course that matches what you like — games, robots, design or video — and bring a friend."}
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
