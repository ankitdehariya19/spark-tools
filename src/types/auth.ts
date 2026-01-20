
export enum UserRole {

    ADMIN = 'admin',

    MANAGER = 'manager',

    DEVELOPER = 'developer',
}


export interface User {

    id: string;

    username: string;

    email: string;

    role: UserRole;

    fullName: string;
}

export interface LoginCredentials {
    username: string;
    password: string;
}

export interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (credentials: LoginCredentials) => Promise<boolean>;
    logout: () => void;
    hasRole: (role: UserRole) => boolean;
    hasAnyRole: (roles: UserRole[]) => boolean;
}

export interface MockUserData extends User {
    password: string;
}
