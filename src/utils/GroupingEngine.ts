<<<<<<< HEAD
import type { Alarm, AlarmGroup, Severity, PredictiveInsight } from '../types';
=======
import type { Alarm, AlarmGroup, Severity } from '../types';
>>>>>>> e76f46705d31e8b15a824d8d50f51a927fd2f7ee

export class GroupingEngine {
    private groups: AlarmGroup[];
    private timeWindowMs: number;

    constructor(initialGroups: AlarmGroup[] = [], timeWindowMinutes: number = 10) {
        this.groups = [...initialGroups];
        this.timeWindowMs = timeWindowMinutes * 60 * 1000;
    }

    public processAlarm(alarm: Alarm): AlarmGroup[] {
        const alarmTime = new Date(alarm.timestamp).getTime();
        let matchedGroupIndex = -1;

        // Find best matching group
        for (let i = 0; i < this.groups.length; i++) {
            const group = this.groups[i];
            const groupTime = new Date(group.lastTimestamp).getTime();

            // 1. Must match Asset and Category
            if (group.assetId === alarm.assetId && group.category === alarm.category) {

                // 2. Must be within time window
                if (Math.abs(alarmTime - groupTime) <= this.timeWindowMs) {
                    matchedGroupIndex = i;
                    break;
                }
            }
        }

        if (matchedGroupIndex !== -1) {
            // Update existing group
            const group = this.groups[matchedGroupIndex];

            // Update metadata
            group.count++;
            if (new Date(alarm.timestamp) > new Date(group.lastTimestamp)) {
                group.lastTimestamp = alarm.timestamp;
            }

            // Update severity if new alarm is higher
            if (this.isSeverityHigher(alarm.severity, group.severity)) {
                group.severity = alarm.severity;
            }

            // Add to internal list
            group.alarms.unshift(alarm);

            // Update groups array (immutability + bubble to top)
            const newGroups = [...this.groups];
            newGroups.splice(matchedGroupIndex, 1); // Remove from old position
            this.groups = [{ ...group }, ...newGroups]; // Add to front

        } else {
            // Create new group
            const newGroup: AlarmGroup = {
                id: `GRP-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
                assetId: alarm.assetId,
                assetName: alarm.assetName,
                assetType: alarm.assetType,
                severity: alarm.severity,
                category: alarm.category,
                description: alarm.description, // Initial description
                count: 1,
                lastTimestamp: alarm.timestamp,
                alarms: [alarm],
            };

            // Add to front of list
            this.groups = [newGroup, ...this.groups];
        }

        return this.groups;
    }

    private isSeverityHigher(newSev: Severity, oldSev: Severity): boolean {
        const weights: Record<Severity, number> = {
            Critical: 3,
            High: 2,
            Medium: 1,
            Low: 0,
        };
        return weights[newSev] > weights[oldSev];
    }

    public getGroups(): AlarmGroup[] {
        return this.groups;
    }
<<<<<<< HEAD

    public attachInsight(insight: PredictiveInsight, assetId: string): void {
        // Find group for this asset (prioritize existing High/Critical, or just the most recent)
        const groupIndex = this.groups.findIndex(g => g.assetId === assetId);

        if (groupIndex !== -1) {
            const group = this.groups[groupIndex];
            // Only update if new insight is higher severity or newer
            if (!group.predictiveInsight || this.isSeverityHigher(insight.severity, group.predictiveInsight.severity)) {

                // Immutable update
                const newGroup = { ...group, predictiveInsight: insight };
                const newGroups = [...this.groups];
                newGroups[groupIndex] = newGroup;
                this.groups = newGroups;
            }
        }
    }
=======
>>>>>>> e76f46705d31e8b15a824d8d50f51a927fd2f7ee
}
