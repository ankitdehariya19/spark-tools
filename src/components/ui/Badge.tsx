import React from 'react';
import { TaskStatus, TaskPriority, ProjectStatus } from '@/types/project';
import { getTaskStatusColor, getTaskPriorityColor, getProjectStatusColor } from '@/utils/helpers';


export type BadgeType = 'task-status' | 'task-priority' | 'project-status' | 'custom';


export interface BadgeProps {

    type?: BadgeType;

    value: TaskStatus | TaskPriority | ProjectStatus | string;

    customClasses?: string;
}

function getBadgeClasses(type: BadgeType, value: string, customClasses?: string): string {
    if (type === 'custom' && customClasses) {
        return customClasses;
    }

    switch (type) {
        case 'task-status':
            return getTaskStatusColor(value as TaskStatus);
        case 'task-priority':
            return getTaskPriorityColor(value as TaskPriority);
        case 'project-status':
            return getProjectStatusColor(value as ProjectStatus);
        default:
            return 'bg-gray-700 text-gray-300';
    }
}

export default function Badge({ type = 'custom', value, customClasses }: BadgeProps) {
    return (
        <span className={`px-1.5 py-0.5 rounded text-xs font-medium ${getBadgeClasses(type, value as string, customClasses)}`}>
            {value}
        </span>
    );
}
