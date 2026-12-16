import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import { ThemeProvider } from '@mui/material/styles';

import getTheme from '@/config/theme';
import UserInformation from '@/components/UserInformation/UserInformation';
import ThemeSwitcher from '@/components/ThemeSwitcher/ThemeSwitcher';
import TeamModal from '@/components/PokemonTeam/TeamModal';
import TeamList from '@/components/PokemonTeam/TeamList';
import TeamForm from '@/components/PokemonTeam/TeamForm';
import Pagination from '@/components/Pagination/Pagination';
import LoadingContainer from '@/components/LoadingContainer/LoadingContainer';
import '@/styles/global.scss';

const theme = getTheme(false);
const components = { LoadingContainer, Pagination, TeamForm, TeamList, TeamModal, ThemeSwitcher, UserInformation };
const container = document.getElementById('root');
if (!container) throw new Error('Missing component test root');
const root = createRoot(container);

Object.assign(window, {
  mount({ story, props }: { story: keyof typeof components; props?: Record<string, unknown> }) {
    const Component = components[story];
    if (!Component) throw new Error(`Unknown component: ${story}`);
    flushSync(() => root.render(
      <ThemeProvider theme={theme}>
        <Component {...props} />
      </ThemeProvider>
    ));
  },
  unmount() {
    flushSync(() => root.render(null));
  }
});
