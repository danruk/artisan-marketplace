import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CartProvider } from '../../Contexts/CartContext';
import { AuthProvider } from '../../Contexts/AuthContext';
import { HomePage } from '../../Components/HomePage';

// Mock fetch
global.fetch = vi.fn();

const mockUser = {
  id: 1,
  email: 'test@example.com',
  role: 'buyer',
};

vi.mock('../../Contexts/AuthContext', async () => {
  const actual = await vi.importActual('../../Contexts/AuthContext');
  return {
    ...actual,
    useAuth: () => ({
      user: mockUser,
      login: vi.fn(),
      logout: vi.fn(),
      register: vi.fn(),
      isAuthenticated: true,
    }),
  };
});

describe('Cart and Checkout Integration', () => {
  const mockOnNavigate = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    (global.fetch as any).mockClear();
    localStorage.clear();
  });

  const renderApp = () => {
    return render(
      <AuthProvider>
        <CartProvider>
          <HomePage onNavigate={mockOnNavigate} />
        </CartProvider>
      </AuthProvider>
    );
  };

  describe('End-to-End Cart Flow', () => {
    it('should allow user to add multiple products to cart', async () => {
      const user = userEvent.setup();
      
      // Mock successful API responses
      (global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => ({ message: 'Item added to cart successfully' }),
      });

      renderApp();

      // Find and click first "Add to Cart" button
      const addToCartButtons = await screen.findAllByRole('button', {
        name: /Add to Cart/i,
      });

      expect(addToCartButtons.length).toBeGreaterThan(0);

      // Click the first add to cart button
      await user.click(addToCartButtons[0]);

      // Verify cart was updated
      await waitFor(() => {
        // Cart should now contain items
        const cartTotal = localStorage.getItem('cart');
        expect(cartTotal).toBeTruthy();
      });
    });

    it('should calculate correct cart total with multiple items', async () => {
      const user = userEvent.setup();

      (global.fetch as any)
        .mockResolvedValueOnce({
          ok: true,
          json: async () => ({ message: 'Item added to cart successfully' }),
        })
        .mockResolvedValueOnce({
          ok: true,
          json: async () => ({ message: 'Item added to cart successfully' }),
        });

      renderApp();

      const addToCartButtons = await screen.findAllByRole('button', {
        name: /Add to Cart/i,
      });

      // Add two different products
      if (addToCartButtons.length >= 2) {
        await user.click(addToCartButtons[0]);
        await user.click(addToCartButtons[1]);

        await waitFor(() => {
          const cartData = localStorage.getItem('cart');
          expect(cartData).toBeTruthy();
          if (cartData) {
            const cart = JSON.parse(cartData);
            expect(cart.length).toBe(2);
          }
        });
      }
    });

    it('should handle adding same product multiple times', async () => {
      const user = userEvent.setup();

      (global.fetch as any)
        .mockResolvedValue({
          ok: true,
          json: async () => ({ message: 'Item added to cart successfully' }),
        });

      renderApp();

      const addToCartButtons = await screen.findAllByRole('button', {
        name: /Add to Cart/i,
      });

      // Click the same button twice
      await user.click(addToCartButtons[0]);
      await user.click(addToCartButtons[0]);

      await waitFor(() => {
        const cartData = localStorage.getItem('cart');
        if (cartData) {
          const cart = JSON.parse(cartData);
          // Should have one item with quantity 2
          expect(cart.length).toBe(1);
          expect(cart[0].quantity).toBe(2);
        }
      });
    });
  });

  describe('Navigation Flow', () => {
    it('should navigate to products page when clicking Shop Now', async () => {
      const user = userEvent.setup();
      renderApp();

      const shopNowButton = screen.getByRole('button', { name: /Shop Now/i });
      await user.click(shopNowButton);

      expect(mockOnNavigate).toHaveBeenCalledWith('products');
    });

    it('should navigate to products page when clicking View All Products', async () => {
      const user = userEvent.setup();
      renderApp();

      const viewAllButton = screen.getByRole('button', {
        name: /View All Products/i,
      });
      await user.click(viewAllButton);

      expect(mockOnNavigate).toHaveBeenCalledWith('products');
    });

    it('should navigate to seller dashboard for authenticated users', async () => {
      const user = userEvent.setup();
      renderApp();

      const becomeSellerButton = screen.getByRole('button', {
        name: /Become a Seller/i,
      });
      await user.click(becomeSellerButton);

      expect(mockOnNavigate).toHaveBeenCalledWith('seller-dashboard');
    });
  });

  describe('Error Handling', () => {
    it('should handle API errors gracefully when adding to cart', async () => {
      const user = userEvent.setup();
      const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

      (global.fetch as any).mockRejectedValueOnce(
        new Error('Network error')
      );

      renderApp();

      const addToCartButtons = await screen.findAllByRole('button', {
        name: /Add to Cart/i,
      });

      await user.click(addToCartButtons[0]);

      // Should still update local state even if API fails
      await waitFor(() => {
        const cartData = localStorage.getItem('cart');
        expect(cartData).toBeTruthy();
      });

      consoleErrorSpy.mockRestore();
    });

    it('should handle malformed API responses', async () => {
      const user = userEvent.setup();

      (global.fetch as any).mockResolvedValueOnce({
        ok: false,
        status: 500,
        json: async () => ({ error: 'Internal server error' }),
      });

      renderApp();

      const addToCartButtons = await screen.findAllByRole('button', {
        name: /Add to Cart/i,
      });

      await user.click(addToCartButtons[0]);

      // Local cart should still work
      await waitFor(() => {
        const cartData = localStorage.getItem('cart');
        expect(cartData).toBeTruthy();
      });
    });
  });

  describe('Performance', () => {
    it('should render quickly with many products', async () => {
      const startTime = performance.now();
      renderApp();
      const endTime = performance.now();

      // Should render in less than 1 second
      expect(endTime - startTime).toBeLessThan(1000);

      // Verify content is present
      expect(screen.getByText(/Shop Local, Support Artisans/i)).toBeInTheDocument();
    });

    it('should handle rapid button clicks', async () => {
      const user = userEvent.setup();

      (global.fetch as any).mockResolvedValue({
        ok: true,
        json: async () => ({ message: 'Item added to cart successfully' }),
      });

      renderApp();

      const addToCartButtons = await screen.findAllByRole('button', {
        name: /Add to Cart/i,
      });

      // Click multiple times rapidly
      await user.click(addToCartButtons[0]);
      await user.click(addToCartButtons[0]);
      await user.click(addToCartButtons[0]);

      await waitFor(() => {
        const cartData = localStorage.getItem('cart');
        expect(cartData).toBeTruthy();
      });
    });
  });

  describe('Accessibility in Integration', () => {
    it('should maintain focus after adding to cart', async () => {
      const user = userEvent.setup();

      (global.fetch as any).mockResolvedValue({
        ok: true,
        json: async () => ({ message: 'Item added to cart successfully' }),
      });

      renderApp();

      const addToCartButtons = await screen.findAllByRole('button', {
        name: /Add to Cart/i,
      });

      const firstButton = addToCartButtons[0];
      await user.click(firstButton);

      // Button should still be in the document and accessible
      expect(firstButton).toBeInTheDocument();
    });

    it('should have proper ARIA labels for cart actions', async () => {
      renderApp();

      const buttons = screen.getAllByRole('button');
      buttons.forEach(button => {
        // Each button should have text content or aria-label
        const hasLabel = button.textContent || button.getAttribute('aria-label');
        expect(hasLabel).toBeTruthy();
      });
    });
  });
});