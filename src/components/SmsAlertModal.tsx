import React from 'react';
import { X, MessageSquareText } from 'lucide-react';
import type { Vehicle } from '../types';

interface SmsAlertModalProps {
  vehicle: Vehicle;
  onClose: () => void;
}

export const SmsAlertModal: React.FC<SmsAlertModalProps> = ({ vehicle, onClose }) => {
  const getEnglishSms = () => {
    if (vehicle.riskLevel === 'fully_charged') {
      return `ALERT [Battery Guardian]: Battery on ${vehicle.vehicleId} is fully charged (100%). Disconnect charger to protect battery health.`;
    }
    if (vehicle.riskLevel === 'overheating' || vehicle.riskLevel === 'danger') {
      return `CRITICAL ALERT [Battery Guardian]: Battery overheating on ${vehicle.vehicleId} (${vehicle.temperature}°C). Disconnect charger and let battery cool in shade immediately.`;
    }
    if (vehicle.riskLevel === 'warning') {
      return `WARNING [Battery Guardian]: Warm battery on ${vehicle.vehicleId} (${vehicle.temperature}°C). Avoid rapid acceleration and inspect cooling vents.`;
    }
    return `STATUS [Battery Guardian]: Battery ${vehicle.vehicleId} is operating normally (${vehicle.temperature}°C, ${vehicle.batteryPercent}%).`;
  };

  const getHindiSms = () => {
    if (vehicle.riskLevel === 'fully_charged') {
      return `सूचना [बैटरी गार्डियन]: ${vehicle.vehicleId} की बैटरी 100% चार्ज हो गई है। बैटरी लाइफ सुरक्षित रखने के लिए चार्जर हटा दें।`;
    }
    if (vehicle.riskLevel === 'overheating' || vehicle.riskLevel === 'danger') {
      return `गंभीर चेतावनी [बैटरी गार्डियन]: ${vehicle.vehicleId} की बैटरी ओवरहीट हो रही है (${vehicle.temperature}°C)। तुरंत चार्जर निकालें और छाया में रखें।`;
    }
    if (vehicle.riskLevel === 'warning') {
      return `सावधानी [बैटरी गार्डियन]: ${vehicle.vehicleId} की बैटरी गरम हो रही है (${vehicle.temperature}°C)। तेज गति से बचें।`;
    }
    return `सूचना [बैटरी गार्डियन]: बैटरी ${vehicle.vehicleId} सामान्य रूप से काम कर रही है।`;
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 border border-gray-100 shadow-none relative animate-in fade-in zoom-in-95 duration-150">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-1.5 rounded-full hover:bg-gray-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="bg-[#0F6E56]/10 text-[#0F6E56] p-2.5 rounded-xl">
            <MessageSquareText className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 sentence-case">
              Driver SMS alert log
            </h3>
            <p className="text-xs text-gray-500 sentence-case">
              Simulated SMS dispatched to {vehicle.driverName}
            </p>
          </div>
        </div>

        <div className="space-y-3.5 my-5">
          {/* English Version */}
          <div className="p-4 bg-gray-50 rounded-xl border border-gray-200/80">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-semibold text-gray-700 uppercase tracking-wide">
                English SMS
              </span>
              <span className="text-[10px] text-gray-400">Delivered just now</span>
            </div>
            <p className="text-xs text-gray-800 font-mono bg-white p-2.5 rounded-lg border border-gray-200 leading-relaxed">
              {getEnglishSms()}
            </p>
          </div>

          {/* Hindi Version */}
          <div className="p-4 bg-gray-50 rounded-xl border border-gray-200/80">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-semibold text-gray-700 uppercase tracking-wide">
                Hindi SMS (हिंदी संदेश)
              </span>
              <span className="text-[10px] text-gray-400">Delivered just now</span>
            </div>
            <p className="text-xs text-gray-800 font-mono bg-white p-2.5 rounded-lg border border-gray-200 leading-relaxed">
              {getHindiSms()}
            </p>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-[#0F6E56] text-white rounded-full text-xs font-medium hover:bg-[#0C5844] transition-colors sentence-case"
          >
            Close preview
          </button>
        </div>
      </div>
    </div>
  );
};
