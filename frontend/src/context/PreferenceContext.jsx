import { createContext, useContext, useState } from "react";

const DEFAULT_PREFERENCES = {
  budget: { min: 5, max: 15 }, // in lakhs
  fuelType: [],
  transmission: [],
  purpose: [],
  mileageImportance: "Medium",
  safetyImportance: "Medium",
  seats: 5,
  preferredBrands: [],
};

const PreferenceContext = createContext(null);

export function PreferenceProvider({ children }) {
  const [preferences, setPreferences] = useState(DEFAULT_PREFERENCES);

  const updatePreferences = (patch) =>
    setPreferences((prev) => ({ ...prev, ...patch }));

  const resetPreferences = () => setPreferences(DEFAULT_PREFERENCES);

  return (
    <PreferenceContext.Provider
      value={{ preferences, updatePreferences, resetPreferences }}
    >
      {children}
    </PreferenceContext.Provider>
  );
}

export function usePreferences() {
  const ctx = useContext(PreferenceContext);
  if (!ctx) throw new Error("usePreferences must be used inside PreferenceProvider");
  return ctx;
}
