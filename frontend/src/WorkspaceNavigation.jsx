import { useEffect, useId, useRef, useState } from 'react';

export default function WorkspaceNavigation({ title, label, children }) {
  const drawer = useRef(null);
  const drawerId = useId();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const desktop = matchMedia('(min-width: 768px)');
    const closeOnDesktop = () => {
      if (desktop.matches && drawer.current?.open) drawer.current.close();
    };
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);

  function openDrawer() {
    drawer.current.showModal();
    setOpen(true);
  }

  const brand = <div className="academy-admin-brand">
    <img src="/images/academy-logo.png" alt="" width="34" height="34" />
    <strong>{title}</strong>
  </div>;
  return <>
    <aside className="academy-admin-sidebar workspace-sidebar-desktop">
      {brand}
      <nav aria-label={label}>{children}</nav>
    </aside>
    <div className="workspace-mobile-bar">
      {brand}
      <button type="button" aria-label={'Open ' + label.toLowerCase()} aria-expanded={open} aria-controls={drawerId} onClick={openDrawer}>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
        Menu
      </button>
    </div>
    <dialog ref={drawer} id={drawerId} className="workspace-drawer academy-admin-sidebar" aria-label={label}
      onClose={() => setOpen(false)} onClick={event => { if (event.target === drawer.current) drawer.current.close(); }}>
      <div className="workspace-drawer-inner">
        <div className="workspace-drawer-heading">
          {brand}
          <button type="button" className="workspace-drawer-close" aria-label="Close menu" onClick={() => drawer.current.close()}>×</button>
        </div>
        <nav aria-label={label} onClick={event => { if (event.target.closest('button, a')) drawer.current.close(); }}>
          {children}
        </nav>
      </div>
    </dialog>
  </>;
}
