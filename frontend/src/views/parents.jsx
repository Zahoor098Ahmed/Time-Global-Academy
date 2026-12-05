import { FAQButton, SiteLink } from "../interactions.jsx";

export default function Page() {
  return (
    <main className={"flex-1"}>
      <section className={"relative overflow-hidden border-b border-border bg-brand-surface"}>
        <div aria-hidden={"true"} className={"pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-cyan/20 blur-3xl"} />
        <div aria-hidden={"true"} className={"pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-brand-orange/15 blur-3xl"} />
        <div className={"relative mx-auto max-w-7xl px-6 py-14 sm:py-16"}>
          <p className={"text-xs font-semibold uppercase tracking-[0.18em] text-brand-cyan-ink"}>
            {"For parents"}
          </p>
          <h1 className={"mt-3 max-w-3xl font-heading text-4xl font-extrabold leading-tight sm:text-5xl"}>
            {"Everything you want to ask before enrolling"}
          </h1>
          <p className={"mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground"}>
            {"We would rather answer the awkward questions now than have you find out later. Here is how we handle safety, screen time and progress."}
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
                  {"You will always know what we teach"}
                </h2>
                <p className={"mt-1.5 text-sm leading-relaxed text-muted-foreground"}>
                  {"The full syllabus for every course is published before you enrol — no surprises halfway through a term."}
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
                  {"School comes first"}
                </h2>
                <p className={"mt-1.5 text-sm leading-relaxed text-muted-foreground"}>
                  {"Batches run in the evenings and on weekends. Homework is optional and never more than 30 minutes."}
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
                  {"Online or onsite, same standard"}
                </h2>
                <p className={"mt-1.5 text-sm leading-relaxed text-muted-foreground"}>
                  {"The same instructors, the same syllabus and the same small group size, whichever mode you choose."}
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
                  {"A monthly progress note"}
                </h2>
                <p className={"mt-1.5 text-sm leading-relaxed text-muted-foreground"}>
                  {"Every student gets a dashboard, and parents receive a short written summary from the instructor each month."}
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
              {"Frequently asked"}
            </p>
            <h2 className={"font-heading text-3xl font-bold sm:text-4xl"}>
              {"Questions parents actually ask us"}
            </h2>
            <p className={"mt-4 text-base leading-relaxed text-muted-foreground"}>
              {"If yours is not here, message us on WhatsApp and a real person will answer."}
            </p>
          </div>
          <div className={"mt-8 rounded-4xl border border-border bg-card px-5 shadow-soft sm:px-7"} data-orientation={"vertical"}>
            <div data-state={"closed"} data-orientation={"vertical"} className={"border-b"}>
              <h3 data-orientation={"vertical"} data-state={"closed"} className={"flex"}>
                <FAQButton type={"button"} data-orientation={"vertical"} id={"radix-_R_6d9aq_"} className={"flex flex-1 items-center justify-between py-4 transition-all hover:underline [&[data-state=open]>svg]:rotate-180 text-start text-sm font-semibold sm:text-base"}>
                  {"What age should my child start learning AI?"}
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-chevron-down h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200"}>
                    <path d={"m6 9 6 6 6-6"} />
                  </svg>
                </FAQButton>
              </h3>
            </div>
            <div data-state={"closed"} data-orientation={"vertical"} className={"border-b"}>
              <h3 data-orientation={"vertical"} data-state={"closed"} className={"flex"}>
                <FAQButton type={"button"} data-orientation={"vertical"} id={"radix-_R_ad9aq_"} className={"flex flex-1 items-center justify-between py-4 transition-all hover:underline [&[data-state=open]>svg]:rotate-180 text-start text-sm font-semibold sm:text-base"}>
                  {"Is it safe for my child to use AI tools?"}
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-chevron-down h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200"}>
                    <path d={"m6 9 6 6 6-6"} />
                  </svg>
                </FAQButton>
              </h3>
            </div>
            <div data-state={"closed"} data-orientation={"vertical"} className={"border-b"}>
              <h3 data-orientation={"vertical"} data-state={"closed"} className={"flex"}>
                <FAQButton type={"button"} data-orientation={"vertical"} id={"radix-_R_ed9aq_"} className={"flex flex-1 items-center justify-between py-4 transition-all hover:underline [&[data-state=open]>svg]:rotate-180 text-start text-sm font-semibold sm:text-base"}>
                  {"How much screen time is involved?"}
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-chevron-down h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200"}>
                    <path d={"m6 9 6 6 6-6"} />
                  </svg>
                </FAQButton>
              </h3>
            </div>
            <div data-state={"closed"} data-orientation={"vertical"} className={"border-b"}>
              <h3 data-orientation={"vertical"} data-state={"closed"} className={"flex"}>
                <FAQButton type={"button"} data-orientation={"vertical"} id={"radix-_R_id9aq_"} className={"flex flex-1 items-center justify-between py-4 transition-all hover:underline [&[data-state=open]>svg]:rotate-180 text-start text-sm font-semibold sm:text-base"}>
                  {"How do I see my child's progress?"}
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-chevron-down h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200"}>
                    <path d={"m6 9 6 6 6-6"} />
                  </svg>
                </FAQButton>
              </h3>
            </div>
            <div data-state={"closed"} data-orientation={"vertical"} className={"border-b"}>
              <h3 data-orientation={"vertical"} data-state={"closed"} className={"flex"}>
                <FAQButton type={"button"} data-orientation={"vertical"} id={"radix-_R_md9aq_"} className={"flex flex-1 items-center justify-between py-4 transition-all hover:underline [&[data-state=open]>svg]:rotate-180 text-start text-sm font-semibold sm:text-base"}>
                  {"Do you offer online and onsite classes?"}
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-chevron-down h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200"}>
                    <path d={"m6 9 6 6 6-6"} />
                  </svg>
                </FAQButton>
              </h3>
            </div>
            <div data-state={"closed"} data-orientation={"vertical"} className={"border-b"}>
              <h3 data-orientation={"vertical"} data-state={"closed"} className={"flex"}>
                <FAQButton type={"button"} data-orientation={"vertical"} id={"radix-_R_qd9aq_"} className={"flex flex-1 items-center justify-between py-4 transition-all hover:underline [&[data-state=open]>svg]:rotate-180 text-start text-sm font-semibold sm:text-base"}>
                  {"What if my child misses a class?"}
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-chevron-down h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200"}>
                    <path d={"m6 9 6 6 6-6"} />
                  </svg>
                </FAQButton>
              </h3>
            </div>
            <div data-state={"closed"} data-orientation={"vertical"} className={"border-b"}>
              <h3 data-orientation={"vertical"} data-state={"closed"} className={"flex"}>
                <FAQButton type={"button"} data-orientation={"vertical"} id={"radix-_R_ud9aq_"} className={"flex flex-1 items-center justify-between py-4 transition-all hover:underline [&[data-state=open]>svg]:rotate-180 text-start text-sm font-semibold sm:text-base"}>
                  {"Are the certificates recognised?"}
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-chevron-down h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200"}>
                    <path d={"m6 9 6 6 6-6"} />
                  </svg>
                </FAQButton>
              </h3>
            </div>
            <div data-state={"closed"} data-orientation={"vertical"} className={"border-b"}>
              <h3 data-orientation={"vertical"} data-state={"closed"} className={"flex"}>
                <FAQButton type={"button"} data-orientation={"vertical"} id={"radix-_R_12d9aq_"} className={"flex flex-1 items-center justify-between py-4 transition-all hover:underline [&[data-state=open]>svg]:rotate-180 text-start text-sm font-semibold sm:text-base"}>
                  {"Can we pay in instalments?"}
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-chevron-down h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200"}>
                    <path d={"m6 9 6 6 6-6"} />
                  </svg>
                </FAQButton>
              </h3>
            </div>
          </div>
        </div>
      </section>
      <section className={"mx-auto max-w-7xl px-4 py-14 sm:px-6"}>
        <div className={"rounded-4xl bg-brand-deep p-7 text-brand-on-deep sm:p-10"}>
          <h2 className={"font-heading text-2xl font-extrabold sm:text-3xl"}>
            {"Sit in on a class before you decide"}
          </h2>
          <p className={"mt-3 max-w-2xl text-sm leading-relaxed opacity-80 sm:text-base"}>
            {"Book a free 45-minute demo. You can watch the whole session, ask the instructor anything, and leave without paying a rupee."}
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
