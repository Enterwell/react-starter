import { useSyncExternalStore } from 'react';

import { getIsDarkMode, setIsDarkMode } from '@/services/ThemeService';

function subscribe(onChange: () => void) {
  window.addEventListener('storage', onChange);
  window.addEventListener('themechange', onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener('themechange', onChange);
  };
}

function toggleThemeChange() {
  setIsDarkMode(!getIsDarkMode());
  // Native storage events only fire in other tabs.
  window.dispatchEvent(new Event('themechange'));
}

/** Use the server's light theme during hydration, then read the stored preference. */
export default function useDarkMode(): [boolean, () => void] {
  const isDarkMode = useSyncExternalStore(subscribe, getIsDarkMode, () => false);
  return [isDarkMode, toggleThemeChange];
}
