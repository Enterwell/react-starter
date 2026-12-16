import { useSyncExternalStore } from 'react';

import { getIsDarkMode, setIsDarkMode } from '@/services/ThemeService';
import { showDefaultErrorNotification } from '@/services/NotificationsService';

function subscribe(onChange: () => void) {
  window.addEventListener('storage', onChange);
  window.addEventListener('themechange', onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener('themechange', onChange);
  };
}

function toggleThemeChange() {
  try {
    setIsDarkMode(!getIsDarkMode());
  } catch {
    showDefaultErrorNotification();
    return;
  }
  // Native storage events only fire in other tabs.
  window.dispatchEvent(new Event('themechange'));
}

/** Use the server's light theme during hydration, then read the stored preference. */
export default function useDarkMode(): [boolean, () => void] {
  const isDarkMode = useSyncExternalStore(subscribe, getIsDarkMode, () => false);
  return [isDarkMode, toggleThemeChange];
}
