'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useProjects } from '@/contexts/ProjectContext';
import ProtectedRoute from '@/components/ProtectedRoute';
import { UserRole } from '@/types/auth';
import CreateTaskModal from '@/components/CreateTaskModal';
import TaskCard from '@/components/TaskCard';
import CustomDropdown from '@/components/CustomDropdown';
import TabGroup from '@/components/ui/TabGroup';
import { TaskStatus } from '@/types/project';
import { Task } from '@/types/project';
import { MOCK_DEVELOPERS } from '@/utils/constants';

export default function ManagerDashboard() {
    const { user, logout } = useAuth();
    const { projects, tasks, getProjectTasks, rejectTask, approveTask } = useProjects();
    const [selectedTab, setSelectedTab] = useState('overview');
    const [selectedProjectId, setSelectedProjectId] = useState<string>(projects[0]?.id || '');
    const [isCreateTaskModalOpen, setIsCreateTaskModalOpen] = useState(false);
    const [editingTask, setEditingTask] = useState<Task | null>(null);
    const [reviewingTask, setReviewingTask] = useState<string | null>(null);
    const [rejectionReason, setRejectionReason] = useState('');

    const selectedProject = projects.find(p => p.id === selectedProjectId);
    const projectTasks = selectedProjectId ? getProjectTasks(selectedProjectId) : [];
    const completedTasksForReview = projectTasks.filter(t => t.status === TaskStatus.COMPLETED && !t.isApproved);

    const stats = [
        { label: 'Total Projects', value: projects.length.toString(), icon: '📁' },
        { label: 'Total Tasks', value: tasks.length.toString(), icon: '📋' },
        { label: 'Pending Review', value: completedTasksForReview.length.toString(), icon: '👀' },
        { label: 'This Week', value: '24', icon: '📅' },
    ];

    const handleRejectTask = (taskId: string) => {
        if (rejectionReason.trim()) {
            rejectTask(taskId, rejectionReason);
            setReviewingTask(null);
            setRejectionReason('');
        }
    };

    const handleApproveTask = (taskId: string) => {
        approveTask(taskId);
    };

    const handleEditTask = (task: Task) => {
        setEditingTask(task);
        setIsCreateTaskModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsCreateTaskModalOpen(false);
        setEditingTask(null);
    };

    return (
        <ProtectedRoute allowedRoles={[UserRole.MANAGER]}>
            <div className="min-h-screen bg-[#1a1a1a]">

                <header className="glass border-b border-gray-700">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                        <div className="flex justify-between items-center">
                            <div>
                                <h1 className="text-2xl font-bold text-white">Manager Dashboard</h1>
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
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-gray-300 mb-1">{stat.label}</p>
                                        <p className="text-3xl font-bold text-white">{stat.value}</p>
                                    </div>
                                    <span className="text-4xl">{stat.icon}</span>
                                </div>
                            </div>
                        ))}
                    </div>


                    <div className="mb-6 flex flex-col sm:flex-row gap-4">
                        <div className="flex-1">
                            <CustomDropdown
                                options={[
                                    { value: '', label: 'Select a project' },
                                    ...projects.map(p => ({
                                        value: p.id,
                                        label: p.name,
                                        subtitle: p.description.substring(0, 50) + '...'
                                    }))
                                ]}
                                value={selectedProjectId}
                                onChange={setSelectedProjectId}
                                placeholder="Select a project"
                                icon={
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                                    </svg>
                                }
                            />
                        </div>
                        <button
                            onClick={() => setIsCreateTaskModalOpen(true)}
                            disabled={!selectedProjectId}
                            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${selectedProjectId
                                ? 'bg-gray-100 text-gray-900 hover:bg-white shadow-sm'
                                : 'bg-gray-700 text-gray-500 cursor-not-allowed'
                                }`}
                        >
                            <svg className="w-4 h-4 inline-block mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                            <span>Create Task</span>
                        </button>
                    </div>


                    <div className="mb-6">
                        <TabGroup
                            tabs={[
                                { value: 'overview', label: 'Tasks' },
                                { value: 'review', label: 'Review', count: completedTasksForReview.length },
                            ]}
                            activeTab={selectedTab}
                            onChange={setSelectedTab}
                        />
                    </div>


                    {selectedTab === 'overview' && (
                        <div>
                            {!selectedProjectId ? (
                                <div className="glass rounded-xl p-12 text-center shadow-lg">
                                    <svg className="w-16 h-16 mx-auto mb-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                    <h3 className="text-xl font-semibold text-white mb-2">Select a project</h3>
                                    <p className="text-gray-400">Choose a project from the dropdown to view and manage tasks</p>
                                </div>
                            ) : projectTasks.length === 0 ? (
                                <div className="glass rounded-xl p-12 text-center shadow-lg">
                                    <svg className="w-16 h-16 mx-auto mb-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                    </svg>
                                    <h3 className="text-xl font-semibold text-white mb-2">No tasks yet</h3>
                                    <p className="text-gray-400 mb-4">Create your first task for {selectedProject?.name}</p>
                                    <button
                                        onClick={() => setIsCreateTaskModalOpen(true)}
                                        className="px-4 py-2 bg-gray-100 text-gray-900 rounded-md hover:bg-white transition-all text-sm font-medium"
                                    >
                                        Create Task
                                    </button>
                                </div>
                            ) : (
                                <div>
                                    <h2 className="text-xl font-bold text-white mb-4">
                                        Tasks in {selectedProject?.name}
                                    </h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                        {projectTasks.map((task) => (
                                            <div
                                                key={task.id}
                                                onClick={() => handleEditTask(task)}
                                                className="cursor-pointer hover:opacity-80 transition-opacity"
                                            >
                                                <TaskCard
                                                    task={task}
                                                    showActions={false}
                                                />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {selectedTab === 'review' && (
                        <div>
                            {completedTasksForReview.length === 0 ? (
                                <div className="glass rounded-xl p-12 text-center shadow-lg">
                                    <svg className="w-16 h-16 mx-auto mb-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <h3 className="text-xl font-semibold text-white mb-2">No tasks to review</h3>
                                    <p className="text-gray-400">All tasks are up to date</p>
                                </div>
                            ) : (
                                <div>
                                    <h2 className="text-xl font-bold text-white mb-4">
                                        Tasks Pending Review
                                    </h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                        {completedTasksForReview.map((task) => (
                                            <div key={task.id} className="glass rounded-lg p-4 shadow-sm hover:shadow-md transition-all flex flex-col">
                                                <TaskCard
                                                    task={task}
                                                    showActions={false}
                                                />
                                                <div className="mt-4 pt-4 border-t border-gray-700">
                                                    {reviewingTask === task.id ? (
                                                        <div className="space-y-3">
                                                            <textarea
                                                                value={rejectionReason}
                                                                onChange={(e) => setRejectionReason(e.target.value)}
                                                                placeholder="Enter reason for rejection..."
                                                                rows={3}
                                                                className="w-full px-3 py-2 rounded-lg border border-gray-800 bg-[#1a1a1a] text-white focus:outline-none focus:ring-0 focus:border-gray-700 transition-all outline-none resize-none text-sm"
                                                            />
                                                            <div className="flex space-x-2">
                                                                <button
                                                                    onClick={() => {
                                                                        setReviewingTask(null);
                                                                        setRejectionReason('');
                                                                    }}
                                                                    className="flex-1 px-3 py-2 bg-gray-700 text-gray-300 rounded-md hover:bg-gray-600 transition-all text-xs font-medium"
                                                                >
                                                                    Cancel
                                                                </button>
                                                                <button
                                                                    onClick={() => handleRejectTask(task.id)}
                                                                    disabled={!rejectionReason.trim()}
                                                                    className={`flex-1 px-3 py-2 rounded-md text-xs font-medium transition-all ${rejectionReason.trim()
                                                                        ? 'bg-red-500 text-white hover:bg-red-600'
                                                                        : 'bg-gray-700 text-gray-400 cursor-not-allowed'
                                                                        }`}
                                                                >
                                                                    Submit Rejection
                                                                </button>
                                                            </div>
                                                        </div>
                                                    ) : (
                                                        <div className="flex space-x-2">
                                                            <button
                                                                onClick={() => handleApproveTask(task.id)}
                                                                className="flex-1 px-3 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition-all text-xs font-medium"
                                                            >
                                                                Approve
                                                            </button>
                                                            <button
                                                                onClick={() => setReviewingTask(task.id)}
                                                                className="flex-1 px-3 py-2 bg-gray-200 text-gray-900 rounded-md hover:bg-white transition-all text-xs font-medium"
                                                            >
                                                                Reject
                                                            </button>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </main>


                {selectedProjectId && (
                    <CreateTaskModal
                        isOpen={isCreateTaskModalOpen}
                        onClose={handleCloseModal}
                        projectId={selectedProjectId}
                        developers={MOCK_DEVELOPERS}
                        editTask={editingTask}
                    />
                )}
            </div>
        </ProtectedRoute>
    );
}
