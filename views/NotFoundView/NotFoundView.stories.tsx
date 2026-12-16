import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import NotFoundView from './NotFoundView';

const meta = {
  title: 'Pages/NotFound',
  component: NotFoundView
} satisfies Meta<typeof NotFoundView>;

export default meta;

export const View: StoryObj<typeof meta> = {};
