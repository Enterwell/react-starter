import { CssBaseline, ThemeProvider } from '@mui/material';

import theme from '../config/theme';
import { roboto } from '../config/fonts';
import '../styles/global.scss';

const darkTheme = theme(true);

export const tags = ['autodocs'];

export const decorators = [
  (Story) => (
    <div className={roboto.className}>
      <ThemeProvider theme={darkTheme}>
        <CssBaseline />
        <Story />
      </ThemeProvider>
    </div>
  )
];

export const initialGlobals = {
  backgrounds: { value: 'dark' }
};

export const parameters = {
  nextjs: { appDirectory: true },
  controls: {
    matchers: {
      color: /(background|color)$/i,
      date: /Date$/
    }
  },
  layout: 'centered',
  backgrounds: {
    options: {
      dark: { name: 'dark', value: darkTheme.palette.background.default },
      twitter: { name: 'twitter', value: '#00aced' },
      facebook: { name: 'facebook', value: '#3b5998' }
    }
  }
};
