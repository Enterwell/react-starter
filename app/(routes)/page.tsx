import Link from 'next/link';

import styles from './page.module.scss';

export default function HomePage() {
  return (
    <div className={styles.container}>
      <span>
        Not much to see here. If you are interested in Pokemons, visit
      </span>
      <Link
        href="/pokemons"
        className={styles.link}
      >
        Pokemons page
      </Link>
    </div>
  );
}
