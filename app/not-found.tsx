import styles from './error.module.scss';

export default function NotFoundPage() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title} data-testid="heading">
        404
      </h1>
      <h2 className={styles.subtitle}>
        Just like Pokemons, this page doesn&apos;t exist
      </h2>
    </div>
  );
}
