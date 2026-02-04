
import React, { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import { Mic, Search, Navigation } from 'lucide-react';
import { VoiceButton } from '../../components/VoiceButton';
import { useAccessibility } from '../../context/AccessibilityContext';

// NOTE: Use a placeholder token or your own. 
// For production, this should be an environment variable.
const MAPBOX_TOKEN = 'pk.eyJ1IjoiYWNjZXNzY2l0eS1kZW1vIiwiYSI6ImNsaTM5Y3VjZTAxamIzam1wdXJleWwwY3EifQ.example';

export const MapPage: React.FC = () => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const { speak } = useAccessibility();

  useEffect(() => {
    if (!mapContainer.current) return;

    mapboxgl.accessToken = MAPBOX_TOKEN;
    
    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/dark-v11',
      center: [-74.006, 40.7128], // Default to NYC
      zoom: 14,
      pitch: 45
    });

    map.current.on('load', () => {
      // Add a mock "Safe Route" (Blue Line)
      map.current?.addSource('safe-route', {
        type: 'geojson',
        data: {
          type: 'Feature',
          properties: {},
          geometry: {
            type: 'LineString',
            coordinates: [
              [-74.006, 40.7128],
              [-74.008, 40.714],
              [-74.01, 40.715]
            ]
          }
        }
      });

      map.current?.addLayer({
        id: 'safe-route-layer',
        type: 'line',
        source: 'safe-route',
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: { 'line-color': '#3b82f6', 'line-width': 10 }
      });

      // Add mock Hazards
      const hazards = [
        { coords: [-74.007, 40.7135], type: 'Broken Sidewalk' },
        { coords: [-74.009, 40.7145], type: 'Construction - No Ramp' }
      ];

      hazards.forEach(h => {
        const el = document.createElement('div');
        el.className = 'w-10 h-10 bg-[#fbbf24] rounded-full flex items-center justify-center border-4 border-black cursor-pointer';
        el.innerHTML = '<span style="font-size: 20px;">⚠️</span>';
        el.onclick = () => speak(`Warning: ${h.type} ahead`);
        
        new mapboxgl.Marker(el)
          .setLngLat(h.coords as [number, number])
          .addTo(map.current!);
      });
    });

    return () => map.current?.remove();
  }, []);

  const handleVoiceSearch = () => {
    setIsRecording(true);
    speak("Listening for destination...");
    setTimeout(() => {
      setIsRecording(false);
      speak("Searching for Central Park. Route found. Accessible paths only.");
    }, 2000);
  };

  return (
    <div className="w-full h-full relative">
      <div ref={mapContainer} className="w-full h-full" />
      
      {/* Search Bar Overlay */}
      <div className="absolute top-4 left-4 right-4 flex flex-col gap-2">
        <div className="flex bg-[#121212] rounded-2xl border-4 border-[#3b82f6] overflow-hidden shadow-2xl">
          <input 
            type="text" 
            placeholder="Where do you want to go?" 
            className="flex-1 bg-transparent px-6 py-4 text-xl outline-none text-white"
          />
          <VoiceButton 
            label="Voice Search" 
            variant="ghost" 
            className="px-4"
            onClick={handleVoiceSearch}
          >
            <Mic className={isRecording ? 'text-red-500 animate-pulse' : 'text-[#fbbf24]'} size={32} />
          </VoiceButton>
        </div>
      </div>

      {/* Recenter Button */}
      <div className="absolute bottom-6 right-6">
        <VoiceButton 
          label="Recenter Map" 
          variant="primary" 
          className="rounded-full w-20 h-20 shadow-2xl"
          onClick={() => map.current?.flyTo({ center: [-74.006, 40.7128], zoom: 15 })}
        >
          <Navigation size={40} />
        </VoiceButton>
      </div>
    </div>
  );
};
