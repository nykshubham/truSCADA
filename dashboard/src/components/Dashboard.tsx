import React, { useState, useEffect, useRef } from 'react';
import DashboardLayout from './DashboardLayout';
import AlarmGroupItem from './AlarmGroupItem';
import TicketModal from './TicketModal';
import LiveIndicator from './LiveIndicator';
import type { Alarm, AssetType, Severity, AlarmGroup } from '../types';
import mockAlarms from '../data/mock_alarms.json';
import { generateAlarm } from '../utils/alarmGenerator';
import { GroupingEngine } from '../utils/GroupingEngine';
import { Filter, Search, Zap, Play, Pause } from 'lucide-react';

const Dashboard: React.FC = () => {
    const [alarms, setAlarms] = useState<Alarm[]>([]);
    const [groupedAlarms, setGroupedAlarms] = useState<AlarmGroup[]>([]);
    const [filterSeverity, setFilterSeverity] = useState<Severity | 'All'>('All');
    const [filterAssetType, setFilterAssetType] = useState<AssetType | 'All'>('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [isSimulating, setIsSimulating] = useState(true);

    // Ticket Modal State
    const [isTicketModalOpen, setIsTicketModalOpen] = useState(false);
    const [selectedGroup, setSelectedGroup] = useState<AlarmGroup | null>(null);

    // Grouping Engine Ref (to persist state across renders)
    const engineRef = useRef<GroupingEngine>(new GroupingEngine());

    // Initial Data Load
    useEffect(() => {
        const initialAlarms = mockAlarms as Alarm[];
        // Process initial mock alarms
        initialAlarms.forEach(alarm => {
            engineRef.current.processAlarm(alarm);
        });

        setAlarms(initialAlarms);
        setGroupedAlarms(engineRef.current.getGroups());
    }, []);

    // Real-time Simulation Effect
    useEffect(() => {
        let intervalId: ReturnType<typeof setInterval>;

        if (isSimulating) {
            intervalId = setInterval(() => {
                const newAlarm = generateAlarm();

                // 1. Update Raw Alarms (keep last 100 for memory safety in this demo)
                setAlarms(prev => [newAlarm, ...prev].slice(0, 100));

                // 2. Process through Engine
                const updatedGroups = engineRef.current.processAlarm(newAlarm);

                // 3. Update Groups State
                setGroupedAlarms(updatedGroups);

            }, 3500); // Generate alarm every 3.5 seconds
        }

        return () => clearInterval(intervalId);
    }, [isSimulating]);

    const filteredGroups = groupedAlarms.filter((group) => {
        const matchesSeverity = filterSeverity === 'All' || group.severity === filterSeverity;
        const matchesAssetType = filterAssetType === 'All' || group.assetType === filterAssetType;
        const matchesSearch =
            group.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
            group.assetName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            group.id.toLowerCase().includes(searchQuery.toLowerCase());

        return matchesSeverity && matchesAssetType && matchesSearch;
    });

    // Calculate Noise Reduction based on total processed alarms (internal engine count would be better, but this approximates)
    // For demo, we use the current raw list size vs groups, but in reality we'd track total lifetime alarms.
    // Let's rely on the engine's capability to reduce new incoming alarms.
    const noiseReduction = groupedAlarms.length > 0
        ? Math.round(((alarms.length - groupedAlarms.length) / alarms.length) * 100)
        : 0;

    const stats = {
        totalActive: groupedAlarms.length,
        critical: groupedAlarms.filter(g => g.severity === 'Critical').length,
        high: groupedAlarms.filter(g => g.severity === 'High').length,
        rawCount: alarms.length,
    };

    const handleCreateTicket = (group: AlarmGroup) => {
        setSelectedGroup(group);
        setIsTicketModalOpen(true);
    };

    return (
        <DashboardLayout>
            <div className="mb-6 flex items-center justify-between bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex items-center space-x-4">
                    <LiveIndicator isActive={isSimulating} />
                </div>
                <button
                    onClick={() => setIsSimulating(!isSimulating)}
                    className="flex items-center space-x-2 px-3 py-1.5 bg-slate-50 text-slate-700 text-sm font-medium rounded-md border border-slate-200 hover:bg-slate-100 transition-colors"
                >
                    {isSimulating ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    <span>{isSimulating ? 'Pause Stream' : 'Resume'}</span>
                </button>
            </div>

            <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {/* KPI: Noise Reduction */}
                <div className="rounded-xl border border-indigo-100 bg-white p-6 shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 right-0 -mt-2 -mr-2 h-20 w-20 rounded-full bg-indigo-50 opacity-50"></div>
                    <div className="flex items-center justify-between relative z-10">
                        <h3 className="text-sm font-medium text-indigo-900">Noise Reduction</h3>
                        <span className="inline-flex items-center justify-center rounded-full bg-indigo-100 p-2 text-indigo-600">
                            <Zap className="h-4 w-4" />
                        </span>
                    </div>
                    <p className="mt-4 text-3xl font-bold text-indigo-700">{noiseReduction}%</p>
                    <div className="mt-1 flex items-center text-sm text-indigo-600">
                        <span className="font-medium">{stats.rawCount} raw</span>
                        <span className="mx-1">→</span>
                        <span className="font-medium">{stats.totalActive} grouped</span>
                    </div>
                </div>

                <div className="rounded-xl border border-red-100 bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between">
                        <h3 className="text-sm font-medium text-red-600">Critical Issues</h3>
                        <span className="inline-flex items-center justify-center rounded-full bg-red-50 p-2 text-red-500">
                            <Filter className="h-4 w-4" />
                        </span>
                    </div>
                    <p className="mt-4 text-3xl font-bold text-red-700">{stats.critical}</p>
                    <p className="mt-1 text-sm text-red-600">Requires immediate attention</p>
                </div>

                <div className="rounded-xl border border-orange-100 bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between">
                        <h3 className="text-sm font-medium text-orange-600">High Priority</h3>
                        <span className="inline-flex items-center justify-center rounded-full bg-orange-50 p-2 text-orange-500">
                            <Filter className="h-4 w-4" />
                        </span>
                    </div>
                    <p className="mt-4 text-3xl font-bold text-orange-700">{stats.high}</p>
                    <p className="mt-1 text-sm text-slate-500">Impact on PR &gt; 2%</p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between">
                        <h3 className="text-sm font-medium text-slate-500">Total Active Groups</h3>
                        <span className="inline-flex items-center justify-center rounded-full bg-slate-100 p-2 text-slate-500">
                            <Filter className="h-4 w-4" />
                        </span>
                    </div>
                    <p className="mt-4 text-3xl font-bold text-slate-900">{stats.totalActive}</p>
                    <p className="mt-1 text-sm text-slate-500">Across all assets</p>
                </div>
            </div>

            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <h2 className="text-xl font-bold text-slate-900">Smart Alarm Groups</h2>
                <div className="flex flex-col gap-3 sm:flex-row">
                    <div className="relative">
                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                            <Search className="h-4 w-4 text-slate-400" />
                        </div>
                        <input
                            type="text"
                            className="block w-full rounded-lg border border-slate-300 bg-white py-2 pl-10 pr-3 text-sm placeholder-slate-400 focus:border-brand-accent focus:outline-none focus:ring-1 focus:ring-brand-accent sm:w-64"
                            placeholder="Search groups..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <select
                        className="block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-brand-accent focus:outline-none focus:ring-1 focus:ring-brand-accent sm:w-40"
                        value={filterAssetType}
                        onChange={(e) => setFilterAssetType(e.target.value as AssetType | 'All')}
                    >
                        <option value="All">All Assets</option>
                        <option value="Solar">Solar</option>
                        <option value="Wind">Wind</option>
                        <option value="BESS">BESS</option>
                    </select>
                    <select
                        className="block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-brand-accent focus:outline-none focus:ring-1 focus:ring-brand-accent sm:w-40"
                        value={filterSeverity}
                        onChange={(e) => setFilterSeverity(e.target.value as Severity | 'All')}
                    >
                        <option value="All">All Severities</option>
                        <option value="Critical">Critical</option>
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                        <option value="Low">Low</option>
                    </select>
                </div>
            </div>

            <div className="space-y-1">
                {filteredGroups.map((group) => (
                    <AlarmGroupItem
                        key={group.id}
                        group={group}
                        onCreateTicket={handleCreateTicket}
                    />
                ))}
                {filteredGroups.length === 0 && (
                    <div className="text-center py-12 text-slate-500">
                        No alarm groups found matching your criteria.
                    </div>
                )}
            </div>

            <TicketModal
                isOpen={isTicketModalOpen}
                onClose={() => setIsTicketModalOpen(false)}
                group={selectedGroup}
            />
        </DashboardLayout>
    );
};

export default Dashboard;
