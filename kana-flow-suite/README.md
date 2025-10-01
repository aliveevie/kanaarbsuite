# Kana Flow Suite

Professional Kana Perps Integration for Aptos Blockchain - Built with React, TypeScript, and Vite.

## 🚀 Features

- **Real Kana Perps Integration**: Full integration with [Kana Labs Perpetual Futures API](https://docs.kanalabs.io/perpetual-futures/kana-perps/api-docs)
- **Wallet Connection**: Support for Petra, Martian, and Rise wallets
- **Trading Features**:
  - Market and Limit Orders
  - Position Management
  - Take Profit / Stop Loss
  - Add Margin to Positions
- **Portfolio Dashboard**: Real-time portfolio tracking
- **Arbitrage Detection**: Identify arbitrage opportunities
- **Copy Trading**: Follow successful traders (coming soon)

## 📋 Prerequisites

Before you begin, ensure you have:

- **Node.js** 16 or higher
- **npm** or **yarn**
- An **Aptos wallet** (Petra, Martian, or Rise)
- A **Kana Labs API key** (get it from [Kana Labs](https://docs.kanalabs.io/))

## 🛠️ Installation

1. **Clone the repository**:
   ```bash
   git clone <your-repo-url>
   cd kana-flow-suite
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure environment variables**:
   ```bash
   cp .env.example .env
   ```

4. **Edit `.env` file** with your configuration:
   ```env
   VITE_KANA_API_KEY=your_actual_api_key_here
   VITE_KANA_API_BASE_URL=https://perps-tradeapi.kanalabs.io
   VITE_APTOS_NETWORK=mainnet  # or testnet
   ```

## 🎯 Quick Start

### Development Mode

```bash
npm run dev
```

This will start the development server at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 📚 Project Structure

```
kana-flow-suite/
├── src/
│   ├── components/          # React components
│   │   ├── ui/             # shadcn/ui components
│   │   ├── WalletConnect.tsx
│   │   ├── Navbar.tsx
│   │   └── ...
│   ├── pages/              # Page components
│   │   ├── Dashboard.tsx
│   │   ├── Arbitrage.tsx
│   │   ├── Portfolio.tsx
│   │   └── CopyTrading.tsx
│   ├── lib/                # Core libraries
│   │   ├── kanaPerps/      # Kana Perps integration
│   │   │   ├── api.ts      # API client
│   │   │   ├── types.ts    # TypeScript types
│   │   │   ├── utils.ts    # Utility functions
│   │   │   ├── config.ts   # Configuration
│   │   │   └── walletIntegration.ts
│   │   ├── kanaAdapter.ts  # High-level adapter
│   │   └── aptosClient.ts  # Aptos client
│   └── App.tsx             # Main app component
├── public/                 # Static assets
├── .env.example           # Environment variables template
└── package.json           # Dependencies
```

## 🔑 Kana Perps Integration

This project uses the official Kana Labs Perpetual Futures API. Key features:

### Supported Markets

**Mainnet:**
- APT-USD (Market ID: 14)
- BTC-USD (Market ID: 15)
- ETH-USD (Market ID: 16)
- SOL-USD (Market ID: 31)

**Testnet:**
- APT-USD (Market ID: 1338)
- BTC-USD (Market ID: 1339)
- ETH-USD (Market ID: 1340)
- SOL-USD (Market ID: 2387)

### API Functions

```typescript
import { getKanaPerpsIntegration } from '@/lib/kanaPerps';

const kanaPerps = getKanaPerpsIntegration();

// Place a market order
await kanaPerps.placeMarketOrder(
  userAddress,
  'APT-USD',
  OrderSide.BUY,
  size,
  leverage,
  signAndSubmitTransaction
);

// Get positions
const positions = await kanaPerps.getPositions(userAddress);

// Get account balance
const balance = await kanaPerps.getAccountBalance(userAddress);
```

## 🎨 UI Components

Built with [shadcn/ui](https://ui.shadcn.com/) - beautiful, accessible, and customizable components.

## 📖 Documentation

- [Kana Labs Docs](https://docs.kanalabs.io/)
- [Kana Perps API](https://docs.kanalabs.io/perpetual-futures/kana-perps/api-docs)
- [Aptos Documentation](https://aptos.dev/)

## 🔧 Configuration

### Market Configuration

Markets are configured in `src/lib/kanaPerps/types.ts`:

```typescript
export const MARKETS = {
  mainnet: {
    APT_USD: { 
      id: "14", 
      symbol: "APT-USD", 
      base_decimals: 8, 
      lot_size_multiplier: 100000, 
      price_precision: 3 
    },
    // ...
  },
  testnet: {
    // ...
  }
};
```

### Price and Size Conversions

The integration handles all price and size conversions automatically:

- **Size Conversion**: Human-readable ↔ Contract format
- **Price Conversion**: Decimal prices ↔ Integer format
- **APT Conversion**: APT ↔ Octas (1 APT = 100,000,000 Octas)

## 🛡️ Error Handling

The API client includes comprehensive error handling:

```typescript
try {
  await kanaPerps.placeMarketOrder(...);
} catch (error) {
  console.error('Order failed:', error.message);
}
```

## 🚧 Features in Development

- [ ] Copy Trading functionality
- [ ] Advanced charting
- [ ] Trade history analytics
- [ ] Portfolio performance tracking
- [ ] Mobile responsive design improvements

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For issues related to:
- **Kana Perps API**: Contact [Kana Labs Support](https://docs.kanalabs.io/)
- **This Project**: Open an issue on GitHub

## ⚠️ Disclaimer

This is a trading application. Always trade responsibly and only risk what you can afford to lose. This software is provided "as is" without warranty of any kind.

---

Built with ❤️ for the Aptos and Kana Labs community
