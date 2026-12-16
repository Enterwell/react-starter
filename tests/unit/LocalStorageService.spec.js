import { getLocalStorageItem, setLocalStorageItem, removeLocalStorageItem } from '@/services/LocalStorageService';

describe('Local storage', () => {
  afterEach(() => {
    jest.restoreAllMocks();
    localStorage.clear();
  });

  it('serializes and reads stored objects', () => {
    const user = { name: 'John Doe', age: 28 };
    setLocalStorageItem('user', user);
    expect(localStorage.getItem('user')).toBe(JSON.stringify(user));
    expect(getLocalStorageItem('user')).toStrictEqual(user);
  });

  it('returns null for missing or damaged entries', () => {
    expect(getLocalStorageItem('user')).toBeNull();
    localStorage.setItem('user', '{broken');
    expect(getLocalStorageItem('user')).toBeNull();
  });

  it('handles a browser that blocks storage access', () => {
    jest.spyOn(window, 'localStorage', 'get').mockImplementation(() => {
      throw new DOMException('Storage blocked', 'SecurityError');
    });
    expect(getLocalStorageItem('user')).toBeNull();
  });

  it('can run without browser storage', () => {
    jest.spyOn(window, 'localStorage', 'get').mockReturnValue(undefined);
    expect(getLocalStorageItem('user')).toBeNull();
    expect(() => setLocalStorageItem('user', 'John')).not.toThrow();
    expect(() => removeLocalStorageItem('user')).not.toThrow();
  });

  it('removes entries explicitly or by setting them to null', () => {
    setLocalStorageItem('first', 1);
    setLocalStorageItem('second', 2);
    removeLocalStorageItem('first');
    setLocalStorageItem('second', null);
    expect(localStorage.getItem('first')).toBeNull();
    expect(localStorage.getItem('second')).toBeNull();
  });
});
