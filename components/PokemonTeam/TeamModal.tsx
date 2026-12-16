'use client';

import { useState } from 'react';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';

import TeamList, { type TeamProps } from './TeamList';

export default function TeamModal({ members }: TeamProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>View team</Button>
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Pokémon team</DialogTitle>
        <DialogContent>
          <TeamList members={members} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
