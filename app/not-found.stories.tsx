import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import NotFoundPage from './not-found';

const meta = {
  title: 'Pages/NotFound',
  component: NotFoundPage
} satisfies Meta<typeof NotFoundPage>;

export default meta;

export const View: StoryObj<typeof meta> = {};
