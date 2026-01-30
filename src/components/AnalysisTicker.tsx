import React, { useEffect, useRef } from 'react';
import { Activity, CheckCircle2, Search } from 'lucide-react';

export interface ScanLog {
    id: string;
    message: string;
    timestamp: number;
    status: 'scanning' | 'ok' | 'warning';
}

interface AnalysisTickerProps {
    logs: ScanLog[];
}

const AnalysisTicker: React.FC<AnalysisTickerProps> = ({ logs }) => {
    const scrollRef = useRef<HTMLDivElement>(null);

    // Auto-scroll to bottom
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [logs]);

    return (
        <div className="w-full bg-slate-900 rounded-lg border border-slate-700 p-3 shadow-inner overflow-hidden flex flex-col h-32">


            <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-1 scrollbar-hide font-mono text-[10px] md:text-xs">
                {logs.length === 0 && (
                    <div className="text-slate-500 italic">Initializing analysis subsystem...</div>
                )}
                {logs.map((log) => (
                    <div key={log.id} className="flex items-center gap-2 animate-in fade-in slide-in-from-left-1 duration-300">
                        <span className="text-slate-500">
                            [{new Date(log.timestamp).toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}]
                        </span>

                        {log.status === 'scanning' && <Search className="h-3 w-3 text-blue-400" />}
                        {log.status === 'ok' && <CheckCircle2 className="h-3 w-3 text-emerald-500" />}
                        {log.status === 'warning' && <Activity className="h-3 w-3 text-amber-500" />}

                        <span className={`${log.status === 'warning' ? 'text-amber-400' :
                            log.status === 'ok' ? 'text-slate-300' : 'text-blue-300'
                            }`}>
                            {log.message}
                        </span>
                    </div>
                ))}
                <div className="animate-pulse text-emerald-500/50">_</div>
            </div>
        </div>
    );
};

export default AnalysisTicker;
