"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type CityTier = "tier1" | "tier2" | "tier3";

interface GeoData {
  city: string;
  state: string;
  tier: CityTier;
  language: string;
  loaded: boolean;
}

const tier1Cities = ["Mumbai", "Delhi", "Bangalore", "Bengaluru", "Hyderabad", "Chennai", "Pune", "Kolkata", "Ahmedabad", "Gurgaon", "Noida"];
const tier2Cities = ["Jaipur", "Lucknow", "Chandigarh", "Indore", "Nagpur", "Bhopal", "Visakhapatnam", "Coimbatore", "Kochi", "Mysore", "Vadodara", "Surat"];

function getTier(city: string): CityTier {
  if (tier1Cities.some(c => city.toLowerCase().includes(c.toLowerCase()))) return "tier1";
  if (tier2Cities.some(c => city.toLowerCase().includes(c.toLowerCase()))) return "tier2";
  return "tier3";
}

const defaultGeo: GeoData = { city: "Delhi", state: "Delhi", tier: "tier1", language: "en", loaded: false };

const GeoContext = createContext<GeoData>(defaultGeo);

export const GeoProvider = ({ children }: { children: ReactNode }) => {
  const [geo, setGeo] = useState<GeoData>(defaultGeo);

  useEffect(() => {
    fetch("https://ipapi.co/json/")
      .then(r => r.json())
      .then(data => {
        if (data?.city) {
          const city = data.city;
          const tier = getTier(city);
          const langMap: Record<string, string> = {
            Maharashtra: "mr", "Tamil Nadu": "ta", Karnataka: "kn", Gujarat: "gu",
            "West Bengal": "bn", "Uttar Pradesh": "hi", Rajasthan: "hi", "Madhya Pradesh": "hi",
            Bihar: "hi", Telangana: "te", "Andhra Pradesh": "te", Kerala: "ml",
          };
          setGeo({
            city,
            state: data.region || "",
            tier,
            language: langMap[data.region] || "en",
            loaded: true,
          });
        }
      })
      .catch(() => setGeo({ ...defaultGeo, loaded: true }));
  }, []);

  return <GeoContext.Provider value={geo}>{children}</GeoContext.Provider>;
};

export const useGeo = () => useContext(GeoContext);
