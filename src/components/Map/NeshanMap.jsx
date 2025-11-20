import React, { useEffect, useRef, useState } from 'react';
import { NeshanMap, NeshanMapRef } from '@neshan-maps-platform/react-openlayers';

const NESHAN_API_KEY = 'service.YOUR_API_KEY_HERE'; // کلید API خود را اینجا قرار دهید

const categoryIcons = {
  park: '🌳',
  restaurant: '🍽️',
  cafe: '☕',
  museum: '🏛️',
  shopping: '🛍️',
  nature: '🏞️',
};

const categoryColors = {
  park: '#4CAF50',
  restaurant: '#FF5722',
  cafe: '#795548',
  museum: '#9C27B0',
  shopping: '#FF9800',
  nature: '#00BCD4',
};

const MapComponent = ({ locations, onLocationClick, userLocation }) => {
  const mapRef = useRef(null);
  const [markers, setMarkers] = useState([]);

  useEffect(() => {
    if (!mapRef.current) return;

    const map = mapRef.current.map;
    
    // پاک کردن مارکرهای قبلی
    markers.forEach(marker => marker.remove());

    const newMarkers = [];

    // افزودن مارکر موقعیت کاربر
    if (userLocation) {
      const userMarker = new window.ol.Feature({
        geometry: new window.ol.geom.Point(
          window.ol.proj.fromLonLat([userLocation.lng, userLocation.lat])
        ),
      });

      const userStyle = new window.ol.style.Style({
        image: new window.ol.style.Circle({
          radius: 10,
          fill: new window.ol.style.Fill({ color: '#2196F3' }),
          stroke: new window.ol.style.Stroke({ color: 'white', width: 3 }),
        }),
      });

      userMarker.setStyle(userStyle);
      
      const userLayer = new window.ol.layer.Vector({
        source: new window.ol.source.Vector({ features: [userMarker] }),
      });

      map.addLayer(userLayer);
      newMarkers.push(userLayer);
    }

    // افزودن مارکرهای مکان‌ها
    locations.forEach((location) => {
      const marker = new window.ol.Feature({
        geometry: new window.ol.geom.Point(
          window.ol.proj.fromLonLat([location.longitude, location.latitude])
        ),
        data: location,
      });

      const markerStyle = new window.ol.style.Style({
        image: new window.ol.style.Circle({
          radius: 8,
          fill: new window.ol.style.Fill({
            color: categoryColors[location.category] || '#666',
          }),
          stroke: new window.ol.style.Stroke({ color: 'white', width: 2 }),
        }),
        text: new window.ol.style.Text({
          text: categoryIcons[location.category] || '📍',
          font: '16px sans-serif',
          offsetY: -20,
        }),
      });

      marker.setStyle(markerStyle);

      const markerLayer = new window.ol.layer.Vector({
        source: new window.ol.source.Vector({ features: [marker] }),
      });

      map.addLayer(markerLayer);
      newMarkers.push(markerLayer);
    });

    // رویداد کلیک روی نقشه
    map.on('singleclick', (evt) => {
      map.forEachFeatureAtPixel(evt.pixel, (feature) => {
        const locationData = feature.get('data');
        if (locationData && onLocationClick) {
          onLocationClick(locationData);
        }
      });
    });

    setMarkers(newMarkers);

    // مرکز نقشه
    if (userLocation) {
      map.getView().setCenter(
        window.ol.proj.fromLonLat([userLocation.lng, userLocation.lat])
      );
      map.getView().setZoom(13);
    }
  }, [locations, userLocation, onLocationClick]);

  return (
    <div style={{ width: '100%', height: '100%' }}>
      <NeshanMap
        ref={mapRef}
        options={{
          key: NESHAN_API_KEY,
          maptype: 'neshan',
          poi: true,
          traffic: false,
          center: [59.5656, 36.3134], // مشهد
          zoom: 12,
        }}
        onInit={(neshanMap) => {
          console.log('نقشه نشان آماده شد:', neshanMap);
        }}
      />
    </div>
  );
};

export default MapComponent;
