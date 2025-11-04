import React, { useState } from 'react';
import { MapPin, Phone, CreditCard, CheckCircle } from 'lucide-react';

const Checkout = ({ cartItems, buyerData, onOrderPlaced, onCancel }) => {
  const [deliveryAddress, setDeliveryAddress] = useState(buyerData?.location || '');
  const [phone, setPhone] = useState(buyerData?.phone || '');
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [notes, setNotes] = useState('');

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      return total + (item.product.price * item.quantity);
    }, 0).toFixed(2);
  };

  const handlePlaceOrder = () => {
    if (!deliveryAddress.trim()) {
      alert('Please enter delivery address');
      return;
    }

    if (!phone.trim()) {
      alert('Please enter phone number');
      return;
    }

    // Create order for each unique farmer
    const farmerOrders = {};
    
    cartItems.forEach(item => {
      const farmerEmail = item.product.farmerEmail;
      if (!farmerOrders[farmerEmail]) {
        farmerOrders[farmerEmail] = {
          items: [],
          total: 0
        };
      }
      farmerOrders[farmerEmail].items.push(item);
      farmerOrders[farmerEmail].total += item.product.price * item.quantity;
    });

    // Create orders
    const orders = Object.keys(farmerOrders).map(farmerEmail => {
      const orderData = farmerOrders[farmerEmail];
      return {
        id: `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        buyerEmail: buyerData.email,
        buyerName: buyerData.name,
        farmerEmail: farmerEmail,
        items: orderData.items,
        total: orderData.total.toFixed(2),
        deliveryAddress,
        phone,
        paymentMethod,
        notes,
        status: 'pending',
        createdAt: new Date().toISOString()
      };
    });

    // Save orders to localStorage
    const existingOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    const allOrders = [...existingOrders, ...orders];
    localStorage.setItem('orders', JSON.stringify(allOrders));

    // Update product quantities
    cartItems.forEach(item => {
      const allProducts = JSON.parse(localStorage.getItem('products') || '[]');
      const updatedProducts = allProducts.map(p => {
        if (p.id === item.product.id) {
          const newQuantity = p.quantity - item.quantity;
          return {
            ...p,
            quantity: newQuantity,
            status: newQuantity <= 0 ? 'sold' : 'available'
          };
        }
        return p;
      });
      localStorage.setItem('products', JSON.stringify(updatedProducts));
    });

    // Clear cart
    localStorage.setItem(`cart_${buyerData.email}`, '[]');

    onOrderPlaced(orders);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white p-6">
          <h2 className="text-2xl font-bold">Checkout</h2>
          <p className="text-green-100 mt-1">Complete your order</p>
        </div>

        <div className="p-6 space-y-6">
          {/* Order Summary */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Order Summary</h3>
            <div className="bg-gray-50 rounded-lg p-4 space-y-3">
              {cartItems.map(item => (
                <div key={item.product.id} className="flex justify-between items-center">
                  <div>
                    <p className="font-medium text-gray-800">{item.product.name}</p>
                    <p className="text-sm text-gray-600">
                      {item.quantity} {item.product.unit} × ₹{item.product.price}
                    </p>
                  </div>
                  <p className="font-semibold text-gray-800">
                    ₹{(item.product.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
              <div className="border-t border-gray-200 pt-3 mt-3">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-800">Total:</span>
                  <span className="text-2xl font-bold text-green-600">₹{calculateTotal()}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Delivery Details */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Delivery Details</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  <MapPin className="inline w-4 h-4 mr-1" />
                  Delivery Address <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  rows="3"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-200 focus:outline-none"
                  placeholder="Enter full delivery address"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  <Phone className="inline w-4 h-4 mr-1" />
                  Contact Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-200 focus:outline-none"
                  placeholder="Enter phone number"
                />
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">
              <CreditCard className="inline w-5 h-5 mr-1" />
              Payment Method
            </h3>
            <div className="space-y-2">
              <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-green-300 transition-all">
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={paymentMethod === 'cod'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="mr-3"
                />
                <div>
                  <p className="font-medium text-gray-800">Cash on Delivery</p>
                  <p className="text-sm text-gray-600">Pay when you receive the order</p>
                </div>
              </label>

              <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-green-300 transition-all">
                <input
                  type="radio"
                  name="payment"
                  value="online"
                  checked={paymentMethod === 'online'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="mr-3"
                />
                <div>
                  <p className="font-medium text-gray-800">Online Payment</p>
                  <p className="text-sm text-gray-600">UPI / Card / Net Banking</p>
                </div>
              </label>
            </div>
          </div>

          {/* Additional Notes */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Additional Notes (Optional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows="2"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-200 focus:outline-none"
              placeholder="Any special instructions..."
            />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              onClick={handlePlaceOrder}
              className="flex-1 flex items-center justify-center gap-2 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-all shadow-lg"
            >
              <CheckCircle className="w-5 h-5" />
              Place Order
            </button>
            <button
              onClick={onCancel}
              className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-all"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
