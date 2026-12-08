import { CmsText } from "../ContentContext.jsx";
import { CourseSearch, FilterSelect, Categories, CourseCount, CourseGrid } from "../interactions.jsx";

export default function Page() {
  return (
    <main className={"flex-1"}>
      <section className={"relative overflow-hidden border-b border-border bg-brand-surface"}>
        <div aria-hidden={"true"} className={"pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-cyan/20 blur-3xl"} />
        <div aria-hidden={"true"} className={"pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-brand-orange/15 blur-3xl"} />
        <div className="relative mx-auto max-w-7xl px-6 py-14 sm:py-16">
          <p className={"text-xs font-semibold uppercase tracking-[0.18em] text-brand-cyan-ink"}>
            <CmsText id="courses-c402dfc71b">{"Course catalogue"}</CmsText>
          </p>
          <h1 className={"mt-3 max-w-3xl font-heading text-4xl font-extrabold leading-tight sm:text-5xl"}>
            <CmsText id="courses-e92898bc1a">{"Find the right class for your child"}</CmsText>
          </h1>
          <p className={"mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground"}>
            <CmsText id="courses-abf4141790">{"Every course is small-group, project-based and taught by a working professional. Join live online or in person at our Karachi campus. Filter by category, age group or class format."}</CmsText>
          </p>
          <div className={"relative mt-7 max-w-xl"}>
            <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-search absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"}>
              <circle cx={"11"} cy={"11"} r={"8"} />
              <path d={"m21 21-4.3-4.3"} />
            </svg>
            <CourseSearch className={"flex w-full border px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm h-12 rounded-full border-border bg-background ps-11"} placeholder={"Search courses, tools or topics…"} aria-label={"Search courses"} />
          </div>
        </div>
      </section>
      <section className={"mx-auto max-w-7xl px-4 py-12 sm:px-6"}>
        <Categories type="courses" />
        <div className={"mt-6 flex flex-wrap items-center gap-3"}>
          <FilterSelect control={"Filter by age group"} className={"flex h-9 items-center justify-between whitespace-nowrap border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background data-[placeholder]:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1 w-[150px] rounded-full"} />
          <FilterSelect control={"Filter by class format"} className={"flex h-9 items-center justify-between whitespace-nowrap border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background data-[placeholder]:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1 w-[150px] rounded-full"} />
          <FilterSelect control={"Sort courses"} className={"flex h-9 items-center justify-between whitespace-nowrap border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background data-[placeholder]:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1 w-[180px] rounded-full"} />
          <CourseCount />
        </div>
        <CourseGrid />
      </section>
    </main>
  );
}
