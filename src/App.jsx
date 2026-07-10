import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Login from "./components/Auth/Login";
import Home1 from "./pages/Home1";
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
import authService from "./services/authService";
import MyLocations from "./pages/MyLocations";
import EditLocation from "./pages/EditLocation";
import LandingPage from "./pages/LandingPage";
import Home from "./pages/Home";
// import Home from './pages/AboutUs';
import AboutUs from "./pages/AboutUs";
import Contact from "./pages/Contact";
import Locations from "./pages/Locations";
import Location from "./pages/Location";
import Explore from "./pages/Explore";
import Faves from "./pages/Faves";
import TravelHistory from "./pages/TravelHistory";
import CreateEvent from "./pages/CreateEvent";
import NotFound from "./pages/NotFound";
import ErrorBoundary from "./components/Common/ErrorBoundary";
const PrivateRoute = ({ children }) => {
  return authService.isAuthenticated() ? children : <Navigate to="/landing" />;
};

function App() {
  return (
    <ErrorBoundary>
    <Router>
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/landing" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/activate/:code" element={<ActivateAccount />} />
        <Route path="/profile/customer" element={<CustomerProfile />} />
        <Route path="/profile/provider" element={<ProviderProfile />} />
        <Route path="/" element={<Navigate to="/landing" replace />} />
        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/home1" element={<Home1 />} />
        <Route path="/locations" element={<Locations />} />
        <Route path="/locations/:id" element={<Location />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/faves" element={<Faves />} />
        <Route path="/travel-history" element={<TravelHistory />} />
        <Route path="/logout" element={<Logout />} />
        <Route path="/createevent" element={<CreateEvent />} />

        <Route
          path="/create-location"
          element={
            <PrivateRoute>
              <CreateLocation />
            </PrivateRoute>
          }
        />

        <Route
          path="/my-locations"
          element={
            <PrivateRoute>
              <MyLocations />
            </PrivateRoute>
          }
        />

        <Route
          path="/edit-location"
          element={
            <PrivateRoute>
              <EditLocation />
            </PrivateRoute>
          }
        />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
    </ErrorBoundary>
  );
}

export default App;