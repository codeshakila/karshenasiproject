import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Auth/Login';
import SignUp from './components/Auth/SignUp';
import ForgotPassword from './components/Auth/ForgotPassword';
import ResetPassword from './components/Auth/ResetPassword';
import ActivateAccount from './components/Auth/ActivateAccount';
import ProviderProfile from './pages/ProviderProfile';
import './styles/global.css';
import './styles/auth.css';
import './styles/layout.css';
import './styles/profile.css';
import Logout from './components/Auth/Logout';
import CustomerProfile from './pages/CustomerProfile';



function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/activate/:code" element={<ActivateAccount />} />
        <Route path="/profile/customer" element={<CustomerProfile />} />
        <Route path="/profile/provider" element={<ProviderProfile />} />
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/logout" element={<Logout />} />
      </Routes>
    </Router>
  );
}

export default App;
