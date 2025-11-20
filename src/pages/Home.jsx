import React, { useState, useEffect } from 'react';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';
import NeshanMap from '../components/Map/NeshanMap';
import SearchBar from '../components/Map/SearchBar';
import LocationCard from '../components/Map/LocationCard';
import locationService from '../services/locationService';
import '../styles/map.css';

const Home = () => {
  const [locations, setLocations] = useState([]);
  const [filteredLocations, setFilteredLocations] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [userLocation, setUserLocation] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLocations();
    getUserLocation();
  }, []);

  const fetchLocations = async () => {
    try {
      setLoading(true);
      const data = await locationService.getRecreationalLocations();
      setLocations(data);
      setFilteredLocations(data);
    } catch (error) {
      console.error('خطا در دریافت مکان‌ها:', error);
    } finally {
      setLoading(false);
    }
  };

  const getUserLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (error) => {
          console.warn('دسترسی به موقعیت مکانی رد شد:', error);
          // موقعیت پیش‌فرض: مشهد
          setUserLocation({ lat: 36.2974, lng: 59.6067 });
        }
      );
    } else {
      // موقعیت پیش‌فرض: مشهد
      setUserLocation({ lat: 36.2974, lng: 59.6067 });
    }
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    filterLocations(activeCategory, query);
  };

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    filterLocations(category, searchQuery);
  };

  const filterLocations = (category, query) => {
    let filtered = locations;

    if (category !== 'all') {
      filtered = filtered.filter((loc) => loc.category === category);
    }

    if (query) {
      filtered = filtered.filter(
        (loc) =>
          loc.name.toLowerCase().includes(query.toLowerCase()) ||
          (loc.description && loc.description.toLowerCase().includes(query.toLowerCase()))
      );
    }

    setFilteredLocations(filtered);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>در حال بارگذاری نقشه...</p>
      </div>
    );
  }

  return (
    <div className="home-page">
      <Header />
      
      <div className="map-wrapper">
        <SearchBar
          onSearch={handleSearch}
          onCategoryChange={handleCategoryChange}
          activeCategory={activeCategory}
        />

        <NeshanMap
          locations={filteredLocations}
          onLocationClick={setSelectedLocation}
          userLocation={userLocation}
        />

        {selectedLocation && (
          <LocationCard
            location={selectedLocation}
            onClose={() => setSelectedLocation(null)}
          />
        )}

        <div className="map-legend">
          <h4>راهنما</h4>
          {Object.entries({
            park: 'پارک',
            restaurant: 'رستوران',
            cafe: 'کافه',
            museum: 'موزه',
            shopping: 'خرید',
            nature: 'طبیعت',
          }).map(([key, label]) => (
            <div key={key} className="legend-item">
              <span className="legend-icon">{categoryIcons[key]}</span>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

const categoryIcons = {
  park: '🌳',
  restaurant: '🍽️',
  cafe: '☕',
  museum: '🏛️',
  shopping: '🛍️',
  nature: '🏞️',
};

export default Home;
