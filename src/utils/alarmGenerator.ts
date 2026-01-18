import type { Alarm, AssetType, Severity } from '../types';

const ASSETS = [
    { id: 'SOL-001', name: 'Solar Field A - Inverter 1', type: 'Solar' },
    { id: 'SOL-002', name: 'Solar Field A - Inverter 2', type: 'Solar' },
    { id: 'WIND-001', name: 'Wind Turbine 1', type: 'Wind' },
    { id: 'WIND-005', name: 'Wind Turbine 5', type: 'Wind' },
    { id: 'BESS-001', name: 'Battery Unit 1', type: 'BESS' },
    { id: 'BESS-002', name: 'Battery Unit 2', type: 'BESS' },
] as const;

const SCENARIOS = {
    Solar: [
        { category: 'Inverter Fault', severity: 'Critical', description: 'Inverter DC Overvoltage Trip' },
        { category: 'Inverter Fault', severity: 'High', description: 'Inverter Overheating Warning' },
        { category: 'Communication', severity: 'Low', description: 'Communication Latency' },
        { category: 'Mechanical', severity: 'Medium', description: 'Tracker Motor Stall' },
    ],
    Wind: [
        { category: 'Temperature', severity: 'High', description: 'Gearbox Oil Temperature High' },
        { category: 'Mechanical', severity: 'Critical', description: 'Blade Pitch Control Failure' },
        { category: 'Sensor', severity: 'Low', description: 'Anemometer calibration required' },
        { category: 'Electrical', severity: 'Medium', description: 'Generator Phase Imbalance' },
    ],
    BESS: [
        { category: 'Electrical', severity: 'Medium', description: 'Cell Imbalance Warning' },
        { category: 'Thermal', severity: 'High', description: 'Cooling System Fan Failure' },
        { category: 'System', severity: 'Critical', description: 'BMS Communication Lost' },
        { category: 'Electrical', severity: 'Low', description: 'State of Charge Calibration Needed' },
    ],
};

let alarmCounter = 1000;

export const generateAlarm = (): Alarm => {
    alarmCounter++;
    const asset = ASSETS[Math.floor(Math.random() * ASSETS.length)];
    const scenarios = SCENARIOS[asset.type as AssetType];
    const scenario = scenarios[Math.floor(Math.random() * scenarios.length)];

    // 20% chance to generate a duplicate description variation
    let description = scenario.description;
    if (Math.random() < 0.2) {
        const variations = [
            ' - detected',
            ' (sensor reading)',
            ' - check local logs',
            ''
        ];
        description += variations[Math.floor(Math.random() * variations.length)];
    }

    return {
        id: `ALM-${alarmCounter}`,
        assetId: asset.id,
        assetName: asset.name,
        assetType: asset.type as AssetType,
        severity: scenario.severity as Severity,
        category: scenario.category,
        timestamp: new Date().toISOString(),
        description: description,
        status: 'Active',
    };
};
