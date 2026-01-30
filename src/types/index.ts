export type AssetType = 'Solar' | 'Wind' | 'BESS';
export type Severity = 'Critical' | 'High' | 'Medium' | 'Low';
export type AlarmStatus = 'Active' | 'Acknowledged' | 'Resolved';

export interface PredictiveInsight {
    type: 'Rule' | 'Anomaly' | 'Forecast';
    severity: Severity;
    description: string;
    metric: string;
    predictedValue?: number;
    timeToThreshold?: number; // Minutes
    trendDirection?: 'Up' | 'Down' | 'Stable';
    confidence: number; // 0-1
}

export interface Alarm {
    id: string;
    assetId: string;
    assetName: string;
    assetType: AssetType;
    severity: Severity;
    category: string;
    timestamp: string;
    description: string;
    status: AlarmStatus;
}

export interface AlarmGroup {
    id: string;
    assetId: string;
    assetName: string;
    assetType: AssetType;
    severity: Severity;
    description: string;
    count: number;
    lastTimestamp: string;
    alarms: Alarm[];
    category: string;
    predictiveInsight?: PredictiveInsight;
}
