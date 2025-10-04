import React, { useState } from 'react';
import { DownloadIcon } from './IconComponents';

export const DataExport: React.FC = () => {
    const today = new Date();
    const weekAgo = new Date(today);
    weekAgo.setDate(today.getDate() - 7);

    const formatDate = (date: Date) => date.toISOString().split('T')[0];

    const [sensorType, setSensorType] = useState<'Vibration' | 'Acoustic'>('Vibration');
    const [startDate, setStartDate] = useState(formatDate(weekAgo));
    const [endDate, setEndDate] = useState(formatDate(today));

    const generateSimulatedData = () => {
        const data = [];
        const start = new Date(startDate);
        const end = new Date(endDate);
        
        if (start > end) {
            alert("Start date cannot be after end date.");
            return [];
        }

        for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
            // Generate 24 data points per day (hourly)
            for (let h = 0; h < 24; h++) {
                const timestamp = new Date(d);
                timestamp.setHours(h);

                let value;
                if (sensorType === 'Vibration') {
                    // Simulate values between -0.5 and 0.5
                    value = (Math.random() - 0.5).toFixed(4);
                } else {
                    // Simulate values between 1.0 and 2.5
                    value = (1.0 + Math.random() * 1.5).toFixed(4);
                }
                data.push({ timestamp: timestamp.toISOString(), value });
            }
        }
        return data;
    };

    const handleExport = () => {
        const data = generateSimulatedData();
        if (data.length === 0) return;

        const headers = ['timestamp', 'value'];
        const csvRows = [
            headers.join(','),
            ...data.map(row => `${row.timestamp},${row.value}`)
        ];
        const csvString = csvRows.join('\n');
        
        const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        if (link.download !== undefined) {
            const url = URL.createObjectURL(blob);
            link.setAttribute('href', url);
            link.setAttribute('download', `${sensorType.toLowerCase()}_data_${startDate}_to_${endDate}.csv`);
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    };

    return (
        <div className="holographic-panel p-4">
            <h3 className="text-lg font-semibold text-sentinel-light-slate mb-4">Historical Data Export</h3>
            <div className="space-y-4">
                <div>
                    <label htmlFor="sensorType" className="block text-sm font-medium text-sentinel-slate mb-1">Sensor Type</label>
                    <select
                        id="sensorType"
                        value={sensorType}
                        onChange={(e) => setSensorType(e.target.value as 'Vibration' | 'Acoustic')}
                        className="w-full bg-sentinel-blue/80 border border-sentinel-green/30 rounded-md p-2 text-sentinel-light-slate focus:ring-sentinel-green focus:border-sentinel-green"
                        aria-label="Select sensor type for data export"
                    >
                        <option>Vibration</option>
                        <option>Acoustic</option>
                    </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="startDate" className="block text-sm font-medium text-sentinel-slate mb-1">Start Date</label>
                        <input
                            type="date"
                            id="startDate"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            className="w-full bg-sentinel-blue/80 border border-sentinel-green/30 rounded-md p-2 text-sentinel-light-slate focus:ring-sentinel-green focus:border-sentinel-green"
                            aria-label="Select start date for data export"
                        />
                    </div>
                    <div>
                        <label htmlFor="endDate" className="block text-sm font-medium text-sentinel-slate mb-1">End Date</label>
                        <input
                            type="date"
                            id="endDate"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                            className="w-full bg-sentinel-blue/80 border border-sentinel-green/30 rounded-md p-2 text-sentinel-light-slate focus:ring-sentinel-green focus:border-sentinel-green"
                             aria-label="Select end date for data export"
                        />
                    </div>
                </div>
                <button
                    onClick={handleExport}
                    className="w-full flex items-center justify-center bg-sentinel-green/10 text-sentinel-green font-semibold py-2 px-4 rounded-lg hover:bg-sentinel-green/20 transition-colors"
                    aria-label="Export selected sensor data to CSV"
                >
                    <DownloadIcon />
                    Export CSV
                </button>
            </div>
        </div>
    );
};

const style = document.createElement('style');
style.innerHTML = `
.holographic-panel {
  background-color: rgba(30, 41, 59, 0.6); /* bg-sentinel-light-blue/60 */
  backdrop-filter: blur(4px);
  border: 1px solid rgba(100, 255, 218, 0.2); /* border-sentinel-green/20 */
  border-radius: 0.5rem; /* rounded-lg */
  box-shadow: 0 0 15px rgba(100, 255, 218, 0.5), inset 0 0 4px rgba(100, 255, 218, 0.4); /* shadow-glow-green */
}
/* Style date picker icon */
input[type="date"]::-webkit-calendar-picker-indicator {
    filter: invert(1) grayscale(100%) brightness(50%) sepia(100%) hue-rotate(120deg) saturate(500%);
}
`;
document.head.appendChild(style);