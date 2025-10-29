# Bot Strategy HQ

A Farcaster-native Base Mini App for sharing, investing, and co-creating investment bot strategies onchain.

## Features

- 🚀 **Gasless Transactions**: Invest without paying gas fees
- 📊 **Transparent Performance**: Real-time onchain performance tracking
- 👥 **Community Driven**: Vote on strategy changes and co-create
- 🔗 **Farcaster Native**: Deep integration with Farcaster social primitives
- ⚡ **Built on Base**: Fast, low-cost L2 transactions

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base (Ethereum L2)
- **Wallet**: OnchainKit + Coinbase Wallet
- **Social**: Farcaster MiniKit
- **Styling**: Tailwind CSS with Coinbase theme
- **TypeScript**: Full type safety

## Getting Started

1. **Install dependencies**:
```bash
npm install
```

2. **Set up environment variables**:
```bash
cp .env.local.example .env.local
```

Edit `.env.local` and add your OnchainKit API key from [Coinbase Developer Platform](https://portal.cdp.coinbase.com/).

3. **Run the development server**:
```bash
npm run dev
```

4. **Open your browser**:
Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
bot-strategy-hq/
├── app/
│   ├── components/
│   │   ├── Providers.tsx          # OnchainKit + React Query providers
│   │   ├── ConnectWallet.tsx      # Wallet connection component
│   │   ├── StrategyCard.tsx       # Strategy display card
│   │   ├── PerformanceChart.tsx   # Performance visualization
│   │   └── StatsGrid.tsx          # Statistics grid
│   ├── layout.tsx                 # Root layout with metadata
│   ├── page.tsx                   # Home page
│   └── globals.css                # Global styles with Coinbase theme
├── public/
│   └── .well-known/
│       └── farcaster.json         # Farcaster Mini App manifest
└── package.json
```

## Key Features Implementation

### 1. Transparent Bot Performance Frames
- Real-time performance tracking with interactive charts
- Shareable Farcaster Frames with strategy metrics
- Verifiable onchain data

### 2. Gasless Strategy Opt-in & Funding
- Sponsored transactions via Coinbase Paymaster
- One-click investment flow
- No gas fees for users

### 3. Farcaster Strategy Alert Notifications
- Real-time notifications for performance updates
- Deep links to strategy details
- Community engagement triggers

### 4. Community Strategy Refinement
- Voting on strategy parameters
- Collaborative strategy development
- Onchain governance

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Configure Farcaster Manifest

Update `public/.well-known/farcaster.json` with your production URLs:
- `homeUrl`: Your deployed app URL
- `iconUrl`: Your app icon (256x256px)
- `splashImageUrl`: Splash screen (200x200px)
- `webhookUrl`: Webhook endpoint for frame interactions

## Development Guidelines

### Theme System
The app uses the Coinbase theme with:
- Dark navy background (#0a1929)
- Light text (#e3f2fd)
- Coinbase blue accents (#0052ff)
- Subtle rounded borders

### Component Patterns
- Use `.tsx` extension for all React components
- Implement proper TypeScript interfaces
- Follow mobile-first responsive design
- Include loading and error states

### OnchainKit Integration
- Wrap app with `OnchainKitProvider`
- Use `ConnectWallet` for authentication
- Implement `Transaction` component for gasless txs
- Leverage `Identity` components for user profiles

## Resources

- [Base Documentation](https://docs.base.org)
- [OnchainKit Docs](https://onchainkit.xyz)
- [Farcaster MiniKit](https://miniapps.farcaster.xyz)
- [Coinbase Developer Platform](https://portal.cdp.coinbase.com)

## License

MIT
