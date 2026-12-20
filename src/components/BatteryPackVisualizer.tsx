import React from 'react';
import { Cpu, Zap, Thermometer, ShieldCheck, AlertCircle } from 'lucide-react';
import type { RiskLevel } from '../types';

interface BatteryPackVisualizerProps {
  temperature: number;
  riskLevel: RiskLevel;
  batteryPercent: number;
}

export const BatteryPackVisualizer: React.FC<BatteryPackVisualizerProps> = ({
  temperature,
  riskLevel,
  batteryPercent,
}) => {
  const isOverheating = riskLevel === 'overheating' || riskLevel === 'danger' || temperature > 50;
  const isWarning = riskLevel === 'warning' || (temperature > 40 && temperature <= 50);

  // Generate 8 battery sub-module cells with live realistic thermal variation
  const cells = [
    { id: 'C1', temp: Math.max(28, Math.round(temperature * 0.72)), voltage: '3.82V' },
    { id: 'C2', temp: Math.max(30, Math.round(temperature * 0.78)), voltage: '3.81V' },
    { id: 'C3', temp: isOverheating ? temperature : Math.max(32, Math.round(temperature * 0.88)), voltage: '3.83V', hot: isOverheating },
    { id: 'C4', temp: Math.max(29, Math.round(temperature * 0.75)), voltage: '3.82V' },
    { id: 'C5', temp: isWarning ? temperature : Math.max(31, Math.round(temperature * 0.82)), voltage: '3.80V', warm: isWarning },
    { id: 'C6', temp: Math.max(28, Math.round(temperature * 0.71)), voltage: '3.82V' },
    { id: 'C7', temp: isOverheating ? temperature - 2 : Math.max(30, Math.round(temperature * 0.77)), voltage: '3.81V', hot: isOverheating },
    { id: 'C8', temp: Math.max(29, Math.round(temperature * 0.73)), voltage: '3.82V' },
  ];

  return (
    <div className="card-elevation-lg p-6 bg-gradient-to-br from-white via-slate-50/50 to-emerald-50/20 rounded-2xl space-y-4">
      {/* Visual Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-gray-100">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-[#0F6E56]/10 text-[#0F6E56] rounded-xl">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-gray-900 sentence-case tracking-tight">
              IoT BMS Module & Cell Matrix
            </h3>
            <p className="text-xs text-gray-500 sentence-case">
              8-series lithium pack thermal telemetry & cell balance
            </p>
          </div>
        </div>

        {/* BMS Status Chip */}
        <div className="flex items-center gap-2">
          {isOverheating ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#FCEBEB] text-[#E24B4A] border border-[#E24B4A]/30 animate-pulse">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>Cell Imbalance / Thermal Trigger</span>
            </span>
          ) : isWarning ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#FAEEDA] text-[#BA7517] border border-[#BA7517]/30">
              <Thermometer className="w-3.5 h-3.5" />
              <span>Elevated Cell Temp</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#EAF3DE] text-[#639922] border border-[#639922]/30">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>All 8 Cells Balanced</span>
            </span>
          )}
        </div>
      </div>

      {/* Interactive 8-Cell Pack Grid Visualization */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {cells.map((cell) => {
          const isCellHot = cell.hot;
          const isCellWarm = cell.warm;

          return (
            <div
              key={cell.id}
              className={`p-3.5 rounded-xl border transition-all duration-300 relative overflow-hidden group cursor-pointer ${
                isCellHot
                  ? 'bg-gradient-to-br from-[#FCEBEB] to-rose-100/60 border-[#E24B4A]/50 shadow-md scale-102'
                  : isCellWarm
                  ? 'bg-gradient-to-br from-[#FAEEDA] to-amber-100/60 border-[#BA7517]/50 shadow-xs'
                  : 'bg-white hover:bg-emerald-50/30 border-gray-200/80 hover:border-[#0F6E56]/40 shadow-xs'
              }`}
            >
              {/* Heat glow ring for hot cell */}
              {isCellHot && (
                <div className="absolute -top-6 -right-6 w-16 h-16 bg-[#E24B4A]/20 rounded-full blur-md animate-ping" />
              )}

              <div className="flex items-center justify-between relative z-10">
                <span className="text-[11px] font-extrabold text-gray-500 uppercase tracking-wider">
                  Cell {cell.id}
                </span>
                <span className="text-[10px] font-semibold text-gray-400 font-mono">
                  {cell.voltage}
                </span>
              </div>

              <div className="mt-2 flex items-baseline justify-between relative z-10">
                <span
                  className={`text-lg font-extrabold tracking-tight ${
                    isCellHot
                      ? 'text-[#E24B4A]'
                      : isCellWarm
                      ? 'text-[#BA7517]'
                      : 'text-gray-900'
                  }`}
                >
                  {cell.temp}°C
                </span>
                <div
                  className={`w-2 h-2 rounded-full ${
                    isCellHot
                      ? 'bg-[#E24B4A] animate-ping'
                      : isCellWarm
                      ? 'bg-[#BA7517]'
                      : 'bg-[#639922]'
                  }`}
                />
              </div>

              {/* Progress mini bar */}
              <div className="w-full bg-gray-200/60 h-1.5 rounded-full mt-2 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    isCellHot
                      ? 'bg-[#E24B4A]'
                      : isCellWarm
                      ? 'bg-[#BA7517]'
                      : 'bg-[#0F6E56]'
                  }`}
                  style={{ width: `${Math.min(100, (cell.temp / 60) * 100)}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Info Row */}
      <div className="flex flex-wrap items-center justify-between text-xs text-gray-500 pt-2 border-t border-gray-100">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <Zap className="w-3.5 h-3.5 text-[#0F6E56]" />
            <span>Pack Voltage: <strong className="text-gray-900 font-semibold">50.4 V</strong></span>
          </div>
          <span className="text-gray-300">•</span>
          <span>BMS State of Charge: <strong className="text-gray-900 font-semibold">{batteryPercent}%</strong></span>
        </div>
        <div className="flex items-center gap-2">
          <span>Max Cell Variance: <strong className="text-gray-900 font-semibold">14 mV (Optimal)</strong></span>
        </div>
      </div>
    </div>
  );
};
