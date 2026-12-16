import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';

import UserInformation from '@/components/UserInformation/UserInformation';
import ThemeSwitcher from '@/components/ThemeSwitcher/ThemeSwitcher';
import TeamModal from '@/components/PokemonTeam/TeamModal';
import TeamList from '@/components/PokemonTeam/TeamList';
import TeamForm from '@/components/PokemonTeam/TeamForm';
import Pagination from '@/components/Pagination/Pagination';
import LoadingContainer from '@/components/LoadingContainer/LoadingContainer';
import '@/styles/global.scss';

const components = { LoadingContainer, Pagination, TeamForm, TeamList, TeamModal, ThemeSwitcher, UserInformation };
const root = createRoot(document.getElementById('root'));

Object.assign(window, {
  mount({ story, props }: { story: keyof typeof components; props?: Record<string, unknown> }) {
    const Component = components[story];
    if (!Component) throw new Error(`Unknown component: ${story}`);
    flushSync(() => root.render(<Component {...props} />));
  },
  unmount() {
    flushSync(() => root.render(null));
  }
});
