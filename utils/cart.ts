// Get cart from localStorage
export const getCart = () => {
  if (typeof window === "undefined") return [];
  const cart = localStorage.getItem("cart");
  return cart ? JSON.parse(cart) : [];
};

// Save cart to localStorage
export const saveCart = (cart: any[]) => {
  localStorage.setItem("cart", JSON.stringify(cart));
};

// Add item to cart
export const addToCart = (product: any, quantity = 1) => {
  const cart = getCart();
  const existing = cart.find((item: any) => item.id === product.id);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ ...product, quantity });
  }
  saveCart(cart);
};

// Remove item from cart
export const removeFromCart = (productId: number) => {
  const cart = getCart();
  const updated = cart.filter((item: any) => item.id !== productId);
  saveCart(updated);
};

// Clear cart
export const clearCart = () => {
  localStorage.removeItem("cart");
};
