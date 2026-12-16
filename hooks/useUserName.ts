import { useSyncExternalStore } from 'react';

import { showDefaultErrorNotification } from '@/services/NotificationsService';
import { getLocalStorageItem, setLocalStorageItem } from '@/services/LocalStorageService';

const defaultName = 'John Doe';

function subscribe(onChange: () => void) {
  window.addEventListener('storage', onChange);
  window.addEventListener('usernamechange', onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener('usernamechange', onChange);
  };
}

function getUserName() {
  try {
    const user = getLocalStorageItem<{ name: string }>('user');
    return typeof user?.name === 'string' && user.name ? user.name : defaultName;
  } catch {
    return defaultName;
  }
}

export function setUserName(name: string) {
  try {
    setLocalStorageItem('user', { name });
    // Native storage events only fire in other tabs.
    window.dispatchEvent(new Event('usernamechange'));
  } catch {
    showDefaultErrorNotification();
  }
}

export default function useUserName() {
  return useSyncExternalStore(subscribe, getUserName, () => defaultName);
}
