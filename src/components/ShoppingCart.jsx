import React, { useState, useEffect } from 'react';
import { ShoppingCart as CartIcon, Trash2, Plus, Minus, Package, X } from 'lucide-react';

const ShoppingCart = ({ buyerEmail, onCheckout }) => {
  const [cartItems, setCartItems] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    loadCart();
    
    // Refresh cart every second to catch updates
    const interval = setInterval(loadCart, 1000);
    return () => clearInterval(interval);
  }, [buyerEmail]);

  const loadCart = () => {
    if (!buyerEmail) return;
    const cart = JSON.parse(localStorage.getItem(`cart_${buyerEmail}`) || '[]');
    setCartItems(cart);
  };

  const saveCart = (items) => {
    localStorage.setItem(`cart_${buyerEmail}`, JSON.stringify(items));
    setCartItems(items);
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeItem(productId);
      return;
    }

    const updatedCart = cartItems.map(item => {
      if (item.product.id === productId) {
        // Check if new quantity exceeds available quantity
        if (newQuantity > item.product.quantity) {
          alert(`Only ${item.product.quantity} ${item.product.unit} available`);
          return item;
        }
        return { ...item, quantity: newQuantity };
      }
      return item;
    });

    saveCart(updatedCart);
  };

  const removeItem = (productId) => {
    const updatedCart = cartItems.filter(item => item.product.id !== productId);
    saveCart(updatedCart);
    alert('Item removed from cart');
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      return total + (item.product.price * item.quantity);
    }, 0).toFixed(2);
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert('Your cart is empty');
      return;
    }
    onCheckout(cartItems);
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      {/* Cart Button - Always visible */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed top-20 right-6 bg-blue-600 text-white p-4 rounded-full shadow-2xl hover:bg-blue-700 transition-all z-50 hover:scale-110"
        title={`Cart (${totalItems} items)`}
      >
        <div className="relative">
          <CartIcon className="w-6 h-6" />
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full min-w-[24px] h-6 px-1 flex items-center justify-center animate-pulse">
              {totalItems}
            </span>
          )}
        </div>
      </button>
      
      {/* Cart Item Count Label */}
      {totalItems > 0 && (
        <div className="fixed top-36 right-6 bg-blue-600 text-white text-xs px-3 py-1 rounded-full shadow-lg z-50">
          {totalItems} {totalItems === 1 ? 'item' : 'items'}
        </div>
      )}

      {/* Cart Sidebar */}
      {isOpen && (
        <>
          {/* Overlay */}
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={() => setIsOpen(false)}
          />

          {/* Sidebar */}
          <div className="fixed right-0 top-0 h-full w-full md:w-96 bg-white shadow-2xl z-50 flex flex-col">
            {/* Header */}
            <div className="bg-blue-600 text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CartIcon className="w-6 h-6" />
                <h2 className="text-xl font-bold">Shopping Cart</h2>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white hover:bg-blue-700 rounded p-1"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-4">
              {cartItems.length === 0 ? (
                <div className="text-center py-12">
                  <Package className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                  <p className="text-gray-600 font-medium">Your cart is empty</p>
                  <p className="text-sm text-gray-500 mt-1">Add products to get started</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cartItems.map(item => (
                    <div key={item.product.id} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-800">{item.product.name}</h3>
                          <p className="text-sm text-gray-600">{item.product.category}</p>
                          <p className="text-sm font-medium text-green-600 mt-1">
                            ₹{item.product.price} per {item.product.unit}
                          </p>
                        </div>
                        <button
                          onClick={() => removeItem(item.product.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="bg-white border border-gray-300 rounded p-1 hover:bg-gray-100"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-12 text-center font-medium">
                            {item.quantity} {item.product.unit}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="bg-white border border-gray-300 rounded p-1 hover:bg-gray-100"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <span className="font-bold text-gray-800">
                          ₹{(item.product.price * item.quantity).toFixed(2)}
                        </span>
                      </div>

                      <p className="text-xs text-gray-500 mt-2">
                        Available: {item.product.quantity} {item.product.unit}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="border-t border-gray-200 p-4 bg-white">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg font-semibold text-gray-800">Total:</span>
                  <span className="text-2xl font-bold text-green-600">₹{calculateTotal()}</span>
                </div>
                <button
                  onClick={handleCheckout}
                  className="w-full py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-all shadow-lg"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </>
  );
};

export default ShoppingCart;
