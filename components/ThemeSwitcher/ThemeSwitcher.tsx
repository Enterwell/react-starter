import IconButton from '@mui/material/IconButton';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';

import styles from './ThemeSwitcher.module.scss';

type ThemeSwitcherProps = {
  isDarkMode?: boolean;
  onModeChange?: () => void;
};

export default function ThemeSwitcher(props: ThemeSwitcherProps) {
  const {
    isDarkMode,
    onModeChange
  } = props;

  return (
    <IconButton
      aria-label="Dark mode toggle button"
      aria-pressed={isDarkMode ?? false}
      className={styles.themeSwitcher}
      onClick={onModeChange}
    >
      {isDarkMode ? <DarkModeIcon /> : <LightModeIcon />}
    </IconButton>
  );
}
