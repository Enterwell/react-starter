import { Suspense } from 'react';
import type { Metadata } from 'next';

import { PAGE_TITLE_SUFFIX } from '@/config/constants';
import UserInformation from '@/components/UserInformation/UserInformation';
import LoadingContainer from '@/components/LoadingContainer/LoadingContainer';

export const metadata: Metadata = {
  title: {
    default: 'Pokemons',
    template: `%s${PAGE_TITLE_SUFFIX}`
  }
};

type PokemonsLayoutProps = {
  children: React.ReactNode;
};

/**
 * Function representing the PokemonsLayout component.
 *
 * @returns PokemonsLayout component
 */
export default function PokemonsLayout({ children }: PokemonsLayoutProps) {
  return (
    <>
      <UserInformation />
      <Suspense fallback={<LoadingContainer isLoading />}>
        {children}
      </Suspense>
    </>
  );
}
