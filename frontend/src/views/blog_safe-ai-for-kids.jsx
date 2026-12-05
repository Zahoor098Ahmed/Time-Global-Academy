import { SiteLink } from "../interactions.jsx";

export default function Page() {
  return (
    <main className={"flex-1"}>
      <article className={"mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14"}>
        <SiteLink className={"inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"} href={"/blog"}>
          <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-arrow-left h-4 w-4"}>
            <path d={"m12 19-7-7 7-7"} />
            <path d={"M19 12H5"} />
          </svg>
          {" All articles"}
        </SiteLink>
        <div className={"inline-flex items-center border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent shadow mt-6 rounded-full bg-brand-cyan/15 text-brand-cyan-ink hover:bg-brand-cyan/20"}>
          {"Parenting Guides"}
        </div>
        <h1 className={"mt-4 font-heading text-3xl font-extrabold leading-tight sm:text-4xl"}>
          {"Safe AI use: a checklist for families"}
        </h1>
        <p className={"mt-3 text-sm text-muted-foreground"}>
          {"Fatima Noor"}
          {" · "}
          {"Sep 15, 2026"}
          {" · "}
          {"4 min read"}
        </p>
        <div className={"relative mt-7 h-56 w-full overflow-hidden rounded-4xl sm:h-72"}>
          <img src={"/images/photo-1550751827-4bd374c3f58b-1200.jpg"} alt={"Safe AI use: a checklist for families"} className={"h-full w-full object-cover"} />
        </div>
        <div className={"mt-8"}>
          <p className={"mt-4 text-[15px] leading-7 text-muted-foreground"}>
            {"AI tools are not dangerous by default, but they are not designed with children in mind either. A short checklist helps."}
          </p>
          {"\n"}
          <h2 className={"mt-8 font-heading text-xl font-bold sm:text-2xl"}>
            {"The six questions"}
          </h2>
          {"\n"}
          <ol className={"mt-4 list-decimal space-y-2 ps-5"}>
            {"\n"}
            <li className={"list-disc text-[15px] leading-7 text-muted-foreground marker:text-brand-cyan-ink"}>
              {"Does the account require a parent's email?"}
            </li>
            {"\n"}
            <li className={"list-disc text-[15px] leading-7 text-muted-foreground marker:text-brand-cyan-ink"}>
              {"Is there a private mode or can history be cleared?"}
            </li>
            {"\n"}
            <li className={"list-disc text-[15px] leading-7 text-muted-foreground marker:text-brand-cyan-ink"}>
              {"Do we know what data the tool keeps?"}
            </li>
            {"\n"}
            <li className={"list-disc text-[15px] leading-7 text-muted-foreground marker:text-brand-cyan-ink"}>
              {"Is there an age limit in the terms?"}
            </li>
            {"\n"}
            <li className={"list-disc text-[15px] leading-7 text-muted-foreground marker:text-brand-cyan-ink"}>
              {"Can the child reach the wider internet from inside it?"}
            </li>
            {"\n"}
            <li className={"list-disc text-[15px] leading-7 text-muted-foreground marker:text-brand-cyan-ink"}>
              {"Do they know what to do if something upsetting appears?"}
            </li>
            {"\n"}
          </ol>
          {"\n"}
          <h2 className={"mt-8 font-heading text-xl font-bold sm:text-2xl"}>
            {"The family agreement"}
          </h2>
          {"\n"}
          <p className={"mt-4 text-[15px] leading-7 text-muted-foreground"}>
            {"Keep it to three lines and put it next to the laptop: no full names or addresses, ask before uploading photos, and tell a parent if anything feels strange."}
          </p>
          {"\n"}
          <h2 className={"mt-8 font-heading text-xl font-bold sm:text-2xl"}>
            {"Model the behaviour"}
          </h2>
          {"\n"}
          <p className={"mt-4 text-[15px] leading-7 text-muted-foreground"}>
            {"Children copy what they see. If you paste a stranger's document into a chatbot without a thought, so will they."}
          </p>
        </div>
        <div className={"mt-12 rounded-4xl bg-brand-deep p-6 text-brand-on-deep sm:p-8"}>
          <h2 className={"font-heading text-xl font-bold"}>
            {"Want your child to learn this hands-on?"}
          </h2>
          <p className={"mt-2 text-sm leading-relaxed opacity-80"}>
            {"Our courses turn these ideas into weekly projects with a real instructor and a small group of peers."}
          </p>
          <div className={"mt-5 flex flex-wrap gap-3"}>
            <SiteLink className={"inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 shadow h-9 px-4 py-2 rounded-full bg-brand-cyan text-brand-orange-ink hover:bg-brand-cyan/90"} href={"/courses"}>
              {"Explore courses"}
            </SiteLink>
            <SiteLink className={"inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border shadow-sm hover:text-accent-foreground h-9 px-4 py-2 rounded-full border-brand-on-deep/30 bg-transparent text-brand-on-deep hover:bg-brand-on-deep/10"} href={"/admissions?type=demo"}>
              {"Book a free demo"}
            </SiteLink>
          </div>
        </div>
      </article>
      <section className={"border-t border-border bg-brand-surface py-12"}>
        <div className={"mx-auto max-w-7xl px-4 sm:px-6"}>
          <h2 className={"font-heading text-xl font-bold"}>
            {"Keep reading"}
          </h2>
          <div className={"mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"}>
            <SiteLink className={"group rounded-3xl border border-border bg-card p-5 shadow-soft transition-shadow hover:shadow-lift"} href={"/blog/ai-homework-honestly"}>
              <p className={"text-[11px] font-bold uppercase tracking-[0.14em] text-brand-cyan-ink"}>
                {"Parenting Guides"}
              </p>
              <h3 className={"mt-2 font-heading text-base font-bold leading-snug"}>
                {"How to use AI for homework — honestly"}
              </h3>
              <span className={"mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground"}>
                {"Read"}
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-arrow-right h-3.5 w-3.5 transition-transform group-hover:translate-x-1"}>
                  <path d={"M5 12h14"} />
                  <path d={"m12 5 7 7-7 7"} />
                </svg>
              </span>
            </SiteLink>
            <SiteLink className={"group rounded-3xl border border-border bg-card p-5 shadow-soft transition-shadow hover:shadow-lift"} href={"/blog/screen-time-that-works"}>
              <p className={"text-[11px] font-bold uppercase tracking-[0.14em] text-brand-cyan-ink"}>
                {"Parenting Guides"}
              </p>
              <h3 className={"mt-2 font-heading text-base font-bold leading-snug"}>
                {"Screen time rules that actually work"}
              </h3>
              <span className={"mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground"}>
                {"Read"}
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-arrow-right h-3.5 w-3.5 transition-transform group-hover:translate-x-1"}>
                  <path d={"M5 12h14"} />
                  <path d={"m12 5 7 7-7 7"} />
                </svg>
              </span>
            </SiteLink>
            <SiteLink className={"group rounded-3xl border border-border bg-card p-5 shadow-soft transition-shadow hover:shadow-lift"} href={"/blog/what-is-a-prompt"}>
              <p className={"text-[11px] font-bold uppercase tracking-[0.14em] text-brand-cyan-ink"}>
                {"Tech Tips for Kids"}
              </p>
              <h3 className={"mt-2 font-heading text-base font-bold leading-snug"}>
                {"What is a prompt? A kid's guide"}
              </h3>
              <span className={"mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground"}>
                {"Read"}
                <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-arrow-right h-3.5 w-3.5 transition-transform group-hover:translate-x-1"}>
                  <path d={"M5 12h14"} />
                  <path d={"m12 5 7 7-7 7"} />
                </svg>
              </span>
            </SiteLink>
          </div>
        </div>
      </section>
    </main>
  );
}
