import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom'; 
import ProductCard from '../../components/ProductCard';
import { Product } from '../../types/product';

const mockToggleFavorite = jest.fn();
const mockIsFavorite = jest.fn();

jest.mock('../../context/FavoritesContext', () => ({
  useFavorites: () => ({
    isFavorite: mockIsFavorite,
    toggleFavorite: mockToggleFavorite,
    favorites: [],
    bulkRemoveFavorites: jest.fn(),
    favoritesCount: 0,
  }),
}));

const mockProduct: Product = {
  id: 1,
  title: 'Test Product',
  price: 99.99,
  description: 'This is a test product description for testing purposes',
  category: 'electronics',
  image: 'https://fakestoreapi.com/img/test.jpg',
  rating: {
    rate: 4.5,
    count: 120,
  },
};

const mockOnProductClick = jest.fn();

describe('ProductCard', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockIsFavorite.mockReturnValue(false);
  });

  it('renders product information correctly', () => {
    render(
      <ProductCard product={mockProduct} onProductClick={mockOnProductClick} />
    );

    expect(screen.getByText('Test Product')).toBeInTheDocument();
    expect(screen.getByText('$99.99')).toBeInTheDocument();
    expect(screen.getByText('electronics')).toBeInTheDocument();
    expect(screen.getByText('4.5 (120)')).toBeInTheDocument();
    
    const image = screen.getByAltText('Test Product');
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute('src', mockProduct.image);
    
    expect(screen.getByText(mockProduct.description)).toBeInTheDocument();
  });

  it('calls onProductClick when card is clicked', () => {
    render(
      <ProductCard product={mockProduct} onProductClick={mockOnProductClick} />
    );

    const productCard = screen.getByText('Test Product').closest('div');
    fireEvent.click(productCard!);

    expect(mockOnProductClick).toHaveBeenCalledTimes(1);
    expect(mockOnProductClick).toHaveBeenCalledWith(mockProduct);
  });

  it('calls toggleFavorite when favorite button is clicked', () => {
    render(
      <ProductCard product={mockProduct} onProductClick={mockOnProductClick} />
    );

    const favoriteButton = screen.getByRole('button');
    fireEvent.click(favoriteButton);

    expect(mockToggleFavorite).toHaveBeenCalledTimes(1);
    expect(mockToggleFavorite).toHaveBeenCalledWith(mockProduct.id);
  });

  it('stops event propagation when favorite button is clicked', () => {
    render(
      <ProductCard product={mockProduct} onProductClick={mockOnProductClick} />
    );

    const favoriteButton = screen.getByRole('button');
    fireEvent.click(favoriteButton);

    expect(mockOnProductClick).not.toHaveBeenCalled();
  });

  it('shows filled heart icon when product is favorite', () => {
    mockIsFavorite.mockReturnValue(true);

    render(
      <ProductCard product={mockProduct} onProductClick={mockOnProductClick} />
    );

    const favoriteButton = screen.getByRole('button');
    const heartIcon = favoriteButton.querySelector('svg');
    
    expect(heartIcon).toHaveClass('text-red-500');
  });

  it('shows outline heart icon when product is not favorite', () => {
    mockIsFavorite.mockReturnValue(false);

    render(
      <ProductCard product={mockProduct} onProductClick={mockOnProductClick} />
    );

    const favoriteButton = screen.getByRole('button');
    const heartIcon = favoriteButton.querySelector('svg');
    
    expect(heartIcon).toHaveClass('text-gray-400');
  });

  it('truncates long titles with line-clamp class', () => {
    const longTitleProduct = {
      ...mockProduct,
      title: 'This is a very long product title that should be truncated to two lines in the product card component for better user experience',
    };

    render(
      <ProductCard product={longTitleProduct} onProductClick={mockOnProductClick} />
    );

    const titleElement = screen.getByText(longTitleProduct.title);
    expect(titleElement).toHaveClass('line-clamp-2');
  });

  it('truncates long descriptions with line-clamp class', () => {
    const longDescriptionProduct = {
      ...mockProduct,
      description: 'This is a very long product description that should be truncated to two lines in the product card component. It contains more details about the product features, specifications, and benefits for the end user.',
    };

    render(
      <ProductCard product={longDescriptionProduct} onProductClick={mockOnProductClick} />
    );

    const descriptionElement = screen.getByText(longDescriptionProduct.description);
    expect(descriptionElement).toHaveClass('line-clamp-2');
  });

  it('handles product with zero rating count', () => {
    const zeroRatingProduct = {
      ...mockProduct,
      rating: {
        rate: 0,
        count: 0,
      },
    };

    render(
      <ProductCard product={zeroRatingProduct} onProductClick={mockOnProductClick} />
    );

    expect(screen.getByText('0 (0)')).toBeInTheDocument();
  });

  it('handles product with high price', () => {
    const expensiveProduct = {
      ...mockProduct,
      price: 999.99,
    };

    render(
      <ProductCard product={expensiveProduct} onProductClick={mockOnProductClick} />
    );

    expect(screen.getByText('$999.99')).toBeInTheDocument();
  });
});