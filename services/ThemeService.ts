import { getLocalStorageItem, setLocalStorageItem } from './LocalStorageService';

export function getIsDarkMode() {
  return getLocalStorageItem<unknown>('isDarkMode') === true;
}

export function setIsDarkMode(isDark: boolean) {
  setLocalStorageItem('isDarkMode', isDark);
}
