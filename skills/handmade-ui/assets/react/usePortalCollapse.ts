import { useEffect, useState } from 'react';

/* Remembers the sidebar rail choice. Wire: className={`portal-grid${collapsed ? ' is-collapsed' : ''}`}
   and a button with aria-expanded={!collapsed} aria-controls="portal-side" aria-label="Collapse sidebar". */
export function usePortalCollapse(key = 'app-side-collapsed') {
  const [collapsed, setCollapsed] = useState(() => { try { return localStorage.getItem(key) === '1'; } catch { return false; } });
  useEffect(() => { try { localStorage.setItem(key, collapsed ? '1' : '0'); } catch { /* choice simply not remembered */ } }, [collapsed, key]);
  return [collapsed, setCollapsed] as const;
}
