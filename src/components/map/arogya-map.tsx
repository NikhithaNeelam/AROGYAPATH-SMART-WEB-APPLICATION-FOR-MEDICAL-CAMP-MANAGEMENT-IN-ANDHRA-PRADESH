
'use client';

import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import type { Camp } from '@/lib/data';
import { Button } from '../ui/button';
import L, { icon, LatLngBounds, LayerGroup } from 'leaflet';
import { Skeleton } from '../ui/skeleton';
import Link from 'next/link';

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


// This component will handle all the dynamic parts of the map (markers, popups, bounds)
// It can be re-rendered safely without re-initializing the MapContainer.
const MapContent = ({ camps }: { camps: Camp[] }) => {
  const map = useMap();
  const markerLayer = useRef<LayerGroup>(new L.LayerGroup());

  useEffect(() => {
    // Add the layer group to the map
    markerLayer.current.addTo(map);

    // Clean up the layer group on unmount
    return () => {
        markerLayer.current.removeFrom(map);
    };
  }, [map]);


  useEffect(() => {
    // Clear existing markers
    markerLayer.current.clearLayers();

    // Add new markers
    camps.forEach(camp => {
      const marker = L.marker([camp.lat, camp.lng], { icon: getIcon(camp.status) });
      const popupContent = `
        <div class="p-1 min-w-[192px]">
            <h3 class="font-bold text-md mb-1">${camp.name}</h3>
            <p class="text-sm text-muted-foreground">${camp.organization}</p>
            <p class="text-sm text-muted-foreground">Date: ${new Date(camp.date).toLocaleDateString()}</p>
            <p class="text-sm text-muted-foreground capitalize">Status: ${camp.status}</p>
            <a href="/camps/${camp.id}" class="mt-2 inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-secondary text-secondary-foreground hover:bg-secondary/80 h-9 px-3 w-full">View Details</a>
        </div>
      `;
      marker.bindPopup(popupContent);
      marker.addTo(markerLayer.current);
    });

    // Update map bounds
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
    } else {
      map.setView([16.506174, 80.648015], 7);
    }
  }, [camps, map]);

  return null; // This component does not render any JSX itself.
};

export default function ArogyaMap({
  camps,
  loading,
}: {
  camps: Camp[];
  loading: boolean;
}) {
  if (loading) {
    return <Skeleton className="w-full h-full" />;
  }
  
  if (typeof window === 'undefined') {
    return <Skeleton className="w-full h-full" />;
  }

  return (
    <MapContainer
      center={[16.506174, 80.648015]}
      zoom={7}
      scrollWheelZoom={true}
      style={{ height: '100%', width: '100%', borderRadius: 'inherit' }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapContent camps={camps} />
    </MapContainer>
  );
}
