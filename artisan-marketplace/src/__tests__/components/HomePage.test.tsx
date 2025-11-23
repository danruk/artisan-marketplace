import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { HomePage } from '../../Components/HomePage';
import { CartProvider } from '../../Contexts/CartContext';
import { AuthProvider } from '../../Contexts/AuthContext';

// Mock the contexts
const mockAddItem = vi.fn();
const mockUser = { id: 1, email: 'test@example.com', role: 'buyer' };

vi.mock('../../Contexts/CartContext', async () => {
  const actual = await vi.importActual('../../Contexts/CartContext');
  return {
    ...actual,
    useCart: () => ({
      addItem: mockAddItem,
      cartItems: [],
      removeItem: vi.fn(),
      updateQuantity: vi.fn(),
      clearCart: vi.fn(),
      getCartTotal: vi.fn(() => 0),
    }),
  };
});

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

describe('HomePage', () => {
  const mockOnNavigate = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  const renderHomePage = () => {
    return render(
      <AuthProvider>
        <CartProvider>
          <HomePage onNavigate={mockOnNavigate} />
        </CartProvider>
      </AuthProvider>
    );
  };

  describe('Hero Section', () => {
    it('should render hero section with main heading', () => {
      renderHomePage();
      
      expect(screen.getByText(/Shop Local, Support Artisans/i)).toBeInTheDocument();
      expect(screen.getByText(/Discover unique, handcrafted products/i)).toBeInTheDocument();
    });

    it('should have Shop Now button that navigates to products', async () => {
      const user = userEvent.setup();
      renderHomePage();
      
      const shopButton = screen.getByRole('button', { name: /Shop Now/i });
      await user.click(shopButton);
      
      expect(mockOnNavigate).toHaveBeenCalledWith('products');
    });

    it('should have Become a Seller button for authenticated users', async () => {
      const user = userEvent.setup();
      renderHomePage();
      
      const sellerButton = screen.getByRole('button', { name: /Become a Seller/i });
      await user.click(sellerButton);
      
      expect(mockOnNavigate).toHaveBeenCalledWith('seller-dashboard');
    });
  });

  describe('Categories Section', () => {
    it('should render categories section with heading', () => {
      renderHomePage();
      
      expect(screen.getByText(/Browse by Category/i)).toBeInTheDocument();
    });

    it('should render category cards', () => {
      renderHomePage();
      
      // Should have multiple category cards (excluding "All" category)
      const categoryCards = screen.getAllByRole('heading', { level: 3 });
      expect(categoryCards.length).toBeGreaterThan(0);
    });

    it('should navigate to products when clicking category', async () => {
      const user = userEvent.setup();
      renderHomePage();
      
      const categoryCards = screen.getAllByRole('heading', { level: 3 });
      const firstCategoryParent = categoryCards[0].closest('[class*="cursor-pointer"]');
      
      if (firstCategoryParent) {
        await user.click(firstCategoryParent);
        expect(mockOnNavigate).toHaveBeenCalledWith('products');
      }
    });
  });

  describe('Featured Products Section', () => {
    it('should render featured products section', () => {
      renderHomePage();
      
      expect(screen.getByText(/Featured Products/i)).toBeInTheDocument();
      expect(screen.getByText(/Handpicked items from our most talented artisans/i)).toBeInTheDocument();
    });

    it('should render featured product cards', () => {
      renderHomePage();
      
      // Should render "Featured" badges
      const featuredBadges = screen.getAllByText(/Featured/i);
      expect(featuredBadges.length).toBeGreaterThan(0);
    });

    it('should add item to cart when clicking Add to Cart button', async () => {
      const user = userEvent.setup();
      renderHomePage();
      
      const addToCartButtons = screen.getAllByRole('button', { name: /Add to Cart/i });
      await user.click(addToCartButtons[0]);
      
      expect(mockAddItem).toHaveBeenCalledTimes(1);
      expect(mockAddItem).toHaveBeenCalledWith(expect.objectContaining({
        id: expect.any(Number),
        title: expect.any(String),
        price: expect.any(Number),
      }));
    });

    it('should display product prices', () => {
      renderHomePage();
      
      // Look for price indicators ($ symbol)
      const priceElements = screen.getAllByText(/\$/);
      expect(priceElements.length).toBeGreaterThan(0);
    });

    it('should have View All Products button', async () => {
      const user = userEvent.setup();
      renderHomePage();
      
      const viewAllButton = screen.getByRole('button', { name: /View All Products/i });
      await user.click(viewAllButton);
      
      expect(mockOnNavigate).toHaveBeenCalledWith('products');
    });
  });

  describe('Featured Artisans Section', () => {
    it('should render featured artisans section', () => {
      renderHomePage();
      
      expect(screen.getByText(/Meet Our Artisans/i)).toBeInTheDocument();
    });

    it('should render artisan cards with View Profile buttons', async () => {
      const user = userEvent.setup();
      renderHomePage();
      
      const viewProfileButtons = screen.getAllByRole('button', { name: /View Profile/i });
      expect(viewProfileButtons.length).toBeGreaterThan(0);
      
      await user.click(viewProfileButtons[0]);
      expect(mockOnNavigate).toHaveBeenCalledWith('artisans');
    });
  });

  describe('Why Choose Us Section', () => {
    it('should render why choose us section with benefits', () => {
      renderHomePage();
      
      expect(screen.getByText(/Why Choose ArtisanLane?/i)).toBeInTheDocument();
      expect(screen.getByText(/Quality Guaranteed/i)).toBeInTheDocument();
      expect(screen.getByText(/Support Artisans/i)).toBeInTheDocument();
      expect(screen.getByText(/Secure Shopping/i)).toBeInTheDocument();
    });

    it('should render benefit descriptions', () => {
      renderHomePage();
      
      expect(screen.getByText(/Every product is handpicked/i)).toBeInTheDocument();
      expect(screen.getByText(/Your purchases directly support/i)).toBeInTheDocument();
      expect(screen.getByText(/Shop with confidence/i)).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('should have proper heading hierarchy', () => {
      renderHomePage();
      
      const h1 = screen.getByRole('heading', { level: 1 });
      const h2s = screen.getAllByRole('heading', { level: 2 });
      const h3s = screen.getAllByRole('heading', { level: 3 });
      
      expect(h1).toBeInTheDocument();
      expect(h2s.length).toBeGreaterThan(0);
      expect(h3s.length).toBeGreaterThan(0);
    });

    it('should have alt text for images', () => {
      renderHomePage();
      
      const images = screen.getAllByRole('img');
      images.forEach(img => {
        expect(img).toHaveAttribute('alt');
      });
    });

    it('should have accessible buttons', () => {
      renderHomePage();
      
      const buttons = screen.getAllByRole('button');
      buttons.forEach(button => {
        expect(button).toBeVisible();
      });
    });
  });

  describe('Responsive Behavior', () => {
    it('should render without crashing on mobile viewport', () => {
      global.innerWidth = 375;
      global.dispatchEvent(new Event('resize'));
      
      const { container } = renderHomePage();
      expect(container).toBeInTheDocument();
    });

    it('should render without crashing on desktop viewport', () => {
      global.innerWidth = 1920;
      global.dispatchEvent(new Event('resize'));
      
      const { container } = renderHomePage();
      expect(container).toBeInTheDocument();
    });
  });
});