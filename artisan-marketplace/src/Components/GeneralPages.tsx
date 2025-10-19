import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { mockArtisans } from '../Data/mockData';
import { 
  Mail, 
  Phone, 
  MapPin, 
  MessageCircle,
  Heart,
  Award,
  Users,
  Leaf,
  ArrowLeft
} from 'lucide-react';

interface ArtisansPageProps {
  onNavigate: (page: string) => void;
}

export function ArtisansPage({ onNavigate }: ArtisansPageProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="mb-2">Meet Our Artisans</h1>
        <p className="text-muted-foreground">
          Discover the talented creators behind our unique handcrafted products
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {mockArtisans.map((artisan) => (
          <Card key={artisan.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative">
              <ImageWithFallback
                src={artisan.profileImage}
                alt={artisan.name}
                className="w-full h-64 object-cover"
              />
              <div className="absolute top-4 right-4">
                <Button size="sm" variant="secondary" className="rounded-full">
                  <Heart className="w-4 h-4" />
                </Button>
              </div>
            </div>
            
            <CardContent className="p-6">
              <div className="text-center mb-4">
                <h3 className="mb-2">{artisan.name}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {artisan.bio}
                </p>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Award className="w-4 h-4 mr-2" />
                  <span>15+ years experience</span>
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Users className="w-4 h-4 mr-2" />
                  <span>500+ happy customers</span>
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Leaf className="w-4 h-4 mr-2" />
                  <span>Sustainable practices</span>
                </div>
              </div>

              <div className="flex gap-2">
                <Button 
                  className="flex-1"
                  onClick={() => onNavigate('products')}
                >
                  View Products
                </Button>
                <Button variant="outline" size="icon">
                  <MessageCircle className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

interface AboutPageProps {
  onNavigate: (page: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="mb-4">About ArtisanLane</h1>
        <p className="text-lg text-muted-foreground">
          Connecting communities through authentic handcrafted artistry
        </p>
      </div>

      <div className="space-y-12">
        {/* Mission Section */}
        <section>
          <h2 className="mb-6">Our Mission</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-muted-foreground leading-relaxed mb-4">
                ArtisanLane was born from a simple belief: that handmade products carry the soul 
                and story of their creators. In a world increasingly dominated by mass production, 
                we provide a platform where artisans can share their passion and customers can 
                discover truly unique pieces.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Every purchase on our platform directly supports local artisans, helping to preserve 
                traditional crafting techniques while encouraging innovation in contemporary design.
              </p>
            </div>
            <div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1486591511419-0c7056604f63"
                alt="Artisan at work"
                className="w-full h-64 object-cover rounded-lg"
              />
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section>
          <h2 className="mb-6">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6 text-center">
                <Heart className="w-12 h-12 text-amber-600 mx-auto mb-4" />
                <h3 className="mb-3">Authenticity</h3>
                <p className="text-muted-foreground">
                  Every product is genuinely handcrafted by skilled artisans who pour their 
                  heart into their work.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6 text-center">
                <Leaf className="w-12 h-12 text-amber-600 mx-auto mb-4" />
                <h3 className="mb-3">Sustainability</h3>
                <p className="text-muted-foreground">
                  We promote eco-friendly practices and materials, supporting a more 
                  sustainable future.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6 text-center">
                <Users className="w-12 h-12 text-amber-600 mx-auto mb-4" />
                <h3 className="mb-3">Community</h3>
                <p className="text-muted-foreground">
                  Building connections between artisans and customers, fostering a 
                  supportive creative community.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Story Section */}
        <section>
          <h2 className="mb-6">Our Story</h2>
          <div className="prose prose-gray max-w-none">
            <p className="text-muted-foreground leading-relaxed mb-4">
              Founded in 2020 by a team of craft enthusiasts, ArtisanLane emerged from the 
              recognition that traditional artisans needed a digital platform that truly 
              understood their needs. Unlike generic e-commerce sites, we built our platform 
              specifically for the unique challenges and opportunities of handcrafted goods.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Starting with just 10 local artisans, we've grown to support hundreds of creators 
              across various disciplines - from pottery and jewelry to textiles and woodworking. 
              Our growth has always been guided by our commitment to maintaining the personal 
              touch that makes handcrafted goods special.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Today, ArtisanLane is more than just a marketplace - it's a movement towards 
              conscious consumption, supporting local economies, and celebrating the irreplaceable 
              value of human creativity and skill.
            </p>
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center bg-amber-50 rounded-lg p-8">
          <h2 className="mb-4">Join Our Community</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Whether you're an artisan looking to share your craft or a customer seeking 
            unique, meaningful products, we invite you to be part of our story.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              onClick={() => onNavigate('register')}
              className="bg-amber-600 hover:bg-amber-700"
            >
              Become a Seller
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => onNavigate('products')}
            >
              Start Shopping
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}

interface ContactPageProps {
  onNavigate: (page: string) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your message! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="mb-2">Contact Us</h1>
        <p className="text-muted-foreground">
          We'd love to hear from you. Send us a message and we'll respond as soon as possible.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Form */}
        <Card>
          <CardHeader>
            <CardTitle>Send us a message</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full p-3 border rounded-lg"
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full p-3 border rounded-lg"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label className="text-sm font-medium mb-2 block">Subject</label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                  className="w-full p-3 border rounded-lg"
                  required
                />
              </div>
              
              <div>
                <label className="text-sm font-medium mb-2 block">Message</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  rows={4}
                  className="w-full p-3 border rounded-lg"
                  required
                />
              </div>
              
              <Button 
                type="submit" 
                className="w-full bg-amber-600 hover:bg-amber-700"
              >
                Send Message
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Contact Info */}
        <div className="space-y-8">
          <Card>
            <CardContent className="p-6">
              <h3 className="mb-4 flex items-center">
                <Mail className="w-5 h-5 mr-2" />
                Email Us
              </h3>
              <div className="space-y-2 text-muted-foreground">
                <p><strong>General inquiries:</strong> hello@artisanlane.com</p>
                <p><strong>Seller support:</strong> sellers@artisanlane.com</p>
                <p><strong>Customer service:</strong> support@artisanlane.com</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h3 className="mb-4 flex items-center">
                <Phone className="w-5 h-5 mr-2" />
                Call Us
              </h3>
              <div className="space-y-2 text-muted-foreground">
                <p><strong>Customer Service:</strong> (555) 123-4567</p>
                <p><strong>Hours:</strong> Mon-Fri 9AM-6PM EST</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h3 className="mb-4 flex items-center">
                <MapPin className="w-5 h-5 mr-2" />
                Visit Us
              </h3>
              <div className="text-muted-foreground">
                <p>123 Artisan Avenue</p>
                <p>Creative District</p>
                <p>San Francisco, CA 94102</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h3 className="mb-4">Frequently Asked Questions</h3>
              <div className="space-y-3">
                <div>
                  <p className="font-medium">How do I become a seller?</p>
                  <p className="text-sm text-muted-foreground">
                    Simply register for a seller account and upload your first product for review.
                  </p>
                </div>
                <div>
                  <p className="font-medium">What are your shipping policies?</p>
                  <p className="text-sm text-muted-foreground">
                    Shipping varies by seller. Most items ship within 3-5 business days.
                  </p>
                </div>
                <div>
                  <p className="font-medium">Do you offer returns?</p>
                  <p className="text-sm text-muted-foreground">
                    Yes, we offer 30-day returns on most items. See our return policy for details.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

interface NotFoundPageProps {
  onNavigate: (page: string) => void;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <div className="text-6xl font-bold text-amber-600 mb-4">404</div>
        <h1 className="text-3xl font-bold mb-4">Page Not Found</h1>
        <p className="text-muted-foreground mb-8 max-w-md">
          Sorry, we couldn't find the page you're looking for. 
          It might have been moved or doesn't exist.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            onClick={() => onNavigate('home')}
            className="bg-amber-600 hover:bg-amber-700"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Go Home
          </Button>
          <Button 
            variant="outline"
            onClick={() => onNavigate('products')}
          >
            Browse Products
          </Button>
        </div>
      </div>
    </div>
  );
}