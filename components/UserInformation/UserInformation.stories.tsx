import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Box } from '@mui/material';

import UserInformation from './UserInformation';

const meta = {
  title: 'Components/UserInformation',
  component: UserInformation,
  decorators: [
    (Story) => <Box sx={{ height: 200 }}><Story /></Box>
  ]
} satisfies Meta<typeof UserInformation>;

export default meta;

export const Default: StoryObj<typeof meta> = {};
