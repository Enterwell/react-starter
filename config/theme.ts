import { createTheme } from '@mui/material/styles';

import colors from './colors';

export default function getTheme(isDarkMode: boolean) {
  return createTheme({
    cssVariables: true,
    palette: {
      mode: isDarkMode ? 'dark' : 'light',
      primary: {
        main: colors.primary,
        contrastText: colors.white
      },
      secondary: {
        main: colors.secondary.base,
        contrastText: colors.secondary.text
      }
    }
  });
}
