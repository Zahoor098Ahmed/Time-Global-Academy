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
            <CmsText id="technologies-b2f768a67c">{"New technologies"}</CmsText>
          </p>
          <h1 className={"mt-3 max-w-3xl font-heading text-4xl font-extrabold leading-tight sm:text-5xl"}>
            <CmsText id="technologies-82bfe390de">{"Ten technologies shaping the next ten years"}</CmsText>
          </h1>
          <p className={"mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground"}>
            <CmsText id="technologies-f97e56b5e5">{"Each one explained in a single sentence, with a real example your child will recognise. These are the topics our courses are built around."}</CmsText>
          </p>
        </div>
      </section>
      <section className={"mx-auto max-w-7xl px-4 py-12 sm:px-6"}>
        <div className={"grid gap-5 sm:grid-cols-2 lg:grid-cols-3"}>
          <div className={"h-full"}>
            <div className={"flex h-full flex-col rounded-4xl border border-border bg-card p-6 shadow-soft transition-shadow hover:shadow-lift"}>
              <span className={"grid h-11 w-11 place-items-center rounded-2xl bg-brand-cyan/15 text-brand-cyan-ink"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-brain h-5 w-5"}>
                  <path d={"M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"} />
                  <path d={"M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"} />
                  <path d={"M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"} />
                  <path d={"M17.599 6.5a3 3 0 0 0 .399-1.375"} />
                  <path d={"M6.003 5.125A3 3 0 0 0 6.401 6.5"} />
                  <path d={"M3.477 10.896a4 4 0 0 1 .585-.396"} />
                  <path d={"M19.938 10.5a4 4 0 0 1 .585.396"} />
                  <path d={"M6 18a4 4 0 0 1-1.967-.516"} />
                  <path d={"M19.967 17.484A4 4 0 0 1 18 18"} />
                </svg>
              </span>
              <h2 className={"mt-4 font-heading text-lg font-bold"}>
                <CmsText id="technologies-4add517d26">{"Artificial Intelligence"}</CmsText>
              </h2>
              <p className={"mt-2 text-sm leading-relaxed text-muted-foreground"}>
                <CmsText id="technologies-a5f4e62018">{"Software that learns patterns from examples instead of following fixed rules."}</CmsText>
              </p>
              <p className={"mt-auto pt-4 text-xs leading-relaxed text-brand-cyan-ink"}>
                <span className={"font-semibold"}>
                  <CmsText id="technologies-8248b58a72">{"In real life:"}</CmsText>
                </span>
                {" "}
                {"A photo app that recognises your cat."}
              </p>
            </div>
          </div>
          <div className={"h-full"}>
            <div className={"flex h-full flex-col rounded-4xl border border-border bg-card p-6 shadow-soft transition-shadow hover:shadow-lift"}>
              <span className={"grid h-11 w-11 place-items-center rounded-2xl bg-brand-cyan/15 text-brand-cyan-ink"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-bot h-5 w-5"}>
                  <path d={"M12 8V4H8"} />
                  <rect width={"16"} height={"12"} x={"4"} y={"8"} rx={"2"} />
                  <path d={"M2 14h2"} />
                  <path d={"M20 14h2"} />
                  <path d={"M15 13v2"} />
                  <path d={"M9 13v2"} />
                </svg>
              </span>
              <h2 className={"mt-4 font-heading text-lg font-bold"}>
                <CmsText id="technologies-d058025dbc">{"Robotics"}</CmsText>
              </h2>
              <p className={"mt-2 text-sm leading-relaxed text-muted-foreground"}>
                <CmsText id="technologies-586c46d5b9">{"Machines that sense the world and move in it, driven by code you write."}</CmsText>
              </p>
              <p className={"mt-auto pt-4 text-xs leading-relaxed text-brand-cyan-ink"}>
                <span className={"font-semibold"}>
                  <CmsText id="technologies-8248b58a72">{"In real life:"}</CmsText>
                </span>
                {" "}
                {"A robot that follows a line on the floor."}
              </p>
            </div>
          </div>
          <div className={"h-full"}>
            <div className={"flex h-full flex-col rounded-4xl border border-border bg-card p-6 shadow-soft transition-shadow hover:shadow-lift"}>
              <span className={"grid h-11 w-11 place-items-center rounded-2xl bg-brand-cyan/15 text-brand-cyan-ink"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-wifi h-5 w-5"}>
                  <path d={"M12 20h.01"} />
                  <path d={"M2 8.82a15 15 0 0 1 20 0"} />
                  <path d={"M5 12.859a10 10 0 0 1 14 0"} />
                  <path d={"M8.5 16.429a5 5 0 0 1 7 0"} />
                </svg>
              </span>
              <h2 className={"mt-4 font-heading text-lg font-bold"}>
                <CmsText id="technologies-8d0ae5771c">{"Internet of Things"}</CmsText>
              </h2>
              <p className={"mt-2 text-sm leading-relaxed text-muted-foreground"}>
                <CmsText id="technologies-5ed074422b">{"Everyday objects connected to the internet so they can report and be controlled."}</CmsText>
              </p>
              <p className={"mt-auto pt-4 text-xs leading-relaxed text-brand-cyan-ink"}>
                <span className={"font-semibold"}>
                  <CmsText id="technologies-8248b58a72">{"In real life:"}</CmsText>
                </span>
                {" "}
                {"A plant pot that texts you when it is thirsty."}
              </p>
            </div>
          </div>
          <div className={"h-full"}>
            <div className={"flex h-full flex-col rounded-4xl border border-border bg-card p-6 shadow-soft transition-shadow hover:shadow-lift"}>
              <span className={"grid h-11 w-11 place-items-center rounded-2xl bg-brand-cyan/15 text-brand-cyan-ink"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-shield-check h-5 w-5"}>
                  <path d={"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"} />
                  <path d={"m9 12 2 2 4-4"} />
                </svg>
              </span>
              <h2 className={"mt-4 font-heading text-lg font-bold"}>
                <CmsText id="technologies-7b7a8d8e94">{"Cybersecurity"}</CmsText>
              </h2>
              <p className={"mt-2 text-sm leading-relaxed text-muted-foreground"}>
                <CmsText id="technologies-b2f148192d">{"The craft of keeping accounts, devices and private information safe from attackers."}</CmsText>
              </p>
              <p className={"mt-auto pt-4 text-xs leading-relaxed text-brand-cyan-ink"}>
                <span className={"font-semibold"}>
                  <CmsText id="technologies-8248b58a72">{"In real life:"}</CmsText>
                </span>
                {" "}
                {"Strong passwords and two-step verification."}
              </p>
            </div>
          </div>
          <div className={"h-full"}>
            <div className={"flex h-full flex-col rounded-4xl border border-border bg-card p-6 shadow-soft transition-shadow hover:shadow-lift"}>
              <span className={"grid h-11 w-11 place-items-center rounded-2xl bg-brand-cyan/15 text-brand-cyan-ink"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-link2 h-5 w-5"}>
                  <path d={"M9 17H7A5 5 0 0 1 7 7h2"} />
                  <path d={"M15 7h2a5 5 0 1 1 0 10h-2"} />
                  <line x1={"8"} x2={"16"} y1={"12"} y2={"12"} />
                </svg>
              </span>
              <h2 className={"mt-4 font-heading text-lg font-bold"}>
                <CmsText id="technologies-efe3fbaa6d">{"Blockchain"}</CmsText>
              </h2>
              <p className={"mt-2 text-sm leading-relaxed text-muted-foreground"}>
                <CmsText id="technologies-2c4e2421ff">{"A shared record that many computers keep identical copies of, so nobody can quietly change it."}</CmsText>
              </p>
              <p className={"mt-auto pt-4 text-xs leading-relaxed text-brand-cyan-ink"}>
                <span className={"font-semibold"}>
                  <CmsText id="technologies-8248b58a72">{"In real life:"}</CmsText>
                </span>
                {" "}
                {"A tamper-proof certificate register."}
              </p>
            </div>
          </div>
          <div className={"h-full"}>
            <div className={"flex h-full flex-col rounded-4xl border border-border bg-card p-6 shadow-soft transition-shadow hover:shadow-lift"}>
              <span className={"grid h-11 w-11 place-items-center rounded-2xl bg-brand-cyan/15 text-brand-cyan-ink"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-glasses h-5 w-5"}>
                  <circle cx={"6"} cy={"15"} r={"4"} />
                  <circle cx={"18"} cy={"15"} r={"4"} />
                  <path d={"M14 15a2 2 0 0 0-2-2 2 2 0 0 0-2 2"} />
                  <path d={"M2.5 13 5 7c.7-1.3 1.4-2 3-2"} />
                  <path d={"M21.5 13 19 7c-.7-1.3-1.5-2-3-2"} />
                </svg>
              </span>
              <h2 className={"mt-4 font-heading text-lg font-bold"}>
                <CmsText id="technologies-907b083dd6">{"AR & VR"}</CmsText>
              </h2>
              <p className={"mt-2 text-sm leading-relaxed text-muted-foreground"}>
                <CmsText id="technologies-c3d82cec3c">{"Layers of digital information placed on the real world, or a fully built world you step into."}</CmsText>
              </p>
              <p className={"mt-auto pt-4 text-xs leading-relaxed text-brand-cyan-ink"}>
                <span className={"font-semibold"}>
                  <CmsText id="technologies-8248b58a72">{"In real life:"}</CmsText>
                </span>
                {" "}
                {"Seeing a 3D heart on the table in biology class."}
              </p>
            </div>
          </div>
          <div className={"h-full"}>
            <div className={"flex h-full flex-col rounded-4xl border border-border bg-card p-6 shadow-soft transition-shadow hover:shadow-lift"}>
              <span className={"grid h-11 w-11 place-items-center rounded-2xl bg-brand-cyan/15 text-brand-cyan-ink"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-cloud h-5 w-5"}>
                  <path d={"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"} />
                </svg>
              </span>
              <h2 className={"mt-4 font-heading text-lg font-bold"}>
                <CmsText id="technologies-ff8847c806">{"Cloud Computing"}</CmsText>
              </h2>
              <p className={"mt-2 text-sm leading-relaxed text-muted-foreground"}>
                <CmsText id="technologies-53a48d243d">{"Renting computing power over the internet instead of owning a big machine."}</CmsText>
              </p>
              <p className={"mt-auto pt-4 text-xs leading-relaxed text-brand-cyan-ink"}>
                <span className={"font-semibold"}>
                  <CmsText id="technologies-8248b58a72">{"In real life:"}</CmsText>
                </span>
                {" "}
                {"Your photos appearing on every device."}
              </p>
            </div>
          </div>
          <div className={"h-full"}>
            <div className={"flex h-full flex-col rounded-4xl border border-border bg-card p-6 shadow-soft transition-shadow hover:shadow-lift"}>
              <span className={"grid h-11 w-11 place-items-center rounded-2xl bg-brand-cyan/15 text-brand-cyan-ink"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-chart-column h-5 w-5"}>
                  <path d={"M3 3v16a2 2 0 0 0 2 2h16"} />
                  <path d={"M18 17V9"} />
                  <path d={"M13 17V5"} />
                  <path d={"M8 17v-3"} />
                </svg>
              </span>
              <h2 className={"mt-4 font-heading text-lg font-bold"}>
                <CmsText id="technologies-b72fdbd391">{"Data Science"}</CmsText>
              </h2>
              <p className={"mt-2 text-sm leading-relaxed text-muted-foreground"}>
                <CmsText id="technologies-e90f154890">{"Finding the story inside numbers and using it to make better decisions."}</CmsText>
              </p>
              <p className={"mt-auto pt-4 text-xs leading-relaxed text-brand-cyan-ink"}>
                <span className={"font-semibold"}>
                  <CmsText id="technologies-8248b58a72">{"In real life:"}</CmsText>
                </span>
                {" "}
                {"Spotting which study habit improves grades."}
              </p>
            </div>
          </div>
          <div className={"h-full"}>
            <div className={"flex h-full flex-col rounded-4xl border border-border bg-card p-6 shadow-soft transition-shadow hover:shadow-lift"}>
              <span className={"grid h-11 w-11 place-items-center rounded-2xl bg-brand-cyan/15 text-brand-cyan-ink"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-plane h-5 w-5"}>
                  <path d={"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"} />
                </svg>
              </span>
              <h2 className={"mt-4 font-heading text-lg font-bold"}>
                <CmsText id="technologies-b90ebc91b3">{"Drones"}</CmsText>
              </h2>
              <p className={"mt-2 text-sm leading-relaxed text-muted-foreground"}>
                <CmsText id="technologies-35b74cb8bf">{"Flying robots with cameras and sensors, controlled by a pilot or by software."}</CmsText>
              </p>
              <p className={"mt-auto pt-4 text-xs leading-relaxed text-brand-cyan-ink"}>
                <span className={"font-semibold"}>
                  <CmsText id="technologies-8248b58a72">{"In real life:"}</CmsText>
                </span>
                {" "}
                {"Mapping a farm field in minutes."}
              </p>
            </div>
          </div>
          <div className={"h-full"}>
            <div className={"flex h-full flex-col rounded-4xl border border-border bg-card p-6 shadow-soft transition-shadow hover:shadow-lift"}>
              <span className={"grid h-11 w-11 place-items-center rounded-2xl bg-brand-cyan/15 text-brand-cyan-ink"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-printer h-5 w-5"}>
                  <path d={"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"} />
                  <path d={"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"} />
                  <rect x={"6"} y={"14"} width={"12"} height={"8"} rx={"1"} />
                </svg>
              </span>
              <h2 className={"mt-4 font-heading text-lg font-bold"}>
                <CmsText id="technologies-f8395fbcaf">{"3D Printing"}</CmsText>
              </h2>
              <p className={"mt-2 text-sm leading-relaxed text-muted-foreground"}>
                <CmsText id="technologies-6a54fc8b24">{"Building a solid object layer by layer from a digital design."}</CmsText>
              </p>
              <p className={"mt-auto pt-4 text-xs leading-relaxed text-brand-cyan-ink"}>
                <span className={"font-semibold"}>
                  <CmsText id="technologies-8248b58a72">{"In real life:"}</CmsText>
                </span>
                {" "}
                {"Printing a replacement part for a robot."}
              </p>
            </div>
          </div>
        </div>
        <div className={"mt-12 grid gap-6 rounded-4xl border border-border bg-card p-6 shadow-soft sm:p-8 lg:grid-cols-[1.4fr_1fr] lg:items-center"}>
          <div>
            <h2 className={"font-heading text-2xl font-extrabold"}>
              <CmsText id="technologies-d8d0976a77">{"Which one should my child learn first?"}</CmsText>
            </h2>
            <p className={"mt-3 text-sm leading-relaxed text-muted-foreground"}>
              <CmsText id="technologies-ba5f38beb3">{"Start with AI literacy and block coding — they are accessible from age six and build the thinking every other technology needs. Robotics and web development follow naturally from about ten. Cybersecurity is worth learning alongside any of them."}</CmsText>
            </p>
          </div>
          <div className={"flex flex-wrap gap-3 lg:justify-end"}>
            <SiteLink className={"inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 shadow h-9 px-4 py-2 rounded-full bg-brand-orange text-brand-orange-ink hover:bg-brand-orange/90"} href={"/courses"}>
              {"Browse courses"}
            </SiteLink>
            <SiteLink className={"inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-input bg-transparent shadow-sm hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2 rounded-full"} href={"/parents"}>
              {"Guidance for parents"}
            </SiteLink>
          </div>
        </div>
      </section>
    </main>
  );
}
