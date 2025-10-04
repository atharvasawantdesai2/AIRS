import { AlertLevel, DashboardMetric, ProjectFeature, ArchitectureLayer, VAVDataPoint, SensorDataPoint, TimelineEvent, HistoricalLoss, ProjectedImpact, WeeklyReportEntry } from './types';

export const SIMULATED_RESULTS: DashboardMetric[] = [
  {
    metric: 'Critical Alert',
    location: 'Monkey Hill Tunnel (Ghat Section)',
    status: 'Obstacle Detected (98% Confidence). Triggered by Visual + Ultrasonic Redundancy.',
    significance: 'Immediate safety intervention to prevent derailment/collision.',
    alertLevel: AlertLevel.CRITICAL
  },
  {
    metric: 'Track Degradation Forecast',
    location: 'Lonavala Junction Approach',
    status: 'RUL (Remaining Useful Life): 21 Days. Prediction based on consistent increase in Vertical Acceleration Variance (VAV) over 4 weeks.',
    significance: 'Prevents costly unscheduled repair. Maintenance can be scheduled before critical failure.',
    alertLevel: AlertLevel.WARNING
  },
  {
    metric: 'Component Health',
    location: 'Pune Jn. Outbound Track 3',
    status: 'Bearing Acoustic Signature: ALERT. AI detected early-stage fatigue signature in a specific asset.',
    significance: 'Proactive component replacement, preventing in-transit failure and further track damage.',
    alertLevel: AlertLevel.WARNING
  },
  {
    metric: 'Financial Impact',
    location: 'Total Segment Savings (120 km)',
    status: '70% reduction in track-related failures. 25% reduction in total maintenance labor costs.',
    significance: 'Directly validates the financial ROI of the Predictive Maintenance model.',
    alertLevel: AlertLevel.INFO
  }
];

export const PROJECT_CORE_FEATURES: ProjectFeature[] = [
    {
        feature: 'Node Architecture',
        implementation: 'Self-Contained Module: All processing, sensing, and power management housed within a single, ruggedized, IP67-rated unit.'
    },
    {
        feature: 'Power Autonomy',
        implementation: 'Hybrid Energy Harvesting: Solar Photovoltaics complemented by a No-Contact Kinetic Harvester for 24/7 power.'
    },
    {
        feature: 'Edge Intelligence',
        implementation: 'NVIDIA Jetson Nano / Custom SBC: High-performance local AI pipeline reduces data transmission by >95% for real-time alerts.'
    },
    {
        feature: 'Data Backbone',
        implementation: 'LoRaWAN Mesh Network: Resilient, long-range, low-power communication with a self-healing mesh network.'
    }
];

export const TECHNICAL_ARCHITECTURE: ArchitectureLayer[] = [
    {
        layer: 'A',
        title: 'Sensor Layer (Data Acquisition)',
        components: [
            { name: 'Vibration Sensor (Accelerometer)', description: 'Monitors track stability, rail alignment, and train-induced forces.' },
            { name: 'Acoustic Sensor (MEMS Microphone Array)', description: 'Collects sound signatures for wheel and bearing health.' },
            { name: 'Visual/IR Sensors', description: 'Provides redundant inputs for obstacle classification.' },
        ]
    },
    {
        layer: 'B',
        title: 'Edge AI Layer (Fusion & Prediction)',
        components: [
            { name: 'Multi-Modal Sensor Fusion Engine', description: 'Integrates data from all sensors, achieving a confidence score exceeding 98%.' },
            { name: 'Predictive Maintenance (LSTM Model)', description: 'Analyzes sequential data to forecast track degradation.' },
            { name: 'Real-Time Classification (YOLO Model)', description: 'Instantly classifies objects on the track.' },
        ]
    },
     {
        layer: 'C',
        title: 'Communication & Command',
        components: [
            { name: 'Node-to-Node (Mesh)', description: 'Peer-to-peer LoRaWAN for network resilience.' },
            { name: 'Gateway-to-Cloud', description: 'Immediate critical alerts and routine health reports sent via 4G/5G.' },
        ]
    }
];

