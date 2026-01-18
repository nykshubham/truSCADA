import type { Alarm, AlarmGroup } from '../types';

export const groupAlarms = (alarms: Alarm[]): AlarmGroup[] => {
    const groups: { [key: string]: AlarmGroup } = {};

    alarms.forEach((alarm) => {
        // Group key based on Asset ID and Category (and effectively description similarity for MVP)
        const key = `${alarm.assetId}-${alarm.category}`;

        if (!groups[key]) {
            groups[key] = {
                id: `GRP-${Object.keys(groups).length + 1}`,
                assetId: alarm.assetId,
                assetName: alarm.assetName,
                assetType: alarm.assetType,
                severity: alarm.severity, // Initialize with first alarm's severity
                category: alarm.category,
                description: alarm.description, // Use first alarm's description as group title
                count: 0,
                lastTimestamp: alarm.timestamp,
                alarms: [],
            };
        }

        const group = groups[key];
        group.alarms.push(alarm);
        group.count++;

        // Update timestamp to the latest one
        if (new Date(alarm.timestamp) > new Date(group.lastTimestamp)) {
            group.lastTimestamp = alarm.timestamp;
        }

        // Update severity if new alarm is more critical
        const severityWeight = { Critical: 3, High: 2, Medium: 1, Low: 0 };
        if (severityWeight[alarm.severity] > severityWeight[group.severity]) {
            group.severity = alarm.severity;
        }
    });

    return Object.values(groups).sort((a, b) => {
        // Sort groups by latest timestamp
        return new Date(b.lastTimestamp).getTime() - new Date(a.lastTimestamp).getTime();
    });
};

export const calculateNoiseReduction = (totalAlarms: number, totalGroups: number): number => {
    if (totalAlarms === 0) return 0;
    return Math.round(((totalAlarms - totalGroups) / totalAlarms) * 100);
};
