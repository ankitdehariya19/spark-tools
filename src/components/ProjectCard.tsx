'use client';

import { Project, ProjectStatus, TaskStatus } from '@/types/project';
import { useProjects } from '@/contexts/ProjectContext';
import { getProjectStatusColor, calculateProgress } from '@/utils/helpers';

interface ProjectCardProps {
    project: Project;
    onSelect?: () => void;
    showActions?: boolean;
}

export default function ProjectCard({ project, onSelect, showActions = false }: ProjectCardProps) {
    const { getProjectTasks, deleteProject } = useProjects();
    const tasks = getProjectTasks(project.id);
    const completedTasks = tasks.filter(t => t.status === TaskStatus.COMPLETED).length;

    return (
        <div
            className={`glass rounded-xl p-6 shadow-lg hover:shadow-xl transition-all ${onSelect ? 'cursor-pointer hover:scale-105' : ''}`}
            onClick={onSelect}
        >
            <div className="flex items-start justify-between mb-3">
                <h3 className="text-xl font-bold text-white">{project.name}</h3>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getProjectStatusColor(project.status)}`}>
                    {project.status}
                </span>
            </div>

            <p className="text-sm text-gray-400 mb-4 line-clamp-2">
                {project.description}
            </p>

            <div className="flex items-center justify-between text-sm">
                <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                        <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                        <span className="text-gray-300">{tasks.length} tasks</span>
                    </div>
                    <div className="flex items-center space-x-1">
                        <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-300">{completedTasks} completed</span>
                    </div>
                </div>

                {showActions && (
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            if (confirm('Are you sure you want to delete this project?')) {
                                deleteProject(project.id);
                            }
                        }}
                        className="text-red-500 hover:text-red-700 transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                    </button>
                )}
            </div>

            <div className="mt-3 w-full bg-gray-700 rounded-full h-2">
                <div
                    className="bg-gradient-to-r from-blue-500 to-indigo-500 h-2 rounded-full transition-all"
                    style={{ width: `${tasks.length > 0 ? (completedTasks / tasks.length) * 100 : 0}%` }}
                ></div>
            </div>
        </div>
    );
}
