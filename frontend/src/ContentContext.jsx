import { createContext, useContext, useEffect, useState } from 'react';
import baseline from './academy.json';
import { cachedContent, loadContent, watchContentInvalidation } from './content-cache';

const Content = createContext(baseline);
export const Catalogue = createContext();

export function ContentProvider({ initial = baseline, live = true, children }) {
  const [data, setData] = useState(() => {
    const saved = live ? cachedContent() : null;
    return saved ? { ...initial, ...saved.records } : initial;
  });
  useEffect(() => {
    if (!live) return;
    let generation = 0;

    async function refresh(fresh = false) {
      const request = ++generation;
      try {
        const records = await loadContent({ fresh });
        if (request === generation) setData(current => ({ ...current, ...records }));
      } catch {
        // Keep displaying the last public snapshot when the connection is unavailable.
      }
    }

    const revalidate = () => {
      if (document.visibilityState === 'visible') refresh();
    };
    refresh();
    const unwatch = watchContentInvalidation(() => refresh(true));
    const timer = window.setInterval(revalidate, 60_000);
    window.addEventListener('focus', revalidate);
    return () => {
      generation++;
      unwatch();
      window.clearInterval(timer);
      window.removeEventListener('focus', revalidate);
    };
  }, [live]);
  return <Content.Provider value={data}>{children}</Content.Provider>;
}

export function useContent() {
  return useContext(Content);
}

export function CmsText({ id, children }) {
  const { pageCopy } = useContent();
  return pageCopy.find(entry => entry.id === id)?.text ?? children;
}

export function CmsImage({ id, src, alt, ...props }) {
  const { pageImages } = useContent();
  const image = pageImages.find(entry => entry.id === id);
  return <img {...props} src={image?.image || src} alt={image?.alt ?? alt} />;
}

export function useSettings() {
  return { ...baseline.settings[0], ...useContent().settings[0] };
}

export function SiteSetting({ name }) {
  return useSettings()[name];
}

export function ContactLink({ kind, message = '', children, ...props }) {
  const settings = useSettings();
  const href = {
    phone: 'tel:' + settings.phone.replace(/[ ()-]/g, ''),
    email: 'mailto:' + settings.email,
    whatsapp: 'https://wa.me/' + settings.whatsapp + (message ? '?text=' + encodeURIComponent(message) : ''),
  }[kind];
  return <a {...props} href={href}>{children}</a>;
}

export function HeroImage(props) {
  const { heroImage } = useSettings();
  return <img {...props} src={heroImage || props.src} />;
}

// A placeholder such as https://www.facebook.com/ is not the academy's own profile, so it stays hidden.
export function isProfileUrl(value) {
  try { return new URL(value).pathname.replace(/\/+$/, '') !== ''; } catch { return false; }
}

export function SocialLink({ name, children, ...props }) {
  const href = useSettings()[name];
  return isProfileUrl(href) ? <a {...props} href={href}>{children}</a> : null;
}

// Links set in Site settings, such as the privacy policy. Without a setting, the fallback page is used, or the link is hidden.
export function SettingLink({ name, fallback, children, ...props }) {
  const href = useSettings()[name] || fallback;
  if (!href) return null;
  const external = !href.startsWith('/');
  return <a {...props} href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{children}</a>;
}
