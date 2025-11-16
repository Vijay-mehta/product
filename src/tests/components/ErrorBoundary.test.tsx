import { render, screen } from '@testing-library/react';
import ProductCard from '../../components/ProductCard';
import { Product } from '../../types/product';

jest.mock('../../context/FavoritesContext', () => ({
  useFavorites: () => {
    throw new Error('Favorites context error');
  },
}));

const mockProduct: Product = {
  id: 1,
  title: 'Test Product',
  price: 99.99,
  description: 'Test description',
  category: 'electronics',
  image: 'https://fakestoreapi.com/img/test.jpg',
  rating: {
    rate: 4.5,
    count: 120,
  },
};

it('handles context errors gracefully', () => {
  const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});

  expect(() => {
    render(<ProductCard product={mockProduct} onProductClick={jest.fn()} />);
  }).toThrow('Favorites context error');

  consoleError.mockRestore();
});