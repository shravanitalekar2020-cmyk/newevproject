import React from 'react';
import type { RiskLevel } from '../types';

interface RiskSegmentBarProps {
  riskLevel: RiskLevel;
}

export const RiskSegmentBar: React.FC<RiskSegmentBarProps> = ({ riskLevel }) => {
  let filledSegments = 1;
  let fillColor = 'bg-[#639922]'; // Green for safe / fully charged
  let activeText = 'Safe';

  if (riskLevel === 'fully_charged') {
    filledSegments = 1;
    fillColor = 'bg-[#639922]';
    activeText = 'Fully charged';
  } else if (riskLevel === 'warning') {
    filledSegments = 2;
    fillColor = 'bg-[#BA7517]'; // Amber for warning / getting warm
    activeText = 'Getting warm';
  } else if (riskLevel === 'danger') {
    filledSegments = 3;
    fillColor = 'bg-[#E24B4A]'; // Red for danger
    activeText = 'Danger';
  } else if (riskLevel === 'overheating') {
    filledSegments = 3;
    fillColor = 'bg-[#E24B4A]'; // Red for overheating
    activeText = 'Overheating';
  }

  const getSubtext = () => {
    switch (riskLevel) {
      case 'fully_charged':
        return 'Fully charged — battery full';
      case 'overheating':
        return 'Overheating — thermal limit exceeded';
      case 'danger':
        return 'Danger — highest risk level';
      case 'warning':
        return 'Getting warm — monitor closely';
      default:
        return 'Safe — normal condition';
    }
  };

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-gray-500">Risk status</span>
        <span
          className={`text-sm font-semibold sentence-case ${
            riskLevel === 'safe' || riskLevel === 'fully_charged'
              ? 'text-[#639922]'
              : riskLevel === 'warning'
              ? 'text-[#BA7517]'
              : 'text-[#E24B4A]'
          }`}
        >
          {activeText}
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2 h-3 w-full">
        <div
          className={`h-full rounded-full transition-all duration-300 ${
            filledSegments >= 1 ? fillColor : 'bg-gray-200'
          }`}
        />
        <div
          className={`h-full rounded-full transition-all duration-300 ${
            filledSegments >= 2 ? fillColor : 'bg-gray-200'
          }`}
        />
        <div
          className={`h-full rounded-full transition-all duration-300 ${
            filledSegments >= 3 ? fillColor : 'bg-gray-200'
          }`}
        />
      </div>
      <div className="flex justify-end text-[11px] text-gray-500 mt-1.5 font-medium sentence-case">
        <span>{getSubtext()}</span>
      </div>
    </div>
  );
};
