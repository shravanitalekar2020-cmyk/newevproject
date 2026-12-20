import { BatteryCharging } from 'lucide-react';

interface AnimatedBatteryCardProps {
  batteryPercent: number;
  isFullyCharged: boolean;
  current: number;
}

export const AnimatedBatteryCard: React.FC<AnimatedBatteryCardProps> = ({
  batteryPercent,
  isFullyCharged,
  current,
}) => {
  const percent = isFullyCharged ? 100 : batteryPercent;

  // SVG Circular progress math
  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percent / 100) * circumference;

  return (
    <div className="card-flat p-5 bg-[#111827] rounded-2xl flex items-center justify-between gap-3 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-200 relative overflow-hidden group border border-slate-800">
      {/* Background Energy Flow Shine when active */}
      {current > 0 && (
        <div className="absolute inset-0 animate-energy-shimmer pointer-events-none opacity-40" />
      )}

      <div className="flex items-center gap-4 relative z-10">
        <div className="p-3 bg-gradient-to-br from-emerald-500/20 to-teal-500/10 text-emerald-400 rounded-xl shrink-0 border border-emerald-500/20 shadow-xs relative">
          <BatteryCharging className="w-6 h-6" />
          {current > 0 && (
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full animate-ping" />
          )}
        </div>

        <div>
          <p className="text-xs font-extrabold text-slate-400 uppercase tracking-wider sentence-case">
            Battery Charge
          </p>
          <p className="text-2xl lg:text-3xl font-extrabold text-white tracking-tight mt-0.5">
            {percent}%
          </p>
        </div>
      </div>

      {/* Animated Circular SVG Progress Ring */}
      <div className="relative w-14 h-14 shrink-0 flex items-center justify-center">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 50 50">
          <circle
            cx="25"
            cy="25"
            r={radius}
            fill="none"
            stroke="#1E293B"
            strokeWidth="4"
          />
          <circle
            cx="25"
            cy="25"
            r={radius}
            fill="none"
            stroke="#10B981"
            strokeWidth="4.5"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
        </svg>

        <span className="absolute text-[10px] font-extrabold text-emerald-400">
          {percent}%
        </span>
      </div>
    </div>
  );
};
