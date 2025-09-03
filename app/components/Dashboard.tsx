'use client';

import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';
import { Play, TrendingUp, Users, DollarSign, Music, Video, Zap, Crown } from 'lucide-react';

const revenueData = [
  { month: 'Jan', revenue: 1200, remixes: 45 },
  { month: 'Feb', revenue: 1900, remixes: 67 },
  { month: 'Mar', revenue: 2100, remixes: 78 },
  { month: 'Apr', revenue: 2800, remixes: 89 },
  { month: 'May', revenue: 2652, remixes: 92 },
  { month: 'Jun', revenue: 3200, remixes: 105 },
];

const contentData = [
  { name: 'Audio', value: 65, color: '#667eea' },
  { name: 'Video', value: 35, color: '#764ba2' },
];

const topRemixes = [
  { title: 'Summer Vibes Remix', earnings: '$234.50', plays: '12.5K' },
  { title: 'Neon Nights Edit', earnings: '$189.20', plays: '8.9K' },
  { title: 'Retro Wave Mix', earnings: '$156.80', plays: '7.2K' },
];

export function Dashboard() {
  const stats = [
    { label: 'Total Earnings', value: '$2,652.40', change: '+12.5%', icon: DollarSign, color: 'from-green-500 to-emerald-600' },
    { label: 'Active Remixes', value: '6,235', change: '+8.2%', icon: Music, color: 'from-blue-500 to-cyan-600' },
    { label: 'Total Views', value: '89.2K', change: '+15.3%', icon: Play, color: 'from-purple-500 to-pink-600' },
    { label: 'Royalty Rate', value: '15.8%', change: '+2.1%', icon: Crown, color: 'from-orange-500 to-red-600' },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative overflow-hidden bg-dark-surface/50 backdrop-blur-xl border border-white/10 rounded-xl p-6 card-hover"
          >
            <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${stat.color} opacity-10 rounded-full -translate-y-4 translate-x-4`}></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <stat.icon className="w-8 h-8 text-blue-400" />
                <span className="text-green-400 text-sm font-medium">{stat.change}</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">{stat.value}</h3>
              <p className="text-gray-400 text-sm">{stat.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2 bg-dark-surface/50 backdrop-blur-xl border border-white/10 rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-white">Revenue Overview</h3>
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-green-400" />
              <span className="text-green-400 text-sm font-medium">+12.5% this month</span>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData}>
                <XAxis dataKey="month" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Line 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="url(#gradient)" 
                  strokeWidth={3}
                  dot={{ fill: '#667eea', strokeWidth: 2, r: 4 }}
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#667eea" />
                    <stop offset="100%" stopColor="#764ba2" />
                  </linearGradient>
                </defs>
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Content Distribution */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-dark-surface/50 backdrop-blur-xl border border-white/10 rounded-xl p-6"
        >
          <h3 className="text-xl font-bold text-white mb-6">Content Distribution</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={contentData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  dataKey="value"
                >
                  {contentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-2">
            {contentData.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded-full`} style={{ backgroundColor: item.color }}></div>
                  <span className="text-gray-300 text-sm">{item.name}</span>
                </div>
                <span className="text-white font-medium">{item.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Additional Content Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Remixes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-dark-surface/50 backdrop-blur-xl border border-white/10 rounded-xl p-6"
        >
          <h3 className="text-xl font-bold text-white mb-6">Top Performing Remixes</h3>
          <div className="space-y-4">
            {topRemixes.map((remix, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <Music className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-medium">{remix.title}</h4>
                    <p className="text-gray-400 text-sm">{remix.plays} plays</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-green-400 font-bold">{remix.earnings}</p>
                  <p className="text-gray-400 text-sm">earnings</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Activity Feed */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-dark-surface/50 backdrop-blur-xl border border-white/10 rounded-xl p-6"
        >
          <h3 className="text-xl font-bold text-white mb-6">Recent Activity</h3>
          <div className="space-y-4">
            {[
              { action: 'New remix created', time: '2 min ago', icon: Zap, color: 'text-blue-400' },
              { action: 'Royalty payment received', time: '15 min ago', icon: DollarSign, color: 'text-green-400' },
              { action: 'Content uploaded', time: '1 hour ago', icon: Music, color: 'text-purple-400' },
              { action: 'Profile updated', time: '2 hours ago', icon: Users, color: 'text-orange-400' },
            ].map((activity, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 hover:bg-white/5 rounded-lg transition-colors">
                <activity.icon className={`w-5 h-5 ${activity.color}`} />
                <div className="flex-1">
                  <p className="text-white text-sm">{activity.action}</p>
                  <p className="text-gray-400 text-xs">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
