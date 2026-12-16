'use client';

import { useQueryState } from 'nuqs';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useQuery } from '@tanstack/react-query';
import { Button } from '@mui/material';

import { getPokemon, getPokemonImage } from '@/services/PokemonService';
import useUserName from '@/hooks/useUserName';
import LoadingContainer from '@/components/LoadingContainer/LoadingContainer';

import { pageParser, withPage } from '../pagination';
import styles from './page.module.scss';

export default function PokemonDetailsPage() {
  const { pokemonId } = useParams<{ pokemonId: string }>();
  const [page] = useQueryState('page', pageParser);
  const userName = useUserName();
  const { data: pokemon, isPending, refetch } = useQuery({
    queryKey: ['pokemon', pokemonId],
    queryFn: ({ signal }) => getPokemon(pokemonId, signal)
  });

  if (isPending) return <LoadingContainer isLoading />;

  if (!pokemon) {
    return <Button onClick={() => refetch()}>Retry</Button>;
  }

  return (
    <div className={styles.container}>
      <div className={styles.imageWrapper}>
        <Image
          src={getPokemonImage(pokemon.id)}
          alt={pokemon.name}
          loading="eager"
          width={250}
          height={250}
        />
      </div>
      <span className={styles.name} data-testid="pokemon-name">
        {pokemon.name}
      </span>
      <div className={styles.data}>
        <div>
          <span className={styles.label}>
            Weight:
          </span>
          <span>
            {pokemon.weight}
          </span>
        </div>
        <div>
          <span className={styles.label}>
            Height:
          </span>
          <span>
            {pokemon.height}
          </span>
        </div>
        <div>
          <span className={styles.label}>
            Base experience:
          </span>
          <span>
            {pokemon.base_experience}
          </span>
        </div>
      </div>
      <div className={styles.feedback}>
        {`What do you think about ${pokemon.name} `}
        <span className={styles.user} data-testid="pokemon-user-name">
          {userName}
        </span>
        ?
      </div>
      <Link
        href={withPage('/pokemons', { page })}
        className={styles.link}
        data-testid="pokemon-link"
      >
        Go back
      </Link>
    </div>
  );
}
