export type LocalStorageValue<T> = T | null;

export function getLocalStorageItem<T>(itemName: string): LocalStorageValue<T> {
  try {
    if (typeof localStorage === 'undefined') return null;
    const value = localStorage.getItem(itemName);
    return value === null ? null : JSON.parse(value) as T;
  } catch {
    // Browsers can deny storage access, and older saved values may contain invalid JSON.
    return null;
  }
}

export function setLocalStorageItem<T>(itemName: string, itemValue: LocalStorageValue<T>) {
  if (typeof localStorage === 'undefined') return;

  if (itemValue == null) {
    removeLocalStorageItem(itemName);
  } else {
    localStorage.setItem(itemName, JSON.stringify(itemValue));
  }
}

export function removeLocalStorageItem(itemName: string) {
  if (typeof localStorage !== 'undefined') {
    localStorage.removeItem(itemName);
  }
}
