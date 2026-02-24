import { useState, useEffect, useCallback } from "react";
import { Country } from "@/types/country";
import { getAllCountries, getCountryByName } from "@/lib/api/countries";

export function useCountries() {
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCountries = useCallback(async (name?: string) => {
    setLoading(true);
    setError(null);
    try {
      // FIX: Only call getCountryByName if name is not empty/whitespace
      const data = (name && name.trim()) 
        ? await getCountryByName(name.trim()) 
        : await getAllCountries();
      
      setCountries(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load data");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { 
    fetchCountries(); 
  }, [fetchCountries]);

  return { countries, loading, error, fetchCountries };
}