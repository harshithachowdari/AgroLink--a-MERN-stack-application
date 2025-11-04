import React, { useState, useEffect, useCallback } from 'react';
import LandingPage from './components/LandingPage';
import SignUp from './components/SignUp';
import Login from './components/Login';
import ForgotPassword from './components/ForgotPassword';
import FarmerDashboard from './components/FarmerDashboard';
import BuyerDashboard from './components/BuyerDashboard';
import AdminDashboard from './components/AdminDashboard';

function App() {
  const [appState, setAppState] = useState({
    currentPage: 'landing',
    userData: null,
    isInitialLoad: true
  });

  // Handle navigation between pages
  const handleNavigate = useCallback((page) => {
    setAppState(prev => {
      const newState = { ...prev, currentPage: page };
      
      // Clear session if navigating to landing page
      if (page === 'landing') {
        localStorage.removeItem('currentUser');
        newState.userData = null;
      }

      // Load user data when navigating to dashboards
      if (page.endsWith('-dashboard')) {
        const currentUser = localStorage.getItem('currentUser');
        if (currentUser) {
          newState.userData = JSON.parse(currentUser).userData;
        }
      }
      
      return newState;
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Handle initial load
  useEffect(() => {
    setAppState(prev => ({
      ...prev,
      isInitialLoad: false,
      currentPage: 'landing'
    }));
  }, []);

  const { currentPage, userData } = appState;

  // Check authentication on page change
  useEffect(() => {
    const currentUser = localStorage.getItem('currentUser');
    
    // If trying to access dashboard without being logged in, redirect to login
    if (currentPage.endsWith('-dashboard') && !currentUser) {
      handleNavigate('login');
    }
  }, [currentPage, handleNavigate]);

  // Render the appropriate page based on current state
  const renderPage = () => {
    switch (currentPage) {
      case 'login':
        return <Login onNavigate={handleNavigate} />;
      case 'signup':
        return <SignUp onNavigate={handleNavigate} />;
      case 'farmer-dashboard':
        return <FarmerDashboard onNavigate={handleNavigate} userData={userData} />;
      case 'buyer-dashboard':
        return <BuyerDashboard onNavigate={handleNavigate} userData={userData} />;
      case 'admin-dashboard':
        return <AdminDashboard onNavigate={handleNavigate} userData={userData} />;
      case 'landing':
      default:
        return <LandingPage onNavigate={handleNavigate} />;
    }
  };

  return <div className="App">{renderPage()}</div>;
}

export default App;
