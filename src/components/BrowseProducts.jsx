import React, { useState, useEffect } from 'react';
import { Search, Filter, Package, ShoppingCart } from 'lucide-react';
import ProductCard from './ProductCard';

const BrowseProducts = ({ buyerEmail, onCartUpdate }) => {
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const categories = ['all', 'Vegetables', 'Fruits', 'Grains', 'Pulses', 'Dairy', 'Organic Produce', 'Seeds', 'Other'];

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = () => {
    const allProducts = JSON.parse(localStorage.getItem('products') || '[]');
    // Only show available products
    const availableProducts = allProducts.filter(p => p.status === 'available');
    setProducts(availableProducts);
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filterCategory === 'all' || product.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const handleProductClick = (product) => {
    setSelectedProduct(product);
    setCurrentImageIndex(0);
  };

  const closeModal = () => {
    setSelectedProduct(null);
    setCurrentImageIndex(0);
  };

  const handleContact = (product) => {
    // Get farmer details
    const farmerKey = `farmer_${product.farmerEmail}`;
    const farmerData = JSON.parse(localStorage.getItem(farmerKey) || '{}');
    
    alert(
      `Contact Farmer:\n\n` +
      `Name: ${farmerData.name || 'N/A'}\n` +
      `Phone: ${farmerData.phone || 'N/A'}\n` +
      `Location: ${farmerData.location || 'N/A'}\n\n` +
      `You can reach out to discuss "${product.name}"`
    );
  };

  const addToCart = (product, quantity = 1) => {
    console.log('Adding to cart:', product.name, 'Buyer:', buyerEmail);
    
    if (!buyerEmail) {
      alert('Please login as a buyer to add items to cart');
      return;
    }

    const cart = JSON.parse(localStorage.getItem(`cart_${buyerEmail}`) || '[]');
    console.log('Current cart:', cart);
    
    // Check if product already in cart
    const existingItem = cart.find(item => item.product.id === product.id);
    
    if (existingItem) {
      // Update quantity
      const newQuantity = existingItem.quantity + quantity;
      if (newQuantity > product.quantity) {
        alert(`Only ${product.quantity} ${product.unit} available`);
        return;
      }
      existingItem.quantity = newQuantity;
      alert(`Updated ${product.name} quantity in cart!`);
    } else {
      // Add new item
      if (quantity > product.quantity) {
        alert(`Only ${product.quantity} ${product.unit} available`);
        return;
      }
      cart.push({ product, quantity });
      alert(`✓ ${product.name} added to cart successfully!`);
    }
    
    localStorage.setItem(`cart_${buyerEmail}`, JSON.stringify(cart));
    console.log('Cart saved to localStorage:', cart);
    if (onCartUpdate) onCartUpdate();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">Browse Products</h2>
        <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg font-semibold">
          {filteredProducts.length} Product{filteredProducts.length !== 1 ? 's' : ''} Available
        </span>
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-xl p-4 shadow-md border border-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-200 focus:outline-none"
            />
          </div>

          {/* Category Filter */}
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-200 focus:outline-none"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>
                  {cat === 'all' ? 'All Categories' : cat}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map(product => (
            <div key={product.id} className="relative group">
              <ProductCard
                product={product}
                onClick={() => handleProductClick(product)}
              />
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  addToCart(product, 1);
                }}
                className="absolute top-4 right-4 bg-blue-600 text-white p-2.5 rounded-full shadow-lg hover:bg-blue-700 hover:scale-110 transition-all z-10 opacity-0 group-hover:opacity-100"
                title="Add to Cart"
              >
                <ShoppingCart className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl p-12 text-center shadow-md border border-gray-200">
          <Package className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            {products.length === 0 ? 'No Products Available' : 'No Results Found'}
          </h3>
          <p className="text-gray-600">
            {products.length === 0 
              ? 'Check back later for fresh produce from farmers'
              : 'Try adjusting your search or filter criteria'
            }
          </p>
        </div>
      )}

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={closeModal}>
          <div className="bg-white rounded-2xl max-w-2xl w-full p-8 max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between mb-6">
              <div>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                  {selectedProduct.category}
                </span>
                <h2 className="text-3xl font-bold text-gray-800 mt-3">{selectedProduct.name}</h2>
              </div>
              <button
                onClick={closeModal}
                className="text-gray-400 hover:text-gray-600 text-2xl font-bold"
              >
                ×
              </button>
            </div>

            <div className="space-y-4">
              {/* Image Gallery */}
              {selectedProduct.images && selectedProduct.images.length > 0 && (
                <div>
                  <div className="relative h-64 bg-gray-100 rounded-lg overflow-hidden mb-3">
                    <img
                      src={selectedProduct.images[currentImageIndex]}
                      alt={selectedProduct.name}
                      className="w-full h-full object-contain"
                    />
                    {selectedProduct.images.length > 1 && (
                      <>
                        <button
                          onClick={() => setCurrentImageIndex((currentImageIndex - 1 + selectedProduct.images.length) % selectedProduct.images.length)}
                          className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70"
                        >
                          ←
                        </button>
                        <button
                          onClick={() => setCurrentImageIndex((currentImageIndex + 1) % selectedProduct.images.length)}
                          className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70"
                        >
                          →
                        </button>
                        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-70 text-white text-xs px-3 py-1 rounded-full">
                          {currentImageIndex + 1} / {selectedProduct.images.length}
                        </div>
                      </>
                    )}
                  </div>
                  {selectedProduct.images.length > 1 && (
                    <div className="flex gap-2 overflow-x-auto">
                      {selectedProduct.images.map((img, idx) => (
                        <img
                          key={idx}
                          src={img}
                          alt={`${selectedProduct.name} ${idx + 1}`}
                          onClick={() => setCurrentImageIndex(idx)}
                          className={`w-16 h-16 object-cover rounded cursor-pointer border-2 ${
                            idx === currentImageIndex ? 'border-green-500' : 'border-gray-200'
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}

              {selectedProduct.description && (
                <div>
                  <h3 className="font-semibold text-gray-700 mb-2">Description</h3>
                  <p className="text-gray-600">{selectedProduct.description}</p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Available Quantity</p>
                  <p className="text-2xl font-bold text-gray-800">{selectedProduct.quantity} {selectedProduct.unit}</p>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Price per {selectedProduct.unit}</p>
                  <p className="text-2xl font-bold text-green-600">₹{selectedProduct.price}</p>
                </div>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Harvest Date</p>
                <p className="font-semibold text-gray-800">
                  {new Date(selectedProduct.harvestDate).toLocaleDateString('en-IN', { 
                    day: 'numeric', 
                    month: 'long', 
                    year: 'numeric' 
                  })}
                </p>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => {
                    addToCart(selectedProduct, 1);
                    closeModal();
                  }}
                  className="flex-1 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-all flex items-center justify-center gap-2"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart
                </button>
                <button
                  onClick={() => handleContact(selectedProduct)}
                  className="flex-1 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-all"
                >
                  Contact Farmer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BrowseProducts;
