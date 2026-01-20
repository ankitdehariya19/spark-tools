
import { User, UserRole, MockUserData } from '@/types/auth';
import { TaskStatus, TaskPriority, ProjectStatus } from '@/types/project';

export const MOCK_USERS: MockUserData[] = [
    {
        id: '1',
        username: 'admin',
        password: 'admin123',
        email: 'admin@company.com',
        role: UserRole.ADMIN,
        fullName: 'Admin User',
    },
    {
        id: '2',
        username: 'manager',
        password: 'manager123',
        email: 'manager@company.com',
        role: UserRole.MANAGER,
        fullName: 'Manager User',
    },
    {
        id: '3',
        username: 'developer',
        password: 'dev123',
        email: 'developer@company.com',
        role: UserRole.DEVELOPER,
        fullName: 'Developer User',
    },
];


export const MOCK_DEVELOPERS: User[] = [
    {
        id: '3',
        username: 'developer',
        email: 'developer@company.com',
        role: UserRole.DEVELOPER,
        fullName: 'Developer User',
    },
];


export const TASK_STATUS_COLORS: Record<TaskStatus, string> = {
    [TaskStatus.COMPLETED]: 'bg-green-900 text-green-300',
    [TaskStatus.IN_PROGRESS]: 'bg-blue-900 text-blue-300',
    [TaskStatus.NOT_COMPLETED]: 'bg-orange-900 text-orange-300',
    [TaskStatus.NOT_STARTED]: 'bg-gray-700 text-gray-300',
};

export const TASK_PRIORITY_COLORS: Record<TaskPriority, string> = {
    [TaskPriority.HIGH]: 'bg-red-900 text-red-300',
    [TaskPriority.MEDIUM]: 'bg-yellow-900 text-yellow-300',
    [TaskPriority.LOW]: 'bg-blue-900 text-blue-300',
};

export const PROJECT_STATUS_COLORS: Record<ProjectStatus, string> = {
    [ProjectStatus.ACTIVE]: 'bg-green-900 text-green-300',
    [ProjectStatus.COMPLETED]: 'bg-blue-900 text-blue-300',
    [ProjectStatus.ARCHIVED]: 'bg-gray-700 text-gray-300',
};


export const ANIMATION_DELAY_INCREMENT = 0.1;


export const DATE_FORMAT_OPTIONS: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
};
