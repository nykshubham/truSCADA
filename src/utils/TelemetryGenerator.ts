import type { AssetType } from '../types';

export interface TelemetryData {
    assetId: string;
    assetType: AssetType;
    timestamp: string;
    temperature: number; // Celsius
    voltage: number; // Volts
    power: number; // kW
    rpm?: number; // Wind only
    soc?: number; // BESS only (%)
    vibration?: number; // mm/s (Simulated for generic mechanical health)
}

// Initial state cache to simulate smooth transitions/drifts
const telemetryCache: Record<string, TelemetryData> = {};

export const generateTelemetry = (assetId: string, assetType: AssetType): TelemetryData => {
    const now = new Date();
    const lastData = telemetryCache[assetId];

    // Base values per asset type
    let baseTemp = 45;
    let baseVoltage = 400;
    let basePower = 100;

    if (assetType === 'Wind') {
        baseTemp = 60; // Gearbox runs hotter
        baseVoltage = 690;
        basePower = 1500;
    } else if (assetType === 'BESS') {
        baseTemp = 25; // Controlled environment
        baseVoltage = 800;
        basePower = 500;
    }

    // Initialize if not present
    if (!lastData) {
        const initial: TelemetryData = {
            assetId,
            assetType,
            timestamp: now.toISOString(),
            temperature: baseTemp,
            voltage: baseVoltage,
            power: basePower,
            vibration: 0.5,
        };
        if (assetType === 'Wind') initial.rpm = 15;
        if (assetType === 'BESS') initial.soc = 80;

        telemetryCache[assetId] = initial;
        return initial;
    }

    // Simulate Drift & Noise
    // Random walk with momentum would be better, but simple random clamp works for demo
    const tempChange = (Math.random() - 0.5) * 0.5; // slow change
    const voltChange = (Math.random() - 0.5) * 2;
    const powerChange = (Math.random() - 0.5) * 5;

    let newTemp = lastData.temperature + tempChange;
    let newVolt = lastData.voltage + voltChange;
    let newPower = lastData.power + powerChange;

    // Apply specific logic per type
    let newRpm = lastData.rpm;
    let newSoc = lastData.soc;

    if (assetType === 'Wind') {
        // Wind speed correlation (implied)
        if (newRpm !== undefined) {
            newRpm += (Math.random() - 0.5) * 1;
            newRpm = Math.max(0, Math.min(newRpm, 30));
        }
    }

    if (assetType === 'BESS') {
        // Battery drains/charges
        if (newSoc !== undefined) {
            newSoc -= 0.05; // Discharging slowly
            if (newSoc < 0) newSoc = 0;
        }
    }

    // 5% chance of "Anomaly Spike" to trigger detection
    if (Math.random() < 0.05) {
        if (Math.random() > 0.5) newTemp += 5; // Sudden heat spike
        else newVolt *= 0.8; // Voltage sag
    }

    // 2% chance of "Hard Drift" (sustained increase)
    if (Math.random() < 0.02) {
        newTemp += 0.5; // persistent rise
    }

    const newData: TelemetryData = {
        assetId,
        assetType,
        timestamp: now.toISOString(),
        temperature: parseFloat(newTemp.toFixed(1)),
        voltage: parseFloat(newVolt.toFixed(1)),
        power: parseFloat(newPower.toFixed(1)),
        vibration: parseFloat((lastData.vibration! + (Math.random() - 0.5) * 0.1).toFixed(2)),
    };

    if (newRpm !== undefined) newData.rpm = parseFloat(newRpm.toFixed(1));
    if (newSoc !== undefined) newData.soc = parseFloat(newSoc.toFixed(1));

    telemetryCache[assetId] = newData;
    return newData;
};
