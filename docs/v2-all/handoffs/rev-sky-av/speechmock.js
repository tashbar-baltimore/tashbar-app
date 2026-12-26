(() => { const ss = window.speechSynthesis; if (!ss) return; let busy = 0, tm = null; window.__spk = [];
  Object.defineProperty(ss, 'speaking', { get: () => !!busy }); Object.defineProperty(ss, 'pending', { get: () => false });
  ss.cancel = () => { if (busy) window.__spk.push([performance.now(), 'cut']); busy = 0; clearTimeout(tm); };
  ss.speak = (u) => { ss.cancel(); busy = 1; window.__spk.push([performance.now(), 'say', String(u.text).slice(0, 60)]); tm = setTimeout(() => { busy = 0; window.__spk.push([performance.now(), 'end']); if (u.onend) u.onend({}); }, 400 + 60 * String(u.text).length); }; })();
