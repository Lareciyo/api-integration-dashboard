import { Country } from "@/types/country";

const BASE_URL = "https://restcountries.com/v3.1";

export async function getAllCountries(): Promise<Country[]> {
  try {
    // We explicitly request fields to make the URL more specific
    // This often bypasses general 400 errors caused by "over-fetching"
    const response = await fetch(`${BASE_URL}/all?fields=name,flags,population,region,cca3`, {
      method: 'GET',
      next: { revalidate: 0 }, // Next.js specific way to disable cache
      headers: {
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Server responded with ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Fetch error:", error);
    throw error;
  }
}

export async function getCountryByName(name: string): Promise<Country[]> {
  const trimmedName = name.trim();
  
  // Safety check: If the search is empty, don't even try the 'name' endpoint
  if (!trimmedName) {
    return getAllCountries();
  }

  try {
    const response = await fetch(
      `${BASE_URL}/name/${encodeURIComponent(trimmedName)}?fullText=false`, 
      { cache: 'no-store' }
    );
    
    if (response.status === 404) return [];
    if (!response.ok) throw new Error(`Search failed: ${response.status}`);
    
    return await response.json();
  } catch (error) {
    console.error("Search error:", error);
    return [];
  }
}