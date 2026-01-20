'use client';

import React, { createContext, useContext, useState } from 'react';
import {
    Project,
    Task,
    ProjectContextType,
    TaskStatus,
} from '@/types/project';
import { MOCK_DATA } from '@/data/mockData';

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export function ProjectProvider({ children }: { children: React.ReactNode }) {

    const [projects, setProjects] = useState<Project[]>(MOCK_DATA.projects);
    const [tasks, setTasks] = useState<Task[]>(MOCK_DATA.tasks);

    const createProject = (project: Omit<Project, 'id' | 'createdAt'>) => {
        const newProject: Project = {
            ...project,
            id: `proj-${Date.now()}`,
            createdAt: new Date().toISOString(),
        };
        setProjects((prev) => [...prev, newProject]);
    };

    const updateProject = (id: string, updates: Partial<Project>) => {
        setProjects((prev) =>
            prev.map((project) => (project.id === id ? { ...project, ...updates } : project))
        );
    };

    const deleteProject = (id: string) => {
        setProjects((prev) => prev.filter((project) => project.id !== id));

        setTasks((prev) => prev.filter((task) => task.projectId !== id));
    };

    const createTask = (task: Omit<Task, 'id' | 'createdAt' | 'startedAt' | 'completedAt'>) => {
        const newTask: Task = {
            ...task,
            id: `task-${Date.now()}`,
            createdAt: new Date().toISOString(),
            startedAt: null,
            completedAt: null,
        };
        setTasks((prev) => [...prev, newTask]);
    };

    const updateTask = (id: string, updates: Partial<Task>) => {
        setTasks((prev) =>
            prev.map((task) => (task.id === id ? { ...task, ...updates } : task))
        );
    };

    const deleteTask = (id: string) => {
        setTasks((prev) => prev.filter((task) => task.id !== id));
    };

    const getProjectTasks = (projectId: string) => {
        return tasks.filter((task) => task.projectId === projectId);
    };

    const getUserTasks = (userId: string) => {
        return tasks.filter((task) => task.assignedTo === userId);
    };

    const startTask = (taskId: string) => {
        updateTask(taskId, {
            status: TaskStatus.IN_PROGRESS,
            startedAt: new Date().toISOString(),
        });
    };

    const completeTask = (taskId: string) => {
        updateTask(taskId, {
            status: TaskStatus.COMPLETED,
            completedAt: new Date().toISOString(),
            isApproved: false,
        });
    };

    const rejectTask = (taskId: string, reason: string) => {
        updateTask(taskId, {
            status: TaskStatus.NOT_COMPLETED,
            rejectionReason: reason,
            isApproved: false,
        });
    };

    const approveTask = (taskId: string) => {
        updateTask(taskId, {
            isApproved: true,
        });
    };

    const value: ProjectContextType = {
        projects,
        tasks,
        createProject,
        updateProject,
        deleteProject,
        createTask,
        updateTask,
        deleteTask,
        getProjectTasks,
        getUserTasks,
        startTask,
        completeTask,
        rejectTask,
        approveTask,
    };

    return <ProjectContext.Provider value={value}>{children}</ProjectContext.Provider>;
}

export function useProjects() {
    const context = useContext(ProjectContext);
    if (context === undefined) {
        throw new Error('useProjects must be used within a ProjectProvider');
    }
    return context;
}
