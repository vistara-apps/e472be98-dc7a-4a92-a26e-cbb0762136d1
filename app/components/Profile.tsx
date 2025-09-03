'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Edit, Settings, Share2, TrendingUp, Music, Video, DollarSign, Award, Users, Calendar, MapPin, Link as LinkIcon } from 'lucide-react';
import { useAccount } from 'wagmi';
import { Identity, Avatar, Name } from '@coinbase/onchainkit/identity';

const mockUserData = {
  username: 'CreativeRemixer',
  bio: 'Passionate music producer and remixer. Creating unique soundscapes on the blockchain.',
  location: 'Los Angeles, CA',
  website: 'https://creativeremixer.com',
  joinedDate: 'March 2024',
  followers: 1234,
  following: 567,
  totalRemixes: 89,
  totalEarnings: '$3,456.78',
  totalViews: '234.5K',
  rank: 'Gold Creator',
};

const mockRemixes = [
  {
    id: 1,
    title: 'Neon Dreams Remix',
    thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=200&fit=crop',
    views: '12.5K',
    earnings: '$234.50',
    likes: 456,
    date: '2 days ago',
  },
  {
    id: 2,
    title: 'Urban Vibes Edit',
    thumbnail: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop',
    views: '8.9K',
    earnings: '$189.20',
    likes: 312,
    date: '5 days ago',
  },
  {
    id: 3,
    title: 'Ambient Spaces Remix',
    thumbnail: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=300&h=200&fit=crop',
    views: '7.2K',
    earnings: '$156.80',
    likes: 234,
    date: '1 week ago',
  },
];

export function Profile() {
  const { address, isConnected } = useAccount();
  const [activeTab, setActiveTab] = useState('remixes');

  return (
    <div className="p-6 space-y-6">
      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-dark-surface/50 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden"
      >
        {/* Cover Image */}
        <div className="h-48 bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500 relative">
          <div className="absolute inset-0 bg-black/20"></div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="absolute top-4 right-4 p-2 bg-black/50 backdrop-blur-sm rounded-lg text-white hover:bg-black/70 transition-colors"
          >
            <Edit className="w-4 h-4" />
          </motion.button>
        </div>
        
        {/* Profile Info */}
        <div className="relative px-6 pb-6">
          {/* Avatar */}
          <div className="absolute -top-16 left-6">
            <div className="w-32 h-32 bg-dark-surface border-4 border-dark-bg rounded-full overflow-hidden">
              {isConnected && address ? (
                <Avatar address={address} className="w-full h-full" />
              ) : (
                <div className="w-full h-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white text-4xl font-bold">
                  CR
                </div>
              )}
            </div>
          </div>
          
          <div className="pt-20">
            <div className="flex items-start justify-between">
              <div className="space-y-4">
                <div>
                  <h1 className="text-3xl font-bold text-white mb-2">
                    {isConnected && address ? (
                      <Name address={address} />
                    ) : (
                      mockUserData.username
                    )}
                  </h1>
                  <p className="text-gray-300 max-w-md">{mockUserData.bio}</p>
                </div>
                
                <div className="flex items-center space-x-6 text-sm text-gray-400">
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-4 h-4" />
                    <span>{mockUserData.location}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <LinkIcon className="w-4 h-4" />
                    <a href={mockUserData.website} className="text-blue-400 hover:text-blue-300 transition-colors">
                      Website
                    </a>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>Joined {mockUserData.joinedDate}</span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <div className="text-white font-bold text-xl">{mockUserData.followers.toLocaleString()}</div>
                    <div className="text-gray-400 text-sm">Followers</div>
                  </div>
                  <div className="text-center">
                    <div className="text-white font-bold text-xl">{mockUserData.following}</div>
                    <div className="text-gray-400 text-sm">Following</div>
                  </div>
                  <div className="flex items-center space-x-2 px-3 py-1 bg-gradient-to-r from-orange-500/20 to-yellow-500/20 border border-orange-500/30 rounded-full">
                    <Award className="w-4 h-4 text-yellow-400" />
                    <span className="text-yellow-400 text-sm font-medium">{mockUserData.rank}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-lg transition-colors flex items-center space-x-2"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Share</span>
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors flex items-center space-x-2"
                >
                  <Settings className="w-4 h-4" />
                  <span>Edit Profile</span>
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-4"
      >
        {[
          { label: 'Total Remixes', value: mockUserData.totalRemixes, icon: Music, color: 'from-blue-500 to-cyan-600' },
          { label: 'Total Earnings', value: mockUserData.totalEarnings, icon: DollarSign, color: 'from-green-500 to-emerald-600' },
          { label: 'Total Views', value: mockUserData.totalViews, icon: TrendingUp, color: 'from-purple-500 to-pink-600' },
          { label: 'Followers', value: mockUserData.followers.toLocaleString(), icon: Users, color: 'from-orange-500 to-red-600' },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
            className="bg-dark-surface/50 backdrop-blur-xl border border-white/10 rounded-xl p-6 card-hover"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 bg-gradient-to-br ${stat.color} rounded-lg`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">{stat.value}</h3>
            <p className="text-gray-400 text-sm">{stat.label}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Content Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="bg-dark-surface/50 backdrop-blur-xl border border-white/10 rounded-xl"
      >
        {/* Tab Navigation */}
        <div className="border-b border-white/10 px-6">
          <nav className="flex space-x-8">
            {[
              { id: 'remixes', label: 'My Remixes', count: mockUserData.totalRemixes },
              { id: 'originals', label: 'Original Content', count: 12 },
              { id: 'favorites', label: 'Favorites', count: 45 },
              { id: 'activity', label: 'Activity', count: null },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-2 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-400'
                    : 'border-transparent text-gray-400 hover:text-white'
                }`}
              >
                {tab.label}
                {tab.count && (
                  <span className="ml-2 px-2 py-1 bg-white/10 rounded-full text-xs">
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>
        
        {/* Tab Content */}
        <div className="p-6">
          {activeTab === 'remixes' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {mockRemixes.map((remix, index) => (
                <motion.div
                  key={remix.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="bg-white/5 rounded-lg overflow-hidden border border-white/10 hover:border-white/20 transition-colors group"
                >
                  <div className="relative aspect-video overflow-hidden">
                    <img 
                      src={remix.thumbnail} 
                      alt={remix.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <button className="p-3 bg-white/20 backdrop-blur-sm rounded-full">
                        <Music className="w-6 h-6 text-white" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="p-4">
                    <h4 className="text-white font-medium mb-2">{remix.title}</h4>
                    <div className="flex items-center justify-between text-sm text-gray-400">
                      <span>{remix.views} views</span>
                      <span>{remix.date}</span>
                    </div>
                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/10">
                      <span className="text-green-400 font-medium">{remix.earnings}</span>
                      <div className="flex items-center space-x-1 text-gray-400">
                        <span>❤️</span>
                        <span>{remix.likes}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
          
          {activeTab !== 'remixes' && (
            <div className="text-center py-12">
              <p className="text-gray-400">Content for {activeTab} tab coming soon...</p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