export const VAV_CHART_DATA: VAVDataPoint[] = [
  { day: 1, vav: 0.21 },
  { day: 4, vav: 0.23 },
  { day: 7, vav: 0.22 },
  { day: 10, vav: 0.25 },
  { day: 13, vav: 0.28 },
  { day: 16, vav: 0.31 },
  { day: 19, vav: 0.35 },
  { day: 22, vav: 0.40 },
  { day: 25, vav: 0.44 },
  { day: 28, vav: 0.52 },
];

export const VIBRATION_DATA: SensorDataPoint[] = [
    { x: '1s', y: 0.2 }, { x: '2s', y: 0.3 }, { x: '3s', y: -0.1 }, { x: '4s', y: 0.5 }, { x: '5s', y: -0.2 }, { x: '6s', y: 0.1 }, { x: '7s', y: 0.4 },
];

export const ACOUSTIC_DATA: SensorDataPoint[] = [
    { x: '1s', y: 1.2 }, { x: '2s', y: 1.5 }, { x: '3s', y: 1.1 }, { x: '4s', y: 1.8 }, { x: '5s', y: 1.3 }, { x: '6s', y: 1.6 }, { x: '7s', y: 1.9 },
];

export const PREDICTIVE_TIMELINE: TimelineEvent[] = [
    { time: 'T-21 Days', label: 'Initiate Planning', level: AlertLevel.INFO },
    { time: 'T-7 Days', label: 'Schedule Maintenance', level: AlertLevel.WARNING },
    { time: 'T-24 Hours', label: 'Final Check Recommended', level: AlertLevel.CRITICAL },
];

export const DEGRADATION_DETAIL_DATA: SensorDataPoint[] = [
    { x: 'W-4', y: 0.28 }, { x: 'W-3', y: 0.31 }, { x: 'W-2', y: 0.35 }, { x: 'W-1', y: 0.44 }, { x: 'Now', y: 0.52 },
];

export const ACOUSTIC_DETAIL_DATA: SensorDataPoint[] = [
    { x: '12h', y: 1.3 }, { x: '10h', y: 1.4 }, { x: '8h', y: 1.5 }, { x: '6h', y: 1.8 }, { x: '4h', y: 1.9 }, { x: '2h', y: 2.1 }, { x: 'Now', y: 2.4 },
];

export const HISTORICAL_LOSSES: HistoricalLoss[] = [
  { metric: 'Total Financial Loss', historicalData: '₹86,486 crore (2000-2016)', avgLoss: '∼₹31 crore / accident' },
  { metric: 'Total Casualties', historicalData: '∼3,879 people (2000-2016)', avgLoss: '∼0.76 killed / accident' },
  { metric: 'Property Damage', historicalData: '₹313 crore (2019–2024)', avgLoss: '∼₹62.6 crore / year' },
];

export const PROJECTED_IMPACT: ProjectedImpact[] = [
  { scenario: 'Avoided Accidents', metric: 'Reduction in Failures', status: 'Aims to prevent a significant portion of 370 rail failures & 289 rail fractures reported in 2024–2025.' },
  { scenario: 'Avoided Casualties', metric: 'Lives Saved', status: 'Preventing one major derailment provides an invaluable return on investment.' },
  { scenario: 'Avoided Financial Loss', metric: 'Property & Downtime Savings', status: 'A single major derailment prevention could avoid ∼₹150 crore in damages and disruption.' },
];

export const WEEKLY_DAMAGE_REPORT: WeeklyReportEntry[] = [
  { location: 'Lonavala Ghat (ND-405)', predictiveStatus: 'Alert: High Risk (RUL 12 Days). 85% probability of fatigue failure within 3 weeks.', anomalyCount: 3, recommendedAction: 'CRITICAL: Schedule Track/Fastener Replacement by 2025-11-01.', alertLevel: AlertLevel.CRITICAL },
  { location: 'Karjat Yard Approach (ND-510)', predictiveStatus: 'Warning: Medium Risk. Vibration trend shows consistent ↑15% deviation.', anomalyCount: 0, recommendedAction: 'INSPECT: Utilize Drone/Patrol Team for visual confirmation within 7 days.', alertLevel: AlertLevel.WARNING },
  { location: 'Shivajinagar - Pune (ND-220)', predictiveStatus: 'Normal. Baseline stability maintained.', anomalyCount: 0, recommendedAction: 'Routine Monitoring.', alertLevel: AlertLevel.HEALTHY },
];
