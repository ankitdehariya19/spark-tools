
import { useMemo } from 'react';
import { Task, TaskStatus } from '@/types/project';
import { countTasksByStatus } from '@/utils/helpers';


export interface UseTaskStatsReturn {

    total: number;

    notStarted: number;

    inProgress: number;

    completed: number;

    notCompleted: number;

    completionRate: number;
}

export function useTaskStats(tasks: Task[]): UseTaskStatsReturn {
    return useMemo(() => {
        const total = tasks.length;
        const notStarted = countTasksByStatus(tasks, TaskStatus.NOT_STARTED);
        const inProgress = countTasksByStatus(tasks, TaskStatus.IN_PROGRESS);
        const completed = countTasksByStatus(tasks, TaskStatus.COMPLETED);
        const notCompleted = countTasksByStatus(tasks, TaskStatus.NOT_COMPLETED);
        const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

        return {
            total,
            notStarted,
            inProgress,
            completed,
            notCompleted,
            completionRate,
        };
    }, [tasks]);
}
