import type { Meta, StoryObj } from '@storybook/react';
import ProductCard from '../../components/ProductCard';

const meta: Meta<typeof ProductCard> = {
  title: 'Product/ProductCard',
  component: ProductCard,
  argTypes: {
    isNew: { control: 'boolean' },
    price: { control: 'number' },
  },
};

export default meta;
type Story = StoryObj<typeof ProductCard>;

export const Default: Story = {
  args: {
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSweEJHT9Op6ISRXDW_ao16pFiHOssJyBX8og&s',
    name: 'Classic Black Hoodie',
    price: 70,
  },
};

export const OnSale: Story = {
  args: {
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSN9_Es1MNTl_e1Pb-uD0l9RLerfCJZtAzpNcjdN7m7Ag&s=10',
    name: 'Grey Zip Hoodie',
    price: 120,
    originalPrice: 150,
  },
};

export const NewArrival: Story = {
  args: {
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdpnbCIRjmYMBTI0ruCq6RdXDSuai32uk7eKXwxj2nuA&s=10',
    name: 'Oversized Hoodie',
    price: 90,
    isNew: true,
  },
};
