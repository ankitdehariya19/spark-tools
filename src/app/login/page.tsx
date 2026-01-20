'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { ROUTES } from '@/utils/routes';

export default function LoginPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { login } = useAuth();
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        const success = await login({ username, password });

        if (success) {

            router.push(ROUTES.HOME);
        } else {
            setError('Invalid username or password');
            setIsLoading(false);
        }
    };

    const demoCredentials = [
        { role: 'Admin', username: 'admin', password: 'admin123' },
        { role: 'Manager', username: 'manager', password: 'manager123' },
        { role: 'Developer', username: 'developer', password: 'dev123' },
    ];

    const fillDemo = (username: string, password: string) => {
        setUsername(username);
        setPassword(password);
        setError('');
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#1e1e1e] p-4">
            <div className="w-full max-w-md animate-fadeIn">

                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold gradient-text mb-2">Welcome Back</h1>
                    <p className="text-gray-300">Sign in to access your dashboard</p>
                </div>


                <div className="glass rounded-2xl shadow-2xl p-8 mb-6">
                    <form onSubmit={handleSubmit} className="space-y-6">

                        <div>
                            <label htmlFor="username" className="block text-sm font-medium text-gray-200 mb-2">
                                Username
                            </label>
                            <input
                                id="username"
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full px-4 py-3 rounded-lg border border-gray-900 bg-[#1e1e1e] text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none"
                                placeholder="Enter your username"
                                required
                            />
                        </div>


                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-200 mb-2">
                                Password
                            </label>
                            <input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-3 rounded-lg border border-gray-900 bg-[#1e1e1e] text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none"
                                placeholder="Enter your password"
                                required
                            />
                        </div>


                        {error && (
                            <div className="bg-red-900/30 border border-red-800 text-red-400 px-4 py-3 rounded-lg text-sm">
                                {error}
                            </div>
                        )}


                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full gradient-bg text-white font-semibold py-3 px-6 rounded-lg hover:opacity-90 transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
                        >
                            {isLoading ? (
                                <span className="flex items-center justify-center">
                                    <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                    </svg>
                                    Signing in...
                                </span>
                            ) : (
                                'Sign In'
                            )}
                        </button>
                    </form>
                </div>


                <div className="glass rounded-2xl shadow-lg p-6">
                    <h3 className="text-sm font-semibold text-gray-200 mb-3">Demo Credentials</h3>
                    <div className="space-y-2">
                        {demoCredentials.map((cred) => (
                            <button
                                key={cred.role}
                                onClick={() => fillDemo(cred.username, cred.password)}
                                className="w-full text-left px-4 py-2 rounded-lg bg-[#1e1e1e]   transition-all group"
                            >
                                <div className="flex justify-between items-center">
                                    <span className="font-medium text-white">{cred.role}</span>
                                    <span className="text-xs text-gray-400 group-hover:text-indigo-400">
                                        Click to fill
                                    </span>
                                </div>
                                <div className="text-xs text-gray-400 mt-1">
                                    {cred.username} / {cred.password}
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
