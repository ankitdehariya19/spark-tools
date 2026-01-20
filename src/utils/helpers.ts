
import { TaskStatus, TaskPriority, ProjectStatus, Task } from '@/types/project';
import {
    TASK_STATUS_COLORS,
    TASK_PRIORITY_COLORS,
    PROJECT_STATUS_COLORS,
    DATE_FORMAT_OPTIONS,
} from './constants';


export function getTaskStatusColor(status: TaskStatus): string {
    return TASK_STATUS_COLORS[status] || TASK_STATUS_COLORS[TaskStatus.NOT_STARTED];
}

export function getTaskPriorityColor(priority: TaskPriority): string {
    return TASK_PRIORITY_COLORS[priority] || TASK_PRIORITY_COLORS[TaskPriority.MEDIUM];
}


export function getProjectStatusColor(status: ProjectStatus): string {
    return PROJECT_STATUS_COLORS[status] || PROJECT_STATUS_COLORS[ProjectStatus.ACTIVE];
}

export function formatDate(date: string | Date): string {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    return dateObj.toLocaleDateString('en-US', DATE_FORMAT_OPTIONS);
}

export function calculateProgress(tasks: Task[]): number {
    if (tasks.length === 0) return 0;
    const completedTasks = tasks.filter(t => t.status === TaskStatus.COMPLETED).length;
    return Math.round((completedTasks / tasks.length) * 100);
}

export function truncateText(text: string, maxLength: number): string {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
}

export function generateId(prefix: string = 'id'): string {
    return `${prefix}-${Date.now()}`;
}


export function filterTasksByStatus(tasks: Task[], status: TaskStatus): Task[] {
    return tasks.filter(task => task.status === status);
}

export function countTasksByStatus(tasks: Task[], status: TaskStatus): number {
    return filterTasksByStatus(tasks, status).length;
}
