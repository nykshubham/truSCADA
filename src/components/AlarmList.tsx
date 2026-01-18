import { AlertCircle, AlertTriangle, Info, CheckCircle } from 'lucide-react';
import type { Alarm, Severity } from '../types';

interface AlarmListProps {
    alarms: Alarm[];
}

const SeverityBadge: React.FC<{ severity: Severity }> = ({ severity }) => {
    const colors = {
        Critical: 'bg-red-100 text-red-700 border-red-200',
        High: 'bg-orange-100 text-orange-700 border-orange-200',
        Medium: 'bg-yellow-100 text-yellow-700 border-yellow-200',
        Low: 'bg-green-100 text-green-700 border-green-200',
    };

    const icons = {
        Critical: AlertCircle,
        High: AlertTriangle,
        Medium: Info,
        Low: CheckCircle, // or other icon
    };

    const Icon = icons[severity];

    return (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${colors[severity]}`}>
            <Icon className="w-3 h-3 mr-1" />
            {severity}
        </span>
    );
};

const AlarmList: React.FC<AlarmListProps> = ({ alarms }) => {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
                <h3 className="text-base font-semibold text-slate-900">Active Alarms</h3>
                <span className="bg-slate-200 text-slate-700 text-xs font-medium px-2 py-1 rounded-full">{alarms.length} Total</span>
            </div>
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200">
                    <thead className="bg-slate-50">
                        <tr>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Severity</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Asset</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Description</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Time</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                            <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Action</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-slate-200">
                        {alarms.map((alarm) => (
                            <tr key={alarm.id} className="hover:bg-slate-50 transition-colors">
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <SeverityBadge severity={alarm.severity} />
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm font-medium text-slate-900">{alarm.assetName}</div>
                                    <div className="text-xs text-slate-500">{alarm.assetType} • {alarm.assetId}</div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="text-sm text-slate-900">{alarm.description}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                    {new Date(alarm.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    <div className="text-xs">{new Date(alarm.timestamp).toLocaleDateString()}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-slate-100 text-slate-800">
                                        {alarm.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                    <button className="text-brand-accent hover:text-blue-700">View</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AlarmList;
