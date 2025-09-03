'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Scissors, Layers, Zap, Save, Share2, Upload } from 'lucide-react';

export function RemixStudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration] = useState(180); // 3 minutes
  const [volume, setVolume] = useState(75);
  const [selectedTrack, setSelectedTrack] = useState(0);

  const tracks = [
    { name: 'Original Track', color: 'bg-blue-500', volume: 100, muted: false },
    { name: 'Beat Layer', color: 'bg-purple-500', volume: 80, muted: false },
    { name: 'Vocal Chops', color: 'bg-pink-500', volume: 60, muted: true },
    { name: 'Bass Line', color: 'bg-green-500', volume: 90, muted: false },
  ];

  const effects = [
    { name: 'Reverb', active: false, value: 0 },
    { name: 'Delay', active: true, value: 30 },
    { name: 'Distortion', active: false, value: 0 },
    { name: 'Filter', active: true, value: 70 },
  ];

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Remix Studio</h1>
          <p className="text-gray-400">Create your masterpiece with AI-powered tools</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 bg-dark-surface/50 border border-white/10 text-white rounded-lg hover:bg-white/10 transition-colors flex items-center space-x-2"
          >
            <Upload className="w-4 h-4" />
            <span>Import</span>
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors flex items-center space-x-2"
          >
            <Save className="w-4 h-4" />
            <span>Save</span>
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white rounded-lg transition-all flex items-center space-x-2"
          >
            <Zap className="w-4 h-4" />
            <span>AI Enhance</span>
          </motion.button>
        </div>
      </motion.div>

      {/* Main Studio Interface */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Waveform and Timeline */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-3 space-y-4"
        >
          {/* Transport Controls */}
          <div className="bg-dark-surface/50 backdrop-blur-xl border border-white/10 rounded-xl p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-4">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
                >
                  <SkipBack className="w-5 h-5" />
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="p-4 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-full text-white transition-all shadow-lg"
                >
                  {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
                >
                  <SkipForward className="w-5 h-5" />
                </motion.button>
              </div>
              
              <div className="flex items-center space-x-4">
                <span className="text-white font-mono text-sm">
                  {formatTime(currentTime)} / {formatTime(duration)}
                </span>
                
                <div className="flex items-center space-x-2">
                  <Volume2 className="w-4 h-4 text-gray-400" />
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={volume}
                    onChange={(e) => setVolume(parseInt(e.target.value))}
                    className="w-20 accent-blue-500"
                  />
                  <span className="text-gray-400 text-sm w-8">{volume}%</span>
                </div>
              </div>
            </div>
            
            {/* Progress Bar */}
            <div className="relative">
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-100"
                  style={{ width: `${(currentTime / duration) * 100}%` }}
                ></div>
              </div>
              <div 
                className="absolute top-1/2 transform -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-lg cursor-pointer"
                style={{ left: `${(currentTime / duration) * 100}%` }}
              ></div>
            </div>
          </div>
          
          {/* Track Mixer */}
          <div className="bg-dark-surface/50 backdrop-blur-xl border border-white/10 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white">Track Mixer</h3>
              <div className="flex items-center space-x-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded-lg text-white text-sm transition-colors flex items-center space-x-1"
                >
                  <Layers className="w-3 h-3" />
                  <span>Add Track</span>
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded-lg text-white text-sm transition-colors flex items-center space-x-1"
                >
                  <Scissors className="w-3 h-3" />
                  <span>Split</span>
                </motion.button>
              </div>
            </div>
            
            <div className="space-y-4">
              {tracks.map((track, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className={`p-4 rounded-lg border transition-all cursor-pointer ${
                    selectedTrack === index
                      ? 'bg-white/10 border-blue-500/50'
                      : 'bg-white/5 border-white/10 hover:bg-white/10'
                  }`}
                  onClick={() => setSelectedTrack(index)}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className={`w-4 h-4 rounded-full ${track.color}`}></div>
                      <span className="text-white font-medium">{track.name}</span>
                      {track.muted && (
                        <span className="text-xs bg-red-500/20 text-red-400 px-2 py-1 rounded-full">MUTED</span>
                      )}
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <button className="text-gray-400 hover:text-white transition-colors">
                        <Volume2 className="w-4 h-4" />
                      </button>
                      <span className="text-gray-400 text-sm w-8">{track.volume}%</span>
                    </div>
                  </div>
                  
                  {/* Waveform visualization */}
                  <div className="h-16 bg-black/30 rounded overflow-hidden relative">
                    <div className="absolute inset-0 flex items-center justify-center space-x-1">
                      {Array.from({ length: 80 }).map((_, i) => (
                        <div
                          key={i}
                          className={`${track.color} opacity-60`}
                          style={{ 
                            width: '2px', 
                            height: `${Math.random() * 60 + 20}%`,
                            animation: isPlaying ? `pulse ${Math.random() * 2 + 1}s ease-in-out infinite` : 'none'
                          }}
                        ></div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
        
        {/* Effects Panel */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          {/* Effects */}
          <div className="bg-dark-surface/50 backdrop-blur-xl border border-white/10 rounded-xl p-6">
            <h3 className="text-xl font-bold text-white mb-4">Effects</h3>
            <div className="space-y-4">
              {effects.map((effect, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-white text-sm">{effect.name}</span>
                    <div className={`w-10 h-6 rounded-full transition-colors cursor-pointer ${
                      effect.active ? 'bg-blue-500' : 'bg-white/20'
                    }`}>
                      <div className={`w-4 h-4 bg-white rounded-full transition-transform transform ${
                        effect.active ? 'translate-x-5' : 'translate-x-1'
                      } mt-1`}></div>
                    </div>
                  </div>
                  {effect.active && (
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={effect.value}
                      className="w-full accent-blue-500"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
          
          {/* AI Tools */}
          <div className="bg-dark-surface/50 backdrop-blur-xl border border-white/10 rounded-xl p-6">
            <h3 className="text-xl font-bold text-white mb-4">AI Tools</h3>
            <div className="space-y-3">
              {[
                'Auto-Master',
                'Vocal Isolation',
                'Beat Detection',
                'Key Matching',
                'Tempo Sync',
              ].map((tool, index) => (
                <motion.button
                  key={tool}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full p-3 bg-gradient-to-r from-purple-500/20 to-pink-500/20 hover:from-purple-500/30 hover:to-pink-500/30 border border-purple-500/30 rounded-lg text-white text-sm transition-all flex items-center justify-between"
                >
                  <span>{tool}</span>
                  <Zap className="w-4 h-4" />
                </motion.button>
              ))}
            </div>
          </div>
          
          {/* Export Options */}
          <div className="bg-dark-surface/50 backdrop-blur-xl border border-white/10 rounded-xl p-6">
            <h3 className="text-xl font-bold text-white mb-4">Export</h3>
            <div className="space-y-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full p-3 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors flex items-center justify-center space-x-2"
              >
                <Save className="w-4 h-4" />
                <span>Export & Mint NFT</span>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full p-3 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors flex items-center justify-center space-x-2"
              >
                <Share2 className="w-4 h-4" />
                <span>Share Preview</span>
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
