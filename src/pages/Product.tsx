import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Star, ShoppingCart, Heart, X } from "lucide-react";

// Cart utilities
const getCart = () => {
  if (typeof window === "undefined") return [];
  const cart = localStorage.getItem("cart");
  return cart ? JSON.parse(cart) : [];
};

const saveCart = (cart: any[]) => {
  localStorage.setItem("cart", JSON.stringify(cart));
};

const addToCart = (product: any, quantity = 1) => {
  const cart = getCart();
  const existing = cart.find((item: any) => item.id === product.id);
  if (existing) existing.quantity += quantity;
  else cart.push({ ...product, quantity });
  saveCart(cart);
};

type ProductType = {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviewCount: number;
  category: string;
  badge?: string;
};

const Products = () => {
  const [products, setProducts] = useState<ProductType[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalProduct, setModalProduct] = useState<ProductType | null>(null);

  useEffect(() => {
    fetch("http://localhost:5000/products")
      .then((res) => res.json())
      .then((data: ProductType[]) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("❌ Error fetching products:", err);
        setLoading(false);
      });
  }, []);

  const handleAddToCart = (product: ProductType) => {
    addToCart(product);
    setModalProduct(product);
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div className="min-h-screen bg-background py-8 relative">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8 text-center">All Products</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <Card
              key={product.id}
              className="group cursor-pointer transition-smooth hover:shadow-lg border border-border hover:border-primary"
            >
              <div className="relative overflow-hidden rounded-t-lg">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {product.badge && (
                  <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground px-2 py-1 text-xs">
                    {product.badge}
                  </Badge>
                )}
                <Button
                  size="sm"
                  variant="outline"
                  className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition bg-white/90 backdrop-blur-sm"
                >
                  <Heart className="h-4 w-4" />
                </Button>
              </div>

              <CardContent className="p-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary" className="text-xs">{product.category}</Badge>
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 fill-accent text-accent" />
                      <span className="text-sm font-medium">{product.rating}</span>
                      <span className="text-xs text-muted-foreground">({product.reviewCount})</span>
                    </div>
                  </div>

                  <h4 className="font-semibold group-hover:text-primary transition">{product.name}</h4>

                  <div className="flex items-center space-x-2">
                    <span className="text-lg font-bold text-primary">${product.price}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-muted-foreground line-through">${product.originalPrice}</span>
                    )}
                  </div>

                  <div className="flex flex-col space-y-2 mt-3">
                    <Link to={`/product/${product.id}`}>
                      <Button className="w-full" size="sm">
                        <ShoppingCart className="h-4 w-4 mr-2" /> View Product
                      </Button>
                    </Link>

                    <Button className="w-full" size="sm" onClick={() => handleAddToCart(product)}>
                      <ShoppingCart className="h-4 w-4 mr-2" /> Add to Cart
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Modal */}
      {modalProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm transition-opacity">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-2xl w-96 transform transition-all scale-95 animate-fade-in">
            <button
              className="absolute top-3 right-3 text-muted-foreground hover:text-red-500"
              onClick={() => setModalProduct(null)}
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex flex-col items-center text-center">
              <img
                src={modalProduct.image}
                alt={modalProduct.name}
                className="w-24 h-24 object-cover rounded-lg mb-4 shadow-md"
              />
              <h2 className="text-2xl font-bold mb-2">Added to Cart!</h2>
              <p className="text-muted-foreground mb-4">{modalProduct.name} has been added to your cart.</p>

              <div className="flex justify-center space-x-3 w-full">
                <Link to="/cart" className="w-1/2">
                  <Button className="w-full" variant="default">Go to Cart</Button>
                </Link>
                <Button className="w-1/2" variant="outline" onClick={() => setModalProduct(null)}>
                  Continue Shopping
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;
