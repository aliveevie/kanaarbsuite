# KanaArbSuite - DeFi Arbitrage & Copy Trading Platform

A professional web dApp frontend for arbitrage and copy trading on Aptos blockchain, integrated with Kana Labs Perpetual Futures.

## Features

- 🔗 **Wallet Integration**: Connect with Petra, Martian, and Rise wallets
- 📊 **Dashboard**: Real-time portfolio metrics, PnL tracking, and performance charts
- ⚡ **Arbitrage**: Live arbitrage opportunities with automated execution
- 💼 **Portfolio Management**: Track positions, margin ratios, and funding fees
- 👥 **Copy Trading**: Follow top traders and replicate their strategies
- 🌙 **Dark/Light Mode**: Beautiful responsive design for all screen sizes
- 📈 **Advanced Charts**: Professional data visualization with Recharts

## Tech Stack

- **Framework**: React 18 + TypeScript + Vite
- **Styling**: TailwindCSS + shadcn/ui components
- **Charts**: Recharts
- **Routing**: React Router v6
- **State Management**: TanStack Query
- **Blockchain**: Aptos (mock integration ready for SDK)

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.tsx
│   ├── WalletConnect.tsx
│   ├── ThemeToggle.tsx
│   ├── DashboardCard.tsx
│   ├── PortfolioChart.tsx
│   ├── ArbOpportunityCard.tsx
│   ├── CopyTraderCard.tsx
│   └── RiskAlert.tsx
├── pages/              # Route pages
│   ├── Dashboard.tsx
│   ├── Arbitrage.tsx
│   ├── Portfolio.tsx
│   └── CopyTrading.tsx
├── lib/               # Utilities and adapters
│   ├── aptosClient.ts
│   ├── kanaAdapter.ts
│   └── utils.ts
└── index.css          # Design system & global styles
```

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- npm, yarn, or bun

### Installation

1. Clone the repository:
```bash
git clone <YOUR_GIT_URL>
cd KanaArbSuite
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
bun install
```

3. Start the development server:
```bash
npm run dev
# or
yarn dev
# or
bun dev
```

4. Open your browser to `http://localhost:8080`

## Integration Roadmap

This frontend is production-ready with mock data. To integrate with live blockchain:

### 1. Aptos Wallet Integration
Install and configure Aptos Wallet Adapter:
```bash
npm install @aptos-labs/wallet-adapter-react @aptos-labs/wallet-adapter-ant-design
```

Update `WalletConnect.tsx` to use the actual wallet adapter.

### 2. Aptos SDK Integration
Install Aptos TypeScript SDK:
```bash
npm install @aptos-labs/ts-sdk
```

Update `lib/aptosClient.ts` with real SDK calls.

### 3. Kana Labs Contract Integration
Replace mock functions in `lib/kanaAdapter.ts` with actual contract calls:
- Deposit/Withdraw functions
- Position management
- Arbitrage execution
- Copy trading follow/unfollow

### 4. Paymaster Integration
For gasless transactions, integrate Kana Labs Paymaster SDK when available.

## Design System

The app uses a comprehensive design system defined in `src/index.css`:

- **Primary**: Purple gradient (#8B5CF6)
- **Accent**: Cyan (#06B6D4)
- **Success**: Green for profits
- **Destructive**: Red for losses
- **Gradients**: Custom gradients for CTAs and cards
- **Shadows**: Professional glow effects

All colors use HSL format and support both light and dark modes.

## Components

### DashboardCard
Metric display cards with icons and change indicators.

### PortfolioChart
Recharts-based line charts for performance tracking.

### ArbOpportunityCard
Display and execute arbitrage opportunities.

### CopyTraderCard
Trader profile cards with follow/unfollow functionality.

### RiskAlert
Warning and error alerts for risk management.

## Pages

- **/**: Dashboard with portfolio overview
- **/arbitrage**: Live arbitrage opportunities
- **/portfolio**: Position tracking and management
- **/copy-trading**: Follow and replicate top traders

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

MIT License - see LICENSE file for details

## Support

For questions and support:
- Open an issue on GitHub
- Join our Discord community
- Email: support@kanaarb.suite

---

Built with ❤️ for the Aptos DeFi ecosystem
