import React from 'react';

export const ImpactCard: React.FC = () => {
    return (
        <div className="holographic-panel p-6 h-full">
            <h2 className="text-xl font-bold text-sentinel-light-slate mb-4">System Scalability & Impact</h2>
            <div className="space-y-4 text-sm">
                <div>
                    <h3 className="font-semibold text-sentinel-green">Cost-Effective Scale</h3>
                    <p>Low-cost components and autonomous nature make the system economically viable for large-scale deployment across Indian Railways.</p>
                </div>
                <div>
                    <h3 className="font-semibold text-sentinel-green">Proactive Safety</h3>
                    <p>AI-driven approach minimizes the risk of catastrophic accidents, ensuring safer journeys for millions.</p>
                </div>
                <div>
                    <h3 className="font-semibold text-sentinel-green">Indigenous Technology</h3>
                    <p>Supports the Atmanirbhar Bharat mission by providing an indigenous ITMS solution, reducing dependence on expensive imports.</p>
                </div>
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