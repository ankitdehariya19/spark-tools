'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useProjects } from '@/contexts/ProjectContext';
import ProtectedRoute from '@/components/ProtectedRoute';
import { UserRole } from '@/types/auth';
import CreateProjectModal from '@/components/CreateProjectModal';
import ProjectCard from '@/components/ProjectCard';
import { ProjectStatus } from '@/types/project';

export default function AdminDashboard() {
    const { user, logout } = useAuth();
    const { projects, tasks } = useProjects();
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    const activeProjects = projects.filter(p => p.status === ProjectStatus.ACTIVE);
    const completedProjects = projects.filter(p => p.status === ProjectStatus.COMPLETED);
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.status === 'Completed').length;

    const stats = [
        { label: 'Total Projects', value: projects.length.toString(), change: `${activeProjects.length} active`, color: 'bg-blue-500' },
        { label: 'Total Tasks', value: totalTasks.toString(), change: `${completedTasks} completed`, color: 'bg-green-500' },
        { label: 'Completed Projects', value: completedProjects.length.toString(), change: '+12%', color: 'bg-purple-500' },
        { label: 'System Health', value: '98%', change: '+2%', color: 'bg-pink-500' },
    ];

    return (
        <ProtectedRoute allowedRoles={[UserRole.ADMIN]}>
            <div className="min-h-screen bg-[#1a1a1a]">

                <header className="glass border-b border-gray-700">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                        <div className="flex justify-between items-center">
                            <div>
                                <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
                                <p className="text-sm text-gray-300">Welcome back, {user?.fullName}</p>
                            </div>
                            <button
                                onClick={logout}
                                className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-all transform hover:scale-105 active:scale-95 shadow-md"
                            >
                                Logout
                            </button>
                        </div>
                    </div>
                </header>

                <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        {stats.map((stat, index) => (
                            <div
                                key={index}
                                className="glass rounded-xl p-6 shadow-lg hover:shadow-xl transition-all transform hover:scale-105 animate-fadeIn"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className="flex items-center justify-between mb-2">
                                    <h3 className="text-sm font-medium text-gray-300">{stat.label}</h3>
                                    <div className={`w-3 h-3 rounded-full ${stat.color}`}></div>
                                </div>
                                <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
                                <p className="text-sm text-green-400">{stat.change}</p>
                            </div>
                        ))}
                    </div>


                    <div className="mb-6">
                        <button
                            onClick={() => setIsCreateModalOpen(true)}
                            className="px-4 py-2 bg-gray-100 text-gray-900 rounded-md hover:bg-white transition-all text-sm font-medium inline-flex items-center space-x-2"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                            <span>Create Project</span>
                        </button>
                    </div>


                    <div className="mb-8">
                        <h2 className="text-2xl font-bold text-white mb-4">All Projects</h2>
                        {projects.length === 0 ? (
                            <div className="glass rounded-xl p-12 text-center shadow-lg">
                                <svg className="w-16 h-16 mx-auto mb-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                                <h3 className="text-xl font-semibold text-white mb-2">No projects yet</h3>
                                <p className="text-gray-400 mb-4">Create your first project to get started</p>
                                <button
                                    onClick={() => setIsCreateModalOpen(true)}
                                    className="px-4 py-2 bg-gray-100 text-gray-900 rounded-md hover:bg-white transition-all text-sm font-medium"
                                >
                                    Create Project
                                </button>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {projects.map((project) => (
                                    <ProjectCard key={project.id} project={project} showActions={true} />
                                ))}
                            </div>
                        )}
                    </div>


                    <div className="glass rounded-xl p-6 shadow-lg">
                        <h2 className="text-xl font-bold text-white mb-4">System Information</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="p-4 bg-[#1a1a1a] rounded-lg border glass">
                                <p className="text-sm text-gray-400">Server Status</p>
                                <p className="text-lg font-semibold text-green-600">Online</p>
                            </div>
                            <div className="p-4 bg-[#1a1a1a] rounded-lg border glass">
                                <p className="text-sm text-gray-400">Database</p>
                                <p className="text-lg font-semibold text-green-600">Connected</p>
                            </div>
                            <div className="p-4 bg-[#1a1a1a] rounded-lg border glass">
                                <p className="text-sm text-gray-400">Last Backup</p>
                                <p className="text-lg font-semibold text-white">2 hours ago</p>
                            </div>
                        </div>
                    </div>
                </main>


                <CreateProjectModal
                    isOpen={isCreateModalOpen}
                    onClose={() => setIsCreateModalOpen(false)}
                />
            </div>
        </ProtectedRoute>
    );
}
