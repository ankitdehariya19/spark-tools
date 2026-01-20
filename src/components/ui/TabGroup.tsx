import React from 'react';


export interface Tab {

    value: string;

    label: string;

    count?: number;
}


export interface TabGroupProps {

    tabs: Tab[];

    activeTab: string;

    onChange: (value: string) => void;

    className?: string;
}


export default function TabGroup({ tabs, activeTab, onChange, className = '' }: TabGroupProps) {
    return (
        <div className={`glass rounded-xl p-2 inline-flex shadow-md flex-wrap gap-2 ${className}`}>
            {tabs.map((tab) => (
                <button
                    key={tab.value}
                    onClick={() => onChange(tab.value)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${activeTab === tab.value
                        ? 'bg-gray-100 text-gray-900'
                        : 'text-gray-300 hover:bg-gray-800'
                        }`}
                >
                    {tab.label}
                    {tab.count !== undefined && ` (${tab.count})`}
                </button>
            ))}
        </div>
    );
}
