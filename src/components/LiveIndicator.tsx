import React from 'react';

interface LiveIndicatorProps {
    isActive: boolean;
}

const LiveIndicator: React.FC<LiveIndicatorProps> = ({ isActive }) => {
    return (
        <div className="flex items-center space-x-2" title="This dashboard simulates continuous SCADA alarm ingestion to demonstrate real-time grouping and deduplication behavior.">
            <div className="relative flex h-8 w-12 items-center justify-center overflow-hidden rounded bg-slate-900 ring-1 ring-slate-700">
                {/* Grid Background */}
                <div className="absolute inset-0 opacity-20"
                    style={{
                        backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)',
                        backgroundSize: '4px 4px'
                    }}>
                </div>

                {/* ECG Line */}
                {isActive && (
                    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 50 20" preserveAspectRatio="none">
                        <path
                            d="M0 10 L5 10 L8 5 L12 15 L15 10 L25 10 L28 2 L32 18 L35 10 L50 10"
                            fill="none"
                            stroke="#22c55e"
<<<<<<< HEAD
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="drop-shadow-[0_0_2px_rgba(34,197,94,0.8)]"
                            style={{
                                strokeDasharray: '50',
                                strokeDashoffset: '100',
                                animation: 'dash 1.5s linear infinite'
=======
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="animate-ecg-move"
                            style={{
                                strokeDasharray: '50',
                                strokeDashoffset: '100', // Start hidden
                                animation: 'dash 2s linear infinite'
>>>>>>> e76f46705d31e8b15a824d8d50f51a927fd2f7ee
                            }}
                        >
                        </path>
                    </svg>
                )}

                {!isActive && (
                    <div className="h-0.5 w-full bg-slate-600"></div>
                )}
            </div>
            <div className="flex flex-col">
                <span className="text-xs font-bold text-slate-700">Live SCADA Sim</span>
<<<<<<< HEAD
                <span className={`text-[10px] uppercase tracking-wider flex items-center gap-1.5 ${isActive ? 'text-green-600 font-semibold' : 'text-slate-400'}`}>
                    <span className={`relative flex h-2 w-2`}>
                        {isActive && <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>}
                        <span className={`relative inline-flex rounded-full h-2 w-2 ${isActive ? 'bg-green-500' : 'bg-slate-400'}`}></span>
                    </span>
=======
                <span className={`text-[10px] uppercase tracking-wider ${isActive ? 'text-green-600 font-semibold' : 'text-slate-400'}`}>
>>>>>>> e76f46705d31e8b15a824d8d50f51a927fd2f7ee
                    {isActive ? 'Connected' : 'Paused'}
                </span>
            </div>
            <style>{`
        @keyframes dash {
          0% {
            stroke-dashoffset: 50;
<<<<<<< HEAD
            transform: translateX(-50%);
            opacity: 0;
          }
          20% {
            opacity: 1;
          }
          80% {
             opacity: 1;
=======
            transform: translateX(-100%);
          }
          50% {
             stroke-dashoffset: 0;
>>>>>>> e76f46705d31e8b15a824d8d50f51a927fd2f7ee
          }
          100% {
            stroke-dashoffset: -50;
            transform: translateX(100%);
<<<<<<< HEAD
            opacity: 0;
=======
>>>>>>> e76f46705d31e8b15a824d8d50f51a927fd2f7ee
          }
        }
      `}</style>
        </div>
    );
};

export default LiveIndicator;
