'use client';

import { useSyncExternalStore } from 'react';

const themes = ['light', 'dark', 'system'] as const;
type Theme = (typeof themes)[number];

const icons: Record<Theme, string> = {
  light:
    'M12 8a4 4 0 1 0 0 8a4 4 0 0 0 0 -8M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5 -1.5M17.5 6.5L19 5',
  dark: 'M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z',
  system: 'M3 4h18v12H3zM8 20h8M12 16v4',
};

const listeners = new Set<() => void>();

function readTheme(): Theme {
  const current = document.documentElement.dataset['theme'];
  return current === 'light' || current === 'dark' ? current : 'system';
}

function applyTheme(theme: string | null) {
  if (theme === 'light' || theme === 'dark') document.documentElement.dataset['theme'] = theme;
  else delete document.documentElement.dataset['theme'];
  listeners.forEach((notify) => notify());
}

function chooseTheme(theme: Theme) {
  try {
    localStorage.setItem('theme', theme);
  } catch {}
  applyTheme(theme);
}

function subscribe(notify: () => void) {
  const syncTabs = (event: StorageEvent) => {
    if (event.key === 'theme') applyTheme(event.newValue);
  };
  listeners.add(notify);
  window.addEventListener('storage', syncTabs);
  return () => {
    listeners.delete(notify);
    window.removeEventListener('storage', syncTabs);
  };
}

export function ThemeSwitch() {
  const active = useSyncExternalStore(subscribe, readTheme, () => null);

  return (
    <fieldset className="theme-switch" aria-label="Color theme">
      {themes.map((theme) => (
        <label key={theme} title={`${theme[0]?.toUpperCase()}${theme.slice(1)} theme`}>
          <input
            type="radio"
            aria-label={theme}
            name="theme"
            checked={active === theme}
            onChange={() => chooseTheme(theme)}
          />
          <span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={icons[theme]} />
            </svg>
          </span>
        </label>
      ))}
    </fieldset>
  );
}
