import React, { useState } from 'react';
import {
  Thermometer,
  Zap,
  Droplets,
  MessageSquareText,
  Clock,
  ArrowLeft,
  ChevronDown,
  Info,
  ShieldAlert,
  CheckCircle2,
  AlertTriangle,
  Radio,
  Sliders,
  RefreshCw,
  HeartPulse,
  Timer,
  Plug,
  Flame,
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import type { Vehicle, RiskLevel } from '../types';
import { RiskSegmentBar } from './RiskSegmentBar';
import { SmsAlertModal } from './SmsAlertModal';
import { EstimatedTag } from './EstimatedTag';
import { ThermalGauge } from './ThermalGauge';
import { EmergencyAlertBanner } from './EmergencyAlertBanner';
import { AnimatedBatteryCard } from './AnimatedBatteryCard';

interface MyVehicleProps {
  vehicle: Vehicle;
  allVehicles: Vehicle[];
  onSelectVehicle: (vehicleId: string) => void;
  onBackToFleet?: () => void;
  isFleetDrilldown?: boolean;
}

export const MyVehicle: React.FC<MyVehicleProps> = ({
  vehicle,
  allVehicles,
  onSelectVehicle,
  onBackToFleet,
  isFleetDrilldown = false,
}) => {
  const [showSmsModal, setShowSmsModal] = useState(false);
  const [simulationState, setSimulationState] = useState<'live' | RiskLevel>('live');

  // Compute effective display values depending on whether simulation is active
  const effectiveRiskLevel: RiskLevel =
    simulationState === 'live' ? vehicle.riskLevel : simulationState;

  const effectiveTemperature =
    simulationState === 'live'
      ? vehicle.temperature
      : simulationState === 'overheating' || simulationState === 'danger'
      ? 56
      : simulationState === 'warning'
      ? 43
      : 30;

  const effectiveWhatIsHappening =
    simulationState === 'live'
      ? vehicle.whatIsHappening
      : simulationState === 'fully_charged'
      ? 'Battery is fully charged.'
      : simulationState === 'overheating'
      ? 'Battery temperature has exceeded safe limits.'
      : simulationState === 'danger'
      ? 'Battery temperature exceeded safe operating limit during fast charging.'
      : simulationState === 'warning'
      ? 'Battery temperature is steadily climbing due to continuous heavy payload driving in stop-and-go traffic.'
      : 'All parameters are normal and within optimal operating range.';

  const effectiveActionToTake =
    simulationState === 'live'
      ? vehicle.actionToTake
      : simulationState === 'fully_charged'
      ? 'Disconnect and remove the charger to protect battery life.'
      : simulationState === 'overheating'
      ? 'Disconnect charger and let battery cool in shade before continuing.'
      : simulationState === 'danger'
      ? 'Stop charging immediately and let the battery cool down in shade for 30 minutes.'
      : simulationState === 'warning'
      ? 'Reduce speed and avoid heavy acceleration for the next 15 minutes to allow passive airflow cooling.'
      : 'No action required. Battery health is optimal for full shift.';

  // Determine vehicle visual image based on model
  const isRickshaw =
    vehicle.modelName?.toLowerCase().includes('rickshaw') ||
    vehicle.modelName?.toLowerCase().includes('yatri') ||
    vehicle.vehicleId.includes('ER');

  const vehicleImgSrc = isRickshaw ? '/assets/ev_rickshaw.png' : '/assets/ev_scooter_ather.png';

  // Background and border colors matching dark glassmorphism
  const getWhatIsHappeningStyle = () => {
    if (effectiveRiskLevel === 'overheating' || effectiveRiskLevel === 'danger') {
      return {
        containerClass: 'bg-rose-950/40 border-l-4 border-l-rose-500 border-y border-r border-rose-500/30 text-rose-200 shadow-md',
        iconClass: 'bg-rose-500/20 text-rose-400',
      };
    }
    if (effectiveRiskLevel === 'warning') {
      return {
        containerClass: 'bg-amber-950/40 border-l-4 border-l-amber-500 border-y border-r border-amber-500/30 text-amber-200 shadow-md',
        iconClass: 'bg-amber-500/20 text-amber-400',
      };
    }
    return {
      containerClass: 'bg-emerald-950/40 border-l-4 border-l-emerald-500 border-y border-r border-emerald-500/30 text-emerald-200 shadow-md',
      iconClass: 'bg-emerald-500/20 text-emerald-400',
    };
  };

  const whatStyle = getWhatIsHappeningStyle();

  const getLineColor = () => {
    if (effectiveRiskLevel === 'overheating' || effectiveRiskLevel === 'danger') return '#EF4444';
    if (effectiveRiskLevel === 'warning') return '#F59E0B';
    return '#10B981';
  };

  const formatSimulationLabel = (state: RiskLevel) => {
    switch (state) {
      case 'fully_charged':
        return 'Fully charged';
      case 'overheating':
        return 'Overheating';
      case 'warning':
        return 'Getting warm';
      case 'danger':
        return 'Danger';
      default:
        return 'Safe';
    }
  };

  const getAlertIcon = (severity: Vehicle['pastAlerts'][0]['severity']) => {
    switch (severity) {
      case 'fully_charged':
        return <Plug className="w-5 h-5 text-emerald-400" />;
      case 'overheating':
        return <Flame className="w-5 h-5 text-rose-400" />;
      case 'danger':
        return <AlertTriangle className="w-5 h-5 text-rose-400" />;
      case 'warning':
        return <ShieldAlert className="w-5 h-5 text-amber-400" />;
      default:
        return <CheckCircle2 className="w-5 h-5 text-emerald-400" />;
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 animate-fade-in-up">
      
      {/* Dynamic Animated Emergency Alert Banner */}
      <EmergencyAlertBanner
        temperature={effectiveTemperature}
        riskLevel={effectiveRiskLevel}
        vehicleId={vehicle.vehicleId}
        driverName={vehicle.driverName}
      />

      {/* Top Bar Navigation / Vehicle Switcher / Live vs Simulated Badge */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-1">
        <div className="flex flex-wrap items-center gap-3">
          {isFleetDrilldown && onBackToFleet && (
            <button
              onClick={onBackToFleet}
              className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#162032] border border-slate-700 shadow-xs hover:border-slate-500 text-slate-200 hover:bg-slate-800 rounded-full text-xs font-bold transition-all sentence-case cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-slate-400" />
              <span>Back to all vehicles</span>
            </button>
          )}

          {/* Vehicle Selector Dropdown */}
          <div className="relative inline-block">
            <select
              value={vehicle.vehicleId}
              onChange={(e) => {
                onSelectVehicle(e.target.value);
                setSimulationState('live'); // Reset simulation on vehicle change
              }}
              className="appearance-none bg-[#162032] border border-slate-700 shadow-xs hover:border-emerald-500/50 rounded-full py-1.5 pl-4 pr-9 text-sm font-extrabold text-white cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all"
            >
              {allVehicles.map((v) => (
                <option key={v.vehicleId} value={v.vehicleId} className="bg-slate-900 text-white">
                  {v.vehicleId} — {v.driverName} ({v.modelName || '2W/3W EV'})
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Live vs Simulated Data Indicator Badge */}
        <div className="flex flex-wrap items-center gap-3">
          {simulationState === 'live' ? (
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#162032] border border-emerald-500/30 shadow-xs text-emerald-400 rounded-full text-xs font-bold sentence-case">
              <span className="pulse-glow-dot shrink-0" />
              <Radio className="w-3.5 h-3.5 text-emerald-400" />
              <span>Live sensor telemetry</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-amber-950/40 border border-amber-500/40 shadow-xs text-amber-300 rounded-full text-xs font-bold sentence-case">
              <Sliders className="w-3.5 h-3.5 text-amber-400" />
              <span>
                Simulated condition:{' '}
                <strong className="font-extrabold">{formatSimulationLabel(simulationState)}</strong>
              </span>
              <button
                onClick={() => setSimulationState('live')}
                className="ml-1 text-[11px] underline hover:text-white font-semibold cursor-pointer"
              >
                (Reset to Live)
              </button>
            </span>
          )}

          <div className="flex items-center gap-2 text-xs text-slate-400 bg-[#162032] border border-slate-700/80 shadow-xs px-3.5 py-1.5 rounded-full font-medium">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <span className="sentence-case">Updated {vehicle.lastUpdatedMinutesAgo} min ago</span>
          </div>
        </div>
      </div>

      {/* Main Vehicle Header Card with Visual EV Showcase & Thermal Gauge */}
      <div className="card-elevation-lg p-6 bg-[#111827] rounded-2xl border border-slate-800">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-6 border-b border-slate-800/80 items-center">
          
          {/* Left Column: Vehicle Meta & Simulation Buttons */}
          <div className="lg:col-span-6 space-y-4">
            <div>
              <div className="flex items-center gap-2.5 mb-1.5">
                <h2 className="text-2xl lg:text-3xl font-extrabold text-white tracking-tight">
                  {vehicle.vehicleId}
                </h2>
                <span className="text-xs bg-slate-800 border border-slate-700 text-slate-300 px-3 py-1 rounded-full font-bold sentence-case shadow-2xs">
                  {vehicle.modelName || 'Electric Scooter'}
                </span>
              </div>
              <p className="text-sm text-slate-400 sentence-case">
                Driver: <span className="font-bold text-white">{vehicle.driverName}</span>
                {vehicle.location && <span className="text-slate-500"> • {vehicle.location}</span>}
              </p>
            </div>

            {/* Simulate Condition Buttons */}
            <div className="flex flex-wrap items-center gap-1.5 bg-slate-900/90 p-1.5 rounded-full border border-slate-700/80 text-xs shadow-inner">
              <span className="text-[11px] text-slate-400 font-bold px-2 sentence-case">Simulate condition:</span>
              <button
                onClick={() => setSimulationState('safe')}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all duration-200 ease-in-out cursor-pointer sentence-case ${
                  simulationState === 'safe'
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30 scale-102'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                Safe
              </button>
              <button
                onClick={() => setSimulationState('fully_charged')}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all duration-200 ease-in-out cursor-pointer sentence-case ${
                  simulationState === 'fully_charged'
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30 scale-102'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                Fully charged
              </button>
              <button
                onClick={() => setSimulationState('warning')}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all duration-200 ease-in-out cursor-pointer sentence-case ${
                  simulationState === 'warning'
                    ? 'bg-amber-600 text-white shadow-md shadow-amber-600/30 scale-102'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                Getting warm
              </button>
              <button
                onClick={() => setSimulationState('overheating')}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all duration-200 ease-in-out cursor-pointer sentence-case ${
                  simulationState === 'overheating'
                    ? 'bg-rose-600 text-white shadow-md shadow-rose-600/30 scale-102'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                Overheating
              </button>
            </div>

            {/* 3-Segment Horizontal Bar Component */}
            <div className="bg-slate-900/70 p-3.5 rounded-xl border border-slate-800 shadow-2xs">
              <RiskSegmentBar riskLevel={effectiveRiskLevel} />
            </div>
          </div>

          {/* Right Column: Visual EV Showcase Image + Live Thermal Gauge */}
          <div className="lg:col-span-6 flex flex-col sm:flex-row items-center justify-center gap-4 bg-gradient-to-br from-slate-900/90 via-[#131C2E] to-slate-900/90 p-4 rounded-2xl border border-slate-700/60 relative overflow-hidden shadow-inner">
            
            {/* Visual EV Vehicle Image Showcase */}
            <div className="relative flex items-center justify-center w-48 h-36 shrink-0 group">
              <img
                src={vehicleImgSrc}
                alt={vehicle.modelName || 'EV Vehicle'}
                className="w-full h-full object-contain filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)] animate-vehicle-float transition-transform duration-300 group-hover:scale-105"
              />

              {/* Dynamic Thermal Hotspot Warning Overlay */}
              {effectiveTemperature > 40 ? (
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 bg-rose-600 text-white px-2.5 py-1 rounded-full text-[10px] font-extrabold shadow-lg shadow-rose-600/50 animate-bounce">
                  <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                  <Flame className="w-3.5 h-3.5" />
                  <span>Thermal Hotspot {effectiveTemperature}°C</span>
                </div>
              ) : (
                <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-emerald-600/90 text-white px-2 py-0.5 rounded-full text-[10px] font-bold shadow-xs">
                  <CheckCircle2 className="w-3 h-3 text-emerald-200" />
                  <span>Battery Optimal</span>
                </div>
              )}
            </div>

            {/* Live Interactive Thermal Gauge */}
            <div className="shrink-0 border-t sm:border-t-0 sm:border-l border-slate-800 pt-3 sm:pt-0 sm:pl-4">
              <ThermalGauge
                temperature={effectiveTemperature}
                safeLimit={40}
                riskLevel={effectiveRiskLevel}
              />
            </div>
          </div>

        </div>

        {/* Status Callout Boxes (What's happening & Do this now) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          
          {/* What's happening box */}
          <div className={`p-5 rounded-xl ${whatStyle.containerClass} flex items-start gap-3.5 hover:shadow-md transition-all duration-200`}>
            <div className={`p-2 rounded-lg ${whatStyle.iconClass} shrink-0 mt-0.5 shadow-2xs`}>
              <Info className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-extrabold uppercase tracking-wider opacity-90 sentence-case">
                  What's happening
                </span>
              </div>
              <p className="text-sm font-bold leading-relaxed sentence-case">
                {effectiveWhatIsHappening}
              </p>
            </div>
          </div>

          {/* Do this now box */}
          <div className="p-5 rounded-xl bg-emerald-950/40 border-l-4 border-l-emerald-500 border-y border-r border-emerald-500/30 text-emerald-200 shadow-sm flex items-start gap-3.5 hover:shadow-md transition-all duration-200">
            <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400 shrink-0 mt-0.5 shadow-2xs">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-400 sentence-case">
                  Do this now
                </span>
              </div>
              <p className="text-sm font-bold leading-relaxed text-emerald-200 sentence-case">
                {effectiveActionToTake}
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* STAT CARDS SECTION — Restructured 2-Row Grid Layout */}
      <div className="space-y-4">
        {/* Row 1: Live Sensor Telemetry (4 Cards) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Metric 1: Temperature */}
          <div className="card-flat p-5 bg-[#111827] rounded-2xl flex items-center gap-4 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-200">
            <div className="p-3 bg-gradient-to-br from-emerald-500/20 to-teal-500/10 text-emerald-400 rounded-xl shrink-0 border border-emerald-500/20 shadow-xs">
              <Thermometer className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-extrabold text-slate-400 uppercase tracking-wider sentence-case">Temperature</p>
              <p className="text-2xl lg:text-3xl font-extrabold text-white tracking-tight mt-0.5">{effectiveTemperature}°C</p>
            </div>
          </div>

          {/* Metric 2: Animated Circular Battery Card */}
          <AnimatedBatteryCard
            batteryPercent={vehicle.batteryPercent}
            isFullyCharged={simulationState === 'fully_charged'}
            current={simulationState === 'fully_charged' ? 0 : vehicle.current}
          />

          {/* Metric 3: Charging Current */}
          <div className="card-flat p-5 bg-[#111827] rounded-2xl flex items-center gap-4 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-200 relative overflow-hidden">
            <div className="p-3 bg-gradient-to-br from-emerald-500/20 to-teal-500/10 text-emerald-400 rounded-xl shrink-0 border border-emerald-500/20 shadow-xs">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-extrabold text-slate-400 uppercase tracking-wider sentence-case">Charging current</p>
              <p className="text-2xl lg:text-3xl font-extrabold text-white tracking-tight mt-0.5">
                {simulationState === 'fully_charged' ? '0.0' : vehicle.current} <span className="text-base font-bold text-slate-400">A</span>
              </p>
            </div>
          </div>

          {/* Metric 4: Humidity */}
          <div className="card-flat p-5 bg-[#111827] rounded-2xl flex items-center gap-4 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-200">
            <div className="p-3 bg-gradient-to-br from-emerald-500/20 to-teal-500/10 text-emerald-400 rounded-xl shrink-0 border border-emerald-500/20 shadow-xs">
              <Droplets className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-extrabold text-slate-400 uppercase tracking-wider sentence-case">Humidity</p>
              <p className="text-2xl lg:text-3xl font-extrabold text-white tracking-tight mt-0.5">{vehicle.humidity}%</p>
            </div>
          </div>
        </div>

        {/* Row 2: Lifecycle & Range Estimates (3 Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Card 5: Charge cycles */}
          <div className="card-flat p-5 bg-[#111827] rounded-2xl flex items-center gap-4 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-200">
            <div className="p-3 bg-gradient-to-br from-emerald-500/20 to-teal-500/10 text-emerald-400 rounded-xl shrink-0 border border-emerald-500/20 shadow-xs">
              <RefreshCw className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-extrabold text-slate-400 uppercase tracking-wider sentence-case">Charge cycles</p>
              <p className="text-2xl font-extrabold text-white tracking-tight mt-0.5">{vehicle.chargeCycles || 214}</p>
              <p className="text-[11px] text-slate-500 font-semibold mt-0.5 sentence-case">Since installation</p>
            </div>
          </div>

          {/* Card 6: Battery health */}
          <div className="card-flat p-5 bg-[#111827] rounded-2xl flex items-center gap-4 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-200">
            <div className="p-3 bg-gradient-to-br from-emerald-500/20 to-teal-500/10 text-emerald-400 rounded-xl shrink-0 border border-emerald-500/20 shadow-xs">
              <HeartPulse className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <p className="text-xs font-extrabold text-slate-400 uppercase tracking-wider sentence-case">Battery health</p>
                <EstimatedTag />
              </div>
              <p className="text-2xl font-extrabold text-white tracking-tight mt-0.5">{vehicle.batteryHealthPercent || 87}%</p>
              <p className="text-[11px] text-slate-500 font-semibold mt-0.5 sentence-case">Based on charge/discharge patterns</p>
            </div>
          </div>

          {/* Card 7: Estimated time / range remaining */}
          <div className="card-flat p-5 bg-[#111827] rounded-2xl flex items-center gap-4 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-200">
            <div className="p-3 bg-gradient-to-br from-emerald-500/20 to-teal-500/10 text-emerald-400 rounded-xl shrink-0 border border-emerald-500/20 shadow-xs">
              <Timer className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <p className="text-xs font-extrabold text-slate-400 uppercase tracking-wider sentence-case">Estimated time remaining</p>
                <EstimatedTag />
              </div>
              <p className="text-2xl font-extrabold text-white tracking-tight mt-0.5">
                ≈ {vehicle.estimatedRemainingRangeKm || 52} <span className="text-sm font-extrabold text-slate-300">km</span> <span className="text-xs font-semibold text-slate-400">({vehicle.estimatedRemainingTimeHours || 4.2} hrs)</span>
              </p>
              <p className="text-[11px] text-slate-500 font-semibold mt-0.5 sentence-case">At current usage rate</p>
            </div>
          </div>
        </div>
      </div>

      {/* 6-Hour Temperature Trend Chart with Gradient Fill & Smooth Interpolation */}
      <div className="card-elevation-lg p-6 bg-[#111827] rounded-2xl border border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
          <div>
            <h3 className="text-base font-extrabold text-white sentence-case">
              6-hour temperature trend
            </h3>
            <p className="text-xs text-slate-400 sentence-case mt-0.5 font-medium">
              Historical battery telemetry recorded every hour
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-full shadow-2xs">
            <span className="flex items-center gap-1.5 text-slate-200 font-bold">
              <span className="w-3 h-1 rounded-full" style={{ backgroundColor: getLineColor() }} />
              <span className="sentence-case">Temperature (°C)</span>
            </span>
            <span className="text-slate-600">|</span>
            <span className="text-slate-400 font-semibold sentence-case">Safe limit: 40°C</span>
          </div>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={vehicle.trendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={getLineColor()} stopOpacity={0.35} />
                  <stop offset="95%" stopColor={getLineColor()} stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1E293B" />
              <XAxis dataKey="time" tick={{ fontSize: 12, fill: '#9CA3AF' }} tickLine={false} axisLine={{ stroke: '#334155' }} />
              <YAxis domain={['dataMin - 5', 'dataMax + 5']} tick={{ fontSize: 12, fill: '#9CA3AF' }} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0F172A',
                  borderRadius: '12px',
                  border: '1px solid #334155',
                  boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5)',
                  color: '#FFFFFF',
                  fontSize: '12px',
                  fontWeight: '700'
                }}
                formatter={(val: any) => [`${val}°C`, 'Temperature']}
              />
              <Area
                type="monotone"
                dataKey="temperature"
                stroke={getLineColor()}
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#tempGradient)"
                dot={{ r: 4, fill: getLineColor(), strokeWidth: 2, stroke: '#0F172A' }}
                activeDot={{ r: 6, stroke: getLineColor(), strokeWidth: 3, fill: '#FFFFFF' }}
                isAnimationActive={true}
                animationDuration={1200}
                animationEasing="ease-in-out"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Driver Alerted by SMS Banner */}
      <div className="card-flat p-4.5 bg-emerald-950/40 border border-emerald-500/30 rounded-2xl shadow-2xs flex items-center justify-between gap-4 hover:shadow-md transition-all duration-200">
        <div className="flex items-center gap-3.5">
          <div className="p-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl shrink-0 shadow-md shadow-emerald-500/20">
            <MessageSquareText className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-extrabold text-emerald-300 sentence-case">
              Driver alerted by SMS in English + Hindi
            </p>
            <p className="text-xs text-emerald-400/80 font-semibold sentence-case">
              Automated instant alert sent to {vehicle.driverName} via SMS gateway
            </p>
          </div>
        </div>

        <button
          onClick={() => setShowSmsModal(true)}
          className="px-4 py-2 bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500 hover:text-white shadow-xs rounded-full text-xs font-bold transition-all shrink-0 cursor-pointer sentence-case"
        >
          View SMS log
        </button>
      </div>

      {/* Past Alerts Section with Distinct Icons & Status Chips */}
      <div className="card-elevation-lg p-6 bg-[#111827] rounded-2xl border border-slate-800">
        <h3 className="text-base font-extrabold text-white mb-4 sentence-case">
          Past alerts
        </h3>

        <div className="space-y-3">
          {vehicle.pastAlerts.map((alert) => (
            <div
              key={alert.id}
              className="p-4 bg-slate-900/80 border border-slate-800 rounded-xl flex items-start justify-between gap-4 hover:border-slate-700 transition-all duration-150"
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5 shrink-0">
                  {getAlertIcon(alert.severity)}
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-sm font-bold text-white sentence-case">
                      {alert.message}
                    </p>
                    
                    {/* Resolved / Open Status Chip */}
                    {alert.status === 'resolved' ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 sentence-case">
                        <CheckCircle2 className="w-3 h-3" />
                        Resolved
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-amber-500/10 text-amber-400 border border-amber-500/30 sentence-case">
                        <AlertTriangle className="w-3 h-3" />
                        Open
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-400 mt-1 sentence-case">
                    Action taken: <span className="text-slate-200 font-semibold">{alert.action}</span>
                  </p>
                </div>
              </div>
              <span className="text-xs text-slate-500 whitespace-nowrap font-bold shrink-0">
                {alert.date}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Modal preview */}
      {showSmsModal && (
        <SmsAlertModal vehicle={vehicle} onClose={() => setShowSmsModal(false)} />
      )}
    </div>
  );
};
