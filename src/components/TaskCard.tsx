'use client';

import { Task, TaskStatus, TaskPriority } from '@/types/project';
import { UserRole } from '@/types/auth';
import { useProjects } from '@/contexts/ProjectContext';
import { useAuth } from '@/contexts/AuthContext';
import { getTaskStatusColor, getTaskPriorityColor, formatDate } from '@/utils/helpers';

interface TaskCardProps {
    task: Task;
    showActions?: boolean;
    onReview?: () => void;
}

export default function TaskCard({ task, showActions = true, onReview }: TaskCardProps) {
    const { startTask, completeTask, updateTask } = useProjects();
    const { user } = useAuth();

    const isDeveloper = user?.role === UserRole.DEVELOPER;
    const isManager = user?.role === UserRole.MANAGER;
    const canStart = isDeveloper && task.status === TaskStatus.NOT_STARTED;
    const canRestart = isDeveloper && task.status === TaskStatus.NOT_COMPLETED;
    const canComplete = isDeveloper && task.status === TaskStatus.IN_PROGRESS;
    const canReview = isManager && task.status === TaskStatus.COMPLETED;

    const handleStart = () => {
        if (canStart) {
            startTask(task.id);
        }
    };

    const handleRestart = () => {
        if (canRestart) {
            startTask(task.id);
        }
    };

    const handleComplete = () => {
        if (canComplete) {
            completeTask(task.id);
        }
    };

    return (
        <div className="glass rounded-lg p-3 shadow-sm hover:shadow-md transition-all h-full flex flex-col">
            <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                    <h3 className="text-sm font-semibold text-white flex-1 line-clamp-1">{task.title}</h3>
                </div>

                <div className="flex items-center flex-wrap gap-1.5 mb-2">
                    <span className={`px-1.5 py-0.5 rounded text-xs font-medium ${getTaskPriorityColor(task.priority)}`}>
                        {task.priority}
                    </span>
                    <span className={`px-1.5 py-0.5 rounded text-xs font-medium ${getTaskStatusColor(task.status)}`}>
                        {task.status}
                    </span>
                </div>

                <p className="text-xs text-gray-400 mb-2 line-clamp-2">{task.description}</p>

                {task.rejectionReason && (
                    <div className="mb-2 p-2 bg-gray-900 border border-gray-600 rounded">
                        <p className="text-xs font-medium text-gray-400">Rejection:</p>
                        <p className="text-xs text-gray-500 line-clamp-2">{task.rejectionReason}</p>
                    </div>
                )}

                <div className="flex items-center flex-wrap gap-2 text-xs text-gray-400 mb-2">
                    {task.startedAt && (
                        <div className="flex items-center gap-1">
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span className="text-xs">{formatDate(task.startedAt)}</span>
                        </div>
                    )}
                    {task.completedAt && (
                        <div className="flex items-center gap-1">
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            <span className="text-xs">{formatDate(task.completedAt)}</span>
                        </div>
                    )}
                </div>
            </div>


            {showActions && (
                <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-700">

                    {isDeveloper && (
                        <>
                            <button
                                onClick={handleStart}
                                disabled={!canStart}
                                className={`flex-1 min-w-[100px] px-3 py-2 rounded-md text-xs font-medium transition-all ${canStart
                                    ? 'bg-blue-500 text-white hover:bg-blue-600 shadow-sm hover:shadow-md'
                                    : 'bg-gray-800 text-gray-600 cursor-not-allowed'
                                    }`}
                            >
                                Start
                            </button>
                            <button
                                onClick={handleRestart}
                                disabled={!canRestart}
                                className={`flex-1 min-w-[100px] px-3 py-2 rounded-md text-xs font-medium transition-all ${canRestart
                                    ? 'bg-orange-500 text-white hover:bg-orange-600 shadow-sm hover:shadow-md'
                                    : 'bg-gray-800 text-gray-600 cursor-not-allowed'
                                    }`}
                            >
                                Restart
                            </button>
                            <button
                                onClick={handleComplete}
                                disabled={!canComplete}
                                className={`flex-1 min-w-[100px] px-3 py-2 rounded-md text-xs font-medium transition-all ${canComplete
                                    ? 'bg-green-500 text-white hover:bg-green-600 shadow-sm hover:shadow-md'
                                    : 'bg-gray-800 text-gray-600 cursor-not-allowed'
                                    }`}
                            >
                                Complete
                            </button>
                        </>
                    )}


                    {isManager && canReview && onReview && (
                        <button
                            onClick={onReview}
                            className="flex-1 px-3 py-2 bg-purple-500 text-white rounded-md hover:bg-purple-600 transition-all shadow-sm hover:shadow-md text-xs font-medium"
                        >
                            Review
                        </button>
                    )}


                    {!isDeveloper && !isManager && (
                        <>
                            <button
                                disabled
                                className="flex-1 min-w-[100px] px-3 py-2 bg-gray-800 text-gray-600 rounded-md cursor-not-allowed text-xs font-medium"
                            >
                                Start
                            </button>
                            <button
                                disabled
                                className="flex-1 min-w-[100px] px-3 py-2 bg-gray-800 text-gray-600 rounded-md cursor-not-allowed text-xs font-medium"
                            >
                                Complete
                            </button>
                        </>
                    )}
                </div>
            )}
        </div>
    );
}
