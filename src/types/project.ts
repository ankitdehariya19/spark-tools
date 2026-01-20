
export enum TaskStatus {

    NOT_STARTED = 'Not Started',

    IN_PROGRESS = 'In Progress',

    COMPLETED = 'Completed',

    NOT_COMPLETED = 'Not Completed',
}


export enum TaskPriority {

    LOW = 'Low',

    MEDIUM = 'Medium',

    HIGH = 'High',
}

export enum ProjectStatus {

    ACTIVE = 'Active',

    COMPLETED = 'Completed',

    ARCHIVED = 'Archived',
}

export interface Project {
    id: string;
    name: string;
    description: string;
    createdBy: string;
    createdAt: string;
    status: ProjectStatus;
}

export interface Task {
    id: string;
    projectId: string;
    title: string;
    description: string;
    assignedTo: string | null;
    status: TaskStatus;
    priority: TaskPriority;
    createdBy: string;
    createdAt: string;
    startedAt: string | null;
    completedAt: string | null;
    rejectionReason?: string;
    isApproved?: boolean;
}

export interface ProjectContextType {
    projects: Project[];
    tasks: Task[];
    createProject: (project: Omit<Project, 'id' | 'createdAt'>) => void;
    updateProject: (id: string, updates: Partial<Project>) => void;
    deleteProject: (id: string) => void;
    createTask: (task: Omit<Task, 'id' | 'createdAt' | 'startedAt' | 'completedAt'>) => void;
    updateTask: (id: string, updates: Partial<Task>) => void;
    deleteTask: (id: string) => void;
    getProjectTasks: (projectId: string) => Task[];
    getUserTasks: (userId: string) => Task[];
    startTask: (taskId: string) => void;
    completeTask: (taskId: string) => void;
    rejectTask: (taskId: string, reason: string) => void;
    approveTask: (taskId: string) => void;
}
