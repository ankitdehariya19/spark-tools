
import { useState, useMemo } from 'react';
import { Task, TaskStatus } from '@/types/project';
import { countTasksByStatus } from '@/utils/helpers';

export type TaskFilter = 'all' | 'not-started' | 'in-progress' | 'completed' | 'not-completed';


export interface UseTaskFiltersReturn {

    filter: TaskFilter;

    setFilter: (filter: TaskFilter) => void;

    filteredTasks: Task[];

    counts: {
        all: number;
        notStarted: number;
        inProgress: number;
        completed: number;
        notCompleted: number;
    };
}

export function useTaskFilters(tasks: Task[]): UseTaskFiltersReturn {
    const [filter, setFilter] = useState<TaskFilter>('all');


    const counts = useMemo(() => ({
        all: tasks.length,
        notStarted: countTasksByStatus(tasks, TaskStatus.NOT_STARTED),
        inProgress: countTasksByStatus(tasks, TaskStatus.IN_PROGRESS),
        completed: countTasksByStatus(tasks, TaskStatus.COMPLETED),
        notCompleted: countTasksByStatus(tasks, TaskStatus.NOT_COMPLETED),
    }), [tasks]);


    const filteredTasks = useMemo(() => {
        if (filter === 'all') return tasks;

        const statusMap: Record<Exclude<TaskFilter, 'all'>, TaskStatus> = {
            'not-started': TaskStatus.NOT_STARTED,
            'in-progress': TaskStatus.IN_PROGRESS,
            'completed': TaskStatus.COMPLETED,
            'not-completed': TaskStatus.NOT_COMPLETED,
        };

        return tasks.filter(task => task.status === statusMap[filter]);
    }, [tasks, filter]);

    return {
        filter,
        setFilter,
        filteredTasks,
        counts,
    };
}
