import React from 'react';
import { AlertLevel } from '../types';

interface OverviewCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  alertLevel?: AlertLevel;
}

export const OverviewCard: React.FC<OverviewCardProps> = ({ title, value, icon, alertLevel }) => {
  const alertClasses = {
    [AlertLevel.CRITICAL]: 'text-sentinel-red shadow-glow-red',
    [AlertLevel.WARNING]: 'text-sentinel-orange shadow-glow-orange',
    [AlertLevel.INFO]: 'text-sentinel-slate',
    [AlertLevel.HEALTHY]: 'text-sentinel-slate',
  };
  
  const iconColorClass = alertLevel ? alertClasses[alertLevel] : 'text-sentinel-green';

  return (
    <div className="bg-sentinel-light-blue/60 backdrop-blur-sm border border-sentinel-green/20 p-5 rounded-lg shadow-lg flex items-center space-x-4 transition-transform hover:scale-105 hover:shadow-glow-green">
      <div className={`p-3 rounded-full bg-sentinel-blue/50 ${iconColorClass}`}>
        {icon}
      </div>
      <div>
        <p className="text-sm text-sentinel-slate font-medium">{title}</p>
        <p className={`text-2xl font-bold text-sentinel-light-slate ${alertLevel ? alertClasses[alertLevel] : ''}`}>{value}</p>
      </div>
    </div>
  );
};