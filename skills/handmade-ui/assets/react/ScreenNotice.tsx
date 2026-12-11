import { useEffect, useState } from 'react';
import { Monitor, X } from 'lucide-react'; // any icon set works; keep one set across the app

const KEY = 'app-screen-notice';
const SMALL = '(max-width: 767px)';

/* Tells phone visitors, once per visit and politely, that the app reads best on a larger screen.
   It never blocks: the visitor can dismiss it and carry on. Style: assets/css/screen-notice.css */
export function ScreenNotice({ appName = 'this app' }: { appName?: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem(KEY) === '1'; } catch { /* storage unavailable: show it */ }
    const mq = window.matchMedia(SMALL);
    const sync = () => setShow(mq.matches && !seen);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);
  if (!show) return null;
  const close = () => { try { sessionStorage.setItem(KEY, '1'); } catch { /* ignore */ } setShow(false); };
  return (
    <div className="screen-notice" role="status">
      <Monitor size={22} aria-hidden />
      <p><strong>Best on a larger screen.</strong> For the full view, open {appName} on a laptop or desktop. You can keep going on this device.</p>
      <button type="button" className="btn btn-quiet btn-icon btn-sm" onClick={close} aria-label="Dismiss this message"><X size={20} aria-hidden /></button>
    </div>
  );
}
