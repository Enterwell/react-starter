'use client';

import { AppRouterCacheProvider } from '@mui/material-nextjs/v16-appRouter';
import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';

import useDarkMode from '@/hooks/useDarkMode';
import getTheme from '@/config/theme';
import ThemeSwitcher from '@/components/ThemeSwitcher/ThemeSwitcher';

type ThemeRegistryProps = {
  children: React.ReactNode;
};

export default function ThemeRegistry({ children }: ThemeRegistryProps) {
  const [isDarkMode, toggleThemeChange] = useDarkMode();

  const theme = getTheme(isDarkMode);

  return (
    <AppRouterCacheProvider options={{ enableCssLayer: true }}>
      <ThemeProvider theme={theme} storageManager={null}>
        <CssBaseline />

        <ThemeSwitcher
          isDarkMode={isDarkMode}
          onModeChange={toggleThemeChange}
        />

        {children}
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}
