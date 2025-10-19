import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useCart } from '../Contexts/CartContext';
import { useAuth } from '../Contexts/AuthContext';
import { mockProducts, mockArtisans, categories } from '../Data/mockData';
import { ShoppingCart, Star, ArrowRight, Award, Users, Shield } from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { addItem } = useCart();
  const { user } = useAuth();

  const featuredProducts = mockProducts.filter(product => product.featured);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-amber-50 to-orange-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="mb-6">
                Shop Local, Support Artisans
              </h1>
              <p className="mb-8 text-muted-foreground">
                Discover unique, handcrafted products from talented local artisans. 
                Every purchase supports traditional craftsmanship and sustainable communities.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  onClick={() => onNavigate('products')}
                  className="bg-amber-600 hover:bg-amber-700"
                >
                  Shop Now
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={() => onNavigate(user ? 'seller-dashboard' : 'register')}
                >
                  Become a Seller
                </Button>
              </div>
            </div>
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1486591511419-0c7056604f63?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwbWFya2V0cGxhY2UlMjBoZXJvJTIwd29ya3NwYWNlfGVufDF8fHx8MTc1OTcxMzI3NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Artisan workspace"
                className="rounded-2xl shadow-2xl w-full h-[400px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4">Browse by Category</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore our curated collection of handmade products across various categories
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {categories.slice(1).map((category) => (
              <Card 
                key={category.id}
                className="cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-105"
                onClick={() => onNavigate('products')}
              >
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <div className="w-6 h-6 text-amber-600">📦</div>
                  </div>
                  <h3 className="text-sm">{category.name}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4">Featured Products</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Handpicked items from our most talented artisans
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <Card 
                key={product.id}
                className="overflow-hidden hover:shadow-lg transition-all duration-200 hover:scale-105"
              >
                <div className="relative">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.title}
                    className="w-full h-64 object-cover"
                  />
                  <Badge className="absolute top-3 left-3 bg-amber-600">
                    Featured
                  </Badge>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="flex-1 line-clamp-2">{product.title}</h3>
                    <div className="flex items-center ml-2">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm text-muted-foreground ml-1">4.8</span>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {product.description}
                  </p>
                  
                  <div className="flex items-center mb-4">
                    <ImageWithFallback
                      src={product.artisan.profileImage}
                      alt={product.artisan.name}
                      className="w-8 h-8 rounded-full"
                    />
                    <span className="text-sm text-muted-foreground ml-2">
                      by {product.artisan.name}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">${product.price}</span>
                    <Button
                      size="sm"
                      onClick={() => addItem(product)}
                      className="bg-amber-600 hover:bg-amber-700"
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Add to Cart
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => onNavigate('products')}
            >
              View All Products
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Artisans */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4">Meet Our Artisans</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Get to know the talented creators behind our products
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {mockArtisans.map((artisan) => (
              <Card 
                key={artisan.id}
                className="text-center hover:shadow-lg transition-all duration-200 hover:scale-105"
              >
                <CardContent className="p-8">
                  <ImageWithFallback
                    src={artisan.profileImage}
                    alt={artisan.name}
                    className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="mb-2">{artisan.name}</h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {artisan.bio}
                  </p>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => onNavigate('artisans')}
                  >
                    View Profile
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4">Why Choose ArtisanLane?</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="mb-3">Quality Guaranteed</h3>
              <p className="text-muted-foreground">
                Every product is handpicked and quality-tested to ensure you receive only the finest craftsmanship.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="mb-3">Support Artisans</h3>
              <p className="text-muted-foreground">
                Your purchases directly support local artisans and help preserve traditional crafting techniques.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="mb-3">Secure Shopping</h3>
              <p className="text-muted-foreground">
                Shop with confidence knowing your transactions are secure and your data is protected.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}