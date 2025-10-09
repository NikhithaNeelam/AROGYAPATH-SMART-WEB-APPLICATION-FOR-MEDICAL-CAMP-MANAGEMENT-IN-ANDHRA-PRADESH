"use client";

import { useState } from "react";
import {
  Map,
  AdvancedMarker,
  InfoWindow,
  useAdvancedMarkerRef,
} from "@vis.gl/react-google-maps";
import type { Camp } from "@/lib/data";
import { Button } from "../ui/button";

const statusColors = {
  completed: "red",
  ongoing: "blue",
  upcoming: "green",
};

export default function ArogyaMap({ camps }: { camps: Camp[] }) {
  const [infowindowOpen, setInfowindowOpen] = useState(false);
  const [selectedCamp, setSelectedCamp] = useState<Camp | null>(null);
  const [markerRef, marker] = useAdvancedMarkerRef();

  const handleMarkerClick = (camp: Camp) => {
    setSelectedCamp(camp);
    setInfowindowOpen(true);
  };

  return (
    <Map
      style={{ width: "100%", height: "100%" }}
      defaultCenter={{ lat: 16.506174, lng: 80.648015 }} // Centered on Andhra Pradesh
      defaultZoom={7}
      gestureHandling={"greedy"}
      disableDefaultUI={true}
      mapId={"a3f2e82b412e1069"}
      className="rounded-lg"
    >
      {camps.map((camp) => (
        <AdvancedMarker
          key={camp.id}
          ref={markerRef}
          position={{ lat: camp.lat, lng: camp.lng }}
          onClick={() => handleMarkerClick(camp)}
        >
          <div
            className="h-5 w-5 rounded-full border-2 border-white shadow-md"
            style={{
              backgroundColor:
                statusColors[camp.status as keyof typeof statusColors],
            }}
          />
        </AdvancedMarker>
      ))}

      {infowindowOpen && selectedCamp && (
        <InfoWindow
          anchor={marker}
          onCloseClick={() => setInfowindowOpen(false)}
        >
          <div className="p-2 min-w-48">
            <h3 className="font-bold text-md mb-1">{selectedCamp.name}</h3>
            <p className="text-sm text-muted-foreground">
              {selectedCamp.organization}
            </p>
            <p className="text-sm text-muted-foreground">
              Date: {new Date(selectedCamp.date).toLocaleDateString()}
            </p>
            <p className="text-sm text-muted-foreground capitalize">
              Status: {selectedCamp.status}
            </p>
            <Button size="sm" className="mt-2 w-full" variant="secondary">
              View Details
            </Button>
          </div>
        </InfoWindow>
      )}
    </Map>
  );
}
