import React from 'react';

export const DashboardSkeleton: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 animate-pulse">
      {/* Top Bar Navigation Skeleton */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2">
        <div className="h-9 w-64 bg-gray-200 rounded-full" />
        <div className="flex items-center gap-3">
          <div className="h-8 w-36 bg-gray-200 rounded-full" />
          <div className="h-8 w-32 bg-gray-200 rounded-full" />
        </div>
      </div>

      {/* Main Vehicle Header Card Skeleton */}
      <div className="bg-white border border-[#EEF2F0] rounded-2xl p-6 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-gray-100">
          <div className="space-y-2">
            <div className="h-7 w-40 bg-gray-200 rounded-lg" />
            <div className="h-4 w-60 bg-gray-100 rounded-md" />
          </div>
          <div className="h-14 w-full md:w-72 bg-gray-100 rounded-xl" />
        </div>

        {/* Status Callout Boxes Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="h-24 bg-gray-100 rounded-xl" />
          <div className="h-24 bg-gray-100 rounded-xl" />
        </div>
      </div>

      {/* Stat Cards Grid Row 1 (4 cards) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-white border border-[#EEF2F0] rounded-2xl p-5 shadow-xs flex items-center gap-4">
            <div className="w-12 h-12 bg-gray-200 rounded-xl shrink-0" />
            <div className="space-y-2 flex-1">
              <div className="h-3 w-16 bg-gray-200 rounded" />
              <div className="h-6 w-20 bg-gray-200 rounded-md" />
            </div>
          </div>
        ))}
      </div>

      {/* Stat Cards Grid Row 2 (3 cards) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white border border-[#EEF2F0] rounded-2xl p-5 shadow-xs flex items-center gap-4">
            <div className="w-12 h-12 bg-gray-200 rounded-xl shrink-0" />
            <div className="space-y-2 flex-1">
              <div className="h-3 w-24 bg-gray-200 rounded" />
              <div className="h-6 w-28 bg-gray-200 rounded-md" />
              <div className="h-3 w-32 bg-gray-100 rounded" />
            </div>
          </div>
        ))}
      </div>

      {/* Chart Box Skeleton */}
      <div className="bg-white border border-[#EEF2F0] rounded-2xl p-6 shadow-sm space-y-4">
        <div className="flex justify-between items-center">
          <div className="h-5 w-48 bg-gray-200 rounded" />
          <div className="h-4 w-32 bg-gray-100 rounded" />
        </div>
        <div className="h-64 bg-gray-100 rounded-xl" />
      </div>
    </div>
  );
};
