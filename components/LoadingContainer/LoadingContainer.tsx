import { CircularProgress } from '@mui/material';

import styles from './LoadingContainer.module.scss';

type LoadingContainerProps = {
  isLoading?: boolean;
  children?: React.ReactNode;
};

export default function LoadingContainer(props: LoadingContainerProps) {
  const {
    isLoading = false,
    children
  } = props;

  return (
    <div className={styles.container}>
      {isLoading ? <CircularProgress /> : children}
    </div>
  );
}
