'use client'

import { Wallet } from 'lucide-react'

export function ConnectWallet() {
  const handleConnect = () => {
    // This will be integrated with OnchainKit's ConnectWallet component
    console.log('Connect wallet clicked')
  }

  return (
    <button
      onClick={handleConnect}
      className="btn-primary flex items-center gap-2"
    >
      <Wallet className="w-4 h-4" />
      <span>Connect Wallet</span>
    </button>
  )
}
