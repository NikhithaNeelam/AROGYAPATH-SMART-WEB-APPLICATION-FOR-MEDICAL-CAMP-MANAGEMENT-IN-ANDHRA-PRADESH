
'use client';

import React, { useEffect, useRef, useState } from 'react';
import { TileLayer, Marker, Popup, useMap, FeatureGroup } from 'react-leaflet';
import type { Camp } from '@/lib/data';
import { Button } from '../ui/button';
import L, { icon, LatLngBounds } from 'leaflet';
import { Skeleton } from '../ui/skeleton';

// Custom hook to manage the map instance
function useCustomMap(containerRef: React.RefObject<HTMLDivElement>) {
  const [map, setMap] = useState<L.Map | null>(null);

  useEffect(() => {
    if (containerRef.current && !containerRef.current.hasChildNodes()) {
      const mapInstance = L.map(containerRef.current).setView(
        [16.506174, 80.648015],
        7
      );
      setMap(mapInstance);
    }
  }, [containerRef]);

  return map;
}

const statusColors = {
  completed: 'red',
  ongoing: 'blue',
  upcoming: 'green',
};

const createColoredIcon = (color: string) => {
  const iconHtml = `<svg viewBox="0 0 24 24" width="24" height="24" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" fill="${color}" stroke="white" stroke-width="2" />
  </svg>`;

  return icon({
    iconUrl: `data:image/svg+xml;base64,${btoa(iconHtml)}`,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12],
  });
};

const completedIcon = createColoredIcon(statusColors.completed);
const ongoingIcon = createColoredIcon(statusColors.ongoing);
const upcomingIcon = createColoredIcon(statusColors.upcoming);

const getIcon = (status: Camp['status']) => {
  switch (status) {
    case 'completed':
      return completedIcon;
    case 'ongoing':
      return ongoingIcon;
    case 'upcoming':
      return upcomingIcon;
  }
};

const MapUpdater = ({ camps }: { camps: Camp[] }) => {
  const map = useMap();
  useEffect(() => {
    if (camps && camps.length > 0) {
      const latitudes = camps.map(c => c.lat);
      const longitudes = camps.map(c => c.lng);
      const bounds = new LatLngBounds(
        [Math.min(...latitudes), Math.min(...longitudes)],
        [Math.max(...latitudes), Math.max(...longitudes)]
      );
      if (bounds.isValid()) {
        map.fitBounds(bounds, { padding: [50, 50] });
      }
    }
  }, [camps, map]);
  return null;
};

const MapContent = ({ camps }: { camps: Camp[] }) => {
  const map = useMap();

  useEffect(() => {
    const tileLayer = L.tileLayer(
      'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }
    );

    map.addLayer(tileLayer);

    return () => {
       map.removeLayer(tileLayer);
    };
  }, [map]);


  return (
    <>
      {camps.map(camp => (
        <Marker
          key={camp.id}
          position={[camp.lat, camp.lng]}
          icon={getIcon(camp.status)}
        >
          <Popup>
            <div className="p-1 min-w-48">
              <h3 className="font-bold text-md mb-1">{camp.name}</h3>
              <p className="text-sm text-muted-foreground">
                {camp.organization}
              </p>
              <p className="text-sm text-muted-foreground">
                Date: {new Date(camp.date).toLocaleDateString()}
              </p>
              <p className="text-sm text-muted-foreground capitalize">
                Status: {camp.status}
              </p>
              <Button size="sm" className="mt-2 w-full" variant="secondary">
                View Details
              </Button>
            </div>
          </Popup>
        </Marker>
      ))}
      <MapUpdater camps={camps} />
    </>
  );
};


export default function ArogyaMap({
  camps,
  loading,
}: {
  camps: Camp[];
  loading: boolean;
}) {
    const mapContainerRef = useRef<HTMLDivElement>(null);
    const map = useCustomMap(mapContainerRef);

    if (loading) {
        return <Skeleton className="w-full h-full" />;
    }

    if (!map) {
        return (
            <div
                ref={mapContainerRef}
                style={{ height: '100%', width: '100%', borderRadius: 'inherit' }}
            >
                <Skeleton className="w-full h-full" />
            </div>
        );
    }
    
    // We need a wrapper for Leaflet context
    const MapProvider = ({ children }: { children: React.ReactNode }) => {
        const MapContext = React.createContext<L.Map | null>(null);
        return (
            <MapContext.Provider value={map}>{children}</MapContext.Provider>
        );
    };

    return (
        <div ref={mapContainerRef} style={{ height: '100%', width: '100%', borderRadius: 'inherit' }}>
            <L.MapContext.Provider value={map}>
                <MapContent camps={camps} />
            </L.MapContext.Provider>
        </div>
    );
}

// Extend Leaflet's namespace for the context
declare module 'leaflet' {
  export const MapContext: React.Context<L.Map | null>;
}

// Polyfill the context if it doesn't exist
if (typeof L !== 'undefined' && !L.MapContext) {
  L.MapContext = React.createContext<L.Map | null>(null);
}
