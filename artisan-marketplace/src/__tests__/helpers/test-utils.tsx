import { ReactElement } from 'react';
import { render, RenderOptions } from '@testing-library/react';
import { CartProvider } from '../../Contexts/CartContext';
import { AuthProvider } from '../../Contexts/AuthContext';

// Mock providers with default values
interface AllTheProvidersProps {
  children: React.ReactNode;
}

const AllTheProviders = ({ children }: AllTheProvidersProps) => {
  return (
    <AuthProvider>
      <CartProvider>
        {children}
      </CartProvider>
    </AuthProvider>
  );
};

// Custom render function that includes all providers
const customRender = (
  ui: ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
) => render(ui, { wrapper: AllTheProviders, ...options });

// Re-export everything
export * from '@testing-library/react';
export { customRender as render };

// Mock data generators
export const createMockProduct = (overrides = {}) => ({
  id: 1,
  title: 'Test Product',
  price: 29.99,
  image: 'https://via.placeholder.com/150',
  description: 'Test product description',
  category: 'Pottery',
  artisan: {
    id: 1,
    name: 'Test Artisan',
    profileImage: 'https://via.placeholder.com/50',
    bio: 'Test artisan bio',
  },
  featured: false,
  ...overrides,
});

export const createMockUser = (overrides = {}) => ({
  id: 1,
  email: 'test@example.com',
  name: 'Test User',
  role: 'buyer' as const,
  ...overrides,
});

export const createMockCartItem = (overrides = {}) => ({
  ...createMockProduct(),
  quantity: 1,
  ...overrides,
});

// Mock API responses
export const mockAPIResponse = (data: any, ok = true) => {
  return Promise.resolve({
    ok,
    json: async () => data,
    status: ok ? 200 : 500,
    statusText: ok ? 'OK' : 'Internal Server Error',
  } as Response);
};

export const mockAPIError = (message = 'API Error') => {
  return Promise.reject(new Error(message));
};

// Wait utilities
export const waitForLoadingToFinish = async () => {
  const { waitForElementToBeRemoved, screen } = await import('@testing-library/react');
  await waitForElementToBeRemoved(
    () => screen.queryByText(/loading/i),
    { timeout: 3000 }
  ).catch(() => {
    // Loading element might not exist, that's okay
  });
};

// Local storage mock helpers
export const mockLocalStorage = () => {
  const store: { [key: string]: string } = {};

  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value;
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      Object.keys(store).forEach(key => delete store[key]);
    },
  };
};