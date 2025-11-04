import React, { useState, useEffect } from 'react';
import { Package, Search } from 'lucide-react';
import ProductCard from './ProductCard';

const MyProducts = ({ farmerEmail }) => {
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  const categories = ['all', 'Vegetables', 'Fruits', 'Grains', 'Pulses', 'Dairy', 'Organic Produce', 'Seeds', 'Other'];

  useEffect(() => {
    loadProducts();
  }, [farmerEmail]);

  const loadProducts = () => {
    const allProducts = JSON.parse(localStorage.getItem('products') || '[]');
    const myProducts = allProducts.filter(p => p.farmerEmail === farmerEmail);
    setProducts(myProducts);
  };

  const handleEdit = (product) => {
    // For now, just show an alert. You can implement edit modal later
    alert(`Edit functionality coming soon!\nProduct: ${product.name}`);
  };

  const handleDelete = (product) => {
    if (window.confirm(`Are you sure you want to delete "${product.name}"?`)) {
      const allProducts = JSON.parse(localStorage.getItem('products') || '[]');
      const updatedProducts = allProducts.filter(p => p.id !== product.id);
      localStorage.setItem('products', JSON.stringify(updatedProducts));
      loadProducts();
      alert('Product deleted successfully!');
    }
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filterCategory === 'all' || product.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">My Products</h2>
        <span className="px-4 py-2 bg-green-100 text-green-700 rounded-lg font-semibold">
          {products.length} Product{products.length !== 1 ? 's' : ''}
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
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-200 focus:outline-none"
            />
          </div>

          {/* Category Filter */}
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-200 focus:outline-none"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {cat === 'all' ? 'All Categories' : cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              showActions={true}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl p-12 text-center shadow-md border border-gray-200">
          <Package className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            {products.length === 0 ? 'No Products Yet' : 'No Results Found'}
          </h3>
          <p className="text-gray-600 mb-4">
            {products.length === 0 
              ? 'Start by adding your first product to the marketplace'
              : 'Try adjusting your search or filter criteria'
            }
          </p>
        </div>
      )}
    </div>
  );
};

export default MyProducts;
