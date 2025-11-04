import React, { useState } from 'react';
import { Mail, Lock, Sprout, ShoppingCart, Shield } from 'lucide-react';

const Login = ({ onNavigate }) => {
  const [role, setRole] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [errors, setErrors] = useState({});

  const handleRoleChange = (selectedRole) => {
    setRole(selectedRole);
    setErrors({});
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!role) {
      alert('Please select a role (Farmer, Buyer, or Admin)');
      return;
    }

    if (validateForm()) {
      // Check if user exists in localStorage
      const userKey = `${role}_${formData.email}`;
      const storedUser = localStorage.getItem(userKey);
      
      if (!storedUser) {
        alert('User not found. Please sign up first.');
        return;
      }

      const userData = JSON.parse(storedUser);
      
      // Verify password (in real app, use proper authentication)
      if (userData.password !== formData.password) {
        setErrors({ password: 'Incorrect password' });
        return;
      }

      // Store current session
      localStorage.setItem('currentUser', JSON.stringify({
        role,
        email: formData.email,
        userData
      }));
      
      console.log('Login successful:', { role, email: formData.email });
      
      // Navigate to appropriate dashboard
      if (role === 'farmer') {
        onNavigate('farmer-dashboard');
      } else if (role === 'buyer') {
        onNavigate('buyer-dashboard');
      } else if (role === 'admin') {
        onNavigate('admin-dashboard');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome Back</h1>
          <p className="text-gray-600">Log in to your AgroLink account</p>
        </div>

        {/* Role Selection */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Select Your Role <span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => handleRoleChange('farmer')}
              className={`p-4 rounded-xl border-2 transition-all duration-200 flex flex-col items-center gap-2 ${
                role === 'farmer'
                  ? 'border-green-500 bg-green-50 shadow-md'
                  : 'border-gray-200 hover:border-green-300 hover:bg-green-50/50'
              }`}
            >
              <Sprout className={`w-8 h-8 ${role === 'farmer' ? 'text-green-600' : 'text-gray-400'}`} />
              <span className={`font-semibold ${role === 'farmer' ? 'text-green-700' : 'text-gray-600'}`}>
                Farmer
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleRoleChange('buyer')}
              className={`p-4 rounded-xl border-2 transition-all duration-200 flex flex-col items-center gap-2 ${
                role === 'buyer'
                  ? 'border-blue-500 bg-blue-50 shadow-md'
                  : 'border-gray-200 hover:border-blue-300 hover:bg-blue-50/50'
              }`}
            >
              <ShoppingCart className={`w-8 h-8 ${role === 'buyer' ? 'text-blue-600' : 'text-gray-400'}`} />
              <span className={`font-semibold ${role === 'buyer' ? 'text-blue-700' : 'text-gray-600'}`}>
                Buyer
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleRoleChange('admin')}
              className={`p-4 rounded-xl border-2 transition-all duration-200 flex flex-col items-center gap-2 ${
                role === 'admin'
                  ? 'border-purple-500 bg-purple-50 shadow-md'
                  : 'border-gray-200 hover:border-purple-300 hover:bg-purple-50/50'
              }`}
            >
              <Shield className={`w-8 h-8 ${role === 'admin' ? 'text-purple-600' : 'text-gray-400'}`} />
              <span className={`font-semibold ${role === 'admin' ? 'text-purple-700' : 'text-gray-600'}`}>
                Admin
              </span>
            </button>
          </div>
        </div>

        {/* Form */}
        {role && (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email Address <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:outline-none ${
                    errors.email ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-green-200'
                  }`}
                  placeholder="your.email@example.com"
                />
              </div>
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:outline-none ${
                    errors.password ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-green-200'
                  }`}
                  placeholder="Enter your password"
                />
              </div>
              {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
            </div>

            {/* Forgot Password Link */}
            <div className="text-right">
              <button
                type="button"
                onClick={() => onNavigate('forgot-password')}
                className="text-sm text-green-600 hover:text-green-700 font-medium"
              >
                Forgot Password?
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className={`w-full py-3 rounded-lg text-white font-semibold transition-all duration-200 shadow-lg hover:shadow-xl ${
                role === 'farmer'
                  ? 'bg-green-600 hover:bg-green-700'
                  : role === 'buyer'
                  ? 'bg-blue-600 hover:bg-blue-700'
                  : 'bg-purple-600 hover:bg-purple-700'
              }`}
            >
              Log In as {role === 'farmer' ? 'Farmer' : role === 'buyer' ? 'Buyer' : 'Admin'}
            </button>
          </form>
        )}

        {/* Footer */}
        <div className="mt-6 text-center text-sm text-gray-600">
          Don't have an account?{' '}
          <button
            onClick={() => onNavigate('signup')}
            className="text-green-600 hover:text-green-700 font-semibold"
          >
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
