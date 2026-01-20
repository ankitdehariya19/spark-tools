'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useProjects } from '@/contexts/ProjectContext';
import ProtectedRoute from '@/components/ProtectedRoute';
import { UserRole } from '@/types/auth';
import TaskCard from '@/components/TaskCard';
import Header from '@/components/ui/Header';
import EmptyState from '@/components/ui/EmptyState';
import StatCard from '@/components/ui/StatCard';
import TabGroup from '@/components/ui/TabGroup';
import { useTaskFilters } from '@/hooks/useTaskFilters';
import { useTaskStats } from '@/hooks/useTaskStats';
import { ANIMATION_DELAY_INCREMENT } from '@/utils/constants';

export default function DeveloperDashboard() {
    const { user, logout } = useAuth();
    const { getUserTasks } = useProjects();

    const myTasks = user ? getUserTasks(user.id) : [];
    const { filter, setFilter, filteredTasks, counts } = useTaskFilters(myTasks);
    const stats = useTaskStats(myTasks);

    const statCards = [
        { label: 'Assigned Tasks', value: stats.total.toString(), color: 'from-blue-500 to-cyan-500' },
        { label: 'In Progress', value: stats.inProgress.toString(), color: 'from-yellow-500 to-orange-500' },
        { label: 'Completed', value: stats.completed.toString(), color: 'from-green-500 to-emerald-500' },
        { label: 'Need Rework', value: stats.notCompleted.toString(), color: 'from-red-500 to-pink-500' },
    ];

    return (
        <ProtectedRoute allowedRoles={[UserRole.DEVELOPER]}>
            <div className="min-h-screen bg-[#1a1a1a]">
                <Header title="Developer Dashboard" userName={user?.fullName} onLogout={logout} />

                <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        {statCards.map((stat, index) => (
                            <StatCard
                                key={index}
                                label={stat.label}
                                value={stat.value}
                                colorClass=""
                                animationDelay={index * ANIMATION_DELAY_INCREMENT}
                            >
                                <div className={`h-1 w-full bg-gradient-to-r ${stat.color} rounded-full mt-2`}></div>
                            </StatCard>
                        ))}
                    </div>


                    <div className="mb-6">
                        <TabGroup
                            tabs={[
                                { value: 'all', label: 'All', count: counts.all },
                                { value: 'not-started', label: 'Not Started', count: counts.notStarted },
                                { value: 'in-progress', label: 'In Progress', count: counts.inProgress },
                                { value: 'not-completed', label: 'Need Rework', count: counts.notCompleted },
                                { value: 'completed', label: 'Completed', count: counts.completed },
                            ]}
                            activeTab={filter}
                            onChange={(value) => setFilter(value as any)}
                        />
                    </div>


                    {filteredTasks.length === 0 ? (
                        <EmptyState
                            title="No tasks found"
                            description={
                                filter === 'all'
                                    ? 'You have no assigned tasks yet.'
                                    : 'There are no tasks matching your current filter.'
                            }
                        />
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {filteredTasks.map((task) => (
                                <TaskCard key={task.id} task={task} showActions={true} />
                            ))}
                        </div>
                    )}
                </main>
            </div>
        </ProtectedRoute>
    );
}
