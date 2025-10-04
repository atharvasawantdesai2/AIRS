import React from 'react';
import { ArchitectureLayer } from '../types';

interface ArchitectureCardProps {
  title: string;
  layers: ArchitectureLayer[];
}

export const ArchitectureCard: React.FC<ArchitectureCardProps> = ({ title, layers }) => {
  return (
    <div className="holographic-panel p-6 h-full">
      <h2 className="text-xl font-bold text-sentinel-light-slate mb-4">{title}</h2>
      <div className="space-y-4">
        {layers.map((layer, index) => (
          <div key={index} className="border-l-2 border-sentinel-green/50 pl-4">
            <h3 className="font-semibold text-sentinel-light-slate">{layer.title}</h3>
            <ul className="list-disc list-inside mt-1 space-y-1 text-sm">
                {layer.components.map((component, compIndex) => (
                    <li key={compIndex}>
                        <span className="font-medium text-sentinel-slate">{component.name}:</span>
                        <span className="text-sentinel-slate/80 ml-1">{component.description}</span>
                    </li>
                ))}
            </ul>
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