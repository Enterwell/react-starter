import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import InternalServerErrorView from './InternalServerErrorView';

const meta = {
  title: 'Pages/InternalServerError',
  component: InternalServerErrorView
} satisfies Meta<typeof InternalServerErrorView>;

export default meta;

export const View: StoryObj<typeof meta> = {};
