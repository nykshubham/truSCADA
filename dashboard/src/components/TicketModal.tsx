import React from 'react';
import type { AlarmGroup } from '../types';
import { X, Check } from 'lucide-react';

interface TicketModalProps {
    isOpen: boolean;
    onClose: () => void;
    group: AlarmGroup | null;
}

const TicketModal: React.FC<TicketModalProps> = ({ isOpen, onClose, group }) => {
    if (!isOpen || !group) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm transition-opacity">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-200">
                <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                    <h3 className="text-lg font-bold text-slate-900">Create Maintenance Ticket</h3>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <div className="p-6 space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Issue Summary</label>
                        <input
                            type="text"
                            readOnly
                            value={`${group.description} (${group.count} events)`}
                            className="w-full rounded-lg border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700 border"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Asset</label>
                            <input
                                type="text"
                                readOnly
                                value={group.assetName}
                                className="w-full rounded-lg border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700 border"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Severity</label>
                            <input
                                type="text"
                                readOnly
                                value={group.severity}
                                className="w-full rounded-lg border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700 border"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Assign To</label>
                        <select className="w-full rounded-lg border-slate-300 px-3 py-2 text-sm focus:border-brand-accent focus:ring-brand-accent">
                            <option>Unassigned</option>
                            <option>Field Tech A (On Site)</option>
                            <option>Field Tech B</option>
                            <option>Central Engineering</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Notes</label>
                        <textarea
                            rows={3}
                            className="w-full rounded-lg border-slate-300 px-3 py-2 text-sm focus:border-brand-accent focus:ring-brand-accent"
                            placeholder="Add any specific instructions for the technician..."
                        ></textarea>
                    </div>
                </div>

                <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-end space-x-3">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={() => {
                            alert('Ticket Created! (Simulation)');
                            onClose();
                        }}
                        className="flex items-center px-4 py-2 text-sm font-medium text-white bg-brand-accent rounded-lg hover:bg-sky-500"
                    >
                        <Check className="h-4 w-4 mr-2" />
                        Create Ticket
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TicketModal;
