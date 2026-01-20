
import React from 'react';

export interface StatCardProps {

    label: string;

    value: string;

    change?: string;

    icon?: React.ReactNode;

    colorClass?: string;

    animationDelay?: number;

    children?: React.ReactNode;
}

export default function StatCard({
    label,
    value,
    change,
    icon,
    colorClass,
    animationDelay = 0,
    children,
}: StatCardProps) {
    return (
        <div
            className="glass rounded-xl p-6 shadow-lg hover:shadow-xl transition-all transform hover:scale-105 animate-fadeIn"
            style={{ animationDelay: `${animationDelay}s` }}
        >
            <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-gray-300">{label}</h3>
                {colorClass && <div className={`w-3 h-3 rounded-full ${colorClass}`}></div>}
                {icon && typeof icon === 'string' && <span className="text-4xl">{icon}</span>}
                {icon && typeof icon !== 'string' && icon}
            </div>
            <p className="text-3xl font-bold text-white mb-1">{value}</p>
            {change && <p className="text-sm text-green-400">{change}</p>}
            {children}
        </div>
    );
}
