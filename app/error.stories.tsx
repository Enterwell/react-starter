import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import ErrorPage from './error';

const meta = {
  title: 'Pages/InternalServerError',
  component: ErrorPage,
  args: { error: new Error('Example render error') }
} satisfies Meta<typeof ErrorPage>;

export default meta;

export const View: StoryObj<typeof meta> = {};
