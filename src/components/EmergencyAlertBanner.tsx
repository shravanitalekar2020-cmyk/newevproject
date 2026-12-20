import { AlertTriangle, Flame, Volume2 } from 'lucide-react';
import type { RiskLevel } from '../types';

interface EmergencyAlertBannerProps {
  temperature: number;
  riskLevel: RiskLevel;
  vehicleId: string;
  driverName: string;
}

export const EmergencyAlertBanner: React.FC<EmergencyAlertBannerProps> = ({
  temperature,
  riskLevel,
  vehicleId,
  driverName,
}) => {
  const isEmergency = riskLevel === 'overheating' || riskLevel === 'danger' || temperature > 50;
  const isWarning = riskLevel === 'warning' || (temperature > 40 && temperature <= 50);

  if (!isEmergency && !isWarning) return null;

  return (
    <div
      className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-in-up shadow-md transition-all duration-300 ${
        isEmergency
          ? 'animate-emergency-strobe bg-[#FCEBEB] text-[#9E2A2B]'
          : 'bg-[#FAEEDA] border-[#BA7517]/40 text-[#7A4B0B]'
      }`}
    >
      <div className="flex items-center gap-3.5">
        <div
          className={`p-3 rounded-xl shrink-0 ${
            isEmergency ? 'bg-[#E24B4A] text-white animate-bounce' : 'bg-[#BA7517] text-white'
          }`}
        >
          {isEmergency ? <Flame className="w-6 h-6" /> : <AlertTriangle className="w-6 h-6" />}
        </div>

        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/80 border border-current">
              {isEmergency ? 'CRITICAL THERMAL ALERT' : 'THERMAL ADVISORY'}
            </span>
            <span className="text-xs font-semibold opacity-90">• {vehicleId}</span>
          </div>
          <p className="text-sm font-bold mt-0.5">
            {isEmergency
              ? `Over-temperature threshold breached (${temperature}°C). Automated interrupt signal sent to IoT module.`
              : `Battery temperature climbing (${temperature}°C). Reduced payload recommended for ${driverName}.`}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-white text-gray-900 shadow-xs border border-gray-200">
          <Volume2 className="w-3.5 h-3.5 text-[#E24B4A] animate-pulse" />
          <span>SMS Gateway Live</span>
        </span>
      </div>
    </div>
  );
};
