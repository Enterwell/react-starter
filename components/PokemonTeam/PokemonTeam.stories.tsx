import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import TeamModal from './TeamModal';
import TeamList from './TeamList';
import TeamForm from './TeamForm';

const meta = {
  title: 'Examples/Pokémon team'
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

const members = ['Bulbasaur', 'Charmander', 'Squirtle'];

export const Form: Story = {
  render: () => <TeamForm />
};

export const List: Story = {
  render: () => <TeamList members={members} />
};

export const EmptyList: Story = {
  render: () => <TeamList />
};

export const Modal: Story = {
  render: () => <TeamModal members={members} />
};
