"use client";

import { APIProvider as GoogleMapsAPIProvider } from "@vis.gl/react-google-maps";

export function APIProvider({ children }: { children: React.ReactNode }) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-muted">
        <div className="text-center">
          <h2 className="text-lg font-semibold">Google Maps API Key Missing</h2>
          <p className="text-muted-foreground">
            Please add your Google Maps API key to .env.local to view the map.
          </p>
        </div>
      </div>
    );
  }

  return (
    <GoogleMapsAPIProvider apiKey={apiKey}>{children}</GoogleMapsAPIProvider>
  );
}
