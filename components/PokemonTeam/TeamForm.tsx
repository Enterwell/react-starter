'use client';

import { useState } from 'react';
import { Button, Stack, TextField } from '@mui/material';

import TeamList from './TeamList';

export default function TeamForm() {
  const [members, setMembers] = useState<string[]>([]);
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  function addMember(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const member = name.trim();

    if (!member) {
      setError('Enter a Pokémon name.');
      return;
    }

    if (members.some(existing => existing.toLowerCase() === member.toLowerCase())) {
      setError('This Pokémon is already on your team.');
      return;
    }

    setMembers([...members, member]);
    setName('');
  }

  return (
    <>
      <Stack
        component="form"
        spacing={2}
        noValidate
        onSubmit={addMember}
      >
        <TextField
          required
          label="Pokémon name"
          value={name}
          error={Boolean(error)}
          helperText={error}
          onChange={event => {
            setName(event.target.value);
            setError('');
          }}
        />
        <Button type="submit" variant="contained">Add to team</Button>
      </Stack>
      <TeamList members={members} />
    </>
  );
}
