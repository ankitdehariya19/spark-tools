'use client';

import { useState, useEffect } from 'react';
import { useProjects } from '@/contexts/ProjectContext';
import { useAuth } from '@/contexts/AuthContext';
import { TaskStatus, TaskPriority, Task } from '@/types/project';
import { User, UserRole } from '@/types/auth';
import CustomDropdown from './CustomDropdown';

interface CreateTaskModalProps {
    isOpen: boolean;
    onClose: () => void;
    projectId: string;
    developers: User[];
    editTask?: Task | null;
}

export default function CreateTaskModal({ isOpen, onClose, projectId, developers, editTask }: CreateTaskModalProps) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState<TaskPriority>(TaskPriority.MEDIUM);
    const [assignedTo, setAssignedTo] = useState<string>('');
    const { createTask, updateTask } = useProjects();
    const { user } = useAuth();


    useEffect(() => {
        if (isOpen) {
            if (editTask) {

                setTitle(editTask.title);
                setDescription(editTask.description);
                setPriority(editTask.priority);
                setAssignedTo(editTask.assignedTo || '');
            } else {

                setTitle('');
                setDescription('');
                setPriority(TaskPriority.MEDIUM);
                setAssignedTo('');
            }
        }
    }, [isOpen, editTask]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;

        if (editTask) {

            updateTask(editTask.id, {
                title,
                description,
                priority,
                assignedTo: assignedTo || null,
            });
        } else {

            createTask({
                projectId,
                title,
                description,
                priority,
                assignedTo: assignedTo || null,
                status: TaskStatus.NOT_STARTED,
                createdBy: user.id,
            });
        }

        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="glass rounded-2xl shadow-2xl p-8 max-w-md w-full animate-fadeIn max-h-[90vh] overflow-y-auto">
                <h2 className="text-2xl font-bold text-white mb-6">
                    {editTask ? 'Edit Task' : 'Create New Task'}
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">

                    <div>
                        <label htmlFor="taskTitle" className="block text-sm font-medium text-gray-200 mb-2">
                            Task Title
                        </label>
                        <input
                            id="taskTitle"
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full px-4 py-3 rounded-lg border border-gray-800 bg-[#1a1a1a] text-white focus:outline-none focus:ring-0 focus:border-gray-700 transition-all outline-none"
                            placeholder="Enter task title"
                            required
                        />
                    </div>


                    <div>
                        <label htmlFor="taskDescription" className="block text-sm font-medium text-gray-200 mb-2">
                            Description
                        </label>
                        <textarea
                            id="taskDescription"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            rows={4}
                            className="w-full px-4 py-3 rounded-lg border border-gray-800 bg-[#1a1a1a] text-white focus:outline-none focus:ring-0 focus:border-gray-700 transition-all outline-none resize-none"
                            placeholder="Enter task description"
                            required
                        />
                    </div>


                    <div>
                        <CustomDropdown
                            label="Priority"
                            options={[
                                { value: TaskPriority.LOW, label: 'Low' },
                                { value: TaskPriority.MEDIUM, label: 'Medium' },
                                { value: TaskPriority.HIGH, label: 'High' },
                            ]}
                            value={priority}
                            onChange={(value) => setPriority(value as TaskPriority)}
                            placeholder="Select priority"
                            icon={
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11l5-5m0 0l5 5m-5-5v12" />
                                </svg>
                            }
                        />
                    </div>


                    <div>
                        <CustomDropdown
                            label="Assign to Developer (Optional)"
                            options={[
                                { value: '', label: 'Unassigned' },
                                ...developers.map(dev => ({
                                    value: dev.id,
                                    label: dev.fullName,
                                    subtitle: dev.email
                                }))
                            ]}
                            value={assignedTo}
                            onChange={setAssignedTo}
                            placeholder="Select developer"
                            icon={
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                            }
                        />
                    </div>


                    <div className="flex space-x-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 px-4 py-3 bg-gray-700 text-gray-300 rounded-lg hover:bg-gray-600 transition-all font-medium"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex-1 px-4 py-2.5 bg-gray-100 text-gray-900 rounded-md hover:bg-white transition-all text-sm font-medium shadow-sm"
                        >
                            {editTask ? 'Update Task' : 'Create Task'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
