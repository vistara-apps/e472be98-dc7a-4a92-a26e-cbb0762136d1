'use client';

import { motion } from 'framer-motion';
import { Play, Heart, Share2, Music, Video, Download, Zap } from 'lucide-react';
import { useState } from 'react';

interface ContentCardProps {
  content: {
    id: number;
    title: string;
    creator: string;
    type: string;
    duration: string;
    price: string;
    royalty: string;
    thumbnail: string;
    plays: string;
    likes: number;
    description: string;
  };
  variant: 'preview' | 'details';
}

export function ContentCard({ content, variant = 'preview' }: ContentCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-dark-surface/50 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden shadow-card card-hover"
    >
      {/* Thumbnail */}
      <div className="relative aspect-video overflow-hidden">
        <img 
          src={content.thumbnail} 
          alt={content.title}
          className="w-full h-full object-cover"
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        {/* Play Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsPlaying(!isPlaying)}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30 hover:bg-white/30 transition-all"
        >
          <Play className="w-6 h-6 text-white ml-1" fill="currentColor" />
        </motion.button>
        
        {/* Content Type Badge */}
        <div className="absolute top-3 left-3">
          <div className="flex items-center space-x-1 px-2 py-1 bg-black/50 backdrop-blur-sm rounded-full text-xs text-white">
            {content.type === 'audio' ? <Music className="w-3 h-3" /> : <Video className="w-3 h-3" />}
            <span className="capitalize">{content.type}</span>
          </div>
        </div>
        
        {/* Duration */}
        <div className="absolute top-3 right-3">
          <div className="px-2 py-1 bg-black/50 backdrop-blur-sm rounded-full text-xs text-white">
            {content.duration}
          </div>
        </div>
        
        {/* Stats */}
        <div className="absolute bottom-3 left-3">
          <div className="flex items-center space-x-3 text-white text-xs">
            <div className="flex items-center space-x-1">
              <Play className="w-3 h-3" />
              <span>{content.plays}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Heart className="w-3 h-3" />
              <span>{content.likes}</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Content Info */}
      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="text-white font-bold text-lg mb-1 line-clamp-1">{content.title}</h3>
            <p className="text-gray-400 text-sm">by {content.creator}</p>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsLiked(!isLiked)}
            className={`p-2 rounded-full transition-colors ${
              isLiked ? 'bg-red-500/20 text-red-400' : 'bg-white/10 text-gray-400 hover:text-red-400'
            }`}
          >
            <Heart className="w-4 h-4" fill={isLiked ? 'currentColor' : 'none'} />
          </motion.button>
        </div>
        
        {variant === 'details' && (
          <p className="text-gray-300 text-sm">{content.description}</p>
        )}
        
        {/* Price and Royalty */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="text-center">
              <div className="text-green-400 font-bold text-sm">{content.price}</div>
              <div className="text-gray-500 text-xs">License Fee</div>
            </div>
            <div className="text-center">
              <div className="text-blue-400 font-bold text-sm">{content.royalty}</div>
              <div className="text-gray-500 text-xs">Royalty</div>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 bg-white/10 hover:bg-white/20 rounded-lg text-gray-400 hover:text-white transition-colors"
            >
              <Share2 className="w-4 h-4" />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 bg-white/10 hover:bg-white/20 rounded-lg text-gray-400 hover:text-white transition-colors"
            >
              <Download className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
        
        {/* Remix Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-medium rounded-lg transition-all duration-200 flex items-center justify-center space-x-2"
        >
          <Zap className="w-4 h-4" />
          <span>Remix This</span>
        </motion.button>
      </div>
    </motion.div>
  );
}
