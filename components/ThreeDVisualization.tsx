import React from 'react';
import { DashboardMetric } from '../types';

interface ThreeDVisualizationProps {
    alert?: DashboardMetric;
}

export const ThreeDVisualization: React.FC<ThreeDVisualizationProps> = ({ alert }) => {
    return (
        <div className="holographic-panel p-4 flex flex-col justify-center items-center min-h-[300px] overflow-hidden">
            <div className="w-full h-full flex justify-center items-center" style={{ perspective: '800px' }}>
                 <div className="relative w-full h-full" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(60deg) rotateZ(0deg)' }}>
                    {/* Rails */}
                    <div className="absolute w-full h-1 bg-sentinel-slate/50 rounded" style={{ top: '45%', transform: 'translateZ(-10px)' }}></div>
                    <div className="absolute w-full h-1 bg-sentinel-slate/50 rounded" style={{ top: '55%', transform: 'translateZ(10px)'}}></div>
                    
                    {/* Sleepers */}
                    {Array.from({ length: 15 }).map((_, i) => (
                        <div key={i} className="absolute w-2 h-16 bg-sentinel-slate/30" style={{
                            left: `${5 + i * 6.5}%`,
                            top: 'calc(50% - 2rem)',
                        }}></div>
                    ))}
                    
                    {/* Alert Marker */}
                    {alert && (
                        <div className="absolute" style={{ left: '60%', top: '50%', transform: 'translate(-50%, -50%)' }}>
                            <div className="w-8 h-8 bg-sentinel-red/50 rounded-full animate-pulse-slow shadow-glow-red"></div>
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-sentinel-red rounded-full"></div>
                        </div>
                    )}
                </div>
            </div>
            {alert && (
                 <div className="absolute bottom-4 left-4 bg-sentinel-blue/80 p-3 rounded">
                    <h3 className="text-lg font-bold text-sentinel-red">{alert.metric.toUpperCase()}</h3>
                    <p className="text-sm text-sentinel-light-slate">{alert.location}</p>
                    <p className="text-xs text-sentinel-slate">{alert.status}</p>
                 </div>
            )}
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