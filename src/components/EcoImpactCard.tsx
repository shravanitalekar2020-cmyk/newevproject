import React from 'react';
import { Trees, Leaf, Sparkles, Fuel, Wind } from 'lucide-react';

interface EcoImpactCardProps {
  vehicleId: string;
  batteryPercent: number;
}

export const EcoImpactCard: React.FC<EcoImpactCardProps> = () => {
  return (
    <div className="card-elevation-lg p-6 bg-gradient-to-br from-white via-emerald-50/40 to-[#E1F5EE]/60 border border-emerald-100 rounded-2xl relative overflow-hidden space-y-4">
      {/* Background Decorative Eco Leaf Watermarks */}
      <div className="absolute -right-6 -bottom-6 text-emerald-600/10 pointer-events-none transform rotate-12">
        <Trees className="w-44 h-44" />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 relative z-10">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-[#0F6E56] text-white rounded-2xl shadow-sm animate-pulse">
            <Trees className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-extrabold text-gray-900 tracking-tight sentence-case">
                Green Mobility & Eco-Impact Tracker
              </h3>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#EAF3DE] text-[#639922] border border-[#639922]/20">
                <Leaf className="w-3 h-3 text-[#639922]" />
                Zero Emissions
              </span>
            </div>
            <p className="text-xs text-gray-600 mt-0.5 sentence-case">
              Environmental sustainability metrics & clean urban air offset
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0F6E56] bg-white/80 border border-[#0F6E56]/20 px-3 py-1.5 rounded-full shadow-2xs">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          <span>Eco Score: <strong className="font-extrabold">96 / 100</strong> (Green Zone)</span>
        </div>
      </div>

      {/* 3 Eco Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 relative z-10">
        {/* Metric 1: CO2 Avoided */}
        <div className="bg-white/90 p-4 rounded-xl border border-emerald-100/80 shadow-2xs flex items-center gap-3 hover:border-emerald-300 transition-all">
          <div className="p-2.5 bg-emerald-100/80 text-[#0F6E56] rounded-xl shrink-0">
            <Wind className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">CO2 Saved</p>
            <p className="text-xl font-extrabold text-gray-900 tracking-tight">142 kg</p>
            <p className="text-[10px] text-emerald-700 font-medium mt-0.5">This month vs petrol</p>
          </div>
        </div>

        {/* Metric 2: Trees Saved Equivalent */}
        <div className="bg-white/90 p-4 rounded-xl border border-emerald-100/80 shadow-2xs flex items-center gap-3 hover:border-emerald-300 transition-all">
          <div className="p-2.5 bg-emerald-100/80 text-[#0F6E56] rounded-xl shrink-0">
            <Trees className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Tree Equivalent</p>
            <p className="text-xl font-extrabold text-gray-900 tracking-tight">🌳 7 Trees</p>
            <p className="text-[10px] text-emerald-700 font-medium mt-0.5">Annual oxygen impact</p>
          </div>
        </div>

        {/* Metric 3: Fuel Savings */}
        <div className="bg-white/90 p-4 rounded-xl border border-emerald-100/80 shadow-2xs flex items-center gap-3 hover:border-emerald-300 transition-all">
          <div className="p-2.5 bg-emerald-100/80 text-[#0F6E56] rounded-xl shrink-0">
            <Fuel className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Fuel Cost Saved</p>
            <p className="text-xl font-extrabold text-gray-900 tracking-tight">₹4,280</p>
            <p className="text-[10px] text-emerald-700 font-medium mt-0.5">Estimated 60-day saving</p>
          </div>
        </div>
      </div>
    </div>
  );
};
