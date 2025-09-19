import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, ShoppingCart, Star, Heart } from "lucide-react";
import heroImage from "@/assets/mango-hero.jpg";
import alphonsoImage from "@/assets/mango-alphonso.jpg";
import tommyImage from "@/assets/mango-tommy.jpg";
import hadenImage from "@/assets/mango-haden.jpg";
import kentImage from "@/assets/mango-kent.jpg";

const products = [
  {
    id: 1,
    name: "Premium Alphonso Mangoes",
    price: 29.99,
    originalPrice: 39.99,
    image: alphonsoImage,
    rating: 4.9,
    reviews: 1856,
    category: "Premium",
    badge: "King of Mangoes",
  },
  {
    id: 2,
    name: "Fresh Tommy Atkins",
    price: 19.99,
    originalPrice: 24.99,
    image: tommyImage,
    rating: 4.7,
    reviews: 1204,
    category: "Popular",
    badge: "Best Seller",
  },
  {
    id: 3,
    name: "Sweet Haden Mangoes",
    price: 24.99,
    originalPrice: 29.99,
    image: hadenImage,
    rating: 4.8,
    reviews: 892,
    category: "Sweet",
    badge: "Farm Fresh",
  },
  {
    id: 4,
    name: "Juicy Kent Mangoes",
    price: 22.99,
    originalPrice: 27.99,
    image: kentImage,
    rating: 4.6,
    reviews: 645,
    category: "Juicy",
    badge: "Limited",
  },
];

const categories = [
  "Alphonso",
  "Tommy Atkins",
  "Haden",
  "Kent",
  "Keitt",
  "Palmer",
  "Valencia",
  "Ataulfo",
];

const Home = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [cartCount, setCartCount] = useState(0);

  // Load cart count on mount
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart") || "[]");
    setCartCount(storedCart.length);
  }, []);

  const addToCart = (product: any) => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    setCartCount(cart.length);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <h1 className="text-2xl font-bold bg-gradient-hero bg-clip-text text-transparent">
                🥭 MangoMarket
              </h1>
              <nav className="hidden md:flex space-x-6 text-sm font-medium">
                <Link
                  to="/"
                  className="text-muted-foreground hover:text-primary transition-smooth"
                >
                  Home
                </Link>
                <Link
                  to="/products"
                  className="text-muted-foreground hover:text-primary transition-smooth"
                >
                  Products
                </Link>
              </nav>
            </div>

            <div className="flex-1 max-w-2xl mx-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search for mangoes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 transition-smooth"
                />
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
                <Heart className="h-4 w-4 mr-2" />
                Wishlist
              </Button>
              <Link to="/cart" className="relative">
                <Button variant="default" size="sm">
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Cart
                </Button>
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-hero text-primary-foreground overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-5xl font-bold leading-tight">
                Fresh Premium
                <br />
                <span className="text-accent">Mangoes</span>
              </h2>
              <p className="text-xl text-primary-foreground/90">
                Discover the sweetest, juiciest mangoes directly from tropical
                farms to your doorstep.
              </p>
              <div className="flex space-x-4">
                <Button size="lg" variant="secondary">
                  Shop Mangoes
                </Button>
                <Button size="lg" variant="outline">
                  About Our Farms
                </Button>
              </div>
            </div>
            <div className="relative">
              <img
                src={heroImage}
                alt="Fresh Premium Mangoes"
                className="w-full h-96 object-cover rounded-2xl shadow-elegant"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 bg-background-subtle">
        <div className="container mx-auto px-4">
          <h3 className="text-2xl font-bold text-center mb-8">
            Shop by Mango Variety
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <Button
                key={category}
                variant="outline"
                className="transition-smooth hover:bg-primary hover:text-primary-foreground"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">Premium Mango Selection</h3>
            <p className="text-muted-foreground text-lg">
              Handpicked from the finest tropical orchards
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products
              .filter((p) =>
                p.name.toLowerCase().includes(searchQuery.toLowerCase())
              )
              .map((product) => (
                <Card
                  key={product.id}
                  className="group cursor-pointer transition-smooth hover:shadow-card-hover hover:bg-card-hover border-border"
                >
                  <div className="relative overflow-hidden rounded-t-lg">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-48 object-cover transition-smooth group-hover:scale-105"
                    />
                    {product.badge && (
                      <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground">
                        {product.badge}
                      </Badge>
                    )}
                    <Button
                      size="sm"
                      variant="outline"
                      className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-smooth bg-background/90 backdrop-blur-sm"
                    >
                      <Heart className="h-4 w-4" />
                    </Button>
                  </div>

                  <CardContent className="p-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Badge variant="secondary" className="text-xs">
                          {product.category}
                        </Badge>
                        <div className="flex items-center space-x-1">
                          <Star className="h-4 w-4 fill-accent text-accent" />
                          <span className="text-sm font-medium">
                            {product.rating}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            ({product.reviews})
                          </span>
                        </div>
                      </div>

                      <h4 className="font-semibold text-card-foreground group-hover:text-primary transition-smooth">
                        {product.name}
                      </h4>

                      <div className="flex items-center space-x-2">
                        <span className="text-lg font-bold text-primary">
                          ${product.price}
                        </span>
                        {product.originalPrice && (
                          <span className="text-sm text-muted-foreground line-through">
                            ${product.originalPrice}
                          </span>
                        )}
                      </div>

                      <Button
                        size="sm"
                        variant="default"
                        className="w-full mt-3"
                        onClick={() => addToCart(product)}
                      >
                        Add to Cart
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12 mt-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Logo & About */}
            <div>
              <h4 className="font-bold text-lg mb-4 bg-gradient-to-r from-yellow-400 via-red-400 to-pink-500 bg-clip-text text-transparent">
                🥭 MangoMarket
              </h4>
              <p className="text-muted-foreground">
                Your trusted source for premium mangoes directly from tropical farms worldwide.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h5 className="font-semibold mb-4 text-primary">Quick Links</h5>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition">About Us</a></li>
                <li><a href="#" className="hover:text-primary transition">Contact</a></li>
                <li><a href="#" className="hover:text-primary transition">Support</a></li>
              </ul>
            </div>

            {/* Mango Varieties */}
            <div>
              <h5 className="font-semibold mb-4 text-primary">Mango Varieties</h5>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition">Alphonso</a></li>
                <li><a href="#" className="hover:text-primary transition">Tommy Atkins</a></li>
                <li><a href="#" className="hover:text-primary transition">Haden</a></li>
                <li><a href="#" className="hover:text-primary transition">Kent</a></li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h5 className="font-semibold mb-4 text-primary">Legal</h5>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-primary transition">Terms of Service</a></li>
                <li><a href="#" className="hover:text-primary transition">Returns</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-6 text-center text-muted-foreground">
            <p>&copy; 2024 MangoMarket. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
