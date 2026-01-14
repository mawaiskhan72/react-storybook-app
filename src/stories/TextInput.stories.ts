import { type Meta, type StoryObj } from '@storybook/react';
import TextInput from '../TextInput/TextInput'; // Using correct file name casing

const meta: Meta<typeof TextInput> = {
  component: TextInput,
  title: 'UI/TextInput',
  argTypes: {
    label: { control: 'text' },
    placeholder: { control: 'text' },
    backgroundColor: { control: 'color' }
  }
};

export default meta;

type Story = StoryObj<typeof meta>;

export const FirstComponent: Story = {
  args: {
    label: 'Username ',
    placeholder: 'Enter your username',
    backgroundColor: '#ffffff'
  },

};

export const SecondComponent: Story = {
  args: {
    label: 'Email ',
    placeholder: 'Enter your email',
    backgroundColor: '#ffffff'
  }
};

