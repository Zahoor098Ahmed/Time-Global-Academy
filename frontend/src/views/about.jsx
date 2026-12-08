import { CmsImage, CmsText, useContent } from "../ContentContext.jsx";
import { SiteLink } from "../interactions.jsx";

export default function Page() {
  const instructors = useContent().instructors.filter(profile => profile.showOnAbout);
  return (
    <main className={"flex-1"}>
      <section className={"relative overflow-hidden border-b border-border bg-brand-surface"}>
        <div aria-hidden={"true"} className={"pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-cyan/20 blur-3xl"} />
        <div aria-hidden={"true"} className={"pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-brand-orange/15 blur-3xl"} />
        <div className={"relative mx-auto max-w-7xl px-6 py-14 sm:py-16"}>
          <p className={"text-xs font-semibold uppercase tracking-[0.18em] text-brand-cyan-ink"}>
            <CmsText id="about-3ffb811f9b">{"About us"}</CmsText>
          </p>
          <h1 className={"mt-3 max-w-3xl font-heading text-4xl font-extrabold leading-tight sm:text-5xl"}>
            <CmsText id="about-6f43b274ec">{"A learning academy built by people who ship technology"}</CmsText>
          </h1>
          <p className={"mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground"}>
            <CmsText id="about-0d76227e7a">{"Time Global Academy is the education division of Time Global Tech. We take the same tools our own engineers and designers use every day and turn them into classes a nine-year-old can enjoy."}</CmsText>
          </p>
        </div>
      </section>
      <section className={"mx-auto max-w-7xl px-4 py-14 sm:px-6"}>
        <div className={"grid gap-10 lg:grid-cols-2 lg:items-center"}>
          <div>
            <h2 className={"font-heading text-3xl font-extrabold leading-tight"}>
              <CmsText id="about-ed9b4b23b2">{"Why we started teaching"}</CmsText>
            </h2>
            <div className={"mt-5 space-y-4 text-[15px] leading-7 text-muted-foreground"}>
              <p>
                <CmsText id="about-cd4f6475cb">{"Our team has spent years building software for clients. Every year we noticed the same thing: the people who thrived were not the ones who memorised the most, but the ones who were comfortable trying, failing and asking good questions."}</CmsText>
              </p>
              <p>
                <CmsText id="about-71c21bc80d">{"Children are naturally like that. Somewhere between primary school and university, most of them lose it. So we built a place where the trying is the point — with patient instructors, small groups and projects that actually matter to the student."}</CmsText>
              </p>
              <p>
                <CmsText id="about-3d2d7afc68">{"We teach in plain language, in English and Urdu, online and at our Time Global Tech campus in Karachi. Parents can sit in on a free demo class."}</CmsText>
              </p>
            </div>
            <div className={"mt-7 flex flex-wrap gap-3"}>
              <SiteLink className={"inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 shadow h-9 px-4 py-2 rounded-full bg-brand-orange text-brand-orange-ink hover:bg-brand-orange/90"} href={"/admissions?type=demo"}>
                {"Book a free demo"}
              </SiteLink>
              <SiteLink className={"inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-input bg-transparent shadow-sm hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2 rounded-full"} href={"/courses"}>
                {"See our courses"}
              </SiteLink>
            </div>
          </div>
          <div className={"relative h-72 overflow-hidden rounded-4xl shadow-lift sm:h-96"}>
            <CmsImage id="about-efc5852225" src={"/images/photo-1522202176988-66273c2fd55f-1200.jpg"} alt={"Students working together in a classroom"} className={"h-full w-full object-cover"} />
          </div>
        </div>
        <div className={"mt-14 grid grid-cols-2 gap-4 rounded-4xl border border-border bg-card p-6 shadow-soft sm:grid-cols-4 sm:p-8"}>
          <div className={"text-center"}>
            <p className={"font-heading text-3xl font-extrabold text-brand-cyan-ink"}>
              {"2,400"}
              {"+"}
            </p>
            <p className={"mt-1 text-xs font-medium text-muted-foreground"}>
              <CmsText id="about-51bbe14f5f">{"Students trained"}</CmsText>
            </p>
          </div>
          <div className={"text-center"}>
            <p className={"font-heading text-3xl font-extrabold text-brand-cyan-ink"}>
              {"24"}
            </p>
            <p className={"mt-1 text-xs font-medium text-muted-foreground"}>
              <CmsText id="about-a16536d78d">{"Courses"}</CmsText>
            </p>
          </div>
          <div className={"text-center"}>
            <p className={"font-heading text-3xl font-extrabold text-brand-cyan-ink"}>
              {"18"}
            </p>
            <p className={"mt-1 text-xs font-medium text-muted-foreground"}>
              <CmsText id="about-55cd525a6b">{"Expert instructors"}</CmsText>
            </p>
          </div>
          <div className={"text-center"}>
            <p className={"font-heading text-3xl font-extrabold text-brand-cyan-ink"}>
              {"96"}
              {"%"}
            </p>
            <p className={"mt-1 text-xs font-medium text-muted-foreground"}>
              <CmsText id="about-1237410463">{"Success rate"}</CmsText>
            </p>
          </div>
        </div>
      </section>
      <section className={"border-y border-border bg-brand-surface py-14"}>
        <div className={"mx-auto max-w-7xl px-4 sm:px-6"}>
          <div className={"mx-auto max-w-2xl text-center "}>
            <p className={"mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-cyan-ink"}>
              <CmsText id="about-eea0753847">{"What we believe"}</CmsText>
            </p>
            <h2 className={"font-heading text-3xl font-bold sm:text-4xl"}>
              <CmsText id="about-b031fef134">{"Four principles behind every class"}</CmsText>
            </h2>
          </div>
          <div className={"mt-10 grid gap-5 sm:grid-cols-2"}>
            <div className={""}>
              <div className={"flex h-full gap-4 rounded-3xl border border-border bg-card p-5 shadow-soft"}>
                <span className={"grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-cyan/15 text-brand-cyan-ink"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-lightbulb h-5 w-5"}>
                    <path d={"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"} />
                    <path d={"M9 18h6"} />
                    <path d={"M10 22h4"} />
                  </svg>
                </span>
                <div>
                  <h3 className={"font-heading text-base font-bold"}>
                    <CmsText id="about-7d9ec64eca">{"Curiosity before tools"}</CmsText>
                  </h3>
                  <p className={"mt-1.5 text-sm leading-relaxed text-muted-foreground"}>
                    <CmsText id="about-0ea33d1d13">{"We teach children how to think about technology, not just which buttons to press. Tools change every year; judgement does not."}</CmsText>
                  </p>
                </div>
              </div>
            </div>
            <div className={""}>
              <div className={"flex h-full gap-4 rounded-3xl border border-border bg-card p-5 shadow-soft"}>
                <span className={"grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-cyan/15 text-brand-cyan-ink"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-shield-check h-5 w-5"}>
                    <path d={"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"} />
                    <path d={"m9 12 2 2 4-4"} />
                  </svg>
                </span>
                <div>
                  <h3 className={"font-heading text-base font-bold"}>
                    <CmsText id="about-f44d53de94">{"Safety is not an afterthought"}</CmsText>
                  </h3>
                  <p className={"mt-1.5 text-sm leading-relaxed text-muted-foreground"}>
                    <CmsText id="about-6cc277ab25">{"Every AI class includes privacy, honesty and what to do when something feels wrong online."}</CmsText>
                  </p>
                </div>
              </div>
            </div>
            <div className={""}>
              <div className={"flex h-full gap-4 rounded-3xl border border-border bg-card p-5 shadow-soft"}>
                <span className={"grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-cyan/15 text-brand-cyan-ink"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-heart-handshake h-5 w-5"}>
                    <path d={"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"} />
                    <path d={"M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08c.82.82 2.13.85 3 .07l2.07-1.9a2.82 2.82 0 0 1 3.79 0l2.96 2.66"} />
                    <path d={"m18 15-2-2"} />
                    <path d={"m15 18-2-2"} />
                  </svg>
                </span>
                <div>
                  <h3 className={"font-heading text-base font-bold"}>
                    <CmsText id="about-affc4bdd98">{"Small groups, real attention"}</CmsText>
                  </h3>
                  <p className={"mt-1.5 text-sm leading-relaxed text-muted-foreground"}>
                    <CmsText id="about-c88ecae2bf">{"Batches stay small so a shy child gets the same patience as a loud one."}</CmsText>
                  </p>
                </div>
              </div>
            </div>
            <div className={""}>
              <div className={"flex h-full gap-4 rounded-3xl border border-border bg-card p-5 shadow-soft"}>
                <span className={"grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-cyan/15 text-brand-cyan-ink"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-sparkles h-5 w-5"}>
                    <path d={"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"} />
                    <path d={"M20 3v4"} />
                    <path d={"M22 5h-4"} />
                    <path d={"M4 17v2"} />
                    <path d={"M5 18H3"} />
                  </svg>
                </span>
                <div>
                  <h3 className={"font-heading text-base font-bold"}>
                    <CmsText id="about-96ba29b871">{"Something to show at the end"}</CmsText>
                  </h3>
                  <p className={"mt-1.5 text-sm leading-relaxed text-muted-foreground"}>
                    <CmsText id="about-8d292fad03">{"No course ends with a certificate alone. It ends with a project the student built, tested and presented."}</CmsText>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {instructors.length > 0 && <section className={"mx-auto max-w-7xl px-4 py-14 sm:px-6"}>
        <div className={"mx-auto max-w-2xl text-center "}>
          <p className={"mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-cyan-ink"}>
            <CmsText id="about-c6fb75c4bb">{"Our instructors"}</CmsText>
          </p>
          <h2 className={"font-heading text-3xl font-bold sm:text-4xl"}>
            <CmsText id="about-e6488fe52e">{"Working professionals, part-time teachers"}</CmsText>
          </h2>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {instructors.map(profile => <article key={profile.id} className="academy-media-card flex h-full flex-col overflow-hidden rounded-4xl border border-border bg-card shadow-soft">
            {profile.image && <div className="h-52 overflow-hidden">
              <img src={profile.image} alt="" className="h-full w-full object-cover" loading="lazy" />
            </div>}
            <div className="academy-card-body flex flex-1 flex-col">
              <h3 className="font-heading text-base font-bold">{profile.name}</h3>
              {profile.title && <p className="text-xs font-medium text-brand-cyan-ink">{profile.title}</p>}
              {profile.bio && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{profile.bio}</p>}
              {profile.specialties.length > 0 && <ul className="mt-auto flex flex-wrap gap-1.5 pt-3">
                {profile.specialties.map((specialty, index) => <li key={index} className="rounded-full bg-secondary px-2.5 py-1 text-xs text-muted-foreground">{specialty}</li>)}
              </ul>}
            </div>
          </article>)}
        </div>
      </section>}
      <section className={"border-y border-border bg-brand-surface py-14"}>
        <div className={"mx-auto max-w-7xl px-4 sm:px-6"}>
          <div className={"mx-auto max-w-2xl text-center "}>
            <p className={"mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-cyan-ink"}>
              <CmsText id="about-ed6f40cec1">{"Why families choose us"}</CmsText>
            </p>
            <h2 className={"font-heading text-3xl font-bold sm:text-4xl"}>
              <CmsText id="about-631d0e0953">{"Six things we do differently"}</CmsText>
            </h2>
          </div>
          <div className={"mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"}>
            <div className={"rounded-3xl border border-border bg-card p-5 shadow-soft"}>
              <h3 className={"font-heading text-base font-bold"}>
                <CmsText id="about-4469b0e9a8">{"Expert trainers"}</CmsText>
              </h3>
              <p className={"mt-1.5 text-sm leading-relaxed text-muted-foreground"}>
                <CmsText id="about-b436914b45">{"Working engineers and designers who teach part-time and know the industry first-hand."}</CmsText>
              </p>
            </div>
            <div className={"rounded-3xl border border-border bg-card p-5 shadow-soft"}>
              <h3 className={"font-heading text-base font-bold"}>
                <CmsText id="about-148ad184fe">{"Hands-on projects"}</CmsText>
              </h3>
              <p className={"mt-1.5 text-sm leading-relaxed text-muted-foreground"}>
                <CmsText id="about-60b86ab6b8">{"Every course ends with something real your child built, tested and can show off."}</CmsText>
              </p>
            </div>
            <div className={"rounded-3xl border border-border bg-card p-5 shadow-soft"}>
              <h3 className={"font-heading text-base font-bold"}>
                <CmsText id="about-bb21d9a9f4">{"Kid-friendly teaching"}</CmsText>
              </h3>
              <p className={"mt-1.5 text-sm leading-relaxed text-muted-foreground"}>
                <CmsText id="about-db574b7c21">{"Small groups, simple language and lots of encouragement — no jargon, no pressure."}</CmsText>
              </p>
            </div>
            <div className={"rounded-3xl border border-border bg-card p-5 shadow-soft"}>
              <h3 className={"font-heading text-base font-bold"}>
                <CmsText id="about-b3e4eb01f1">{"Certificates"}</CmsText>
              </h3>
              <p className={"mt-1.5 text-sm leading-relaxed text-muted-foreground"}>
                <CmsText id="about-bd59dec305">{"A verifiable certificate after every completed course, ready to download and share."}</CmsText>
              </p>
            </div>
            <div className={"rounded-3xl border border-border bg-card p-5 shadow-soft"}>
              <h3 className={"font-heading text-base font-bold"}>
                <CmsText id="about-94486822e5">{"Flexible timings"}</CmsText>
              </h3>
              <p className={"mt-1.5 text-sm leading-relaxed text-muted-foreground"}>
                <CmsText id="about-dc4b74a188">{"Evening and weekend batches run online and at our Karachi campus, so school always comes first."}</CmsText>
              </p>
            </div>
            <div className={"rounded-3xl border border-border bg-card p-5 shadow-soft"}>
              <h3 className={"font-heading text-base font-bold"}>
                <CmsText id="about-7986275a4d">{"Affordable fees"}</CmsText>
              </h3>
              <p className={"mt-1.5 text-sm leading-relaxed text-muted-foreground"}>
                <CmsText id="about-ef8623aadd">{"Clear pricing with instalment options and sibling discounts — no hidden charges."}</CmsText>
              </p>
            </div>
          </div>
        </div>
      </section>
      <section id={"time-global-tech"} className={"mx-auto max-w-7xl px-4 py-14 sm:px-6"}>
        <div className={"overflow-hidden rounded-4xl bg-brand-deep p-7 text-brand-on-deep sm:p-10"}>
          <div className={"inline-flex items-center border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent shadow rounded-full bg-brand-cyan text-brand-orange-ink hover:bg-brand-cyan/90"}>
            {"Our parent company"}
          </div>
          <h2 className={"mt-4 font-heading text-2xl font-extrabold sm:text-3xl"}>
            <CmsText id="about-3d37481cdb">{"Time Global Tech"}</CmsText>
          </h2>
          <p className={"mt-3 max-w-2xl text-sm leading-relaxed opacity-80 sm:text-base"}>
            <CmsText id="about-2dc44a9c56">{"Time Global Tech builds software, automation and digital products for businesses. The academy exists because our own team kept being asked the same question by parents: how do we prepare our children for this world? The answer became a school."}</CmsText>
          </p>
          <div className={"mt-6 flex flex-wrap gap-3"}>
            <a href={"https://timeglobaltech.com"} target={"_blank"} rel={"noreferrer"} className={"inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 shadow h-9 px-4 py-2 rounded-full bg-brand-cyan text-brand-orange-ink hover:bg-brand-cyan/90"}>
              {"Visit Time Global Tech "}
              <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-arrow-up-right ms-1 h-4 w-4"}>
                <path d={"M7 7h10v10"} />
                <path d={"M7 17 17 7"} />
              </svg>
            </a>
            <SiteLink className={"inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border shadow-sm hover:text-accent-foreground h-9 px-4 py-2 rounded-full border-brand-on-deep/30 bg-transparent text-brand-on-deep hover:bg-brand-on-deep/10"} href={"/contact"}>
              {"Talk to our team"}
            </SiteLink>
          </div>
        </div>
      </section>
    </main>
  );
}
