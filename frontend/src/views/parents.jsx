import { PublicFaqs } from "../PublicContent.jsx";
import { CmsText } from "../ContentContext.jsx";
import { SiteLink } from "../interactions.jsx";

export default function Page() {
  return (
    <main className={"flex-1"}>
      <section className={"relative overflow-hidden border-b border-border bg-brand-surface"}>
        <div aria-hidden={"true"} className={"pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-cyan/20 blur-3xl"} />
        <div aria-hidden={"true"} className={"pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-brand-orange/15 blur-3xl"} />
        <div className={"relative mx-auto max-w-7xl px-6 py-14 sm:py-16"}>
          <p className={"text-xs font-semibold uppercase tracking-[0.18em] text-brand-cyan-ink"}>
            <CmsText id="parents-2317ee1df9">{"For parents"}</CmsText>
          </p>
          <h1 className={"mt-3 max-w-3xl font-heading text-4xl font-extrabold leading-tight sm:text-5xl"}>
            <CmsText id="parents-3e2e5e45fe">{"Everything you want to ask before enrolling"}</CmsText>
          </h1>
          <p className={"mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground"}>
            <CmsText id="parents-8d5d2bf2dc">{"We would rather answer the awkward questions now than have you find out later. Here is how we handle safety, screen time and progress."}</CmsText>
          </p>
        </div>
      </section>
      <section className={"mx-auto max-w-7xl px-4 py-12 sm:px-6"}>
        <div className={"grid gap-5 sm:grid-cols-2"}>
          <div className={""}>
            <div className={"flex h-full gap-4 rounded-3xl border border-border bg-card p-5 shadow-soft"}>
              <span className={"grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-cyan/15 text-brand-cyan-ink"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-shield-check h-5 w-5"}>
                  <path d={"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"} />
                  <path d={"m9 12 2 2 4-4"} />
                </svg>
              </span>
              <div>
                <h2 className={"font-heading text-base font-bold"}>
                  <CmsText id="parents-5cb1477d57">{"You will always know what we teach"}</CmsText>
                </h2>
                <p className={"mt-1.5 text-sm leading-relaxed text-muted-foreground"}>
                  <CmsText id="parents-52212b2f93">{"The full syllabus for every course is published before you enrol — no surprises halfway through a term."}</CmsText>
                </p>
              </div>
            </div>
          </div>
          <div className={""}>
            <div className={"flex h-full gap-4 rounded-3xl border border-border bg-card p-5 shadow-soft"}>
              <span className={"grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-cyan/15 text-brand-cyan-ink"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-clock3 h-5 w-5"}>
                  <circle cx={"12"} cy={"12"} r={"10"} />
                  <polyline points={"12 6 12 12 16.5 12"} />
                </svg>
              </span>
              <div>
                <h2 className={"font-heading text-base font-bold"}>
                  <CmsText id="parents-29b79e4fd9">{"School comes first"}</CmsText>
                </h2>
                <p className={"mt-1.5 text-sm leading-relaxed text-muted-foreground"}>
                  <CmsText id="parents-8877aafc36">{"Batches run in the evenings and on weekends. Homework is optional and never more than 30 minutes."}</CmsText>
                </p>
              </div>
            </div>
          </div>
          <div className={""}>
            <div className={"flex h-full gap-4 rounded-3xl border border-border bg-card p-5 shadow-soft"}>
              <span className={"grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-cyan/15 text-brand-cyan-ink"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-monitor-smartphone h-5 w-5"}>
                  <path d={"M18 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8"} />
                  <path d={"M10 19v-3.96 3.15"} />
                  <path d={"M7 19h5"} />
                  <rect width={"6"} height={"10"} x={"16"} y={"12"} rx={"2"} />
                </svg>
              </span>
              <div>
                <h2 className={"font-heading text-base font-bold"}>
                  <CmsText id="parents-59eefcfb4c">{"Online and in-person classes"}</CmsText>
                </h2>
                <p className={"mt-1.5 text-sm leading-relaxed text-muted-foreground"}>
                  <CmsText id="parents-1083b305f8">{"Students join small-group classes online or at our Karachi campus and work directly with their instructors."}</CmsText>
                </p>
              </div>
            </div>
          </div>
          <div className={""}>
            <div className={"flex h-full gap-4 rounded-3xl border border-border bg-card p-5 shadow-soft"}>
              <span className={"grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-cyan/15 text-brand-cyan-ink"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-book-open h-5 w-5"}>
                  <path d={"M12 7v14"} />
                  <path d={"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"} />
                </svg>
              </span>
              <div>
                <h2 className={"font-heading text-base font-bold"}>
                  <CmsText id="parents-fb267ef5a8">{"A monthly progress note"}</CmsText>
                </h2>
                <p className={"mt-1.5 text-sm leading-relaxed text-muted-foreground"}>
                  <CmsText id="parents-661313b5e4">{"Every student gets a dashboard, and parents receive a short written summary from the instructor each month."}</CmsText>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className={"border-y border-border bg-brand-surface py-14"}>
        <div className={"mx-auto max-w-4xl px-4 sm:px-6"}>
          <div className={"mx-auto max-w-2xl text-center "}>
            <p className={"mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-cyan-ink"}>
              <CmsText id="parents-0b8a19ed98">{"Frequently asked"}</CmsText>
            </p>
            <h2 className={"font-heading text-3xl font-bold sm:text-4xl"}>
              <CmsText id="parents-6e6f4cebe3">{"Questions parents actually ask us"}</CmsText>
            </h2>
            <p className={"mt-4 text-base leading-relaxed text-muted-foreground"}>
              <CmsText id="parents-35544b43c0">{"If yours is not here, message us on WhatsApp and a real person will answer."}</CmsText>
            </p>
          </div>
          <PublicFaqs />
        </div>
      </section>
      <section className={"mx-auto max-w-7xl px-4 py-14 sm:px-6"}>
        <div className={"rounded-4xl bg-brand-deep p-7 text-brand-on-deep sm:p-10"}>
          <h2 className={"font-heading text-2xl font-extrabold sm:text-3xl"}>
            <CmsText id="parents-e42761d5c8">{"Sit in on a class before you decide"}</CmsText>
          </h2>
          <p className={"mt-3 max-w-2xl text-sm leading-relaxed opacity-80 sm:text-base"}>
            <CmsText id="parents-3d1f54aaad">{"Book a free 45-minute demo. You can watch the whole session, ask the instructor anything, and leave without paying a rupee."}</CmsText>
          </p>
          <div className={"mt-6 flex flex-wrap gap-3"}>
            <SiteLink className={"inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 shadow h-9 px-4 py-2 rounded-full bg-brand-orange text-brand-orange-ink hover:bg-brand-orange/90"} href={"/admissions?type=demo"}>
              {"Book a free demo"}
            </SiteLink>
            <SiteLink className={"inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border shadow-sm hover:text-accent-foreground h-9 px-4 py-2 rounded-full border-brand-on-deep/30 bg-transparent text-brand-on-deep hover:bg-brand-on-deep/10"} href={"/contact"}>
              {"Ask a question"}
            </SiteLink>
          </div>
        </div>
      </section>
    </main>
  );
}
