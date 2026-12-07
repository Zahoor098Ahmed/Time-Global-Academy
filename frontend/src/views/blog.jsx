import { PublicArticles } from "../PublicContent.jsx";
import { CmsText } from "../ContentContext.jsx";
import { Categories } from "../interactions.jsx";

export default function Page() {
  return (
    <main className={"flex-1"}>
      <section className={"relative overflow-hidden border-b border-border bg-brand-surface"}>
        <div aria-hidden={"true"} className={"pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-cyan/20 blur-3xl"} />
        <div aria-hidden={"true"} className={"pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-brand-orange/15 blur-3xl"} />
        <div className={"relative mx-auto max-w-7xl px-6 py-14 sm:py-16"}>
          <p className={"text-xs font-semibold uppercase tracking-[0.18em] text-brand-cyan-ink"}>
            <CmsText id="blog-57d7f743bb">{"Journal"}</CmsText>
          </p>
          <h1 className={"mt-3 max-w-3xl font-heading text-4xl font-extrabold leading-tight sm:text-5xl"}>
            <CmsText id="blog-86d31621f0">{"Guides for parents who are figuring this out too"}</CmsText>
          </h1>
          <p className={"mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground"}>
            <CmsText id="blog-3fb17fc068">{"No hype, no jargon. Just clear answers about AI, screen time and the skills worth teaching now."}</CmsText>
          </p>
        </div>
      </section>
      <div className="academy-paper academy-paper-journal">
        <section aria-label="Journal articles" className="academy-journal mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <div className="academy-journal-filters">
            <h2 className="font-heading text-xl font-bold">Browse articles</h2>
            <Categories type="blog" />
          </div>
          <PublicArticles editorial />
        </section>
      </div>
    </main>
  );
}
