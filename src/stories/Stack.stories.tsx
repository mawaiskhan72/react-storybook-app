import type { Meta, StoryObj } from '@storybook/react';
import type { ComponentProps, ReactNode } from 'react';
import Stack from '../components/Stack';
import Button from '../components/Button';

// Define the props type for the Stack component
type StackProps = ComponentProps<typeof Stack>;

type Story = StoryObj<typeof Stack> & {
  args?: Omit<StackProps, 'children'>;
  render?: (args: Omit<StackProps, 'children'>) => ReactNode;
};

const meta: Meta<typeof Stack> = {
  title: 'Components/Stack',
  component: Stack,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    spacing: { 
      control: { 
        type: 'number', 
        min: 1, 
        max: 10, 
        step: 1 
      } 
    },
    direction: { 
      options: ['row', 'column'],
      control: { type: 'radio' },
    },
    wrap: { 
      control: 'boolean' 
    },
    children: {
      table: {
        disable: true, // Hide children from controls as we handle it in the stories
      },
    },
  },
  args: {
    spacing: 2,
    direction: 'row',
    wrap: false,
  },
};

export default meta;

const ButtonStack = (props: Omit<StackProps, 'children'>) => (
  <Stack {...props}>
    <Button label="Button 1" backgroundColor="#4CAF50" />
    <Button label="Button 2" backgroundColor="#2196F3" />
    <Button label="Button 3" backgroundColor="#FF5722" />
  </Stack>
);

export const Default: Story = {
  args: {
    spacing: 2,
    direction: 'row',
    wrap: false,
  },
  render: (args) => <ButtonStack {...args} />
};

export const Vertical: Story = {
  args: {
    spacing: 2,
    wrap: true,
    direction: 'column',
  },
  render: (args) => <ButtonStack {...args} />
};

export const Wrapped: Story = {
  args: {
    spacing: 2,
    wrap: true,
    direction: 'row',
  },
  decorators: [
    (Story) => (
      <div style={{ width: '200px' }}>
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <Stack {...args}>
      {Array.from({ length: 6 }).map((_, i) => (
        <Button 
          key={i} 
          label={`Button ${i + 1}`} 
          backgroundColor="#9C27B0" 
        />
      ))}
    </Stack>
  ),
};
