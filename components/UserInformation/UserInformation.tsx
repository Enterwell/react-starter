'use client';

import { useState } from 'react';
import { TextField } from '@mui/material';

import useUserName, { setUserName } from '@/hooks/useUserName';

import styles from './UserInformation.module.scss';

export default function UserInformation() {
  const userName = useUserName();
  const [name, setName] = useState('');

  const onChangeName = () => {
    setUserName(name);
    setName('');
  };

  return (
    <div className={styles.container}>
      <div className={styles.nameWrapper}>
        Hi
        {' '}
        <span className={styles.name} data-testid="user-name">{userName}</span>
        !
      </div>
      <div className={styles.newNameWrapper}>
        That&apos;s not really my name. You should rather call me
        <TextField
          label="Name"
          variant="standard"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              onChangeName();
            }
          }}
        />
      </div>
    </div>
  );
}
