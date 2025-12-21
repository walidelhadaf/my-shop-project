import { selectCartItems, selectCartTotal, selectCartCount } from './cart.selectors';
import { CartState } from './cart.reducer';
import { Product } from '../../../mocks/data';

describe('CartSelectors', () => {
  const mockProduct1: Product = {
    id: 1,
    name: 'Product 1',
    price: 10.0,
    created_at: '2025-01-01T00:00:00Z',
    owner_id: 1,
    ratings: [],
  };

  const mockProduct2: Product = {
    id: 2,
    name: 'Product 2',
    price: 15.0,
    created_at: '2025-01-01T00:00:00Z',
    owner_id: 1,
    ratings: [],
  };

  const mockState: { cart: CartState } = {
    cart: {
      items: [
        { product: mockProduct1, quantity: 2 },
        { product: mockProduct2, quantity: 3 },
      ],
    },
  };

  describe('selectCartItems', () => {
    it('should select cart items', () => {
      const result = selectCartItems(mockState);
      expect(result.length).toBe(2);
      expect(result[0].product.id).toBe(1);
    });
  });

  describe('selectCartTotal', () => {
    it('should calculate total price correctly', () => {
      const result = selectCartTotal(mockState);
      // (10 * 2) + (15 * 3) = 20 + 45 = 65
      expect(result).toBe(65.0);
    });

    it('should return 0 for empty cart', () => {
      const emptyState = { cart: { items: [] } };
      const result = selectCartTotal(emptyState);
      expect(result).toBe(0);
    });
  });

  describe('selectCartCount', () => {
    it('should calculate total item count correctly', () => {
      const result = selectCartCount(mockState);
      // 2 + 3 = 5
      expect(result).toBe(5);
    });

    it('should return 0 for empty cart', () => {
      const emptyState = { cart: { items: [] } };
      const result = selectCartCount(emptyState);
      expect(result).toBe(0);
    });
  });
});

