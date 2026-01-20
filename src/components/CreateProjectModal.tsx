'use client';

import { useState } from 'react';
import { useProjects } from '@/contexts/ProjectContext';
import { useAuth } from '@/contexts/AuthContext';
import { ProjectStatus } from '@/types/project';

interface CreateProjectModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function CreateProjectModal({ isOpen, onClose }: CreateProjectModalProps) {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const { createProject } = useProjects();
    const { user } = useAuth();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;

        createProject({
            name,
            description,
            createdBy: user.id,
            status: ProjectStatus.ACTIVE,
        });


        setName('');
        setDescription('');
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="glass rounded-2xl shadow-2xl p-8 max-w-md w-full animate-fadeIn">
                <h2 className="text-2xl font-bold text-white mb-6">Create New Project</h2>

                <form onSubmit={handleSubmit} className="space-y-6">

                    <div>
                        <label htmlFor="projectName" className="block text-sm font-medium text-gray-200 mb-2">
                            Project Name
                        </label>
                        <input
                            id="projectName"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full px-4 py-3 rounded-lg border border-gray-800 bg-[#1a1a1a] text-white focus:outline-none focus:ring-0 focus:border-gray-700 transition-all outline-none"
                            placeholder="Enter project name"
                            required
                        />
                    </div>


                    <div>
                        <label htmlFor="projectDescription" className="block text-sm font-medium text-gray-200 mb-2">
                            Description
                        </label>
                        <textarea
                            id="projectDescription"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            rows={4}
                            className="w-full px-4 py-3 rounded-lg border border-gray-800 bg-[#1a1a1a] text-white focus:outline-none focus:ring-0 focus:border-gray-700 transition-all outline-none resize-none"
                            placeholder="Enter project description"
                            required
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
                            Create Project
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
