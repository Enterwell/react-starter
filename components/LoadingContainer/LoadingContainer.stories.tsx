import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import LoadingContainer from './LoadingContainer';

const meta = {
  title: 'Components/LoadingContainer',
  component: LoadingContainer,
  render: (args) => (
    <LoadingContainer {...args}>
      <div>
        <p>I am child content</p>
        <p>I am child content</p>
      </div>
    </LoadingContainer>
  )
} satisfies Meta<typeof LoadingContainer>;

export default meta;

type Story = StoryObj<typeof meta>;

export const NotLoading: Story = {};

export const Loading: Story = {
  args: {
    isLoading: true
  }
};
