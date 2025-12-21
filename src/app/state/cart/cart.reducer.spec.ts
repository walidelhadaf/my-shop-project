import { cartReducer, initialState } from './cart.reducer';
import * as CartActions from './cart.actions';
import { Product } from '../../../mocks/data';

describe('CartReducer', () => {
  const mockProduct: Product = {
    id: 1,
    name: 'Test Product',
    price: 10.0,
    created_at: '2025-01-01T00:00:00Z',
    owner_id: 1,
    ratings: [],
    image: 'test.jpg',
  };

  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear();
  });

  describe('addItem', () => {
    it('should add a new item to the cart', () => {
      const action = CartActions.addItem({ product: mockProduct, quantity: 2 });
      const newState = cartReducer(initialState, action);

      expect(newState.items.length).toBe(1);
      expect(newState.items[0].product.id).toBe(1);
      expect(newState.items[0].quantity).toBe(2);
    });

    it('should increment quantity when adding an existing item', () => {
      const stateWithItem = {
        items: [{ product: mockProduct, quantity: 2 }],
      };
      const action = CartActions.addItem({ product: mockProduct, quantity: 3 });
      const newState = cartReducer(stateWithItem, action);

      expect(newState.items.length).toBe(1);
      expect(newState.items[0].quantity).toBe(5);
    });

    it('should increment count and total when adding item', () => {
      const action = CartActions.addItem({ product: mockProduct, quantity: 2 });
      const newState = cartReducer(initialState, action);

      const totalPrice = newState.items.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      );
      const totalCount = newState.items.reduce((sum, item) => sum + item.quantity, 0);

      expect(totalPrice).toBe(20.0);
      expect(totalCount).toBe(2);
    });
  });

  describe('updateQuantity', () => {
    it('should update quantity and recalc total', () => {
      const stateWithItem = {
        items: [{ product: mockProduct, quantity: 2 }],
      };
      const action = CartActions.updateQuantity({ productId: 1, quantity: 5 });
      const newState = cartReducer(stateWithItem, action);

      expect(newState.items[0].quantity).toBe(5);
      const totalPrice = newState.items.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      );
      expect(totalPrice).toBe(50.0);
    });

    it('should remove item when quantity is 0 or less', () => {
      const stateWithItem = {
        items: [{ product: mockProduct, quantity: 2 }],
      };
      const action = CartActions.updateQuantity({ productId: 1, quantity: 0 });
      const newState = cartReducer(stateWithItem, action);

      expect(newState.items.length).toBe(0);
    });
  });

  describe('removeItem', () => {
    it('should remove item and recalc total', () => {
      const product2: Product = {
        id: 2,
        name: 'Product 2',
        price: 15.0,
        created_at: '2025-01-01T00:00:00Z',
        owner_id: 1,
        ratings: [],
      };
      const stateWithItems = {
        items: [
          { product: mockProduct, quantity: 2 },
          { product: product2, quantity: 1 },
        ],
      };
      const action = CartActions.removeItem({ productId: 1 });
      const newState = cartReducer(stateWithItems, action);

      expect(newState.items.length).toBe(1);
      expect(newState.items[0].product.id).toBe(2);
      const totalPrice = newState.items.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      );
      expect(totalPrice).toBe(15.0);
    });
  });

  describe('clearCart', () => {
    it('should clear all items from cart', () => {
      const stateWithItems = {
        items: [{ product: mockProduct, quantity: 2 }],
      };
      const action = CartActions.clearCart();
      const newState = cartReducer(stateWithItems, action);

      expect(newState.items.length).toBe(0);
    });
  });

  describe('loadCartFromStorage', () => {
    it('should load items from storage', () => {
      const storedItems = [{ product: mockProduct, quantity: 3 }];
      const action = CartActions.loadCartFromStorage({ items: storedItems });
      const newState = cartReducer(initialState, action);

      expect(newState.items.length).toBe(1);
      expect(newState.items[0].quantity).toBe(3);
    });
  });
});

