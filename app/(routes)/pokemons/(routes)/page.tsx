'use client';

import { useQueryState } from 'nuqs';
import Link from 'next/link';
import Image from 'next/image';
import { useQuery } from '@tanstack/react-query';
import { Button } from '@mui/material';

import { getPokemonId, getPokemonImage, getPokemons } from '@/services/PokemonService';
import Pagination from '@/components/Pagination/Pagination';
import LoadingContainer from '@/components/LoadingContainer/LoadingContainer';

import { pageParser, withPage } from './pagination';
import styles from './page.module.scss';

const pageSize = 10;

export default function PokemonsPage() {
  const [page, setPage] = useQueryState('page', pageParser);
  const { data, isPending, refetch } = useQuery({
    queryKey: ['pokemons', page],
    queryFn: ({ signal }) => getPokemons({ offset: (page - 1) * pageSize, limit: pageSize }, signal)
  });

  if (isPending) return <LoadingContainer isLoading />;

  if (!data) {
    return <Button onClick={() => refetch()}>Retry</Button>;
  }

  if (!data.results.length) {
    return (
      <div className={styles.container}>
        No Pokémon found.
        {page > 1 && <Button onClick={() => setPage(1)}>Go to first page</Button>}
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.list}>
        {data.results.map(({ name, url }) => {
          const id = getPokemonId(url);
          return (
            <Link
              key={id}
              href={withPage(`/pokemons/${id}`, { page })}
              className={styles.item}
              data-testid="pokemon-item"
            >
              <div className={styles.imageWrapper}>
                <Image
                  src={getPokemonImage(id)}
                  alt={name}
                  width={36}
                  height={36}
                />
              </div>
              <span className={styles.name}>
                {name}
              </span>
            </Link>
          );
        })}
      </div>
      <Pagination
        color="primary"
        count={Math.max(1, Math.ceil(data.count / pageSize))}
        onChange={(_, newPage) => setPage(newPage)}
        page={page}
        siblingCount={2}
      />
    </div>
  );
}
