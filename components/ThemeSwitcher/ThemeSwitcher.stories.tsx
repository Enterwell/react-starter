import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Box } from '@mui/material';

import ThemeSwitcher from './ThemeSwitcher';

const meta = {
  title: 'Components/ThemeSwitcher',
  component: ThemeSwitcher,
  argTypes: {
    isDarkMode: {
      description: 'Is the dark mode currently active flag.'
    },
    onModeChange: {
      description: 'Callback fired when the mode is changed.'
    }
  },
  render: (args) => (
    <Box sx={{ height: 50 }}>
      <ThemeSwitcher {...args} />
    </Box>
  )
} satisfies Meta<typeof ThemeSwitcher>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const DarkMode: Story = {
  args: {
    isDarkMode: true
  }
};
