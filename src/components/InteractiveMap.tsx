import { useState } from "react";
import { ComposableMap, Geographies, Geography, Marker } from "react-simple-maps";
import { motion } from "framer-motion";

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

type Loc = { name: string; coords: [number, number]; clients: number; flag: string };

const locations: Loc[] = [
  { name: "Berlin, Germany", coords: [13.405, 52.52], clients: 120, flag: "🇩🇪" },
  { name: "Amsterdam, Netherlands", coords: [4.9041, 52.3676], clients: 64, flag: "🇳🇱" },
  { name: "Paris, France", coords: [2.3522, 48.8566], clients: 48, flag: "🇫🇷" },
  { name: "London, UK", coords: [-0.1276, 51.5074], clients: 72, flag: "🇬🇧" },
  { name: "Madrid, Spain", coords: [-3.7038, 40.4168], clients: 31, flag: "🇪🇸" },
  { name: "Stockholm, Sweden", coords: [18.0686, 59.3293], clients: 22, flag: "🇸🇪" },
  { name: "Dhaka, Bangladesh", coords: [90.4125, 23.8103], clients: 41, flag: "🇧🇩" },
  { name: "Mumbai, India", coords: [72.8777, 19.0760], clients: 58, flag: "🇮🇳" },
  { name: "Singapore", coords: [103.8198, 1.3521], clients: 35, flag: "🇸🇬" },
  { name: "Tokyo, Japan", coords: [139.6917, 35.6895], clients: 47, flag: "🇯🇵" },
  { name: "Sydney, Australia", coords: [151.2093, -33.8688], clients: 28, flag: "🇦🇺" },
  { name: "Dubai, UAE", coords: [55.2708, 25.2048], clients: 33, flag: "🇦🇪" },
  { name: "São Paulo, Brazil", coords: [-46.6333, -23.5505], clients: 26, flag: "🇧🇷" },
  { name: "New York, USA", coords: [-74.006, 40.7128], clients: 89, flag: "🇺🇸" },
  { name: "San Francisco, USA", coords: [-122.4194, 37.7749], clients: 54, flag: "🇺🇸" },
  { name: "Cape Town, South Africa", coords: [18.4241, -33.9249], clients: 19, flag: "🇿🇦" },
];

export default function InteractiveMap() {
  const [hovered, setHovered] = useState<Loc | null>(null);

  return (
    <div className="relative w-full">
      <div className="relative glass-strong rounded-3xl p-4 md:p-8 overflow-hidden">
        {/* Background glow */}
        <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[60%] rounded-full bg-primary/10 blur-3xl pointer-events-none" />

        <div className="relative">
          <ComposableMap
            projectionConfig={{ scale: 155 }}
            width={980}
            height={460}
            style={{ width: "100%", height: "auto" }}
          >
            <Geographies geography={geoUrl}>
              {({ geographies }) =>
                geographies.map((geo) => (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill="hsl(var(--secondary))"
                    stroke="hsl(var(--border))"
                    strokeWidth={0.5}
                    style={{
                      default: { outline: "none" },
                      hover: { fill: "hsl(var(--muted))", outline: "none" },
                      pressed: { outline: "none" },
                    }}
                  />
                ))
              }
            </Geographies>

            {locations.map((loc) => (
              <Marker
                key={loc.name}
                coordinates={loc.coords}
                onMouseEnter={() => setHovered(loc)}
                onMouseLeave={() => setHovered(null)}
              >
                <g style={{ cursor: "pointer" }}>
                  {/* Outer pulse */}
                  <circle r={9} fill="hsl(var(--primary))" opacity={0.18}>
                    <animate attributeName="r" values="6;14;6" dur="2.4s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.4;0;0.4" dur="2.4s" repeatCount="indefinite" />
                  </circle>
                  <circle r={4} fill="hsl(var(--primary))" stroke="hsl(var(--background))" strokeWidth={1.5} />
                </g>
              </Marker>
            ))}
          </ComposableMap>

          {/* Tooltip */}
          {hovered && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute top-4 left-4 glass-strong rounded-xl px-4 py-3 border-primary/30 shadow-glow pointer-events-none"
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="text-lg">{hovered.flag}</span>
                <span className="font-semibold text-sm">{hovered.name}</span>
              </div>
              <div className="text-xs text-muted-foreground">
                <span className="text-primary font-mono">{hovered.clients}</span> active deployments
              </div>
            </motion.div>
          )}
        </div>

        {/* Legend / quick stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-border/50">
          {[
            { v: "16", l: "Cities" },
            { v: "15+", l: "Countries" },
            { v: "500+", l: "Deployments" },
            { v: "6", l: "Continents" },
          ].map((s) => (
            <div key={s.l} className="text-center">
              <div className="font-display text-2xl md:text-3xl font-bold text-gradient">{s.v}</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
