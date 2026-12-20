import React from 'react';
import { ShieldCheck, LogOut, Truck, User, Zap } from 'lucide-react';
import type { UserRole } from '../types';

interface HeaderProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  onSignOut: () => void;
  isAuthenticated: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  currentRole,
  onRoleChange,
  onSignOut,
  isAuthenticated,
}) => {
  return (
    <header className="bg-[#0D1322]/90 backdrop-blur-xl border-b border-slate-800/80 sticky top-0 z-30 px-4 lg:px-8 py-3.5 shadow-xl">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {/* Brand identity */}
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-2.5 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-extrabold text-white leading-tight sentence-case tracking-wide">
                BATTERY GUARDIAN
              </h1>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                <Zap className="w-3 h-3 text-emerald-400" />
                IoT Live
              </span>
            </div>
            <p className="text-xs text-slate-400 sentence-case font-medium">
              Real-time thermal telemetry & battery protection
            </p>
          </div>
        </div>

        {/* Action Controls & Navigation */}
        {isAuthenticated && (
          <div className="flex items-center gap-3">
            {/* View Switcher Toggle */}
            <div className="bg-[#162032] p-1 rounded-full flex items-center border border-slate-700/80 shadow-inner">
              <button
                onClick={() => onRoleChange('vehicle_owner')}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                  currentRole === 'vehicle_owner'
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-md shadow-emerald-500/25'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <User className="w-3.5 h-3.5" />
                <span className="sentence-case">My Vehicle</span>
              </button>
              <button
                onClick={() => onRoleChange('fleet_owner')}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                  currentRole === 'fleet_owner'
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-md shadow-emerald-500/25'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Truck className="w-3.5 h-3.5" />
                <span className="sentence-case">All Vehicles</span>
              </button>
            </div>

            {/* Sign out */}
            <button
              onClick={onSignOut}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-full transition-colors cursor-pointer"
              title="Sign out"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline sentence-case">Sign out</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
