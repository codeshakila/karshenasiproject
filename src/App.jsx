import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import authService from "./services/authService";
import Login from "./components/Auth/Login";
import Home1 from "./pages/Home1";
import RankingTable from "./pages/RankingTable";
import SignUp from "./components/Auth/SignUp";
import ForgotPassword from "./components/Auth/ForgotPassword";
import ResetPassword from "./components/Auth/ResetPassword";
import ActivateAccount from "./components/Auth/ActivateAccount";
import ProviderProfile from "./components/Profile/ProviderProfile";
// import './styles/global.css';
// import './styles/auth.css';
// import './styles/layout.css';
// import './styles/profile.css';
import Logout from "./components/Auth/Logout";
import CustomerProfile from "./components/Profile/CustomerProfile";
import CreateLocation from "./pages/CreateLocation";
import MyLocations from "./pages/MyLocations";
import EditLocation from "./pages/EditLocation";
import Home from "./pages/Home";
// import Home from './pages/AboutUs';
import AboutUs from "./pages/AboutUs";
import Contact from "./pages/Contact";
import Locations from "./pages/Locations";
import Location from "./pages/Location";
import Explore from "./pages/Explore";
import Faves from "./pages/Faves";
import TravelHistory from "./pages/TravelHistory";
import TripPlan from "./pages/TripPlan";
import CreateEvent from "./pages/CreateEvent";
import NotFound from "./pages/NotFound";
import ErrorBoundary from "./components/Common/ErrorBoundary";

const ProtectedRoute = ({ children }) => {
  const location = useLocation();

  if (!authService.isAuthenticated()) {
    const nextPath = `${location.pathname}${location.search}`;
    return (
      <Navigate
        to={`/login?next=${encodeURIComponent(nextPath)}`}
        replace
        state={{
          authMessage: "برای دسترسی به این بخش ابتدا وارد حساب کاربری خود شوید.",
        }}
      />
    );
  }

  return children;
};

function App() {
  return (
    <ErrorBoundary>
    <Router>
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/landing" element={<Navigate to="/home" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/activate/:code" element={<ActivateAccount />} />
        <Route path="/profile/customer" element={<ProtectedRoute><CustomerProfile /></ProtectedRoute>} />
        <Route path="/profile/provider" element={<ProtectedRoute><ProviderProfile /></ProtectedRoute>} />
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/home1" element={<ProtectedRoute><Home1 /></ProtectedRoute>} />
        <Route path="/table" element={<ProtectedRoute><RankingTable /></ProtectedRoute>} />
        <Route path="/locations" element={<Locations />} />
        <Route path="/locations/:id" element={<Location />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/faves" element={<ProtectedRoute><Faves /></ProtectedRoute>} />
        <Route path="/travel-history" element={<ProtectedRoute><TravelHistory /></ProtectedRoute>} />
        <Route path="/trips" element={<ProtectedRoute><TripPlan /></ProtectedRoute>} />
        <Route path="/logout" element={<ProtectedRoute><Logout /></ProtectedRoute>} />
        <Route path="/createevent" element={<ProtectedRoute><CreateEvent /></ProtectedRoute>} />

        <Route path="/create-location" element={<ProtectedRoute><CreateLocation /></ProtectedRoute>} />
        <Route path="/my-locations" element={<ProtectedRoute><MyLocations /></ProtectedRoute>} />
        <Route path="/edit-location/:id" element={<ProtectedRoute><EditLocation /></ProtectedRoute>} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
    </ErrorBoundary>
  );
}

export default App;
