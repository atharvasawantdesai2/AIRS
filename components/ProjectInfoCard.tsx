import React from 'react';
import { ProjectFeature } from '../types';

interface ProjectInfoCardProps {
  title: string;
  features: ProjectFeature[];
}

export const ProjectInfoCard: React.FC<ProjectInfoCardProps> = ({ title, features }) => {
  return (
    <div className="holographic-panel p-6 h-full">
      <h2 className="text-xl font-bold text-sentinel-light-slate mb-4">{title}</h2>
      <div className="space-y-4">
        {features.map((item, index) => (
          <div key={index}>
            <h3 className="font-semibold text-sentinel-green">{item.feature}</h3>
            <p className="text-sm">{item.implementation}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// Add this to a global css file or style tag if you have one, to avoid repetition
const style = document.createElement('style');
style.innerHTML = `
.holographic-panel {
  background-color: rgba(30, 41, 59, 0.6); /* bg-sentinel-light-blue/60 */
  backdrop-filter: blur(4px);
  border: 1px solid rgba(100, 255, 218, 0.2); /* border-sentinel-green/20 */
  border-radius: 0.5rem; /* rounded-lg */
  box-shadow: 0 0 15px rgba(100, 255, 218, 0.5), inset 0 0 4px rgba(100, 255, 218, 0.4); /* shadow-glow-green */
}
`;
document.head.appendChild(style);