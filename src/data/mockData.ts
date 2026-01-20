import { Project, Task, ProjectStatus, TaskStatus, TaskPriority } from '@/types/project';


export const MOCK_DATA = {
    projects: [
        {
            id: 'proj-1',
            name: 'E-commerce Platform',
            description: 'Build a modern e-commerce platform with Next.js',
            createdBy: '1',
            createdAt: new Date('2026-01-15').toISOString(),
            status: ProjectStatus.ACTIVE,
        },
        {
            id: 'proj-2',
            name: 'Mobile App Development',
            description: 'Create a cross-platform mobile application',
            createdBy: '1',
            createdAt: new Date('2026-01-18').toISOString(),
            status: ProjectStatus.ACTIVE,
        },
    ] as Project[],

    tasks: [
        {
            id: 'task-1',
            projectId: 'proj-1',
            title: 'Implement user authentication',
            description: 'Add JWT-based authentication to the API',
            assignedTo: '3',
            status: TaskStatus.IN_PROGRESS,
            priority: TaskPriority.HIGH,
            createdBy: '2',
            createdAt: new Date('2026-01-16').toISOString(),
            startedAt: new Date('2026-01-17').toISOString(),
            completedAt: null,
        },
        {
            id: 'task-2',
            projectId: 'proj-1',
            title: 'Design product catalog UI',
            description: 'Create responsive product listing and detail pages',
            assignedTo: '3',
            status: TaskStatus.NOT_STARTED,
            priority: TaskPriority.MEDIUM,
            createdBy: '2',
            createdAt: new Date('2026-01-16').toISOString(),
            startedAt: null,
            completedAt: null,
        },
        {
            id: 'task-3',
            projectId: 'proj-2',
            title: 'Setup React Native project',
            description: 'Initialize React Native project with required dependencies',
            assignedTo: '3',
            status: TaskStatus.COMPLETED,
            priority: TaskPriority.HIGH,
            createdBy: '2',
            createdAt: new Date('2026-01-19').toISOString(),
            startedAt: new Date('2026-01-19T09:00:00').toISOString(),
            completedAt: new Date('2026-01-19T15:00:00').toISOString(),
        },
    ] as Task[],
};
