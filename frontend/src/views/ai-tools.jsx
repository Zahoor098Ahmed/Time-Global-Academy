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
            <CmsText id="ai-tools-4c34a419e9">{"AI learning hub"}</CmsText>
          </p>
          <h1 className={"mt-3 max-w-3xl font-heading text-4xl font-extrabold leading-tight sm:text-5xl"}>
            <CmsText id="ai-tools-e88d9290f4">{"AI tools for learning and creative projects"}</CmsText>
          </h1>
          <p className={"mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground"}>
            <CmsText id="ai-tools-4fd5a2874a">{"Explore the tools used in academy projects, with practical exercises and guidance on responsible use."}</CmsText>
          </p>
        </div>
      </section>
      <section className={"mx-auto max-w-7xl px-4 py-12 sm:px-6"}>
        <div className={"grid gap-5 sm:grid-cols-2 lg:grid-cols-3"}>
          <div className={"h-full"}>
            <div data-tool-family="text" className={"academy-tool-card flex h-full flex-col rounded-4xl border border-border bg-card shadow-soft"}>
              <div className="academy-tool-art"><img src="/images/ai-tools/chatgpt.svg" alt="" width="56" height="56" loading="lazy" /></div>
              <div className="academy-tool-heading">
                <h2 className={"font-heading text-lg font-bold"}>
                  <CmsText id="ai-tools-495265260f">{"ChatGPT"}</CmsText>
                </h2>
                <div className="academy-tool-category">
                  {"Text & thinking"}
                </div>
              </div>
              <p className={"mt-3 text-sm leading-relaxed text-muted-foreground"}>
                <CmsText id="ai-tools-2a87d064b3">{"Explore ideas, ask follow-up questions and practise explaining concepts in your own words."}</CmsText>
              </p>
              <div className={"academy-tool-safety mt-4 rounded-2xl p-4"}>
                <p className={"flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-shield-check h-3.5 w-3.5"}>
                    <path d={"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"} />
                    <path d={"m9 12 2 2 4-4"} />
                  </svg>
                  {" Responsible use"}
                </p>
                <p className={"mt-1.5 text-xs leading-relaxed text-muted-foreground"}>
                  <CmsText id="ai-tools-3d0c3cbb72">{"Keep personal information private and verify answers with class materials."}</CmsText>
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
                  {" Practice activity"}
                </p>
                <p className={"mt-1.5 text-xs leading-relaxed text-muted-foreground"}>
                  <CmsText id="ai-tools-e6ac81fc3d">{"Ask for two explanations of photosynthesis and compare them with your textbook."}</CmsText>
                </p>
              </div>
            </div>
          </div>
          <div className={"h-full"}>
            <div data-tool-family="text" className={"academy-tool-card flex h-full flex-col rounded-4xl border border-border bg-card shadow-soft"}>
              <div className="academy-tool-art"><img src="/images/ai-tools/claude.svg" alt="" width="56" height="56" loading="lazy" /></div>
              <div className="academy-tool-heading">
                <h2 className={"font-heading text-lg font-bold"}>
                  <CmsText id="ai-tools-f60dab43e9">{"Claude"}</CmsText>
                </h2>
                <div className="academy-tool-category">
                  {"Reading & writing"}
                </div>
              </div>
              <p className={"mt-3 text-sm leading-relaxed text-muted-foreground"}>
                <CmsText id="ai-tools-9894ed1433">{"Summarise reading material, organise notes and revise drafts."}</CmsText>
              </p>
              <div className={"academy-tool-safety mt-4 rounded-2xl p-4"}>
                <p className={"flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-shield-check h-3.5 w-3.5"}>
                    <path d={"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"} />
                    <path d={"m9 12 2 2 4-4"} />
                  </svg>
                  {" Responsible use"}
                </p>
                <p className={"mt-1.5 text-xs leading-relaxed text-muted-foreground"}>
                  <CmsText id="ai-tools-4e9fd2812f">{"Share public material or work you have permission to upload."}</CmsText>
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
                  {" Practice activity"}
                </p>
                <p className={"mt-1.5 text-xs leading-relaxed text-muted-foreground"}>
                  <CmsText id="ai-tools-1582054a2f">{"Summarise a public article in five points, then check each point against the source."}</CmsText>
                </p>
              </div>
            </div>
          </div>
          <div className={"h-full"}>
            <div data-tool-family="text" className={"academy-tool-card flex h-full flex-col rounded-4xl border border-border bg-card shadow-soft"}>
              <div className="academy-tool-art"><img src="/images/ai-tools/gemini.svg" alt="" width="56" height="56" loading="lazy" /></div>
              <div className="academy-tool-heading">
                <h2 className={"font-heading text-lg font-bold"}>
                  <CmsText id="ai-tools-ddba2c9277">{"Gemini"}</CmsText>
                </h2>
                <div className="academy-tool-category">
                  {"Search & images"}
                </div>
              </div>
              <p className={"mt-3 text-sm leading-relaxed text-muted-foreground"}>
                <CmsText id="ai-tools-1e3f5ca5d2">{"Explore research questions and organise findings for a class project."}</CmsText>
              </p>
              <div className={"academy-tool-safety mt-4 rounded-2xl p-4"}>
                <p className={"flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-shield-check h-3.5 w-3.5"}>
                    <path d={"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"} />
                    <path d={"m9 12 2 2 4-4"} />
                  </svg>
                  {" Responsible use"}
                </p>
                <p className={"mt-1.5 text-xs leading-relaxed text-muted-foreground"}>
                  <CmsText id="ai-tools-eed76f2f64">{"Open the original sources and check their dates before using a claim."}</CmsText>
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
                  {" Practice activity"}
                </p>
                <p className={"mt-1.5 text-xs leading-relaxed text-muted-foreground"}>
                  <CmsText id="ai-tools-5a2ae246d5">{"Compare three sources on a science topic and identify where their findings differ."}</CmsText>
                </p>
              </div>
            </div>
          </div>
          <div className={"h-full"}>
            <div data-tool-family="creative" className={"academy-tool-card flex h-full flex-col rounded-4xl border border-border bg-card shadow-soft"}>
              <div className="academy-tool-art"><img src="/images/ai-tools/canva.svg" alt="" width="56" height="56" loading="lazy" /></div>
              <div className="academy-tool-heading">
                <h2 className={"font-heading text-lg font-bold"}>
                  <CmsText id="ai-tools-003acf207c">{"Canva AI"}</CmsText>
                </h2>
                <div className="academy-tool-category">
                  {"Design"}
                </div>
              </div>
              <p className={"mt-3 text-sm leading-relaxed text-muted-foreground"}>
                <CmsText id="ai-tools-4d9befc7ec">{"Create posters, presentations and other visuals with AI-assisted design tools."}</CmsText>
              </p>
              <div className={"academy-tool-safety mt-4 rounded-2xl p-4"}>
                <p className={"flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-shield-check h-3.5 w-3.5"}>
                    <path d={"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"} />
                    <path d={"m9 12 2 2 4-4"} />
                  </svg>
                  {" Responsible use"}
                </p>
                <p className={"mt-1.5 text-xs leading-relaxed text-muted-foreground"}>
                  <CmsText id="ai-tools-7d334475d8">{"Use images you own or have permission to reuse, and follow their attribution terms."}</CmsText>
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
                  {" Practice activity"}
                </p>
                <p className={"mt-1.5 text-xs leading-relaxed text-muted-foreground"}>
                  <CmsText id="ai-tools-3f21ed9408">{"Design a school event poster using a generated background and your own headline."}</CmsText>
                </p>
              </div>
            </div>
          </div>
          <div className={"h-full"}>
            <div data-tool-family="creative" className={"academy-tool-card flex h-full flex-col rounded-4xl border border-border bg-card shadow-soft"}>
              <div className="academy-tool-art"><img src="/images/ai-tools/midjourney.svg" alt="" width="56" height="56" loading="lazy" /></div>
              <div className="academy-tool-heading">
                <h2 className={"font-heading text-lg font-bold"}>
                  <CmsText id="ai-tools-4506f248e8">{"Midjourney"}</CmsText>
                </h2>
                <div className="academy-tool-category">
                  {"AI art"}
                </div>
              </div>
              <p className={"mt-3 text-sm leading-relaxed text-muted-foreground"}>
                <CmsText id="ai-tools-2c66745445">{"Generate images from prompts and explore how wording affects composition and style."}</CmsText>
              </p>
              <div className={"academy-tool-safety mt-4 rounded-2xl p-4"}>
                <p className={"flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-shield-check h-3.5 w-3.5"}>
                    <path d={"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"} />
                    <path d={"m9 12 2 2 4-4"} />
                  </svg>
                  {" Responsible use"}
                </p>
                <p className={"mt-1.5 text-xs leading-relaxed text-muted-foreground"}>
                  <CmsText id="ai-tools-460b32320d">{"Use with instructor guidance and get permission before depicting an identifiable person."}</CmsText>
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
                  {" Practice activity"}
                </p>
                <p className={"mt-1.5 text-xs leading-relaxed text-muted-foreground"}>
                  <CmsText id="ai-tools-6565801743">{"Describe the same scene in three styles and compare the results."}</CmsText>
                </p>
              </div>
            </div>
          </div>
          <div className={"h-full"}>
            <div data-tool-family="creative" className={"academy-tool-card flex h-full flex-col rounded-4xl border border-border bg-card shadow-soft"}>
              <div className="academy-tool-art"><img src="/images/ai-tools/runway.svg" alt="" width="56" height="56" loading="lazy" /></div>
              <div className="academy-tool-heading">
                <h2 className={"font-heading text-lg font-bold"}>
                  <CmsText id="ai-tools-80a63a7686">{"Runway"}</CmsText>
                </h2>
                <div className="academy-tool-category">
                  {"Video AI"}
                </div>
              </div>
              <p className={"mt-3 text-sm leading-relaxed text-muted-foreground"}>
                <CmsText id="ai-tools-2b834d50d7">{"Generate and edit short videos for presentations and creative projects."}</CmsText>
              </p>
              <div className={"academy-tool-safety mt-4 rounded-2xl p-4"}>
                <p className={"flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-shield-check h-3.5 w-3.5"}>
                    <path d={"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"} />
                    <path d={"m9 12 2 2 4-4"} />
                  </svg>
                  {" Responsible use"}
                </p>
                <p className={"mt-1.5 text-xs leading-relaxed text-muted-foreground"}>
                  <CmsText id="ai-tools-17ba0e0614">{"Upload footage only when you have permission from the people featured."}</CmsText>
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
                  {" Practice activity"}
                </p>
                <p className={"mt-1.5 text-xs leading-relaxed text-muted-foreground"}>
                  <CmsText id="ai-tools-44ab1591b0">{"Create a short animated introduction for a class presentation."}</CmsText>
                </p>
              </div>
            </div>
          </div>
          <div className={"h-full"}>
            <div data-tool-family="creative" className={"academy-tool-card flex h-full flex-col rounded-4xl border border-border bg-card shadow-soft"}>
              <div className="academy-tool-art"><img src="/images/ai-tools/elevenlabs.svg" alt="" width="56" height="56" loading="lazy" /></div>
              <div className="academy-tool-heading">
                <h2 className={"font-heading text-lg font-bold"}>
                  <CmsText id="ai-tools-fc64b48ce7">{"ElevenLabs"}</CmsText>
                </h2>
                <div className="academy-tool-category">
                  {"Voice AI"}
                </div>
              </div>
              <p className={"mt-3 text-sm leading-relaxed text-muted-foreground"}>
                <CmsText id="ai-tools-db0712b010">{"Turn written scripts into narration for audio and video projects."}</CmsText>
              </p>
              <div className={"academy-tool-safety mt-4 rounded-2xl p-4"}>
                <p className={"flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-shield-check h-3.5 w-3.5"}>
                    <path d={"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"} />
                    <path d={"m9 12 2 2 4-4"} />
                  </svg>
                  {" Responsible use"}
                </p>
                <p className={"mt-1.5 text-xs leading-relaxed text-muted-foreground"}>
                  <CmsText id="ai-tools-2d2f505d2e">{"Use a licensed synthetic voice or obtain consent before reproducing a real voice."}</CmsText>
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
                  {" Practice activity"}
                </p>
                <p className={"mt-1.5 text-xs leading-relaxed text-muted-foreground"}>
                  <CmsText id="ai-tools-6cd780787d">{"Write and narrate a one-minute script for a science project."}</CmsText>
                </p>
              </div>
            </div>
          </div>
          <div className={"h-full"}>
            <div data-tool-family="technical" className={"academy-tool-card flex h-full flex-col rounded-4xl border border-border bg-card shadow-soft"}>
              <div className="academy-tool-art"><img src="/images/ai-tools/copilot.svg" alt="" width="56" height="56" loading="lazy" /></div>
              <div className="academy-tool-heading">
                <h2 className={"font-heading text-lg font-bold"}>
                  <CmsText id="ai-tools-56a0e6151d">{"GitHub Copilot"}</CmsText>
                </h2>
                <div className="academy-tool-category">
                  {"Coding AI"}
                </div>
              </div>
              <p className={"mt-3 text-sm leading-relaxed text-muted-foreground"}>
                <CmsText id="ai-tools-2c72815686">{"Explore code suggestions, alternative implementations and test cases."}</CmsText>
              </p>
              <div className={"academy-tool-safety mt-4 rounded-2xl p-4"}>
                <p className={"flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-shield-check h-3.5 w-3.5"}>
                    <path d={"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"} />
                    <path d={"m9 12 2 2 4-4"} />
                  </svg>
                  {" Responsible use"}
                </p>
                <p className={"mt-1.5 text-xs leading-relaxed text-muted-foreground"}>
                  <CmsText id="ai-tools-8635fe3174">{"Review and test every suggestion before adding it to your project."}</CmsText>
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
                  {" Practice activity"}
                </p>
                <p className={"mt-1.5 text-xs leading-relaxed text-muted-foreground"}>
                  <CmsText id="ai-tools-ebb2c8a3cc">{"Write a quiz scoring function, then compare your implementation with Copilot?s suggestion."}</CmsText>
                </p>
              </div>
            </div>
          </div>
          <div className={"h-full"}>
            <div data-tool-family="technical" className={"academy-tool-card flex h-full flex-col rounded-4xl border border-border bg-card shadow-soft"}>
              <div className="academy-tool-art"><img src="/images/ai-tools/notebooklm.svg" alt="" width="56" height="56" loading="lazy" /></div>
              <div className="academy-tool-heading">
                <h2 className={"font-heading text-lg font-bold"}>
                  <CmsText id="ai-tools-8406501844">{"NotebookLM"}</CmsText>
                </h2>
                <div className="academy-tool-category">
                  {"Study help"}
                </div>
              </div>
              <p className={"mt-3 text-sm leading-relaxed text-muted-foreground"}>
                <CmsText id="ai-tools-12b3147078">{"Build study guides and ask questions about the reference materials you provide."}</CmsText>
              </p>
              <div className={"academy-tool-safety mt-4 rounded-2xl p-4"}>
                <p className={"flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-shield-check h-3.5 w-3.5"}>
                    <path d={"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"} />
                    <path d={"m9 12 2 2 4-4"} />
                  </svg>
                  {" Responsible use"}
                </p>
                <p className={"mt-1.5 text-xs leading-relaxed text-muted-foreground"}>
                  <CmsText id="ai-tools-cdf2e46f2f">{"Upload material you have permission to share and check answers against the original sources."}</CmsText>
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
                  {" Practice activity"}
                </p>
                <p className={"mt-1.5 text-xs leading-relaxed text-muted-foreground"}>
                  <CmsText id="ai-tools-9ead0963ea">{"Turn your class notes into a study guide and verify the suggested practice questions."}</CmsText>
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className={"mt-12 rounded-4xl bg-brand-deep p-7 text-brand-on-deep sm:p-10"}>
          <h2 className={"font-heading text-2xl font-extrabold"}>
            <CmsText id="ai-tools-42228e0a40">{"Learn to use AI properly"}</CmsText>
          </h2>
          <p className={"mt-3 max-w-2xl text-sm leading-relaxed opacity-80 sm:text-base"}>
            <CmsText id="ai-tools-a5e0091ac3">{"Reading about tools is not the same as using them with judgement. In our AI courses students practise prompting, checking answers, protecting their privacy and building a small project with each tool."}</CmsText>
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
