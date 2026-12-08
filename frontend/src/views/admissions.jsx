import { CmsText } from "../ContentContext.jsx";
import { CourseFee, FilterSelect, AdmissionTab, SubmissionForm } from "../interactions.jsx";

export default function Page() {
  return (
    <main className={"flex-1"}>
      <section className={"relative overflow-hidden border-b border-border bg-brand-surface"}>
        <div aria-hidden={"true"} className={"pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-cyan/20 blur-3xl"} />
        <div aria-hidden={"true"} className={"pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-brand-orange/15 blur-3xl"} />
        <div className={"relative mx-auto max-w-7xl px-6 py-14 sm:py-16"}>
          <p className={"text-xs font-semibold uppercase tracking-[0.18em] text-brand-cyan-ink"}>
            <CmsText id="admissions-e5f246635c">{"Admissions"}</CmsText>
          </p>
          <h1 className={"mt-3 max-w-3xl font-heading text-4xl font-extrabold leading-tight sm:text-5xl"}>
            <CmsText id="admissions-08cd286b18">{"Two easy ways to start"}</CmsText>
          </h1>
          <p className={"mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground"}>
            <CmsText id="admissions-0a3a03a2c0">{"Enrol directly, or try a free demo class first — most families do the demo. No payment is taken online; we confirm your seat before you pay."}</CmsText>
          </p>
        </div>
      </section>
      <section className={"mx-auto max-w-7xl px-4 py-12 sm:px-6"}>
        <div className={"grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:items-start"}>
          <div className={"rounded-4xl border border-border bg-card p-5 shadow-soft sm:p-8"}>
            <div dir={"ltr"} data-orientation={"horizontal"}>
              <div role={"tablist"} aria-orientation={"horizontal"} className={"h-9 items-center justify-center text-muted-foreground grid w-full grid-cols-2 rounded-full bg-secondary p-1"} tabIndex={"-1"} data-orientation={"horizontal"} style={{"outline": "none"}}>
                <AdmissionTab className={"inline-flex items-center justify-center whitespace-nowrap px-3 py-1 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow rounded-full"} kind={"enrol"}>
                  {"Enrol a student"}
                </AdmissionTab>
                <AdmissionTab className={"inline-flex items-center justify-center whitespace-nowrap px-3 py-1 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow rounded-full"} kind={"demo"}>
                  {"Free demo class"}
                </AdmissionTab>
              </div>
              <div data-state={"active"} data-orientation={"horizontal"} role={"tabpanel"} aria-labelledby={"radix-_R_p9aq_-trigger-enrol"} id={"radix-_R_p9aq_-content-enrol"} tabIndex={"0"} className={"ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 mt-6"} style={{"animationDuration": "0s"}}>
                <SubmissionForm className={"space-y-4"} kind={"enrollment"}>
                  <div className={"grid gap-4 sm:grid-cols-2"}>
                    <div>
                      <label className={"text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"} htmlFor={"student_name"}>
                        {"Student name *"}
                      </label>
                      <input className={"flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm mt-1.5"} id={"student_name"} required name={"student_name"} />
                    </div>
                    <div>
                      <label className={"text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"} htmlFor={"student_age"}>
                        {"Student age"}
                      </label>
                      <input type={"number"} className={"flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm mt-1.5"} id={"student_age"} min={"5"} max={"70"} name={"student_age"} />
                    </div>
                    <div>
                      <label className={"text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"} htmlFor={"parent_name"}>
                        {"Parent / guardian name"}
                      </label>
                      <input className={"flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm mt-1.5"} id={"parent_name"} name={"parent_name"} />
                    </div>
                    <div>
                      <label className={"text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"} htmlFor={"phone"}>
                        {"Phone / WhatsApp *"}
                      </label>
                      <input className={"flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm mt-1.5"} id={"phone"} required placeholder={"03xx xxxxxxx"} name={"phone"} />
                    </div>
                    <div>
                      <label className={"text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"} htmlFor={"email"}>
                        {"Email *"}
                      </label>
                      <input type={"email"} className={"flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm mt-1.5"} id={"email"} required name={"email"} />
                    </div>
                    <div>
                      <label className={"text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"} htmlFor={"city"}>
                        {"City"}
                      </label>
                      <input className={"flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm mt-1.5"} id={"city"} name={"city"} />
                    </div>
                    <div>
                      <label className={"text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"} htmlFor={"course"}>
                        {"Course *"}
                      </label>
                      <FilterSelect control={"course"} className={"flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background data-[placeholder]:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1 mt-1.5"} />
                    </div>
                    <div>
                      <label className={"text-sm font-medium leading-none"} htmlFor={"mode"}>
                        {"Class format *"}
                      </label>
                      <FilterSelect control={"mode"} className={"flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 mt-1.5"} />
                    </div>
                    <div className={"sm:col-span-2"}>
                      <label className={"text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"} htmlFor={"timing"}>
                        {"Preferred timing"}
                      </label>
                      <input className={"flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm mt-1.5"} id={"timing"} placeholder={"e.g. weekday evenings, or Saturday morning"} name={"timing"} />
                    </div>
                  </div>
                  <div>
                    <label className={"text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"} htmlFor={"message"}>
                      {"Anything we should know?"}
                    </label>
                    <textarea className={"flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm mt-1.5"} id={"message"} rows={"3"} name={"message"} />
                  </div>
                  <CourseFee />
                  <button className={"inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 shadow h-10 px-8 w-full rounded-full bg-brand-orange text-brand-orange-ink hover:bg-brand-orange/90"} type={"submit"}>
                    {"Submit enrolment"}
                  </button>
                  <p className={"text-center text-xs text-muted-foreground"}>
                    <CmsText id="admissions-e319ef7500">{"No payment is taken online. We confirm your seat first, then share bank transfer, JazzCash or Easypaisa details."}</CmsText>
                  </p>
                </SubmissionForm>
              </div>
            </div>
          </div>
          <aside className={"space-y-4"}>
            <div className={"flex gap-4 rounded-3xl border border-border bg-card p-5 shadow-soft"}>
              <span className={"grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-brand-cyan/15 text-brand-cyan-ink"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-users h-5 w-5"}>
                  <path d={"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"} />
                  <circle cx={"9"} cy={"7"} r={"4"} />
                  <path d={"M22 21v-2a4 4 0 0 0-3-3.87"} />
                  <path d={"M16 3.13a4 4 0 0 1 0 7.75"} />
                </svg>
              </span>
              <div>
                <p className={"text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground"}>
                  {"Step "}
                  {"1"}
                </p>
                <p className={"mt-1 font-heading text-base font-bold"}>
                  <CmsText id="admissions-9ba61e7263">{"Book a free demo"}</CmsText>
                </p>
                <p className={"mt-1 text-sm leading-relaxed text-muted-foreground"}>
                  <CmsText id="admissions-9b9dd2ed4b">{"Meet an instructor and try the tools before paying anything."}</CmsText>
                </p>
              </div>
            </div>
            <div className={"flex gap-4 rounded-3xl border border-border bg-card p-5 shadow-soft"}>
              <span className={"grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-brand-cyan/15 text-brand-cyan-ink"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-badge-check h-5 w-5"}>
                  <path d={"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"} />
                  <path d={"m9 12 2 2 4-4"} />
                </svg>
              </span>
              <div>
                <p className={"text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground"}>
                  {"Step "}
                  {"2"}
                </p>
                <p className={"mt-1 font-heading text-base font-bold"}>
                  <CmsText id="admissions-a5f88ccad7">{"We confirm your seat"}</CmsText>
                </p>
                <p className={"mt-1 text-sm leading-relaxed text-muted-foreground"}>
                  <CmsText id="admissions-1f61490d2e">{"A short call to match age, level and a timing that fits school."}</CmsText>
                </p>
              </div>
            </div>
            <div className={"flex gap-4 rounded-3xl border border-border bg-card p-5 shadow-soft"}>
              <span className={"grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-brand-cyan/15 text-brand-cyan-ink"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-credit-card h-5 w-5"}>
                  <rect width={"20"} height={"14"} x={"2"} y={"5"} rx={"2"} />
                  <line x1={"2"} x2={"22"} y1={"10"} y2={"10"} />
                </svg>
              </span>
              <div>
                <p className={"text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground"}>
                  {"Step "}
                  {"3"}
                </p>
                <p className={"mt-1 font-heading text-base font-bold"}>
                  <CmsText id="admissions-9bbb01ea33">{"Pay your way"}</CmsText>
                </p>
                <p className={"mt-1 text-sm leading-relaxed text-muted-foreground"}>
                  <CmsText id="admissions-c81a6ec2c1">{"Bank transfer, JazzCash or Easypaisa — full fee or instalments."}</CmsText>
                </p>
              </div>
            </div>
            <div className={"flex gap-4 rounded-3xl border border-border bg-card p-5 shadow-soft"}>
              <span className={"grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-brand-cyan/15 text-brand-cyan-ink"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-clock h-5 w-5"}>
                  <circle cx={"12"} cy={"12"} r={"10"} />
                  <polyline points={"12 6 12 12 16 14"} />
                </svg>
              </span>
              <div>
                <p className={"text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground"}>
                  {"Step "}
                  {"4"}
                </p>
                <p className={"mt-1 font-heading text-base font-bold"}>
                  <CmsText id="admissions-02d279ce2f">{"Start learning"}</CmsText>
                </p>
                <p className={"mt-1 text-sm leading-relaxed text-muted-foreground"}>
                  <CmsText id="admissions-31110fb1cb">{"Joining details the same day, and a first project in week one."}</CmsText>
                </p>
              </div>
            </div>
            <div className={"rounded-3xl bg-brand-deep p-5 text-brand-on-deep"}>
              <p className={"font-heading text-base font-bold"}>
                <CmsText id="admissions-c5dddf9a7a">{"Need help choosing?"}</CmsText>
              </p>
              <p className={"mt-1 text-sm leading-relaxed opacity-80"}>
                <CmsText id="admissions-cf6173d23e">{"Send us your child's age and interests on WhatsApp and we will suggest two courses that fit."}</CmsText>
              </p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
