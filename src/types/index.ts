export type AssetType = 'Solar' | 'Wind' | 'BESS';
export type Severity = 'Critical' | 'High' | 'Medium' | 'Low';
export type AlarmStatus = 'Active' | 'Acknowledged' | 'Resolved';

<<<<<<< HEAD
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

=======
>>>>>>> e76f46705d31e8b15a824d8d50f51a927fd2f7ee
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
<<<<<<< HEAD
    predictiveInsight?: PredictiveInsight;
=======
>>>>>>> e76f46705d31e8b15a824d8d50f51a927fd2f7ee
}
