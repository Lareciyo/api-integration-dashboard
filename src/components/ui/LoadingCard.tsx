import React from 'react';

export function LoadingCard() {
  return (
    <div className="bg-white p-4 rounded-2xl border border-slate-100 animate-pulse shadow-sm">
      {/* Flag Placeholder (Grey Box) */}
      <div className="w-full h-40 bg-slate-200 rounded-xl mb-4" />
      
      {/* Country Name Placeholder */}
      <div className="h-6 bg-slate-200 rounded w-3/4 mb-3" />
      
      {/* Subtext Placeholders (Population & Region) */}
      <div className="space-y-2">
        <div className="h-4 bg-slate-100 rounded w-1/2" />
        <div className="h-4 bg-slate-100 rounded w-2/3" />
      </div>
    </div>
  );
}