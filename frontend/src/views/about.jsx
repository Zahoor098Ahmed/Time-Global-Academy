import { SiteLink } from "../interactions.jsx";

export default function Page() {
  return (
    <main className={"flex-1"}>
      <section className={"relative overflow-hidden border-b border-border bg-brand-surface"}>
        <div aria-hidden={"true"} className={"pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-cyan/20 blur-3xl"} />
        <div aria-hidden={"true"} className={"pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-brand-orange/15 blur-3xl"} />
        <div className={"relative mx-auto max-w-7xl px-6 py-14 sm:py-16"}>
          <p className={"text-xs font-semibold uppercase tracking-[0.18em] text-brand-cyan-ink"}>
            {"About us"}
          </p>
          <h1 className={"mt-3 max-w-3xl font-heading text-4xl font-extrabold leading-tight sm:text-5xl"}>
            {"A learning academy built by people who ship technology"}
          </h1>
          <p className={"mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground"}>
            {"Time Global Academy is the education division of Time Global Tech. We take the same tools our own engineers and designers use every day and turn them into classes a nine-year-old can enjoy."}
          </p>
        </div>
      </section>
      <section className={"mx-auto max-w-7xl px-4 py-14 sm:px-6"}>
        <div className={"grid gap-10 lg:grid-cols-2 lg:items-center"}>
          <div>
            <h2 className={"font-heading text-3xl font-extrabold leading-tight"}>
              {"Why we started teaching"}
            </h2>
            <div className={"mt-5 space-y-4 text-[15px] leading-7 text-muted-foreground"}>
              <p>
                {"Our team has spent years building software for clients. Every year we noticed the same thing: the people who thrived were not the ones who memorised the most, but the ones who were comfortable trying, failing and asking good questions."}
              </p>
              <p>
                {"Children are naturally like that. Somewhere between primary school and university, most of them lose it. So we built a place where the trying is the point — with patient instructors, small groups and projects that actually matter to the student."}
              </p>
              <p>
                {"We teach in plain language, in English and Urdu, online and at our campus in the city. Parents are always welcome to sit in on a demo class before paying anything."}
              </p>
            </div>
            <div className={"mt-7 flex flex-wrap gap-3"}>
              <SiteLink className={"inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 shadow h-9 px-4 py-2 rounded-full bg-brand-orange text-brand-orange-ink hover:bg-brand-orange/90"} href={"/admissions?type=demo"}>
                {"Book a free demo"}
              </SiteLink>
              <SiteLink className={"inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-input bg-transparent shadow-sm hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2 rounded-full"} href={"/courses"}>
                {"See our courses"}
              </SiteLink>
            </div>
          </div>
          <div className={"relative h-72 overflow-hidden rounded-4xl shadow-lift sm:h-96"}>
            <img src={"/images/photo-1522202176988-66273c2fd55f-1200.jpg"} alt={"Students working together in a classroom"} className={"h-full w-full object-cover"} />
          </div>
        </div>
        <div className={"mt-14 grid grid-cols-2 gap-4 rounded-4xl border border-border bg-card p-6 shadow-soft sm:grid-cols-4 sm:p-8"}>
          <div className={"text-center"}>
            <p className={"font-heading text-3xl font-extrabold text-brand-cyan-ink"}>
              {"2,400"}
              {"+"}
            </p>
            <p className={"mt-1 text-xs font-medium text-muted-foreground"}>
              {"Students trained"}
            </p>
          </div>
          <div className={"text-center"}>
            <p className={"font-heading text-3xl font-extrabold text-brand-cyan-ink"}>
              {"24"}
            </p>
            <p className={"mt-1 text-xs font-medium text-muted-foreground"}>
              {"Courses"}
            </p>
          </div>
          <div className={"text-center"}>
            <p className={"font-heading text-3xl font-extrabold text-brand-cyan-ink"}>
              {"18"}
            </p>
            <p className={"mt-1 text-xs font-medium text-muted-foreground"}>
              {"Expert instructors"}
            </p>
          </div>
          <div className={"text-center"}>
            <p className={"font-heading text-3xl font-extrabold text-brand-cyan-ink"}>
              {"96"}
              {"%"}
            </p>
            <p className={"mt-1 text-xs font-medium text-muted-foreground"}>
              {"Success rate"}
            </p>
          </div>
        </div>
      </section>
      <section className={"border-y border-border bg-brand-surface py-14"}>
        <div className={"mx-auto max-w-7xl px-4 sm:px-6"}>
          <div className={"mx-auto max-w-2xl text-center "}>
            <p className={"mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-cyan-ink"}>
              {"What we believe"}
            </p>
            <h2 className={"font-heading text-3xl font-bold sm:text-4xl"}>
              {"Four principles behind every class"}
            </h2>
          </div>
          <div className={"mt-10 grid gap-5 sm:grid-cols-2"}>
            <div className={""}>
              <div className={"flex h-full gap-4 rounded-3xl border border-border bg-card p-5 shadow-soft"}>
                <span className={"grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-cyan/15 text-brand-cyan-ink"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-lightbulb h-5 w-5"}>
                    <path d={"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"} />
                    <path d={"M9 18h6"} />
                    <path d={"M10 22h4"} />
                  </svg>
                </span>
                <div>
                  <h3 className={"font-heading text-base font-bold"}>
                    {"Curiosity before tools"}
                  </h3>
                  <p className={"mt-1.5 text-sm leading-relaxed text-muted-foreground"}>
                    {"We teach children how to think about technology, not just which buttons to press. Tools change every year; judgement does not."}
                  </p>
                </div>
              </div>
            </div>
            <div className={""}>
              <div className={"flex h-full gap-4 rounded-3xl border border-border bg-card p-5 shadow-soft"}>
                <span className={"grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-cyan/15 text-brand-cyan-ink"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-shield-check h-5 w-5"}>
                    <path d={"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"} />
                    <path d={"m9 12 2 2 4-4"} />
                  </svg>
                </span>
                <div>
                  <h3 className={"font-heading text-base font-bold"}>
                    {"Safety is not an afterthought"}
                  </h3>
                  <p className={"mt-1.5 text-sm leading-relaxed text-muted-foreground"}>
                    {"Every AI class includes privacy, honesty and what to do when something feels wrong online."}
                  </p>
                </div>
              </div>
            </div>
            <div className={""}>
              <div className={"flex h-full gap-4 rounded-3xl border border-border bg-card p-5 shadow-soft"}>
                <span className={"grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-cyan/15 text-brand-cyan-ink"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-heart-handshake h-5 w-5"}>
                    <path d={"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"} />
                    <path d={"M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08c.82.82 2.13.85 3 .07l2.07-1.9a2.82 2.82 0 0 1 3.79 0l2.96 2.66"} />
                    <path d={"m18 15-2-2"} />
                    <path d={"m15 18-2-2"} />
                  </svg>
                </span>
                <div>
                  <h3 className={"font-heading text-base font-bold"}>
                    {"Small groups, real attention"}
                  </h3>
                  <p className={"mt-1.5 text-sm leading-relaxed text-muted-foreground"}>
                    {"Batches stay small so a shy child gets the same patience as a loud one."}
                  </p>
                </div>
              </div>
            </div>
            <div className={""}>
              <div className={"flex h-full gap-4 rounded-3xl border border-border bg-card p-5 shadow-soft"}>
                <span className={"grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-cyan/15 text-brand-cyan-ink"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-sparkles h-5 w-5"}>
                    <path d={"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"} />
                    <path d={"M20 3v4"} />
                    <path d={"M22 5h-4"} />
                    <path d={"M4 17v2"} />
                    <path d={"M5 18H3"} />
                  </svg>
                </span>
                <div>
                  <h3 className={"font-heading text-base font-bold"}>
                    {"Something to show at the end"}
                  </h3>
                  <p className={"mt-1.5 text-sm leading-relaxed text-muted-foreground"}>
                    {"No course ends with a certificate alone. It ends with a project the student built, tested and presented."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className={"mx-auto max-w-7xl px-4 py-14 sm:px-6"}>
        <div className={"mx-auto max-w-2xl text-center "}>
          <p className={"mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-cyan-ink"}>
            {"Our instructors"}
          </p>
          <h2 className={"font-heading text-3xl font-bold sm:text-4xl"}>
            {"Working professionals, part-time teachers"}
          </h2>
        </div>
        <div className={"mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"}>
          <div className={"h-full"}>
            <div className={"flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft"}>
              <div className={"relative h-52"}>
                <img src={"/images/photo-1494790108377-be9c29b29330-600.jpg"} alt={"Ayesha Khan"} className={"h-full w-full object-cover"} />
              </div>
              <div className={"flex flex-1 flex-col p-5"}>
                <h3 className={"font-heading text-base font-bold"}>
                  {"Ayesha Khan"}
                </h3>
                <p className={"text-xs font-medium text-brand-cyan-ink"}>
                  {"AI Curriculum Lead"}
                </p>
                <p className={"mt-2 text-sm leading-relaxed text-muted-foreground"}>
                  {"Ten years in data science, now designing the AI curriculum every student at the academy follows."}
                </p>
                <div className={"mt-auto flex flex-wrap gap-1.5 pt-3"}>
                  <span className={"rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium text-muted-foreground"}>
                    {"AI tools"}
                  </span>
                  <span className={"rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium text-muted-foreground"}>
                    {"Prompting"}
                  </span>
                  <span className={"rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium text-muted-foreground"}>
                    {"Data"}
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className={"h-full"}>
            <div className={"flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft"}>
              <div className={"relative h-52"}>
                <img src={"/images/photo-1500648767791-00dcc994a43e-600.jpg"} alt={"Hamza Siddiqui"} className={"h-full w-full object-cover"} />
              </div>
              <div className={"flex flex-1 flex-col p-5"}>
                <h3 className={"font-heading text-base font-bold"}>
                  {"Hamza Siddiqui"}
                </h3>
                <p className={"text-xs font-medium text-brand-cyan-ink"}>
                  {"Robotics Engineer & Trainer"}
                </p>
                <p className={"mt-2 text-sm leading-relaxed text-muted-foreground"}>
                  {"Builds industrial robots by day and runs the academy's robotics lab on weekends."}
                </p>
                <div className={"mt-auto flex flex-wrap gap-1.5 pt-3"}>
                  <span className={"rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium text-muted-foreground"}>
                    {"Robotics"}
                  </span>
                  <span className={"rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium text-muted-foreground"}>
                    {"Arduino"}
                  </span>
                  <span className={"rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium text-muted-foreground"}>
                    {"Sensors"}
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className={"h-full"}>
            <div className={"flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft"}>
              <div className={"relative h-52"}>
                <img src={"/images/photo-1544005313-94ddf0286df2-600.jpg"} alt={"Sana Iqbal"} className={"h-full w-full object-cover"} />
              </div>
              <div className={"flex flex-1 flex-col p-5"}>
                <h3 className={"font-heading text-base font-bold"}>
                  {"Sana Iqbal"}
                </h3>
                <p className={"text-xs font-medium text-brand-cyan-ink"}>
                  {"Software Engineer"}
                </p>
                <p className={"mt-2 text-sm leading-relaxed text-muted-foreground"}>
                  {"Full-stack developer who believes every teenager should ship at least one real project."}
                </p>
                <div className={"mt-auto flex flex-wrap gap-1.5 pt-3"}>
                  <span className={"rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium text-muted-foreground"}>
                    {"Python"}
                  </span>
                  <span className={"rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium text-muted-foreground"}>
                    {"Web"}
                  </span>
                  <span className={"rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium text-muted-foreground"}>
                    {"Apps"}
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className={"h-full"}>
            <div className={"flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft"}>
              <div className={"relative h-52"}>
                <img src={"/images/photo-1517841905240-472988babdf9-600.jpg"} alt={"Fatima Noor"} className={"h-full w-full object-cover"} />
              </div>
              <div className={"flex flex-1 flex-col p-5"}>
                <h3 className={"font-heading text-base font-bold"}>
                  {"Fatima Noor"}
                </h3>
                <p className={"text-xs font-medium text-brand-cyan-ink"}>
                  {"Design Trainer"}
                </p>
                <p className={"mt-2 text-sm leading-relaxed text-muted-foreground"}>
                  {"Brand designer teaching students that good taste is a skill you can practise."}
                </p>
                <div className={"mt-auto flex flex-wrap gap-1.5 pt-3"}>
                  <span className={"rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium text-muted-foreground"}>
                    {"Canva"}
                  </span>
                  <span className={"rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium text-muted-foreground"}>
                    {"AI art"}
                  </span>
                  <span className={"rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium text-muted-foreground"}>
                    {"Typography"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className={"border-y border-border bg-brand-surface py-14"}>
        <div className={"mx-auto max-w-7xl px-4 sm:px-6"}>
          <div className={"mx-auto max-w-2xl text-center "}>
            <p className={"mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-cyan-ink"}>
              {"Why families choose us"}
            </p>
            <h2 className={"font-heading text-3xl font-bold sm:text-4xl"}>
              {"Six things we do differently"}
            </h2>
          </div>
          <div className={"mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"}>
            <div className={"rounded-3xl border border-border bg-card p-5 shadow-soft"}>
              <h3 className={"font-heading text-base font-bold"}>
                {"Expert trainers"}
              </h3>
              <p className={"mt-1.5 text-sm leading-relaxed text-muted-foreground"}>
                {"Working engineers and designers who teach part-time and know the industry first-hand."}
              </p>
            </div>
            <div className={"rounded-3xl border border-border bg-card p-5 shadow-soft"}>
              <h3 className={"font-heading text-base font-bold"}>
                {"Hands-on projects"}
              </h3>
              <p className={"mt-1.5 text-sm leading-relaxed text-muted-foreground"}>
                {"Every course ends with something real your child built, tested and can show off."}
              </p>
            </div>
            <div className={"rounded-3xl border border-border bg-card p-5 shadow-soft"}>
              <h3 className={"font-heading text-base font-bold"}>
                {"Kid-friendly teaching"}
              </h3>
              <p className={"mt-1.5 text-sm leading-relaxed text-muted-foreground"}>
                {"Small groups, simple language and lots of encouragement — no jargon, no pressure."}
              </p>
            </div>
            <div className={"rounded-3xl border border-border bg-card p-5 shadow-soft"}>
              <h3 className={"font-heading text-base font-bold"}>
                {"Certificates"}
              </h3>
              <p className={"mt-1.5 text-sm leading-relaxed text-muted-foreground"}>
                {"A verifiable certificate after every completed course, ready to download and share."}
              </p>
            </div>
            <div className={"rounded-3xl border border-border bg-card p-5 shadow-soft"}>
              <h3 className={"font-heading text-base font-bold"}>
                {"Flexible timings"}
              </h3>
              <p className={"mt-1.5 text-sm leading-relaxed text-muted-foreground"}>
                {"Weekday evenings and weekend batches, online or onsite, so school always comes first."}
              </p>
            </div>
            <div className={"rounded-3xl border border-border bg-card p-5 shadow-soft"}>
              <h3 className={"font-heading text-base font-bold"}>
                {"Affordable fees"}
              </h3>
              <p className={"mt-1.5 text-sm leading-relaxed text-muted-foreground"}>
                {"Clear pricing with instalment options and sibling discounts — no hidden charges."}
              </p>
            </div>
          </div>
        </div>
      </section>
      <section id={"time-global-tech"} className={"mx-auto max-w-7xl px-4 py-14 sm:px-6"}>
        <div className={"overflow-hidden rounded-4xl bg-brand-deep p-7 text-brand-on-deep sm:p-10"}>
          <div className={"inline-flex items-center border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent shadow rounded-full bg-brand-cyan text-brand-orange-ink hover:bg-brand-cyan/90"}>
            {"Our parent company"}
          </div>
          <h2 className={"mt-4 font-heading text-2xl font-extrabold sm:text-3xl"}>
            {"Time Global Tech"}
          </h2>
          <p className={"mt-3 max-w-2xl text-sm leading-relaxed opacity-80 sm:text-base"}>
            {"Time Global Tech builds software, automation and digital products for businesses. The academy exists because our own team kept being asked the same question by parents: how do we prepare our children for this world? The answer became a school."}
          </p>
          <div className={"mt-6 flex flex-wrap gap-3"}>
            <a href={"https://timeglobaltech.com"} target={"_blank"} rel={"noreferrer"} className={"inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 shadow h-9 px-4 py-2 rounded-full bg-brand-cyan text-brand-orange-ink hover:bg-brand-cyan/90"}>
              {"Visit Time Global Tech "}
              <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-arrow-up-right ms-1 h-4 w-4"}>
                <path d={"M7 7h10v10"} />
                <path d={"M7 17 17 7"} />
              </svg>
            </a>
            <SiteLink className={"inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border shadow-sm hover:text-accent-foreground h-9 px-4 py-2 rounded-full border-brand-on-deep/30 bg-transparent text-brand-on-deep hover:bg-brand-on-deep/10"} href={"/contact"}>
              {"Talk to our team"}
            </SiteLink>
          </div>
        </div>
      </section>
    </main>
  );
}
