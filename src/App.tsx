import { useState } from 'react';
import { Header } from './components/Header';
import { SignIn } from './components/SignIn';
import { MyVehicle } from './components/MyVehicle';
import { FleetOverview } from './components/FleetOverview';
import { DashboardSkeleton } from './components/DashboardSkeleton';
import { useAllVehicles } from './hooks/useAllVehicles';
import type { UserRole } from './types';

export function App() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [currentRole, setCurrentRole] = useState<UserRole>('vehicle_owner');
  const [selectedVehicleId, setSelectedVehicleId] = useState<string>('EV-8842');
  const [isFleetDrilldown, setIsFleetDrilldown] = useState<boolean>(false);

  const vehiclesObj = useAllVehicles(); // live data from Firebase, e.g. { "EV-8842": {...} }
  const vehicles = Object.values(vehiclesObj || {});

  const selectedVehicle =
    vehicles.find((v: any) => v.vehicleId === selectedVehicleId) || vehicles[0];

  const handleSignIn = (role: UserRole) => {
    setCurrentRole(role);
    setIsAuthenticated(true);
    setIsFleetDrilldown(false);
  };

  const handleRoleChange = (role: UserRole) => {
    setCurrentRole(role);
    setIsFleetDrilldown(false);
  };

  const handleSelectVehicleFromFleet = (vehicleId: string) => {
    setSelectedVehicleId(vehicleId);
    setCurrentRole('vehicle_owner');
    setIsFleetDrilldown(true);
  };

  const handleSelectVehicleDropdown = (vehicleId: string) => {
    setSelectedVehicleId(vehicleId);
  };

  const handleBackToFleet = () => {
    setCurrentRole('fleet_owner');
    setIsFleetDrilldown(false);
  };

  return (
    <div className="min-h-screen bg-[#F8FAF9] flex flex-col text-gray-900 selection:bg-[#E1F5EE] selection:text-[#0F6E56]">
      <Header
        currentRole={currentRole}
        onRoleChange={handleRoleChange}
        onSignOut={() => setIsAuthenticated(false)}
        isAuthenticated={isAuthenticated}
      />

      <main className="flex-1">
        {!isAuthenticated ? (
          <SignIn onSignIn={handleSignIn} />
        ) : vehicles.length === 0 ? (
          <DashboardSkeleton />
        ) : currentRole === 'vehicle_owner' && selectedVehicle ? (
          <MyVehicle
            vehicle={selectedVehicle as any}
            allVehicles={vehicles as any}
            onSelectVehicle={handleSelectVehicleDropdown}
            onBackToFleet={handleBackToFleet}
            isFleetDrilldown={isFleetDrilldown}
          />
        ) : (
          <FleetOverview
            vehicles={vehicles as any}
            onSelectVehicle={handleSelectVehicleFromFleet}
          />
        )}
      </main>

      <footer className="border-t border-[#EEF2F0] bg-white py-4 px-4 text-center text-xs text-gray-500 mt-auto">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#0F6E56]" />
            <span className="font-semibold text-gray-700 sentence-case">Battery guardian IoT dashboard</span>
            <span>•</span>
            <span className="sentence-case">Electric scooter & e-rickshaw thermal safety</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-gray-400 sentence-case">Flat design system • Tailwind CSS</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;