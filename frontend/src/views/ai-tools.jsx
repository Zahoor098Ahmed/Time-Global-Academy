import { SiteLink } from "../interactions.jsx";

export default function Page() {
  return (
    <main className={"flex-1"}>
      <section className={"relative overflow-hidden border-b border-border bg-brand-surface"}>
        <div aria-hidden={"true"} className={"pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-cyan/20 blur-3xl"} />
        <div aria-hidden={"true"} className={"pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-brand-orange/15 blur-3xl"} />
        <div className={"relative mx-auto max-w-7xl px-6 py-14 sm:py-16"}>
          <p className={"text-xs font-semibold uppercase tracking-[0.18em] text-brand-cyan-ink"}>
            {"AI learning hub"}
          </p>
          <h1 className={"mt-3 max-w-3xl font-heading text-4xl font-extrabold leading-tight sm:text-5xl"}>
            {"The tools everyone is talking about, explained honestly"}
          </h1>
          <p className={"mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground"}>
            {"We teach these tools in class, so here is what each one actually does, how to use it safely, and a small activity to try at home."}
          </p>
        </div>
      </section>
      <section className={"mx-auto max-w-7xl px-4 py-12 sm:px-6"}>
        <div className={"grid gap-5 sm:grid-cols-2 lg:grid-cols-3"}>
          <div className={"h-full"}>
            <div className={"flex h-full flex-col rounded-4xl border border-border bg-card p-6 shadow-soft"}>
              <div className={"flex items-start justify-between gap-3"}>
                <h2 className={"font-heading text-lg font-bold"}>
                  {"ChatGPT"}
                </h2>
                <div className={"inline-flex items-center border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent shadow shrink-0 rounded-full bg-brand-cyan/15 text-brand-cyan-ink hover:bg-brand-cyan/20"}>
                  {"Text & thinking"}
                </div>
              </div>
              <p className={"mt-3 text-sm leading-relaxed text-muted-foreground"}>
                {"A chat assistant that answers questions, explains ideas and helps you plan."}
              </p>
              <div className={"mt-4 rounded-2xl bg-secondary p-4"}>
                <p className={"flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-shield-check h-3.5 w-3.5"}>
                    <path d={"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"} />
                    <path d={"m9 12 2 2 4-4"} />
                  </svg>
                  {" Stay safe"}
                </p>
                <p className={"mt-1.5 text-xs leading-relaxed text-muted-foreground"}>
                  {"Use a school account or a parent's account, never share your full name, address or photos, and check every answer with a teacher or book."}
                </p>
              </div>
              <div className={"mt-auto pt-4"}>
                <p className={"flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-brand-cyan-ink"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-sparkles h-3.5 w-3.5"}>
                    <path d={"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"} />
                    <path d={"M20 3v4"} />
                    <path d={"M22 5h-4"} />
                    <path d={"M4 17v2"} />
                    <path d={"M5 18H3"} />
                  </svg>
                  {" Try this"}
                </p>
                <p className={"mt-1.5 text-xs leading-relaxed text-muted-foreground"}>
                  {"Ask it to explain photosynthesis as a football match, then ask it two quiz questions."}
                </p>
              </div>
            </div>
          </div>
          <div className={"h-full"}>
            <div className={"flex h-full flex-col rounded-4xl border border-border bg-card p-6 shadow-soft"}>
              <div className={"flex items-start justify-between gap-3"}>
                <h2 className={"font-heading text-lg font-bold"}>
                  {"Claude"}
                </h2>
                <div className={"inline-flex items-center border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent shadow shrink-0 rounded-full bg-brand-orange/15 text-brand-orange hover:bg-brand-orange/20"}>
                  {"Reading & writing"}
                </div>
              </div>
              <p className={"mt-3 text-sm leading-relaxed text-muted-foreground"}>
                {"An assistant that is especially good at reading long documents and writing clearly."}
              </p>
              <div className={"mt-4 rounded-2xl bg-secondary p-4"}>
                <p className={"flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-shield-check h-3.5 w-3.5"}>
                    <path d={"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"} />
                    <path d={"m9 12 2 2 4-4"} />
                  </svg>
                  {" Stay safe"}
                </p>
                <p className={"mt-1.5 text-xs leading-relaxed text-muted-foreground"}>
                  {"Paste only your own work or public text — never a friend's private document or anything with personal details."}
                </p>
              </div>
              <div className={"mt-auto pt-4"}>
                <p className={"flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-brand-cyan-ink"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-sparkles h-3.5 w-3.5"}>
                    <path d={"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"} />
                    <path d={"M20 3v4"} />
                    <path d={"M22 5h-4"} />
                    <path d={"M4 17v2"} />
                    <path d={"M5 18H3"} />
                  </svg>
                  {" Try this"}
                </p>
                <p className={"mt-1.5 text-xs leading-relaxed text-muted-foreground"}>
                  {"Upload a short article and ask for a five-line summary, then rewrite it in your own words."}
                </p>
              </div>
            </div>
          </div>
          <div className={"h-full"}>
            <div className={"flex h-full flex-col rounded-4xl border border-border bg-card p-6 shadow-soft"}>
              <div className={"flex items-start justify-between gap-3"}>
                <h2 className={"font-heading text-lg font-bold"}>
                  {"Gemini"}
                </h2>
                <div className={"inline-flex items-center border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent shadow shrink-0 rounded-full bg-brand-cyan/15 text-brand-cyan-ink hover:bg-brand-cyan/20"}>
                  {"Search & images"}
                </div>
              </div>
              <p className={"mt-3 text-sm leading-relaxed text-muted-foreground"}>
                {"Google's AI assistant, connected to search, so it can help with current information."}
              </p>
              <div className={"mt-4 rounded-2xl bg-secondary p-4"}>
                <p className={"flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-shield-check h-3.5 w-3.5"}>
                    <path d={"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"} />
                    <path d={"m9 12 2 2 4-4"} />
                  </svg>
                  {" Stay safe"}
                </p>
                <p className={"mt-1.5 text-xs leading-relaxed text-muted-foreground"}>
                  {"Turn on the family's safe-search settings, and treat answers about news as a starting point to verify."}
                </p>
              </div>
              <div className={"mt-auto pt-4"}>
                <p className={"flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-brand-cyan-ink"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-sparkles h-3.5 w-3.5"}>
                    <path d={"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"} />
                    <path d={"M20 3v4"} />
                    <path d={"M22 5h-4"} />
                    <path d={"M4 17v2"} />
                    <path d={"M5 18H3"} />
                  </svg>
                  {" Try this"}
                </p>
                <p className={"mt-1.5 text-xs leading-relaxed text-muted-foreground"}>
                  {"Compare three sources about the same science news story and spot where they disagree."}
                </p>
              </div>
            </div>
          </div>
          <div className={"h-full"}>
            <div className={"flex h-full flex-col rounded-4xl border border-border bg-card p-6 shadow-soft"}>
              <div className={"flex items-start justify-between gap-3"}>
                <h2 className={"font-heading text-lg font-bold"}>
                  {"Canva AI"}
                </h2>
                <div className={"inline-flex items-center border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent shadow shrink-0 rounded-full bg-brand-orange/15 text-brand-orange hover:bg-brand-orange/20"}>
                  {"Design"}
                </div>
              </div>
              <p className={"mt-3 text-sm leading-relaxed text-muted-foreground"}>
                {"Design tools with AI helpers for backgrounds, text ideas and removing objects."}
              </p>
              <div className={"mt-4 rounded-2xl bg-secondary p-4"}>
                <p className={"flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-shield-check h-3.5 w-3.5"}>
                    <path d={"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"} />
                    <path d={"m9 12 2 2 4-4"} />
                  </svg>
                  {" Stay safe"}
                </p>
                <p className={"mt-1.5 text-xs leading-relaxed text-muted-foreground"}>
                  {"Use your own photos or free stock, and give credit when you use someone else's image."}
                </p>
              </div>
              <div className={"mt-auto pt-4"}>
                <p className={"flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-brand-cyan-ink"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-sparkles h-3.5 w-3.5"}>
                    <path d={"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"} />
                    <path d={"M20 3v4"} />
                    <path d={"M22 5h-4"} />
                    <path d={"M4 17v2"} />
                    <path d={"M5 18H3"} />
                  </svg>
                  {" Try this"}
                </p>
                <p className={"mt-1.5 text-xs leading-relaxed text-muted-foreground"}>
                  {"Design a poster for a school event using an AI background and your own headline."}
                </p>
              </div>
            </div>
          </div>
          <div className={"h-full"}>
            <div className={"flex h-full flex-col rounded-4xl border border-border bg-card p-6 shadow-soft"}>
              <div className={"flex items-start justify-between gap-3"}>
                <h2 className={"font-heading text-lg font-bold"}>
                  {"Midjourney"}
                </h2>
                <div className={"inline-flex items-center border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent shadow shrink-0 rounded-full bg-brand-cyan/15 text-brand-cyan-ink hover:bg-brand-cyan/20"}>
                  {"AI art"}
                </div>
              </div>
              <p className={"mt-3 text-sm leading-relaxed text-muted-foreground"}>
                {"Creates images from a written description — style, lighting and mood all come from your words."}
              </p>
              <div className={"mt-4 rounded-2xl bg-secondary p-4"}>
                <p className={"flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-shield-check h-3.5 w-3.5"}>
                    <path d={"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"} />
                    <path d={"m9 12 2 2 4-4"} />
                  </svg>
                  {" Stay safe"}
                </p>
                <p className={"mt-1.5 text-xs leading-relaxed text-muted-foreground"}>
                  {"Always with a parent or teacher nearby, and never generate images of real people without permission."}
                </p>
              </div>
              <div className={"mt-auto pt-4"}>
                <p className={"flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-brand-cyan-ink"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-sparkles h-3.5 w-3.5"}>
                    <path d={"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"} />
                    <path d={"M20 3v4"} />
                    <path d={"M22 5h-4"} />
                    <path d={"M4 17v2"} />
                    <path d={"M5 18H3"} />
                  </svg>
                  {" Try this"}
                </p>
                <p className={"mt-1.5 text-xs leading-relaxed text-muted-foreground"}>
                  {"Write three prompts for the same scene and compare how each one changes the mood."}
                </p>
              </div>
            </div>
          </div>
          <div className={"h-full"}>
            <div className={"flex h-full flex-col rounded-4xl border border-border bg-card p-6 shadow-soft"}>
              <div className={"flex items-start justify-between gap-3"}>
                <h2 className={"font-heading text-lg font-bold"}>
                  {"Runway"}
                </h2>
                <div className={"inline-flex items-center border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent shadow shrink-0 rounded-full bg-brand-orange/15 text-brand-orange hover:bg-brand-orange/20"}>
                  {"Video AI"}
                </div>
              </div>
              <p className={"mt-3 text-sm leading-relaxed text-muted-foreground"}>
                {"Turns images and text into short video clips and helps clean up footage."}
              </p>
              <div className={"mt-4 rounded-2xl bg-secondary p-4"}>
                <p className={"flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-shield-check h-3.5 w-3.5"}>
                    <path d={"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"} />
                    <path d={"m9 12 2 2 4-4"} />
                  </svg>
                  {" Stay safe"}
                </p>
                <p className={"mt-1.5 text-xs leading-relaxed text-muted-foreground"}>
                  {"Use it for your own projects only, and never upload videos of other people without asking."}
                </p>
              </div>
              <div className={"mt-auto pt-4"}>
                <p className={"flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-brand-cyan-ink"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-sparkles h-3.5 w-3.5"}>
                    <path d={"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"} />
                    <path d={"M20 3v4"} />
                    <path d={"M22 5h-4"} />
                    <path d={"M4 17v2"} />
                    <path d={"M5 18H3"} />
                  </svg>
                  {" Try this"}
                </p>
                <p className={"mt-1.5 text-xs leading-relaxed text-muted-foreground"}>
                  {"Make a 6-second animated intro for a school presentation."}
                </p>
              </div>
            </div>
          </div>
          <div className={"h-full"}>
            <div className={"flex h-full flex-col rounded-4xl border border-border bg-card p-6 shadow-soft"}>
              <div className={"flex items-start justify-between gap-3"}>
                <h2 className={"font-heading text-lg font-bold"}>
                  {"ElevenLabs"}
                </h2>
                <div className={"inline-flex items-center border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent shadow shrink-0 rounded-full bg-brand-cyan/15 text-brand-cyan-ink hover:bg-brand-cyan/20"}>
                  {"Voice AI"}
                </div>
              </div>
              <p className={"mt-3 text-sm leading-relaxed text-muted-foreground"}>
                {"Converts text into natural-sounding speech for videos and projects."}
              </p>
              <div className={"mt-4 rounded-2xl bg-secondary p-4"}>
                <p className={"flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-shield-check h-3.5 w-3.5"}>
                    <path d={"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"} />
                    <path d={"m9 12 2 2 4-4"} />
                  </svg>
                  {" Stay safe"}
                </p>
                <p className={"mt-1.5 text-xs leading-relaxed text-muted-foreground"}>
                  {"Only use your own voice or a clearly labelled synthetic voice — never impersonate someone."}
                </p>
              </div>
              <div className={"mt-auto pt-4"}>
                <p className={"flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-brand-cyan-ink"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-sparkles h-3.5 w-3.5"}>
                    <path d={"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"} />
                    <path d={"M20 3v4"} />
                    <path d={"M22 5h-4"} />
                    <path d={"M4 17v2"} />
                    <path d={"M5 18H3"} />
                  </svg>
                  {" Try this"}
                </p>
                <p className={"mt-1.5 text-xs leading-relaxed text-muted-foreground"}>
                  {"Narrate a two-minute documentary clip about your favourite animal."}
                </p>
              </div>
            </div>
          </div>
          <div className={"h-full"}>
            <div className={"flex h-full flex-col rounded-4xl border border-border bg-card p-6 shadow-soft"}>
              <div className={"flex items-start justify-between gap-3"}>
                <h2 className={"font-heading text-lg font-bold"}>
                  {"GitHub Copilot"}
                </h2>
                <div className={"inline-flex items-center border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent shadow shrink-0 rounded-full bg-brand-orange/15 text-brand-orange hover:bg-brand-orange/20"}>
                  {"Coding AI"}
                </div>
              </div>
              <p className={"mt-3 text-sm leading-relaxed text-muted-foreground"}>
                {"Suggests code as you type, like a very fast assistant sitting next to you."}
              </p>
              <div className={"mt-4 rounded-2xl bg-secondary p-4"}>
                <p className={"flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-shield-check h-3.5 w-3.5"}>
                    <path d={"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"} />
                    <path d={"m9 12 2 2 4-4"} />
                  </svg>
                  {" Stay safe"}
                </p>
                <p className={"mt-1.5 text-xs leading-relaxed text-muted-foreground"}>
                  {"Type the code yourself first, then compare. Reading the suggestion matters more than accepting it."}
                </p>
              </div>
              <div className={"mt-auto pt-4"}>
                <p className={"flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-brand-cyan-ink"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-sparkles h-3.5 w-3.5"}>
                    <path d={"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"} />
                    <path d={"M20 3v4"} />
                    <path d={"M22 5h-4"} />
                    <path d={"M4 17v2"} />
                    <path d={"M5 18H3"} />
                  </svg>
                  {" Try this"}
                </p>
                <p className={"mt-1.5 text-xs leading-relaxed text-muted-foreground"}>
                  {"Write a function to score a quiz, then ask Copilot for a better version and explain the difference."}
                </p>
              </div>
            </div>
          </div>
          <div className={"h-full"}>
            <div className={"flex h-full flex-col rounded-4xl border border-border bg-card p-6 shadow-soft"}>
              <div className={"flex items-start justify-between gap-3"}>
                <h2 className={"font-heading text-lg font-bold"}>
                  {"NotebookLM"}
                </h2>
                <div className={"inline-flex items-center border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent shadow shrink-0 rounded-full bg-brand-cyan/15 text-brand-cyan-ink hover:bg-brand-cyan/20"}>
                  {"Study help"}
                </div>
              </div>
              <p className={"mt-3 text-sm leading-relaxed text-muted-foreground"}>
                {"Reads the sources you give it and answers questions using only those — good for homework honesty."}
              </p>
              <div className={"mt-4 rounded-2xl bg-secondary p-4"}>
                <p className={"flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-shield-check h-3.5 w-3.5"}>
                    <path d={"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"} />
                    <path d={"m9 12 2 2 4-4"} />
                  </svg>
                  {" Stay safe"}
                </p>
                <p className={"mt-1.5 text-xs leading-relaxed text-muted-foreground"}>
                  {"Feed it your textbook chapter or class notes, not random web pages."}
                </p>
              </div>
              <div className={"mt-auto pt-4"}>
                <p className={"flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-brand-cyan-ink"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-sparkles h-3.5 w-3.5"}>
                    <path d={"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"} />
                    <path d={"M20 3v4"} />
                    <path d={"M22 5h-4"} />
                    <path d={"M4 17v2"} />
                    <path d={"M5 18H3"} />
                  </svg>
                  {" Try this"}
                </p>
                <p className={"mt-1.5 text-xs leading-relaxed text-muted-foreground"}>
                  {"Turn a chapter into a study guide and a ten-question practice quiz."}
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className={"mt-12 rounded-4xl bg-brand-deep p-7 text-brand-on-deep sm:p-10"}>
          <h2 className={"font-heading text-2xl font-extrabold"}>
            {"Learn to use AI properly"}
          </h2>
          <p className={"mt-3 max-w-2xl text-sm leading-relaxed opacity-80 sm:text-base"}>
            {"Reading about tools is not the same as using them with judgement. In our AI courses students practise prompting, checking answers, protecting their privacy and building a small project with each tool."}
          </p>
          <div className={"mt-6 flex flex-wrap gap-3"}>
            <SiteLink className={"inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 shadow h-9 px-4 py-2 rounded-full bg-brand-cyan text-brand-orange-ink hover:bg-brand-cyan/90"} href={"/courses"}>
              {"See AI courses"}
            </SiteLink>
            <SiteLink className={"inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border shadow-sm hover:text-accent-foreground h-9 px-4 py-2 rounded-full border-brand-on-deep/30 bg-transparent text-brand-on-deep hover:bg-brand-on-deep/10"} href={"/admissions?type=demo"}>
              {"Try a free demo"}
            </SiteLink>
          </div>
        </div>
      </section>
    </main>
  );
}
