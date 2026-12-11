import { useEffect, useRef, useState, type ReactNode } from 'react';

/* Portal / admin shell. Pairs with skills/handmade-ui/assets/css/portal-shell.css and tokens.css.
   - Sidebar collapses to a 72px icon rail (choice remembered); under 900px it is a drawer.
   - Drawer: focus moves in on open, Tab is trapped, Escape and the scrim close it, focus returns to the menu button.
   - No router dependency: pass href and active; render links with your router by supplying renderLink.
   Icons: pass any 20px SVG element per item; keep one icon set across the app. */

export type NavItem = { label: string; href: string; icon: ReactNode; count?: number; active?: boolean };
export type NavGroup = { title: string; items: NavItem[] };

type Props = {
  brand: ReactNode;                 // logo mark and name; the text sits in a <span> so the rail can hide it
  groups: NavGroup[];
  title?: string;                   // shown in the top bar
  tools?: ReactNode;                // buttons on the right of the top bar
  children: ReactNode;              // page content, rendered inside <main>
  theme?: string;                   // sets data-theme on .portal (admin, student, parent ...)
  storageKey?: string;
  renderLink?: (item: NavItem, className: string, content: ReactNode) => ReactNode;
};

const PanelIcon = () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M9 4v16" /></svg>);
const MenuIcon = () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>);

export function PortalShell({ brand, groups, title, tools, children, theme = 'admin', storageKey = 'app-side-collapsed', renderLink }: Props) {
  const [collapsed, setCollapsed] = useState(() => { try { return localStorage.getItem(storageKey) === '1'; } catch { return false; } });
  const [drawer, setDrawer] = useState(false);
  const sideRef = useRef<HTMLElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => { try { localStorage.setItem(storageKey, collapsed ? '1' : '0'); } catch { /* choice simply not remembered */ } }, [collapsed, storageKey]);

  // Drawer behaviour: Escape closes, Tab stays inside, focus returns to the button.
  useEffect(() => {
    if (!drawer) return;
    const side = sideRef.current; if (!side) return;
    const focusables = () => Array.from(side.querySelectorAll<HTMLElement>('a[href], button, [tabindex]:not([tabindex="-1"])'));
    focusables()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setDrawer(false); return; }
      if (e.key !== 'Tab') return;
      const f = focusables(); if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    const btn = menuBtn.current;
    return () => { document.removeEventListener('keydown', onKey); btn?.focus(); };
  }, [drawer]);

  const link = (it: NavItem) => {
    const cls = `side-link${it.active ? ' on' : ''}`;
    const content = (<>{it.icon}<span>{it.label}</span>{it.count ? <b className="count">{it.count}</b> : null}</>);
    if (renderLink) return renderLink(it, cls, content);
    return (<a key={it.href} href={it.href} className={cls} title={collapsed ? it.label : undefined} aria-current={it.active ? 'page' : undefined} onClick={() => setDrawer(false)}>{content}</a>);
  };

  return (
    <div className="portal" data-theme={theme}>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className={`portal-grid${collapsed ? ' is-collapsed' : ''}`}>
        <aside ref={sideRef} id="portal-side" className={`p-side${drawer ? ' is-open' : ''}`} aria-label="Sidebar">
          <div className="side-top"><span className="p-brand">{brand}</span></div>
          <nav className="side-nav" aria-label="Sections">
            {groups.map((g) => (
              <div key={g.title}>
                <p className="side-group">{g.title}</p>
                {g.items.map((it) => <span key={it.href} style={{ display: 'contents' }}>{link(it)}</span>)}
              </div>
            ))}
          </nav>
        </aside>
        <div className="portal-body">
          <header className="portal-top">
            <button ref={menuBtn} type="button" className="btn btn-quiet btn-icon menu-btn" aria-label="Open menu" aria-controls="portal-side" aria-expanded={drawer} onClick={() => setDrawer(true)}><MenuIcon /></button>
            <button type="button" className="btn btn-quiet btn-icon portal-collapse" aria-controls="portal-side" aria-expanded={!collapsed} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} onClick={() => setCollapsed(!collapsed)}><PanelIcon /></button>
            {title ? <span className="portal-title">{title}</span> : null}
            <div className="top-tools">{tools}</div>
          </header>
          <main className="portal-main" id="main">{children}</main>
        </div>
      </div>
      {drawer ? <div className="scrim" onClick={() => setDrawer(false)} aria-hidden="true" /> : null}
    </div>
  );
}
