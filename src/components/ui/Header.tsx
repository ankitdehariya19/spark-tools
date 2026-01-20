
import React from 'react';
import Button from './Button';

export interface HeaderProps {

    title: string;

    userName?: string;

    onLogout: () => void;
}

export default function Header({ title, userName, onLogout }: HeaderProps) {
    return (
        <header className="glass border-b border-gray-700">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-bold text-white">{title}</h1>
                        {userName && (
                            <p className="text-sm text-gray-300">
                                Welcome back, {userName}
                            </p>
                        )}
                    </div>
                    <Button variant="danger" size="md" onClick={onLogout}>
                        Logout
                    </Button>
                </div>
            </div>
        </header>
    );
}
