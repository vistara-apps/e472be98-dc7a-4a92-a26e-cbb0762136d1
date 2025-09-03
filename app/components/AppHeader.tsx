'use client';

import { motion } from 'framer-motion';
import { ConnectWallet } from '@coinbase/onchainkit/wallet';
import { Identity } from '@coinbase/onchainkit/identity';
import { useAccount } from 'wagmi';

export function AppHeader() {
  const { address, isConnected } = useAccount();

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-dark-surface/30 backdrop-blur-xl border-b border-white/10 px-6 py-4"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h1 className="text-2xl font-bold gradient-text">RemixChain Dashboard</h1>
          <div className="flex items-center space-x-2 text-sm text-gray-400">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span>Live on Base</span>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          {isConnected && address && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              className="bg-dark-surface/50 backdrop-blur-sm rounded-lg px-3 py-2 border border-white/10"
            >
              <Identity address={address}>{address}</Identity>
            </motion.div>
          )}
          
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ConnectWallet />
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
}
