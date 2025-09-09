import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Plus, Minus, Trash, ArrowLeft, ShoppingCart } from "lucide-react";

type CartItem = {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
};

const Cart = () => {
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart") || "[]");
    setCart(storedCart);
  }, []);

  const updateCart = (newCart: CartItem[]) => {
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  const increment = (id: number) => {
    const updated = cart.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    );
    updateCart(updated);
  };

  const decrement = (id: number) => {
    const updated = cart.map((item) =>
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity - 1) } : item
    );
    updateCart(updated);
  };

  const removeItem = (id: number) => {
    const updated = cart.filter((item) => item.id !== id);
    updateCart(updated);
  };

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4">
        <h2 className="text-2xl font-bold mb-4">Your Cart is Empty</h2>
        <Link to="/">
          <Button>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Continue Shopping
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8">Your Cart</h1>

        <div className="space-y-4">
          {cart.map((item) => (
            <Card key={item.id} className="flex items-center p-4 hover:shadow-lg transition-smooth border border-border rounded-lg">
              <img
                src={item.image}
                alt={item.name}
                className="w-24 h-24 object-cover rounded-lg mr-4"
              />
              <CardContent className="flex-1 p-0">
                <h3 className="font-semibold text-lg">{item.name}</h3>
                <p className="text-muted-foreground">Price: ${item.price}</p>
                <div className="flex items-center space-x-2 mt-2">
                  <Button variant="outline" size="sm" onClick={() => decrement(item.id)}>-</Button>
                  <span className="px-2">{item.quantity}</span>
                  <Button variant="outline" size="sm" onClick={() => increment(item.id)}>+</Button>
                  <Button variant="ghost" size="sm" className="ml-4 text-red-500" onClick={() => removeItem(item.id)}>
                    <Trash />
                  </Button>
                </div>
              </CardContent>
              <span className="font-bold text-lg ml-4">${(item.price * item.quantity).toFixed(2)}</span>
            </Card>
          ))}
        </div>

        <Separator className="my-6" />

        <div className="flex justify-end items-center space-x-4">
          <span className="text-xl font-bold">Total: ${total.toFixed(2)}</span>
          <Button variant="secondary">
            <ShoppingCart className="h-5 w-5 mr-2" />
            Checkout
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
