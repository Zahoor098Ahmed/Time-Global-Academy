import { createContext, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';

export const Preferences = createContext();

export function Copy({ children, ur }) {
  return useContext(Preferences).language === 'ur' ? ur : children;
}

export function SiteLink({ href, className, ...props }) {
  const { pathname } = useLocation();
  const active = href === pathname;
  return <Link to={href} className={className} aria-current={active ? 'page' : undefined} {...props} />;
}

export function ThemeButton(props) {
  const { dark, setDark } = useContext(Preferences);
  return <button {...props} aria-pressed={dark} onClick={() => setDark(!dark)} />;
}

export function LanguageButton(props) {
  const { language, setLanguage } = useContext(Preferences);
  return <button {...props} aria-label={language === 'ur' ? 'Switch to English' : 'اردو میں دیکھیں'} onClick={() => setLanguage(language === 'ur' ? 'en' : 'ur')}><span lang={language === 'ur' ? 'en' : 'ur'}>{language === 'ur' ? 'English' : 'اردو'}</span></button>;
}

