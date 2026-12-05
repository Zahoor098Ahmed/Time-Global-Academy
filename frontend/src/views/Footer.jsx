import { Copy, SubmissionForm, SiteLink } from "../interactions.jsx";

export default function Footer() {
  return (
    <footer className={"border-t border-border bg-brand-surface"}>
      <div className={"mx-auto max-w-7xl px-6 py-14"}>
        <div className={"grid gap-10 lg:grid-cols-12"}>
          <div className={"lg:col-span-4"}>
            <span className={"inline-flex items-center gap-2.5 "}>
              <span className={"grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-primary shadow-soft dark:bg-brand-cyan"}>
                <svg viewBox={"0 0 24 24"} className={"h-5 w-5 text-brand-cyan dark:text-primary-foreground"} fill={"none"} stroke={"currentColor"} strokeWidth={"2.1"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                  <circle cx={"12"} cy={"12"} r={"3.2"} />
                  <path d={"M12 2.5v3M12 18.5v3M3.4 7.2l2.6 1.6M18 15.2l2.6 1.6M3.4 16.8l2.6-1.6M18 8.8l2.6-1.6"} />
                </svg>
              </span>
              <span className={"leading-tight"}>
                <span className={"block font-heading text-[15px] font-bold"}>
                  {"Time Global "}
                  <span className={"text-brand-cyan-ink dark:text-brand-cyan"}>
                    {"Academy"}
                  </span>
                </span>
                <span className={"block text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground"}>
                  <Copy ur={"ٹائم گلوبل ٹیک کا منصوبہ"}>{"A Time Global Tech initiative"}</Copy>
                </span>
              </span>
            </span>
            <p className={"mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground"}>
              {"Simple, fun and practical classes in AI and new technologies for kids and students — a division of Time Global Tech."}
            </p>
            <div className={"mt-5 flex items-center gap-2"}>
              <a href={"https://www.facebook.com/"} target={"_blank"} rel={"noopener noreferrer"} aria-label={"Facebook"} className={"grid h-9 w-9 place-items-center rounded-full border border-border bg-background text-muted-foreground transition-colors hover:border-brand-cyan hover:text-brand-cyan-ink"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-facebook h-4 w-4"}>
                  <path d={"M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"} />
                </svg>
              </a>
              <a href={"https://www.instagram.com/"} target={"_blank"} rel={"noopener noreferrer"} aria-label={"Instagram"} className={"grid h-9 w-9 place-items-center rounded-full border border-border bg-background text-muted-foreground transition-colors hover:border-brand-cyan hover:text-brand-cyan-ink"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-instagram h-4 w-4"}>
                  <rect width={"20"} height={"20"} x={"2"} y={"2"} rx={"5"} ry={"5"} />
                  <path d={"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"} />
                  <line x1={"17.5"} x2={"17.51"} y1={"6.5"} y2={"6.5"} />
                </svg>
              </a>
              <a href={"https://www.linkedin.com/"} target={"_blank"} rel={"noopener noreferrer"} aria-label={"LinkedIn"} className={"grid h-9 w-9 place-items-center rounded-full border border-border bg-background text-muted-foreground transition-colors hover:border-brand-cyan hover:text-brand-cyan-ink"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-linkedin h-4 w-4"}>
                  <path d={"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"} />
                  <rect width={"4"} height={"12"} x={"2"} y={"9"} />
                  <circle cx={"4"} cy={"4"} r={"2"} />
                </svg>
              </a>
              <a href={"https://www.youtube.com/"} target={"_blank"} rel={"noopener noreferrer"} aria-label={"YouTube"} className={"grid h-9 w-9 place-items-center rounded-full border border-border bg-background text-muted-foreground transition-colors hover:border-brand-cyan hover:text-brand-cyan-ink"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-youtube h-4 w-4"}>
                  <path d={"M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"} />
                  <path d={"m10 15 5-3-5-3z"} />
                </svg>
              </a>
            </div>
          </div>
          <div className={"lg:col-span-2"}>
            <h3 className={"text-xs font-semibold uppercase tracking-[0.16em] text-foreground"}>
              {"Quick links"}
            </h3>
            <ul className={"mt-4 space-y-2.5 text-sm"}>
              <li>
                <SiteLink className={"text-muted-foreground transition-colors hover:text-brand-cyan-ink"} href={"/courses"}>
                  <Copy ur={"کورسز"}>{"Courses"}</Copy>
                </SiteLink>
              </li>
              <li>
                <SiteLink className={"text-muted-foreground transition-colors hover:text-brand-cyan-ink"} href={"/ai-tools"}>
                  {"AI Tools Hub"}
                </SiteLink>
              </li>
              <li>
                <SiteLink className={"text-muted-foreground transition-colors hover:text-brand-cyan-ink"} href={"/kids-zone"}>
                  <Copy ur={"کڈز زون"}>{"Kids Zone"}</Copy>
                </SiteLink>
              </li>
              <li>
                <SiteLink className={"text-muted-foreground transition-colors hover:text-brand-cyan-ink"} href={"/parents"}>
                  {"For Parents"}
                </SiteLink>
              </li>
              <li>
                <SiteLink className={"text-muted-foreground transition-colors hover:text-brand-cyan-ink"} href={"/admissions"}>
                  {"Admissions"}
                </SiteLink>
              </li>
              <li>
                <SiteLink className={"text-muted-foreground transition-colors hover:text-brand-cyan-ink"} href={"/events"}>
                  <Copy ur={"ایونٹس"}>{"Events"}</Copy>
                </SiteLink>
              </li>
              <li>
                <SiteLink className={"text-muted-foreground transition-colors hover:text-brand-cyan-ink"} href={"/blog"}>
                  <Copy ur={"بلاگ"}>{"Blog"}</Copy>
                </SiteLink>
              </li>
              <li>
                <SiteLink className={"text-muted-foreground transition-colors hover:text-brand-cyan-ink"} href={"/about"}>
                  {"About us"}
                </SiteLink>
              </li>
              <li>
                <SiteLink className={"text-muted-foreground transition-colors hover:text-brand-cyan-ink"} href={"/contact"}>
                  <Copy ur={"رابطہ"}>{"Contact"}</Copy>
                </SiteLink>
              </li>
            </ul>
          </div>
          <div className={"lg:col-span-3"}>
            <h3 className={"text-xs font-semibold uppercase tracking-[0.16em] text-foreground"}>
              {"Popular courses"}
            </h3>
            <ul className={"mt-4 space-y-2.5 text-sm"}>
              <li>
                <SiteLink className={"text-muted-foreground transition-colors hover:text-brand-cyan-ink"} href={"/courses/ai-explorers-chatgpt"}>
                  {"AI Explorers: ChatGPT & Beyond"}
                </SiteLink>
              </li>
              <li>
                <SiteLink className={"text-muted-foreground transition-colors hover:text-brand-cyan-ink"} href={"/courses/junior-coders-scratch"}>
                  {"Junior Coders: Scratch Adventures"}
                </SiteLink>
              </li>
              <li>
                <SiteLink className={"text-muted-foreground transition-colors hover:text-brand-cyan-ink"} href={"/courses/robotics-lab-first-bot"}>
                  {"Robotics Lab: Build Your First Bot"}
                </SiteLink>
              </li>
              <li>
                <SiteLink className={"text-muted-foreground transition-colors hover:text-brand-cyan-ink"} href={"/courses/python-playground-teens"}>
                  {"Python Playground for Teens"}
                </SiteLink>
              </li>
              <li>
                <SiteLink className={"text-muted-foreground transition-colors hover:text-brand-cyan-ink"} href={"/courses/web-wizards-html-css-js"}>
                  {"Web Wizards: HTML, CSS & JavaScript"}
                </SiteLink>
              </li>
            </ul>
          </div>
          <div className={"lg:col-span-3"}>
            <h3 className={"text-xs font-semibold uppercase tracking-[0.16em] text-foreground"}>
              {"Get in touch"}
            </h3>
            <ul className={"mt-4 space-y-3 text-sm text-muted-foreground"}>
              <li className={"flex gap-2.5"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-phone mt-0.5 h-4 w-4 shrink-0 text-brand-cyan-ink"}>
                  <path d={"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"} />
                </svg>
                <a href={"tel:+923001234567"} className={"hover:text-foreground"}>
                  {"+92 300 1234567"}
                </a>
              </li>
              <li className={"flex gap-2.5"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-mail mt-0.5 h-4 w-4 shrink-0 text-brand-cyan-ink"}>
                  <rect width={"20"} height={"16"} x={"2"} y={"4"} rx={"2"} />
                  <path d={"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"} />
                </svg>
                <a href={"mailto:hello@timeglobalacademy.com"} className={"hover:text-foreground"}>
                  {"hello@timeglobalacademy.com"}
                </a>
              </li>
              <li className={"flex gap-2.5"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-map-pin mt-0.5 h-4 w-4 shrink-0 text-brand-cyan-ink"}>
                  <path d={"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"} />
                  <circle cx={"12"} cy={"10"} r={"3"} />
                </svg>
                <span>
                  {"3rd Floor, Time Global Tech, Shahrah-e-Faisal, Karachi"}
                </span>
              </li>
            </ul>
            <div className={"mt-6"}>
              <h3 className={"text-xs font-semibold uppercase tracking-[0.16em] text-foreground"}>
                {"Newsletter"}
              </h3>
              <p className={"mt-2 text-xs text-muted-foreground"}>
                <Copy ur={"ہر ماہ نئی کلاسز اور ٹیک ٹپس۔"}>{"Tech tips and new classes, once a month."}</Copy>
              </p>
              <SubmissionForm className={"mt-3"} kind={"newsletter"}>
                <div className={"flex flex-col gap-2 sm:flex-row"}>
                  <input type={"email"} className={"flex w-full border py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm h-11 rounded-full border-border bg-background px-4"} required placeholder={"Your email address"} aria-label={"Your email address"} name={"email"} />
                  <button className={"inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 shadow py-2 h-11 shrink-0 rounded-full bg-brand-cyan px-5 font-semibold text-brand-orange-ink hover:bg-brand-cyan/90"} type={"submit"}>
                    <Copy ur={"سبسکرائب کریں"}>{"Subscribe"}</Copy>
                  </button>
                </div>
              </SubmissionForm>
            </div>
          </div>
        </div>
      </div>
      <div className={"border-t border-border"}>
        <div className={"mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-5 text-xs text-muted-foreground sm:flex-row"}>
          <p>
            {"© "}
            {"2026"}
            {" Time Global Academy. A Time Global Tech Company."}
          </p>
          <div className={"flex items-center gap-5"}>
            <SiteLink className={"hover:text-foreground"} href={"/privacy"}>
              {"Privacy"}
            </SiteLink>
            <SiteLink className={"hover:text-foreground"} href={"/terms"}>
              {"Terms"}
            </SiteLink>
            <SiteLink className={"inline-flex items-center gap-1 font-semibold text-foreground hover:text-brand-cyan-ink"} href={"/about#time-global-tech"}>
              <Copy ur={"ٹائم گلوبل ٹیک پر واپس"}>{"Back to Time Global Tech"}</Copy>
              <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-arrow-up-right h-3 w-3"}>
                <path d={"M7 7h10v10"} />
                <path d={"M7 17 17 7"} />
              </svg>
            </SiteLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
