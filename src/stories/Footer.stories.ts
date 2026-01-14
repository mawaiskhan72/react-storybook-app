import type { Meta, StoryObj } from '@storybook/react';
import Footer from '../components/Footer';

const meta: Meta<typeof Footer> = {
  title: 'Layout/Footer',
  component: Footer,
};

export default meta;
type Story = StoryObj<typeof Footer>;

export const FoodWebsite: Story = {
  args: {
    brand: 'Foodies',
    links: [
      { label: 'Menu', href: '#' },
      { label: 'Offers', href: '#' },
      { label: 'Contact', href: '#' },
    ],
    socialLinks: [
      { label: 'Instagram', href: '#' },
      { label: 'Facebook', href: '#' },
      { label: 'Twitter', href: '#' },
    ],
  },
};

export const HoodieStore: Story = {
  args: {
    brand: 'Urban Hoodies',
    links: [
      { label: 'Shop', href: '#' },
      { label: 'Size Guide', href: '#' },
      { label: 'Returns', href: '#' },
    ],
    socialLinks: [
      { label: 'Instagram', href: '#' },
      { label: 'TikTok', href: '#' },
    ],
  },
};
