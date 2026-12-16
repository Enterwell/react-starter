'use client';

import { useEffect } from 'react';

import { logRenderError } from '@/services/LoggingService';

import styles from './error.module.scss';

export default function ErrorPage({ error }: { error: unknown }) {
  useEffect(() => {
    logRenderError(error);
  }, [error]);

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>
        500
      </h1>
      <h2 className={styles.subtitle}>
        Oops, something went wrong
      </h2>
    </div>
  );
}
