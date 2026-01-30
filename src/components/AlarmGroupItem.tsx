import React, { useState, useEffect } from 'react';
import type { AlarmGroup, Severity } from '../types';
<<<<<<< HEAD
import { ChevronDown, ChevronUp, AlertCircle, AlertTriangle, Info, ExternalLink, TrendingUp, TrendingDown, Minus, BrainCircuit } from 'lucide-react';
=======
import { ChevronDown, ChevronUp, AlertCircle, AlertTriangle, Info, ExternalLink } from 'lucide-react';
>>>>>>> e76f46705d31e8b15a824d8d50f51a927fd2f7ee

interface AlarmGroupItemProps {
    group: AlarmGroup;
    onCreateTicket: (group: AlarmGroup) => void;
}

const severityConfig: Record<Severity, { color: string; icon: React.ReactNode; bg: string }> = {
    Critical: { color: 'text-red-700', icon: <AlertCircle className="h-5 w-5" />, bg: 'bg-red-50' },
    High: { color: 'text-orange-700', icon: <AlertTriangle className="h-5 w-5" />, bg: 'bg-orange-50' },
    Medium: { color: 'text-yellow-700', icon: <Info className="h-5 w-5" />, bg: 'bg-yellow-50' },
    Low: { color: 'text-blue-700', icon: <Info className="h-5 w-5" />, bg: 'bg-blue-50' },
};

const AlarmGroupItem: React.FC<AlarmGroupItemProps> = ({ group, onCreateTicket }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [isHighlighted, setIsHighlighted] = useState(false);
    const { color, icon, bg } = severityConfig[group.severity];

    // Flash highlighting when lastTimestamp changes
    useEffect(() => {
        setIsHighlighted(true);
        const timer = setTimeout(() => setIsHighlighted(false), 2000);
        return () => clearTimeout(timer);
    }, [group.lastTimestamp, group.count]);

    return (
        <div className={`border-b last:border-b-0 border-slate-200 transition-colors duration-500 ease-in-out ${isHighlighted ? 'bg-indigo-50/60' : 'bg-white hover:bg-slate-50'}`}>
            <div
                className="flex items-center p-3 cursor-pointer"
                onClick={() => setIsExpanded(!isExpanded)}
            >
                <div className="mr-3">
                    {isExpanded ? <ChevronUp className="h-4 w-4 text-slate-400" /> : <ChevronDown className="h-4 w-4 text-slate-400" />}
                </div>

                {/* Severity Icon */}
                <div className={`p-2 rounded-full mr-4 ${bg} ${color}`}>
                    {icon}
                </div>

                {/* content */}
                <div className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">

                    {/* Main Info */}
                    <div className="md:col-span-5">
                        <div className="flex items-center gap-2">
                            <span className="font-semibold text-slate-900 text-sm">{group.description}</span>
                            <span className={`px-2 py-0.5 rounded text-[10px] font-medium border ${bg} ${color} border-current opacity-70`}>
                                {group.category}
                            </span>
                        </div>
<<<<<<< HEAD

                        {/* Predictive Insight Badge */}
                        {group.predictiveInsight && (
                            <div className="mt-2 flex items-center gap-2 animate-in fade-in slide-in-from-left-2 duration-300">
                                <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-violet-100 text-violet-700 text-xs font-semibold border border-violet-200 shadow-sm">
                                    <BrainCircuit className="h-3 w-3" />
                                    {group.predictiveInsight.type === 'Forecast' ? 'AI Forecast' :
                                        group.predictiveInsight.type === 'Anomaly' ? 'Anomaly Detected' : 'Rule Violation'}
                                </span>
                                <span className="text-xs font-medium text-slate-600 flex items-center gap-1">
                                    {group.predictiveInsight.description}
                                    {group.predictiveInsight.trendDirection === 'Up' && <TrendingUp className="h-3 w-3 text-red-500" />}
                                    {group.predictiveInsight.trendDirection === 'Down' && <TrendingDown className="h-3 w-3 text-blue-500" />}
                                    {group.predictiveInsight.trendDirection === 'Stable' && <Minus className="h-3 w-3 text-slate-400" />}
                                </span>
                            </div>
                        )}

                        <div className="text-xs text-slate-500 mt-1 flex items-center gap-1">
=======
                        <div className="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
>>>>>>> e76f46705d31e8b15a824d8d50f51a927fd2f7ee
                            <span>{group.assetName}</span>
                            <span className="text-slate-300">•</span>
                            <span>{group.assetType}</span>
                        </div>
                    </div>

                    {/* Badges/Metrics */}
                    <div className="md:col-span-4 flex items-center space-x-4">
                        <div title="Total grouped events" className="flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
                            <span className="text-xs font-bold">{group.count}</span>
                            <span className="text-[10px] uppercase font-medium tracking-wide">Events</span>
                        </div>
                        <div className="text-xs text-slate-400">
                            Last: {new Date(group.lastTimestamp).toLocaleTimeString([], { hour12: false })}
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="md:col-span-3 flex justify-end">
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                onCreateTicket(group);
                            }}
                            className="flex items-center space-x-1 px-3 py-1.5 bg-white border border-slate-200 shadow-sm rounded-md text-slate-700 text-xs font-medium hover:bg-slate-50 hover:text-indigo-600 hover:border-indigo-200 transition-all"
                        >
                            <ExternalLink className="h-3 w-3" />
                            <span>Create Ticket</span>
                        </button>
                    </div>
                </div>
            </div>

            {isExpanded && (
                <div className="pl-14 pr-4 pb-4 animate-in fade-in slide-in-from-top-1 duration-200">
                    <div className="bg-slate-50 rounded-lg border border-slate-200 p-3">
                        <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">Event Timeline</h4>
                        <div className="space-y-2 relative">
                            {/* Vertical Line */}
                            <div className="absolute left-[5.5px] top-2 bottom-2 w-px bg-slate-200"></div>

                            {group.alarms.slice(0, 5).map((alarm, idx) => (
                                <div key={alarm.id} className="relative pl-4 flex items-start group">
                                    <div className="absolute left-[3px] top-1.5 h-1.5 w-1.5 rounded-full bg-slate-400 ring-2 ring-slate-50"></div>
                                    <div className="flex-1 flex justify-between items-start text-xs">
                                        <span className="text-slate-700">
                                            {alarm.description}
                                            {idx === 0 && isHighlighted && (
                                                <span className="ml-2 inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-green-100 text-green-700 animate-pulse">
                                                    NEW
                                                </span>
                                            )}
                                        </span>
                                        <span className="text-slate-400 font-mono text-[10px]">
                                            {new Date(alarm.timestamp).toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                                        </span>
                                    </div>
                                </div>
                            ))}
                            {group.alarms.length > 5 && (
                                <div className="pl-4 text-[10px] text-slate-400 italic">
                                    + {group.alarms.length - 5} more events...
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AlarmGroupItem;
