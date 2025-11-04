import React, { useState, useEffect } from 'react';
import { User, Mail, Phone, MapPin, ShoppingCart, LogOut, Edit2, Save, X, Package, Search, Heart, Settings } from 'lucide-react';
import BrowseProducts from './BrowseProducts';
import ShoppingCartComponent from './ShoppingCart';
import Checkout from './Checkout';
import BuyerOrders from './BuyerOrders';

const BuyerDashboard = ({ onNavigate, userData }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [availableProductsCount, setAvailableProductsCount] = useState(0);
  const [cartItems, setCartItems] = useState([]);
  const [showCheckout, setShowCheckout] = useState(false);
  const [profileData, setProfileData] = useState({
    name: userData?.name || '',
    email: userData?.email || '',
    phone: userData?.phone || '',
    location: userData?.location || ''
  });
  const [tempProfileData, setTempProfileData] = useState({ ...profileData });

  useEffect(() => {
    // Load saved profile data from localStorage if available
    const savedProfile = localStorage.getItem(`buyer_${userData?.email}`);
    if (savedProfile) {
      const parsed = JSON.parse(savedProfile);
      setProfileData(parsed);
      setTempProfileData(parsed);
    }
    loadProductsCount();
    loadCart();
  }, [userData]);

  const loadProductsCount = () => {
    const allProducts = JSON.parse(localStorage.getItem('products') || '[]');
    const available = allProducts.filter(p => p.status === 'available');
    setAvailableProductsCount(available.length);
  };

  const loadCart = () => {
    const cart = JSON.parse(localStorage.getItem(`cart_${userData?.email}`) || '[]');
    setCartItems(cart);
  };

  const handleCheckout = (items) => {
    setCartItems(items);
    setShowCheckout(true);
  };

  const handleOrderPlaced = (orders) => {
    setShowCheckout(false);
    setCartItems([]);
    loadCart();
    loadProductsCount();
    alert(`Order placed successfully!\n${orders.length} order(s) created.`);
    setActiveTab('orders');
  };

  const handleCheckoutCancel = () => {
    setShowCheckout(false);
  };

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      onNavigate('landing');
    }
  };

  const handleEditProfile = () => {
    setIsEditingProfile(true);
    setTempProfileData({ ...profileData });
  };

  const handleCancelEdit = () => {
    setIsEditingProfile(false);
    setTempProfileData({ ...profileData });
  };

  const handleSaveProfile = () => {
    setProfileData(tempProfileData);
    localStorage.setItem(`buyer_${userData?.email}`, JSON.stringify(tempProfileData));
    setIsEditingProfile(false);
    alert('Profile updated successfully!');
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setTempProfileData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const renderOverview = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Welcome, {profileData.name}!</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Stats Cards */}
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm">Total Orders</p>
              <p className="text-3xl font-bold mt-1">0</p>
              <p className="text-blue-100 text-sm mt-1">Completed</p>
            </div>
            <ShoppingCart className="w-12 h-12 text-blue-100" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm">Active Orders</p>
              <p className="text-3xl font-bold mt-1">0</p>
              <p className="text-purple-100 text-sm mt-1">In Progress</p>
            </div>
            <Package className="w-12 h-12 text-purple-100" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-pink-100 text-sm">Wishlist Items</p>
              <p className="text-3xl font-bold mt-1">0</p>
              <p className="text-pink-100 text-sm mt-1">Saved</p>
            </div>
            <Heart className="w-12 h-12 text-pink-100" />
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button 
            onClick={() => setActiveTab('browse-products')}
            className="flex items-center gap-3 p-4 bg-blue-50 hover:bg-blue-100 rounded-lg border-2 border-blue-200 transition-all"
          >
            <Search className="w-6 h-6 text-blue-600" />
            <div className="text-left">
              <p className="font-semibold text-gray-800">Browse Products</p>
              <p className="text-sm text-gray-600">{availableProductsCount} products available</p>
            </div>
          </button>
          <button 
            onClick={() => setActiveTab('orders')}
            className="flex items-center gap-3 p-4 bg-purple-50 hover:bg-purple-100 rounded-lg border-2 border-purple-200 transition-all"
          >
            <Package className="w-6 h-6 text-purple-600" />
            <div className="text-left">
              <p className="font-semibold text-gray-800">View Orders</p>
              <p className="text-sm text-gray-600">Track your purchases</p>
            </div>
          </button>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Recent Activity</h3>
        <div className="text-center py-8 text-gray-500">
          <Package className="w-16 h-16 mx-auto mb-3 text-gray-300" />
          <p>No recent activity yet</p>
          <p className="text-sm mt-1">Start browsing products to see your activity here</p>
        </div>
      </div>
    </div>
  );

  const renderProfile = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">Your Profile</h2>
        {!isEditingProfile && (
          <button
            onClick={handleEditProfile}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all"
          >
            <Edit2 className="w-4 h-4" />
            Edit Profile
          </button>
        )}
        {isEditingProfile && (
          <div className="flex gap-2">
            <button
              onClick={handleSaveProfile}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all"
            >
              <Save className="w-4 h-4" />
              Save
            </button>
            <button
              onClick={handleCancelEdit}
              className="flex items-center gap-2 px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-all"
            >
              <X className="w-4 h-4" />
              Cancel
            </button>
          </div>
        )}
      </div>

      <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-200">
        <div className="flex items-center gap-6 mb-8 pb-6 border-b border-gray-200">
          <div className="relative group">
            {profileData.profilePicture ? (
              <img
                src={profileData.profilePicture}
                alt={profileData.name}
                className="w-24 h-24 rounded-full object-cover border-4 border-blue-500"
              />
            ) : (
              <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white text-3xl font-bold">
                {profileData.name.charAt(0).toUpperCase()}
              </div>
            )}
            {isEditingProfile && (
              <label className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 rounded-full opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity">
                <span className="text-white text-xs">Change</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onloadend = () => {
                        setTempProfileData(prev => ({ ...prev, profilePicture: reader.result }));
                      };
                      reader.readAsDataURL(file);
                    }
                  }}
                />
              </label>
            )}
          </div>
          <div>
            <h3 className="text-2xl font-bold text-gray-800">{profileData.name}</h3>
            <p className="text-gray-600">Buyer</p>
            <p className="text-sm text-gray-500 mt-1">{profileData.location}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Full Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <User className="inline w-4 h-4 mr-2 text-gray-500" />
              Full Name
            </label>
            {isEditingProfile ? (
              <input
                type="text"
                name="name"
                value={tempProfileData.name}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-200 focus:outline-none"
              />
            ) : (
              <p className="text-gray-800 font-medium px-4 py-2 bg-gray-50 rounded-lg">{profileData.name}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Mail className="inline w-4 h-4 mr-2 text-gray-500" />
              Email Address
            </label>
            <p className="text-gray-800 font-medium px-4 py-2 bg-gray-50 rounded-lg">{profileData.email}</p>
            <p className="text-xs text-gray-500 mt-1">Email cannot be changed</p>
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Phone className="inline w-4 h-4 mr-2 text-gray-500" />
              Phone Number
            </label>
            {isEditingProfile ? (
              <input
                type="tel"
                name="phone"
                value={tempProfileData.phone}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-200 focus:outline-none"
              />
            ) : (
              <p className="text-gray-800 font-medium px-4 py-2 bg-gray-50 rounded-lg">{profileData.phone}</p>
            )}
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <MapPin className="inline w-4 h-4 mr-2 text-gray-500" />
              Location
            </label>
            {isEditingProfile ? (
              <input
                type="text"
                name="location"
                value={tempProfileData.location}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-200 focus:outline-none"
              />
            ) : (
              <p className="text-gray-800 font-medium px-4 py-2 bg-gray-50 rounded-lg">{profileData.location}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ShoppingCart className="w-8 h-8 text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-800">AgroLink - Buyer Portal</h1>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex gap-8">
            <button
              onClick={() => setActiveTab('overview')}
              className={`py-4 px-2 border-b-2 font-medium transition-all ${
                activeTab === 'overview'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('browse-products')}
              className={`py-4 px-2 border-b-2 font-medium transition-all ${
                activeTab === 'browse-products'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Browse Products
            </button>
            <button
              onClick={() => setActiveTab('orders')}
              className={`py-4 px-2 border-b-2 font-medium transition-all ${
                activeTab === 'orders'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              My Orders
            </button>
            <button
              onClick={() => setActiveTab('profile')}
              className={`py-4 px-2 border-b-2 font-medium transition-all ${
                activeTab === 'profile'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Profile
            </button>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {showCheckout ? (
          <Checkout 
            cartItems={cartItems}
            buyerData={userData}
            onOrderPlaced={handleOrderPlaced}
            onCancel={handleCheckoutCancel}
          />
        ) : (
          <>
            {activeTab === 'overview' && renderOverview()}
            {activeTab === 'browse-products' && (
              <BrowseProducts 
                buyerEmail={userData?.email}
                onCartUpdate={loadCart}
              />
            )}
            {activeTab === 'orders' && <BuyerOrders buyerEmail={userData?.email} />}
            {activeTab === 'profile' && renderProfile()}
          </>
        )}
      </main>

      {/* Shopping Cart Floating Button */}
      {!showCheckout && (
        <ShoppingCartComponent 
          buyerEmail={userData?.email}
          onCheckout={handleCheckout}
        />
      )}
    </div>
  );
};

export default BuyerDashboard;
