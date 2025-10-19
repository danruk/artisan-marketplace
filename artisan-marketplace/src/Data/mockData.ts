import { Product } from '../Contexts/CartContext';
import { User } from '../Contexts/AuthContext';

export const mockArtisans: User[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'John@pottery.com',
    role: 'seller',
    profileImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    bio: 'Ceramic artist specializing in hand-thrown pottery with 15 years of experience.'
  },
  {
    id: '2',
    name: 'Marcus Rodriguez',
    email: 'marcus@jewelry.com',
    role: 'seller',
    profileImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    bio: 'Jewelry designer creating unique pieces using recycled metals and ethically sourced stones.'
  },
  {
    id: '3',
    name: 'Patrick Mahomes',
    email: 'Patrick@textiles.com',
    role: 'seller',
    profileImage: 'https://images.unsplash.com/photo-1627796795540-18e2db6d3908?w=150&h=150&fit=crop&crop=face',
    bio: 'Textile artist specializing in traditional weaving techniques and natural dyes.'
  }
];

export const mockProducts: Product[] = [
  {
    id: '1',
    title: 'Handcrafted Ceramic Bowl Set',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1629218091978-f70a20a43aab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMHBvdHRlcnklMjBjZXJhbWljJTIwY3JhZnRzfGVufDF8fHx8MTc1OTcxMzIyMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Beautiful set of 4 ceramic bowls, perfect for everyday use. Each piece is unique and hand-thrown on the pottery wheel.',
    category: 'pottery',
    artisan: mockArtisans[0],
    inventory: 12,
    featured: true
  },
  {
    id: '2',
    title: 'Sterling Silver Ring Collection',
    price: 156.00,
    image: 'https://images.unsplash.com/photo-1756792339125-51edbdb03c74?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMGpld2VscnklMjBhcnRpc2FuJTIwY3JhZnRzfGVufDF8fHx8MTc1OTcxMzIyNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Elegant handcrafted sterling silver rings featuring natural gemstones. Each ring is unique and made to order.',
    category: 'jewelry',
    artisan: mockArtisans[1],
    inventory: 8,
    featured: true
  },
  {
    id: '3',
    title: 'Hand-Woven Cotton Throw',
    price: 124.50,
    image: 'https://images.unsplash.com/photo-1755991699077-91534a9828cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHx0ZXh0aWxlJTIwd2VhdmluZyUyMGhhbmRtYWRlJTIwZmFicmljfGVufDF8fHx8MTc1OTcxMzIyOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Luxurious hand-woven cotton throw made with traditional techniques. Perfect for adding warmth and style to any space.',
    category: 'textiles',
    artisan: mockArtisans[2],
    inventory: 6,
    featured: true
  },
  {
    id: '4',
    title: 'Artisan Workshop Tools Set',
    price: 245.00,
    image: 'https://images.unsplash.com/photo-1550291662-826ab58d4e8a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxhcnRpc2FuJTIwY3JhZnRzJTIwd29ya3Nob3AlMjB0b29sc3xlbnwxfHx8fDE3NTk3MTMyMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Complete set of handcrafted woodworking tools. Perfect for beginners or as a gift for craft enthusiasts.',
    category: 'tools',
    artisan: mockArtisans[0],
    inventory: 15,
    featured: false
  }
];

export const categories = [
  { id: 'all', name: 'All Products', icon: 'Grid3X3' },
  { id: 'pottery', name: 'Pottery', icon: 'Coffee' },
  { id: 'jewelry', name: 'Jewelry', icon: 'Gem' },
  { id: 'textiles', name: 'Textiles', icon: 'Shirt' },
  { id: 'tools', name: 'Tools', icon: 'Wrench' },
  { id: 'art', name: 'Art', icon: 'Palette' },
  { id: 'home', name: 'Home Decor', icon: 'Home' },
];

export const mockOrders = [
  {
    id: 'ORDER-001',
    date: '2024-10-01',
    status: 'delivered',
    total: 89.99,
    items: [mockProducts[0]]
  },
  {
    id: 'ORDER-002',
    date: '2024-09-28',
    status: 'shipped',
    total: 280.50,
    items: [mockProducts[1], mockProducts[2]]
  }
];