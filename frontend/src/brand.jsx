import { useSettings } from './ContentContext';
import { Copy, SiteLink, ThemeButton } from "./preferences.jsx";

export function Brand({ onClick }) {
  const { name } = useSettings();
  const parts = name.match(/^(.*\s)(\S+)$/);
  return (
    <SiteLink aria-label={name + " home"} className={"shrink-0"} href="/" onClick={onClick}>
            <span className={"academy-brand inline-flex items-center gap-2.5 "}>
              <span className={"academy-brand-icon grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-primary shadow-soft dark:bg-brand-cyan"}>
                <svg viewBox={"0 0 24 24"} className={"h-5 w-5 text-brand-cyan dark:text-primary-foreground"} fill={"none"} stroke={"currentColor"} strokeWidth={"2.1"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                  <circle cx={"12"} cy={"12"} r={"3.2"} />
                  <path d={"M12 2.5v3M12 18.5v3M3.4 7.2l2.6 1.6M18 15.2l2.6 1.6M3.4 16.8l2.6-1.6M18 8.8l2.6-1.6"} />
                </svg>
              </span>
              <span className={"leading-tight"}>
                <span className={"academy-brand-name block font-heading text-[15px] font-bold"}>
                  {parts?.[1]}
                  <span className={"text-brand-cyan-ink dark:text-brand-cyan"}>
                    {parts?.[2] || name}
                  </span>
                </span>
                <span className={"academy-brand-caption block text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground"}>
                  <Copy ur={"ٹائم گلوبل ٹیک کا منصوبہ"}>{"A Time Global Tech initiative"}</Copy>
                </span>
              </span>
            </span>
          </SiteLink>
  );
}

export function ThemeToggle() {
  return (
    <ThemeButton type={"button"} aria-label={"Switch between light and dark mode"} className={"grid h-9 w-9 place-items-center rounded-full border border-border bg-background/60 text-foreground transition-colors hover:bg-secondary "}>
              <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-sun hidden h-[17px] w-[17px] dark:block"}>
                <circle cx={"12"} cy={"12"} r={"4"} />
                <path d={"M12 2v2"} />
                <path d={"M12 20v2"} />
                <path d={"m4.93 4.93 1.41 1.41"} />
                <path d={"m17.66 17.66 1.41 1.41"} />
                <path d={"M2 12h2"} />
                <path d={"M20 12h2"} />
                <path d={"m6.34 17.66-1.41 1.41"} />
                <path d={"m19.07 4.93-1.41 1.41"} />
              </svg>
              <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-moon h-[17px] w-[17px] dark:hidden"}>
                <path d={"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"} />
              </svg>
            </ThemeButton>
  );
}
