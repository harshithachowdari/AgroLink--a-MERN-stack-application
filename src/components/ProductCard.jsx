import React from 'react';
import { Package, MapPin, Calendar, DollarSign, Edit2, Trash2 } from 'lucide-react';

const ProductCard = ({ product, showActions = false, onEdit, onDelete, onClick }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Vegetables': 'bg-green-100 text-green-700',
      'Fruits': 'bg-red-100 text-red-700',
      'Grains': 'bg-yellow-100 text-yellow-700',
      'Pulses': 'bg-orange-100 text-orange-700',
      'Dairy': 'bg-blue-100 text-blue-700',
      'Organic Produce': 'bg-emerald-100 text-emerald-700',
      'Seeds': 'bg-amber-100 text-amber-700',
      'Other': 'bg-gray-100 text-gray-700'
    };
    return colors[category] || colors['Other'];
  };

  return (
    <div 
      className={`bg-white rounded-xl overflow-hidden shadow-md border border-gray-200 hover:shadow-xl transition-all ${
        onClick ? 'cursor-pointer' : ''
      }`}
      onClick={onClick}
    >
      {/* Product Image */}
      {product.images && product.images.length > 0 ? (
        <div className="relative h-48 bg-gray-100">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          {product.images.length > 1 && (
            <span className="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded">
              +{product.images.length - 1} more
            </span>
          )}
        </div>
      ) : (
        <div className="h-48 bg-gradient-to-br from-green-100 to-blue-100 flex items-center justify-center">
          <Package className="w-16 h-16 text-gray-400" />
        </div>
      )}

      <div className="p-5">
        {/* Header with category badge */}
        <div className="flex items-start justify-between mb-3">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(product.category)}`}>
            {product.category}
          </span>
          {product.status === 'available' && (
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
              Available
            </span>
          )}
        </div>

        {/* Product Name */}
        <h3 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h3>

      {/* Description */}
      {product.description && (
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {product.description}
        </p>
      )}

      {/* Product Details */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center text-sm text-gray-700">
          <Package className="w-4 h-4 mr-2 text-gray-500" />
          <span className="font-medium">{product.quantity} {product.unit}</span>
        </div>

        <div className="flex items-center text-sm text-gray-700">
          <DollarSign className="w-4 h-4 mr-2 text-gray-500" />
          <span className="font-medium">₹{product.price} per {product.unit}</span>
        </div>

        <div className="flex items-center text-sm text-gray-700">
          <Calendar className="w-4 h-4 mr-2 text-gray-500" />
          <span>{formatDate(product.harvestDate)}</span>
        </div>
      </div>

      {/* Actions (for farmer's own products) */}
      {showActions && (
        <div className="flex gap-2 pt-3 border-t border-gray-200">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEdit(product);
            }}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-all"
          >
            <Edit2 className="w-4 h-4" />
            <span className="font-medium">Edit</span>
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(product);
            }}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-all"
          >
            <Trash2 className="w-4 h-4" />
            <span className="font-medium">Delete</span>
          </button>
        </div>
      )}

        {/* Buyer view - Add to Cart or Contact */}
        {!showActions && onClick && (
          <button
            onClick={onClick}
            className="w-full mt-3 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-all"
          >
            View Details
          </button>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
