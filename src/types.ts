export type RiskLevel = 'safe' | 'warning' | 'danger' | 'fully_charged' | 'overheating';

export interface TrendPoint {
  time: string;
  temperature: number;
}

export interface PastAlert {
  id: string;
  message: string;
  action: string;
  date: string;
  severity: 'safe' | 'warning' | 'danger' | 'fully_charged' | 'overheating';
  status: 'resolved' | 'open';
}

export interface Vehicle {
  vehicleId: string;
  driverName: string;
  riskLevel: RiskLevel;
  temperature: number;
  batteryPercent: number;
  current: number;
  humidity: number;
  chargeCycles: number;
  batteryHealthPercent: number;
  estimatedRemainingRangeKm: number;
  estimatedRemainingTimeHours: number;
  whatIsHappening: string;
  actionToTake: string;
  trendData: TrendPoint[];
  pastAlerts: PastAlert[];
  lastUpdatedMinutesAgo: number;
  modelName?: string;
  location?: string;
}

export type UserRole = 'vehicle_owner' | 'fleet_owner';
