"use client";
import { useState } from "react";
import { useCountries } from "@/hooks/useCountries";
import { LoadingCard } from "@/components/ui/LoadingCard";

export default function Dashboard() {
  const [searchTerm, setSearchTerm] = useState("");
  const { countries, loading, error, fetchCountries } = useCountries();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchCountries(searchTerm);
  };

  return (
    <main className="p-8 max-w-6xl mx-auto min-h-screen bg-slate-50">
      <header className="text-center mb-10">
        <h1 className="text-4xl font-bold text-slate-900">Global Explorer</h1>
        <p className="text-slate-500">Real-time Country Insights</p>
      </header>

      <form onSubmit={handleSearch} className="flex gap-2 mb-8">
        <input 
          className="flex-1 p-4 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 text-black"
          placeholder="Search country (e.g., Japan)..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button 
          type="submit"
          className="bg-blue-600 text-white px-8 rounded-xl font-bold hover:bg-blue-700 transition-all"
        >
          Search
        </button>
      </form>

      {error && <div className="p-4 mb-6 bg-red-100 text-red-700 rounded-lg">{error}</div>}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-black">
        {loading ? (
          Array.from({ length: 6 }).map((_, i) => <LoadingCard key={i} />)
        ) : (
          countries.map((c) => (
            <div key={c.cca3} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <img src={c.flags.svg} alt={c.name.common} className="w-full h-40 object-cover rounded-lg mb-4" />
              <h2 className="text-xl font-bold">{c.name.common}</h2>
              <p className="text-slate-500">Population: {c.population.toLocaleString()}</p>
              <p className="text-slate-500">Region: {c.region}</p>
            </div>
          ))
        )}
      </div>
    </main>
  );
}