import React, { useState } from 'react';
import { ChevronRight, Truck, AlertTriangle, Plug, CheckCircle2, Thermometer, BatteryCharging, Search } from 'lucide-react';
import type { Vehicle } from '../types';
import { FleetDistributionBar } from './FleetDistributionBar';

interface FleetOverviewProps {
  vehicles: Vehicle[];
  onSelectVehicle: (vehicleId: string) => void;
}

export const FleetOverview: React.FC<FleetOverviewProps> = ({ vehicles, onSelectVehicle }) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const totalCount = vehicles.length;
  
  const attentionCount = vehicles.filter(
    (v) => v.riskLevel === 'danger' || v.riskLevel === 'warning' || v.riskLevel === 'overheating'
  ).length;

  const fullyChargedCount = vehicles.filter((v) => v.riskLevel === 'fully_charged').length;
  const safeCount = vehicles.filter((v) => v.riskLevel === 'safe').length;

  // Filter vehicles based on search and selected filter tab
  const filteredVehicles = vehicles.filter((v) => {
    const matchesSearch =
      v.vehicleId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.driverName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (v.modelName && v.modelName.toLowerCase().includes(searchQuery.toLowerCase()));

    if (!matchesSearch) return false;

    if (selectedFilter === 'attention') {
      return v.riskLevel === 'danger' || v.riskLevel === 'warning' || v.riskLevel === 'overheating';
    }
    if (selectedFilter === 'safe') {
      return v.riskLevel === 'safe' || v.riskLevel === 'fully_charged';
    }

    return true;
  });

  const getStatusDot = (riskLevel: Vehicle['riskLevel']) => {
    if (riskLevel === 'danger' || riskLevel === 'overheating') {
      return (
        <span className="w-3.5 h-3.5 rounded-full bg-rose-500 ring-4 ring-rose-500/20 shrink-0 shadow-xs animate-pulse" title={riskLevel === 'overheating' ? 'Overheating' : 'Danger'} />
      );
    }
    if (riskLevel === 'warning') {
      return (
        <span className="w-3.5 h-3.5 rounded-full bg-amber-400 ring-4 ring-amber-400/20 shrink-0 shadow-xs" title="Getting warm" />
      );
    }
    return (
      <span className="w-3.5 h-3.5 rounded-full bg-emerald-400 ring-4 ring-emerald-400/20 shrink-0 shadow-xs" title={riskLevel === 'fully_charged' ? 'Fully charged' : 'Safe'} />
    );
  };

  const getStatusLabel = (riskLevel: Vehicle['riskLevel']) => {
    if (riskLevel === 'danger') {
      return (
        <span className="px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/30 rounded-full text-xs font-extrabold sentence-case shadow-2xs">
          Danger
        </span>
      );
    }
    if (riskLevel === 'overheating') {
      return (
        <span className="px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/30 rounded-full text-xs font-extrabold sentence-case shadow-2xs">
          Overheating
        </span>
      );
    }
    if (riskLevel === 'warning') {
      return (
        <span className="px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/30 rounded-full text-xs font-extrabold sentence-case shadow-2xs">
          Getting warm
        </span>
      );
    }
    if (riskLevel === 'fully_charged') {
      return (
        <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded-full text-xs font-extrabold sentence-case shadow-2xs">
          Fully charged
        </span>
      );
    }
    return (
      <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded-full text-xs font-extrabold sentence-case shadow-2xs">
        Safe
      </span>
    );
  };

  const getVehicleImg = (modelName?: string, vehicleId?: string) => {
    const isRickshaw =
      modelName?.toLowerCase().includes('rickshaw') ||
      modelName?.toLowerCase().includes('yatri') ||
      vehicleId?.includes('ER');
    return isRickshaw ? '/assets/ev_rickshaw.png' : '/assets/ev_scooter_ather.png';
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Header Card & Slim Summary Strip */}
      <div className="card-elevation-lg p-6 bg-[#111827] rounded-2xl border border-slate-800 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-white tracking-tight sentence-case">
              {attentionCount} of {totalCount} vehicles need attention
            </h2>
            <p className="text-xs text-slate-400 mt-1 sentence-case font-medium">
              Tap any vehicle row to inspect live thermal telemetry, battery stats & driver action guides
            </p>
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search vehicle or driver..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#162032] border border-slate-700 rounded-full py-1.5 pl-9 pr-4 text-xs font-bold text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all placeholder:text-slate-500"
            />
          </div>
        </div>

        {/* Slim Summary Strip (Aggregate Counts as Small Stat Pills) */}
        <div className="flex flex-wrap items-center gap-2.5 mt-5 pt-4 border-t border-slate-800">
          <div className="flex items-center gap-1.5 px-3 py-1 bg-[#162032] text-slate-200 rounded-full text-xs font-bold border border-slate-700 shadow-2xs">
            <Truck className="w-3.5 h-3.5 text-slate-400" />
            <span>{totalCount} vehicles total</span>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1 bg-rose-500/10 text-rose-400 rounded-full text-xs font-bold border border-rose-500/30 shadow-2xs">
            <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
            <span>{attentionCount} need attention</span>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-full text-xs font-bold border border-emerald-500/30 shadow-2xs">
            <Plug className="w-3.5 h-3.5 text-emerald-400" />
            <span>{fullyChargedCount} fully charged</span>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-full text-xs font-bold border border-emerald-500/30 shadow-2xs">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>{safeCount} safe</span>
          </div>
        </div>
      </div>

      {/* Fleet Thermal Health Distribution Breakdown Visualizer */}
      <FleetDistributionBar
        vehicles={vehicles}
        selectedFilter={selectedFilter}
        onFilterChange={setSelectedFilter}
      />

      {/* Fleet Vehicles List — Single Screen with Visual Thumbnails & Live Mini Telemetry */}
      <div className="space-y-3">
        {filteredVehicles.length === 0 ? (
          <div className="card-flat p-8 text-center text-slate-400 text-sm font-bold bg-[#111827]">
            No vehicles match your search or filter.
          </div>
        ) : (
          filteredVehicles.map((vehicle) => {
            const imgSrc = getVehicleImg(vehicle.modelName, vehicle.vehicleId);

            return (
              <div
                key={vehicle.vehicleId}
                onClick={() => onSelectVehicle(vehicle.vehicleId)}
                className="card-flat p-4 bg-[#111827] rounded-2xl border border-slate-800 hover:border-emerald-500/40 hover:-translate-y-0.5 hover:shadow-xl cursor-pointer transition-all duration-200 flex items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-4 min-w-0">
                  {/* Status Dot */}
                  {getStatusDot(vehicle.riskLevel)}

                  {/* EV Vehicle Thumbnail Image */}
                  <div className="w-14 h-12 bg-gradient-to-br from-slate-900 to-[#162032] border border-slate-700/80 rounded-xl p-1 shrink-0 flex items-center justify-center group-hover:scale-105 transition-transform">
                    <img
                      src={imgSrc}
                      alt={vehicle.modelName || 'EV'}
                      className="max-h-full object-contain filter drop-shadow-md"
                    />
                  </div>

                  {/* Vehicle ID / Plate & Driver Name */}
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-extrabold text-white text-base group-hover:text-emerald-400 transition-colors tracking-tight">
                        {vehicle.vehicleId}
                      </span>
                      <span className="text-slate-600">•</span>
                      <span className="text-xs text-slate-300 font-bold truncate">
                        {vehicle.driverName}
                      </span>
                    </div>

                    {/* Vehicle Type / Model & Location */}
                    <p className="text-xs text-slate-400 mt-0.5 sentence-case truncate font-semibold">
                      {vehicle.modelName || 'Electric Vehicle'}
                      {vehicle.location && <span className="text-slate-500"> — {vehicle.location}</span>}
                    </p>
                  </div>
                </div>

                {/* Live Telemetry Mini Indicators & Status Pill */}
                <div className="flex items-center gap-4 shrink-0">
                  
                  {/* Mini Telemetry Indicators (Desktop) */}
                  <div className="hidden md:flex items-center gap-4 text-xs font-bold text-slate-300 bg-[#162032] px-3 py-1.5 rounded-xl border border-slate-700/80">
                    <div className="flex items-center gap-1.5">
                      <Thermometer className={`w-3.5 h-3.5 ${vehicle.temperature > 40 ? 'text-rose-400' : 'text-emerald-400'}`} />
                      <span className={vehicle.temperature > 40 ? 'text-rose-400 font-extrabold' : ''}>
                        {vehicle.temperature}°C
                      </span>
                    </div>

                    <span className="text-slate-600">|</span>

                    <div className="flex items-center gap-1.5">
                      <BatteryCharging className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{vehicle.batteryPercent}%</span>
                    </div>
                  </div>

                  {/* Status Pill Badge & Arrow */}
                  <div className="flex items-center gap-2.5">
                    {getStatusLabel(vehicle.riskLevel)}
                    <div className="p-1.5 rounded-full bg-slate-800 group-hover:bg-emerald-500/20 group-hover:text-emerald-400 transition-all">
                      <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all" />
                    </div>
                  </div>

                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
