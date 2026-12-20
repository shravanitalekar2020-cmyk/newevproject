import React from 'react';

interface ThermalGaugeProps {
  temperature: number;
  safeLimit?: number;
  riskLevel: 'safe' | 'warning' | 'danger' | 'fully_charged' | 'overheating';
}

export const ThermalGauge: React.FC<ThermalGaugeProps> = ({
  temperature,
  safeLimit = 40,
  riskLevel,
}) => {
  // Clamp temperature between 20°C and 70°C for gauge percentage calculation
  const minTemp = 20;
  const maxTemp = 70;
  const clampedTemp = Math.min(Math.max(temperature, minTemp), maxTemp);
  const percentage = (clampedTemp - minTemp) / (maxTemp - minTemp);

  // SVG semi-circle gauge calculation
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - percentage * (circumference * 0.75);

  const getGaugeColor = () => {
    if (riskLevel === 'overheating' || riskLevel === 'danger' || temperature > 50) return '#EF4444';
    if (riskLevel === 'warning' || temperature > 40) return '#F59E0B';
    return '#10B981';
  };

  const color = getGaugeColor();
  const isWarning = temperature > 40;

  return (
    <div className="relative flex flex-col items-center justify-center p-2">
      <div className="relative w-32 h-32 flex items-center justify-center">
        {/* Pulsing thermal aura when overheating */}
        {isWarning && (
          <div
            className="absolute inset-0 rounded-full animate-ping opacity-25"
            style={{ backgroundColor: color }}
          />
        )}

        <svg className="w-full h-full transform -rotate-225" viewBox="0 0 100 100">
          {/* Background Track */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="#1E293B"
            strokeWidth="8"
            strokeDasharray={`${circumference * 0.75} ${circumference * 0.25}`}
            strokeLinecap="round"
          />
          {/* Animated Gauge Fill */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="9"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-700 ease-out"
          />
        </svg>

        {/* Center Live Reading */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-2xl font-extrabold text-white tracking-tight">
            {temperature}°C
          </span>
          <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
            {temperature > safeLimit ? 'Above Limit' : 'Thermal OK'}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-1.5 mt-1 text-[11px] font-extrabold text-slate-400">
        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
        <span>Safe limit: {safeLimit}°C</span>
      </div>
    </div>
  );
};
