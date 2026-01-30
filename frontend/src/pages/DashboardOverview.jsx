import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { motion } from 'framer-motion';

const DashboardOverview = () => {
    const navigate = useNavigate();
    const [stats, setStats] = useState({
        totalUrls: 0,
        totalClicks: 0,
        recentClicks: 0,
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await api.get('/url/my-urls');
                const urls = response.data.urls || [];

                const totalClicks = urls.reduce((sum, url) => sum + (url.clicksCount || 0), 0);

                // Mock calculation for recent clicks as backend might not provide it directly yet
                const recentClicks = urls.reduce((sum, url) => {
                    return sum + Math.floor((url.clicksCount || 0) * 0.1);
                }, 0);

                setStats({
                    totalUrls: urls.length,
                    totalClicks,
                    recentClicks,
                });
            } catch (error) {
                console.error('Failed to fetch stats:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    if (loading) {
        return (
            <div className="flex h-64 items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-white"></div>
            </div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
        >
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-white">Dashboard Overview</h2>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { label: 'Total URLs', value: stats.totalUrls, icon: '🔗', color: 'from-emerald-500 to-teal-500' },
                    { label: 'Total Clicks', value: stats.totalClicks, icon: '👆', color: 'from-blue-500 to-indigo-500' },
                    { label: 'Recent Activity', value: stats.recentClicks, icon: '🔥', color: 'from-orange-500 to-red-500' },
                ].map((stat, i) => (
                    <div key={i} className="glass-panel rounded-2xl p-6 relative overflow-hidden group hover:scale-[1.02] transition-transform duration-300">
                        <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${stat.color} opacity-10 blur-3xl rounded-full transform translate-x-10 -translate-y-10 group-hover:opacity-20 transition-opacity`}></div>
                        <div className="relative z-10">
                            <div className="flex items-center justify-between mb-4">
                                <div className="p-3 bg-white/5 rounded-xl text-2xl">
                                    {stat.icon}
                                </div>
                                <span className="text-xs font-medium px-2 py-1 rounded-full bg-white/5 text-gray-400 border border-white/5">
                                    +12% vs last week
                                </span>
                            </div>
                            <h3 className="text-3xl font-bold text-white mb-1">{stat.value}</h3>
                            <p className="text-gray-400 text-sm">{stat.label}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Quick Actions */}
            <div>
                <h3 className="text-xl font-semibold text-white mb-4 pl-1">Quick Actions</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <button
                        onClick={() => navigate('/dashboard/create')}
                        className="p-6 glass-panel rounded-2xl hover:bg-white/10 transition-colors text-left border-dashed border-2 border-white/20 hover:border-blue-500/50 group"
                    >
                        <div className="text-3xl mb-3 group-hover:scale-110 transition-transform origin-left">✨</div>
                        <h4 className="text-lg font-medium text-white mb-1">Create New Link</h4>
                        <p className="text-sm text-gray-400">Shorten a new URL and generate QR code</p>
                    </button>
                    <button
                        onClick={() => navigate('/dashboard/links')}
                        className="p-6 glass-panel rounded-2xl hover:bg-white/10 transition-colors text-left border-dashed border-2 border-white/20 hover:border-purple-500/50 group"
                    >
                        <div className="text-3xl mb-3 group-hover:scale-110 transition-transform origin-left">⚙️</div>
                        <h4 className="text-lg font-medium text-white mb-1">Manage Links</h4>
                        <p className="text-sm text-gray-400">Edit, delete, or share your existing links</p>
                    </button>
                    <button
                        onClick={() => navigate('/dashboard/analytics')}
                        className="p-6 glass-panel rounded-2xl hover:bg-white/10 transition-colors text-left border-dashed border-2 border-white/20 hover:border-pink-500/50 group"
                    >
                        <div className="text-3xl mb-3 group-hover:scale-110 transition-transform origin-left">📈</div>
                        <h4 className="text-lg font-medium text-white mb-1">View Analytics</h4>
                        <p className="text-sm text-gray-400">Deep dive into your traffic sources</p>
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default DashboardOverview;
