import { getIsDarkMode, setIsDarkMode } from '@/services/ThemeService';

describe('Theme preference', () => {
  afterEach(() => localStorage.clear());

  it('restores a saved boolean preference', () => {
    expect(getIsDarkMode()).toBe(false);
    setIsDarkMode(true);
    expect(getIsDarkMode()).toBe(true);
    setIsDarkMode(false);
    expect(getIsDarkMode()).toBe(false);
  });

  it.each(['{broken', '{}', '1', '"true"', 'null'])('falls back to light mode for %s', (value) => {
    localStorage.setItem('isDarkMode', value);
    expect(getIsDarkMode()).toBe(false);
  });
});
