import { ContactLink, SiteSetting, CmsText } from "../ContentContext.jsx";
import { SubmissionForm } from "../interactions.jsx";

export default function Page() {
  return (
    <main className={"flex-1"}>
      <section className={"relative overflow-hidden border-b border-border bg-brand-surface"}>
        <div aria-hidden={"true"} className={"pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-cyan/20 blur-3xl"} />
        <div aria-hidden={"true"} className={"pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-brand-orange/15 blur-3xl"} />
        <div className={"relative mx-auto max-w-7xl px-6 py-14 sm:py-16"}>
          <p className={"text-xs font-semibold uppercase tracking-[0.18em] text-brand-cyan-ink"}>
            <CmsText id="contact-b37456c453">{"Contact"}</CmsText>
          </p>
          <h1 className={"mt-3 max-w-3xl font-heading text-4xl font-extrabold leading-tight sm:text-5xl"}>
            <CmsText id="contact-4a3d9c403a">{"Talk to a human"}</CmsText>
          </h1>
          <p className={"mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground"}>
            <CmsText id="contact-00f21150d6">{"Questions about a course, a timing or a fee — message us and a real instructor or advisor replies, usually within one working day."}</CmsText>
          </p>
        </div>
      </section>
      <section className={"mx-auto max-w-7xl px-4 py-12 sm:px-6"}>
        <div className={"grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-start"}>
          <div className={"space-y-3"}>
            <ContactLink kind="phone" rel={"noreferrer"} className={"flex items-center gap-4 rounded-3xl border border-border bg-card p-4 shadow-soft transition-colors hover:border-brand-cyan/60"}>
              <span className={"grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-brand-cyan/15 text-brand-cyan-ink"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-phone h-5 w-5"}>
                  <path d={"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"} />
                </svg>
              </span>
              <span className={"min-w-0"}>
                <span className={"block text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground"}>
                  {"Phone"}
                </span>
                <span className={"mt-0.5 block break-words text-sm font-medium"}>
                  <SiteSetting name="phone" />
                </span>
              </span>
            </ContactLink>
            <ContactLink kind="whatsapp" target={"_blank"} rel={"noreferrer"} className={"flex items-center gap-4 rounded-3xl border border-border bg-card p-4 shadow-soft transition-colors hover:border-brand-cyan/60"}>
              <span className={"grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-brand-cyan/15 text-brand-cyan-ink"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-message-circle h-5 w-5"}>
                  <path d={"M7.9 20A9 9 0 1 0 4 16.1L2 22Z"} />
                </svg>
              </span>
              <span className={"min-w-0"}>
                <span className={"block text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground"}>
                  {"WhatsApp"}
                </span>
                <span className={"mt-0.5 block break-words text-sm font-medium"}>
                  <SiteSetting name="whatsapp" />
                </span>
              </span>
            </ContactLink>
            <ContactLink kind="email" rel={"noreferrer"} className={"flex items-center gap-4 rounded-3xl border border-border bg-card p-4 shadow-soft transition-colors hover:border-brand-cyan/60"}>
              <span className={"grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-brand-cyan/15 text-brand-cyan-ink"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-mail h-5 w-5"}>
                  <rect width={"20"} height={"16"} x={"2"} y={"4"} rx={"2"} />
                  <path d={"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"} />
                </svg>
              </span>
              <span className={"min-w-0"}>
                <span className={"block text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground"}>
                  {"Email"}
                </span>
                <span className={"mt-0.5 block break-words text-sm font-medium"}>
                  <SiteSetting name="email" />
                </span>
              </span>
            </ContactLink>
            <div className={"flex items-center gap-4 rounded-3xl border border-border bg-card p-4 shadow-soft"}>
              <span className={"grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-brand-cyan/15 text-brand-cyan-ink"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-map-pin h-5 w-5"}>
                  <path d={"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"} />
                  <circle cx={"12"} cy={"10"} r={"3"} />
                </svg>
              </span>
              <span className={"min-w-0"}>
                <span className={"block text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground"}>
                  {"Campus"}
                </span>
                <span className={"mt-0.5 block break-words text-sm font-medium"}>
                  <SiteSetting name="address" />
                </span>
              </span>
            </div>
            <div className={"flex items-center gap-4 rounded-3xl border border-border bg-card p-4 shadow-soft"}>
              <span className={"grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-brand-cyan/15 text-brand-cyan-ink"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-clock h-5 w-5"}>
                  <circle cx={"12"} cy={"12"} r={"10"} />
                  <polyline points={"12 6 12 12 16 14"} />
                </svg>
              </span>
              <span className={"min-w-0"}>
                <span className={"block text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground"}>
                  {"Opening hours"}
                </span>
                <span className={"mt-0.5 block break-words text-sm font-medium"}>
                  {"Mon – Sat, 10:00 AM – 8:00 PM"}
                </span>
              </span>
            </div>
          </div>
          <div className={"rounded-4xl border border-border bg-card p-5 shadow-soft sm:p-8"}>
            <h2 className={"font-heading text-xl font-bold"}>
              <CmsText id="contact-dc2661eea8">{"Send a message"}</CmsText>
            </h2>
            <p className={"mt-1 text-sm text-muted-foreground"}>
              <CmsText id="contact-3fdeadcdea">{"Tell us the student's age and what they are curious about."}</CmsText>
            </p>
            <div className={"mt-6"}>
              <SubmissionForm className={"space-y-4"} kind={"contact"}>
                <div className={"grid gap-4 sm:grid-cols-2"}>
                  <div>
                    <label className={"text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"} htmlFor={"c-name"}>
                      {"Name *"}
                    </label>
                    <input className={"flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm mt-1.5"} id={"c-name"} required name={"c-name"} />
                  </div>
                  <div>
                    <label className={"text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"} htmlFor={"c-email"}>
                      {"Email *"}
                    </label>
                    <input type={"email"} className={"flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm mt-1.5"} id={"c-email"} required name={"c-email"} />
                  </div>
                  <div>
                    <label className={"text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"} htmlFor={"c-phone"}>
                      {"Phone / WhatsApp"}
                    </label>
                    <input className={"flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm mt-1.5"} id={"c-phone"} name={"c-phone"} />
                  </div>
                  <div>
                    <label className={"text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"} htmlFor={"c-subject"}>
                      {"Subject"}
                    </label>
                    <input className={"flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm mt-1.5"} id={"c-subject"} name={"c-subject"} />
                  </div>
                </div>
                <div>
                  <label className={"text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"} htmlFor={"c-message"}>
                    {"Message *"}
                  </label>
                  <textarea className={"flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm mt-1.5"} id={"c-message"} rows={"5"} required name={"c-message"} />
                </div>
                <button className={"inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 shadow h-10 px-8 w-full rounded-full bg-brand-orange text-brand-orange-ink hover:bg-brand-orange/90"} type={"submit"}>
                  {"Send message"}
                </button>
              </SubmissionForm>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
