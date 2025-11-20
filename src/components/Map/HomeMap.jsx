import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import LocationCard from './LocationCard';
import 'leaflet/dist/leaflet.css';

// تعریف آیکون‌های سفارشی برای هر دسته
const createCustomIcon = (category) => {
  const iconColors = {
    park: '#4CAF50',
    restaurant: '#FF5722',
    cafe: '#795548',
    museum: '#9C27B0',
    cinema: '#E91E63',
    shopping: '#2196F3',
    default: '#607D8B'
  };

  const color = iconColors[category] || iconColors.default;

  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="
        background-color: ${color};
        width: 30px;
        height: 30px;
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        border: 2px solid white;
        box-shadow: 0 2px 5px rgba(0,0,0,0.3);
      ">
        <div style="
          transform: rotate(45deg);
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 14px;
        ">
          ${getCategoryEmoji(category)}
        </div>
      </div>
    `,
    iconSize: [30, 30],
    iconAnchor: [15, 30],
    popupAnchor: [0, -30]
  });
};

const getCategoryEmoji = (category) => {
  const emojis = {
    park: '🌳',
    restaurant: '🍽️',
    cafe: '☕',
    museum: '🏛️',
    cinema: '🎬',
    shopping: '🛍️'
  };
  return emojis[category] || '📍';
};

// کامپوننت برای مرکز کردن نقشه روی موقعیت کاربر
const CenterMap = ({ position }) => {
  const map = useMap();
  React.useEffect(() => {
    if (position) {
      map.setView(position, 13);
    }
  }, [position, map]);
  return null;
};

const HomeMap = ({ locations, userLocation, zoom = 13 }) => {
  const [selectedLocation, setSelectedLocation] = useState(null);

  const center = userLocation || { lat: 35.6892, lng: 51.3890 };

  return (
    <div className="map-container">
      <MapContainer
        center={[center.lat, center.lng]}
        zoom={zoom}
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <CenterMap position={userLocation ? [userLocation.lat, userLocation.lng] : null} />

        {/* نشانگر موقعیت کاربر */}
        {userLocation && (
          <Marker
            position={[userLocation.lat, userLocation.lng]}
            icon={L.divIcon({
              className: 'user-location-marker',
              html: `
                <div style="
                  background-color: #2196F3;
                  width: 20px;
                  height: 20px;
                  border-radius: 50%;
                  border: 3px solid white;
                  box-shadow: 0 0 10px rgba(33,150,243,0.5);
                "></div>
              `,
              iconSize: [20, 20],
              iconAnchor: [10, 10]
            })}
          >
            <Popup>
              <strong>موقعیت شما</strong>
            </Popup>
          </Marker>
        )}

        {/* نشانگرهای مکان‌های تفریحی */}
        {locations.map((location) => (
          <Marker
            key={location.id}
            position={[location.latitude, location.longitude]}
            icon={createCustomIcon(location.category)}
            eventHandlers={{
              click: () => setSelectedLocation(location)
            }}
          >
            <Popup maxWidth={300}>
              <LocationCard location={location} compact />
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* کارت جزئیات مکان انتخاب شده */}
      {selectedLocation && (
        <div className="location-detail-panel">
          <button
            className="close-panel"
            onClick={() => setSelectedLocation(null)}
          >
            ✕
          </button>
          <LocationCard location={selectedLocation} />
        </div>
      )}
    </div>
  );
};

export default HomeMap;
