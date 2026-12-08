import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { api } from "../api.js";
import { Brand, ThemeToggle } from "../brand.jsx";
import { Copy, MobileMenu, LanguageButton, SiteLink } from "../interactions.jsx";

export default function Header() {
  const header = useRef(null);
  const { pathname } = useLocation();
  const [signedIn, setSignedIn] = useState(false);
  useEffect(() => {
    let current = true;
    api('/auth/me').then(result => { if (current) setSignedIn(Boolean(result.user)); }).catch(() => {});
    return () => { current = false; };
  }, []);


  useEffect(() => {
    const element = header.current;
    const site = element.parentElement;
    let frame = 0;

    function update() {
      frame = 0;
      const line = element.getBoundingClientRect().bottom + 2;
      const section = Array.from(site.querySelectorAll('main > section, main > article, .academy-footer')).find(node => {
        const { top, bottom } = node.getBoundingClientRect();
        return top <= line && bottom > line;
      });
      const atTop = window.scrollY < 8;
      element.dataset.atTop = String(atTop);
      const surface = atTop ? site.querySelector('main > :first-child') : section;
      const dark = atTop && pathname === '/' ||
        surface?.matches('.academy-hero, .bg-foreground, .bg-brand-deep, .bg-brand-surface.border-b, .academy-footer');
      element.dataset.surface = dark ? 'dark' : 'light';
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    const observer = new ResizeObserver(schedule);
    observer.observe(site);
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [pathname]);

  return (
    <header ref={header} data-surface="dark" data-at-top="true" className="academy-header sticky top-0 z-50">
      <div className="academy-utility hidden md:block">
        <div className={"mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-2 text-[11px]"}>
          <span className={"opacity-70"}>
            {"A Time Global Tech initiative · Online & in-person classes in Karachi"}
          </span>
          <nav aria-label="Academy information" className="flex items-center gap-5">
            <SiteLink className={"opacity-75 transition-opacity hover:opacity-100"} href={"/technologies"}>
              <Copy ur={"نئی ٹیکنالوجیز"}>{"Technologies"}</Copy>
            </SiteLink>
            <SiteLink className={"opacity-75 transition-opacity hover:opacity-100"} href={"/events"}>
              <Copy ur={"ایونٹس"}>{"Events"}</Copy>
            </SiteLink>
            <SiteLink className={"opacity-75 transition-opacity hover:opacity-100"} href={"/about"}>
              <Copy ur={"ہمارے بارے میں"}>{"About"}</Copy>
            </SiteLink>
            <SiteLink className={"opacity-75 transition-opacity hover:opacity-100"} href={"/contact"}>
              <Copy ur={"رابطہ"}>{"Contact"}</Copy>
            </SiteLink>
            <SiteLink className={"inline-flex items-center gap-1 font-semibold underline decoration-background/40 underline-offset-4 hover:decoration-background"} href={"/about#time-global-tech"}>
              <Copy ur={"ٹائم گلوبل ٹیک پر واپس"}>{"Back to Time Global Tech"}</Copy>
              <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-arrow-up-right h-3 w-3"}>
                <path d={"M7 7h10v10"} />
                <path d={"M7 17 17 7"} />
              </svg>
            </SiteLink>
          </nav>
        </div>
      </div>
      <div className="academy-nav">
        <div className={"mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6"}>
          <Brand />
          <nav aria-label="Main navigation" className="academy-main-links hidden items-center gap-1 lg:flex">
            <SiteLink className={"rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"} href={"/courses"}>
              <Copy ur={"کورسز"}>{"Courses"}</Copy>
            </SiteLink>
            <SiteLink className={"rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"} href={"/ai-tools"}>
              <Copy ur={"اے آئی ٹولز"}>{"AI Tools"}</Copy>
            </SiteLink>
            <SiteLink className={"rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"} href={"/kids-zone"}>
              <Copy ur={"کڈز زون"}>{"Kids Zone"}</Copy>
            </SiteLink>
            <SiteLink className={"rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"} href={"/parents"}>
              <Copy ur={"والدین"}>{"Parents"}</Copy>
            </SiteLink>
            <SiteLink className={"rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"} href={"/blog"}>
              <Copy ur={"بلاگ"}>{"Blog"}</Copy>
            </SiteLink>
          </nav>
          <div className={"flex items-center gap-2"}>
            <LanguageButton type="button" className="h-9 rounded-full border border-border bg-background/60 px-3 text-xs font-semibold text-foreground transition-colors hover:bg-secondary hidden sm:block" />
            <ThemeToggle />
            <SiteLink className={"hidden text-sm font-medium text-muted-foreground hover:text-foreground md:block"} href={signedIn ? "/account" : "/login"}>
              {signedIn ? "My dashboard" : "Sign in"}
            </SiteLink>
            <SiteLink className={"items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 shadow h-9 px-4 py-2 hidden rounded-full bg-brand-orange text-brand-orange-ink shadow-soft hover:bg-brand-orange/90 sm:inline-flex"} href={"/admissions"}>
              <Copy ur={"ابھی داخلہ لیں"}>{"Enroll Now"}</Copy>
            </SiteLink>
            <MobileMenu signedIn={signedIn} className={"inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground h-9 w-9 lg:hidden"} aria-label={"Open menu"} type={"button"}>
              <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-menu h-5 w-5"}>
                <line x1={"4"} x2={"20"} y1={"12"} y2={"12"} />
                <line x1={"4"} x2={"20"} y1={"6"} y2={"6"} />
                <line x1={"4"} x2={"20"} y1={"18"} y2={"18"} />
              </svg>
            </MobileMenu>
          </div>
        </div>
      </div>
    </header>
  );
}
