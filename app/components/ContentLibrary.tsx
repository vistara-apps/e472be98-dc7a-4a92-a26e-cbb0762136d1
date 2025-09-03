'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Search, Filter, Play, Download, Heart, Share2, Music, Video, Star } from 'lucide-react';
import { ContentCard } from './ContentCard';

const mockContent = [
  {
    id: 1,
    title: 'Synthwave Dreams',
    creator: 'AudioMaster',
    type: 'audio',
    duration: '3:42',
    price: '0.001 ETH',
    royalty: '15%',
    thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=200&fit=crop',
    plays: '12.5K',
    likes: 234,
    description: 'A nostalgic synthwave track perfect for remixing',
  },
  {
    id: 2,
    title: 'Urban Beat Drop',
    creator: 'BeatSmith',
    type: 'video',
    duration: '2:18',
    price: '0.002 ETH',
    royalty: '20%',
    thumbnail: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop',
    plays: '8.9K',
    likes: 189,
    description: 'High-energy urban beats with visual elements',
  },
  {
    id: 3,
    title: 'Ambient Spaces',
    creator: 'SoundScaper',
    type: 'audio',
    duration: '5:20',
    price: '0.0015 ETH',
    royalty: '12%',
    thumbnail: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=300&h=200&fit=crop',
    plays: '7.2K',
    likes: 156,
    description: 'Ethereal ambient sounds for atmospheric remixes',
  },
  {
    id: 4,
    title: 'Rock Foundation',
    creator: 'RiffMaster',
    type: 'audio',
    duration: '4:15',
    price: '0.0025 ETH',
    royalty: '18%',
    thumbnail: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=300&h=200&fit=crop',
    plays: '15.1K',
    likes: 298,
    description: 'Powerful rock foundation with isolated stems',
  },
  {
    id: 5,
    title: 'Neon Nights',
    creator: 'CyberWave',
    type: 'video',
    duration: '3:58',
    price: '0.003 ETH',
    royalty: '25%',
    thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=200&fit=crop',
    plays: '22.3K',
    likes: 445,
    description: 'Cyberpunk visuals with electronic soundtrack',
  },
  {
    id: 6,
    title: 'Jazz Lounge',
    creator: 'SmoothJazz',
    type: 'audio',
    duration: '6:12',
    price: '0.0018 ETH',
    royalty: '16%',
    thumbnail: 'https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=300&h=200&fit=crop',
    plays: '9.7K',
    likes: 187,
    description: 'Smooth jazz with isolated instrument tracks',
  },
];

export function ContentLibrary() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [sortBy, setSortBy] = useState('trending');

  const filteredContent = mockContent.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.creator.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === 'all' || item.type === selectedType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0"
      >
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Content Library</h1>
          <p className="text-gray-400">Discover and remix amazing audio & video content</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search content..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 bg-dark-surface/50 backdrop-blur-xl border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500/50 transition-colors"
            />
          </div>
          
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="px-4 py-2 bg-dark-surface/50 backdrop-blur-xl border border-white/10 rounded-lg text-white focus:outline-none focus:border-blue-500/50 transition-colors"
          >
            <option value="all">All Types</option>
            <option value="audio">Audio Only</option>
            <option value="video">Video Only</option>
          </select>
          
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 bg-dark-surface/50 backdrop-blur-xl border border-white/10 rounded-lg text-white focus:outline-none focus:border-blue-500/50 transition-colors"
          >
            <option value="trending">Trending</option>
            <option value="newest">Newest</option>
            <option value="popular">Most Popular</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>
      </motion.div>

      {/* Filter Pills */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="flex flex-wrap gap-3"
      >
        {['Trending', 'Electronic', 'Hip-Hop', 'Ambient', 'Rock', 'Jazz', 'Experimental'].map((tag, index) => (
          <motion.button
            key={tag}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full text-sm text-white transition-all duration-200"
          >
            {tag}
          </motion.button>
        ))}
      </motion.div>

      {/* Content Grid */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {filteredContent.map((content, index) => (
          <motion.div
            key={content.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <ContentCard content={content} variant="preview" />
          </motion.div>
        ))}
      </motion.div>

      {/* Load More Button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="flex justify-center"
      >
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-medium rounded-lg transition-all duration-200 shadow-lg"
        >
          Load More Content
        </motion.button>
      </motion.div>
    </div>
  );
}
