import type { Meta, StoryObj } from '@storybook/angular';
import { ProductCardComponent } from './product-card.component';

const meta: Meta<ProductCardComponent> = {
  component: ProductCardComponent,
  title: 'Shop/ProductCard',
  tags: ['autodocs'],
  argTypes: {
    name: { control: 'text' },
    price: { control: 'number' },
    created_at: { control: 'text' },
    avgRating: { control: 'number' },
  },
};

export default meta;
type Story = StoryObj<ProductCardComponent>;

export const Default: Story = {
  args: {
    name: 'Stylo Bleu',
    price: 2.5,
    created_at: '2025-01-10T10:00:00Z',
    avgRating: 4.0,
  },
};

export const WithoutRating: Story = {
  args: {
    name: 'Cahier A5',
    price: 3.9,
    created_at: '2025-02-01T09:30:00Z',
    avgRating: null,
  },
};

export const HighRating: Story = {
  args: {
    name: 'Trousse Bleue',
    price: 6.5,
    created_at: '2025-03-25T13:00:00Z',
    avgRating: 5.0,
  },
};

