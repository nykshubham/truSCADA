import type { AssetType, Severity, PredictiveInsight } from '../types';
import type { TelemetryData } from './TelemetryGenerator';

// History buffer for trend analysis (last 20 points ~ 1 min if 3s interval, need more for real logic but ok for demo)
const historyCache: Record<string, TelemetryData[]> = {};
const HISTORY_LIMIT = 50;

export class PredictiveEngine {

    public analyze(telemetry: TelemetryData): PredictiveInsight[] {
        const insights: PredictiveInsight[] = [];
        const { assetId } = telemetry;

        // Update History
        if (!historyCache[assetId]) historyCache[assetId] = [];
        historyCache[assetId].push(telemetry);
        if (historyCache[assetId].length > HISTORY_LIMIT) {
            historyCache[assetId].shift(); // Keep window sliding
        }

        const history = historyCache[assetId];

        // 1. Rule-Based Checks
        const ruleInsights = this.checkRules(telemetry, history);
        insights.push(...ruleInsights);

        // 2. Anomaly Detection (Z-Score)
        if (history.length > 10) {
            const anomalyInsights = this.detectAnomalies(telemetry, history);
            insights.push(...anomalyInsights);
        }

        // 3. Trend Forecasting
        if (history.length > 20) {
            const forecastInsights = this.forecastTrends(telemetry, history);
            insights.push(...forecastInsights);
        }

        return insights;
    }

    private checkRules(current: TelemetryData, history: TelemetryData[]): PredictiveInsight[] {
        const insights: PredictiveInsight[] = [];

        // Solar Rules
        if (current.assetType === 'Solar') {
            // Rapid Temp Rise
            if (history.length > 5) {
                const prev = history[history.length - 5];
                const rateOfChange = (current.temperature - prev.temperature) / 5; // deg per tick
                if (rateOfChange > 1.5) {
                    insights.push({
                        type: 'Rule',
                        severity: 'High',
                        description: 'Rapid, abnormal temperature rise detected',
                        metric: 'Temperature',
                        trendDirection: 'Up',
                        confidence: 0.9
                    });
                }
            }
        }

        // BESS Rules
        if (current.assetType === 'BESS' && current.soc !== undefined) {
            if (current.soc < 10) {
                insights.push({
                    type: 'Rule',
                    severity: 'Medium',
                    description: 'SOC critical low - discharge risk',
                    metric: 'SOC',
                    trendDirection: 'Down',
                    confidence: 0.95
                });
            }
        }

        return insights;
    }

    private detectAnomalies(current: TelemetryData, history: TelemetryData[]): PredictiveInsight[] {
        const insights: PredictiveInsight[] = [];

        // Helper: Calculate Mean and StdDev
        const calculateStats = (values: number[]) => {
            const mean = values.reduce((a, b) => a + b, 0) / values.length;
            const variance = values.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / values.length;
            return { mean, stdDev: Math.sqrt(variance) };
        };

        // Check Temperature Anomaly
        const temps = history.map(h => h.temperature);
        const { mean, stdDev } = calculateStats(temps.slice(0, -1)); // Exclude current to avoid bias

        if (stdDev > 0.1) { // Avoid div by zero on flat lines
            const zScore = (current.temperature - mean) / stdDev;

            if (Math.abs(zScore) > 3) {
                insights.push({
                    type: 'Anomaly',
                    severity: 'High',
                    description: `Statistical Anomaly: Temperature spike (Z: ${zScore.toFixed(1)})`,
                    metric: 'Temperature',
                    trendDirection: zScore > 0 ? 'Up' : 'Down',
                    confidence: 0.85
                });
            }
        }

        return insights;
    }

    private forecastTrends(current: TelemetryData, history: TelemetryData[]): PredictiveInsight[] {
        const insights: PredictiveInsight[] = [];

        // Simple Linear Regression for Temperature
        // y = mx + c
        const n = history.length;
        let sumX = 0, sumY = 0, sumXY = 0, sumXX = 0;

        history.forEach((h, i) => {
            sumX += i;
            sumY += h.temperature;
            sumXY += i * h.temperature;
            sumXX += i * i;
        });

        const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
        const intercept = (sumY - slope * sumX) / n;

        // Predict 20 ticks ahead
        const predictedTemp = slope * (n + 20) + intercept;

        // Thresholds
        const TEMP_LIMIT = current.assetType === 'Wind' ? 80 : 65;

        if (predictedTemp > TEMP_LIMIT) {
            // Calculate time to threshold
            // limit = slope * (n + t) + intercept
            // t = (limit - intercept) / slope - n
            const ticksToLimit = (TEMP_LIMIT - intercept) / slope - n;
            const minsToLimit = Math.ceil(ticksToLimit * 3.5 / 60); // 3.5s per tick

            if (minsToLimit > 0 && minsToLimit < 30) {
                insights.push({
                    type: 'Forecast',
                    severity: 'Medium',
                    description: `Predicted overheating in ~${minsToLimit} mins`,
                    metric: 'Temperature',
                    predictedValue: parseFloat(predictedTemp.toFixed(1)),
                    timeToThreshold: minsToLimit,
                    trendDirection: 'Up',
                    confidence: 0.75
                });
            }
        }

        return insights;
    }
}
