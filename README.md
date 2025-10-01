# 🚀 KanaArbSuite

> **Professional DeFi Trading Platform on Aptos** - Complete arbitrage detection, copy trading, and perpetual futures integration with Kana Labs

[![Live Demo](https://img.shields.io/badge/Live%20Demo-View%20Now-brightgreen?style=for-the-badge&logo=vercel)](https://kanaarbsuit.vercel.app/)
[![Contract Deployed](https://img.shields.io/badge/Contract-Deployed%20on%20Aptos-blue?style=for-the-badge&logo=aptos)](https://explorer.aptoslabs.com/txn/0xa9fe845dba1d0ccbf62ee3bcb62a6e486b31d25c286f24f60ec7018fab45e822?network=devnet)
[![Video Demo](https://img.shields.io/badge/Video%20Demo-Watch%20Now-red?style=for-the-badge&logo=youtube)](https://youtu.be/A-Emu6pQOzY)

## 🎯 Overview

KanaArbSuite is a **DeFi platform** that combines the power of **Aptos blockchain** with **Kana Labs Perpetual Futures** to deliver a comprehensive trading experience. Built with modern web technologies and enterprise-grade smart contracts, it offers real-time arbitrage detection, copy trading capabilities, and seamless perpetual futures trading.

## 🚀 Live Links

| Component | Link | Status |
|-----------|------|--------|
| **🌐 Live Application** | [kanaarbsuit.vercel.app](https://kanaarbsuit.vercel.app/) | ✅ Live |
| **📺 Video Demo** | [YouTube Demo](https://youtu.be/A-Emu6pQOzY) | ✅ Available |
| **📋 Contract Transaction** | [Aptos Explorer](https://explorer.aptoslabs.com/txn/0xa9fe845dba1d0ccbf62ee3bcb62a6e486b31d25c286f24f60ec7018fab45e822?network=devnet) | ✅ Deployed |
| **📝 Contract PR** | [GitHub PR #1](https://github.com/aliveevie/kanaarbsuite/pull/1) | ✅ Merged |
| **🔌 API Integration PR** | [GitHub PR #2](https://github.com/aliveevie/kanaarbsuite/pull/2) | ✅ Merged |

## ✨ Key Features

### 💰 **Vault Management**
- **Deposit APT** - Secure token deposits with real-time balance tracking
- **Withdraw APT** - Safe withdrawals with sufficient balance validation
- **TVL Monitoring** - Total Value Locked tracking across the protocol
- **Event Emission** - Complete audit trail with timestamps

### 📊 **Trading Operations**
- **Market Orders** - Instant buy/sell execution on Kana Perps
- **Limit Orders** - Price-specified order placement
- **Position Management** - Full lifecycle control of trading positions
- **Risk Management** - Take Profit, Stop Loss, and Margin management

### 🔍 **Arbitrage Detection**
- **Real-time Monitoring** - Live arbitrage opportunity detection
- **Funding Rate Analysis** - Cross-market funding rate comparisons
- **Profit Estimation** - Automated profit calculation and risk assessment
- **Execution Interface** - One-click arbitrage execution

### 👥 **Copy Trading**
- **Leader Discovery** - Browse successful traders and their performance
- **Follow System** - Follow/unfollow trading leaders
- **Performance Tracking** - ROI, win rate, and risk metrics
- **Automated Execution** - Mirror leader trades automatically

## 🏗️ Design Architecture

### **System Architecture Diagram**

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                           KanaArbSuite Architecture                            │
├─────────────────────────────────────────────────────────────────────────────────┤
│                                                                                 │
│  ┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐            │
│  │   Frontend      │    │   Integration   │    │   Smart         │            │
│  │   Layer         │    │   Layer         │    │   Contract      │            │
│  │                 │    │                 │    │   Layer         │            │
│  │ ┌─────────────┐ │    │ ┌─────────────┐ │    │ ┌─────────────┐ │            │
│  │ │   React     │ │    │ │useKanaPerps │ │    │ │   Aptos     │ │            │
│  │ │ Dashboard   │ │    │ │    Hook     │ │    │ │   Vault     │ │            │
│  │ └─────────────┘ │    │ └─────────────┘ │    │ │  Contract   │ │            │
│  │ ┌─────────────┐ │    │ ┌─────────────┐ │    │ └─────────────┘ │            │
│  │ │ Portfolio   │ │    │ │ KanaAdapter │ │    │ ┌─────────────┐ │            │
│  │ │ Management  │ │    │ └─────────────┘ │    │ │Deposit/     │ │            │
│  │ └─────────────┘ │    │ ┌─────────────┐ │    │ │Withdraw     │ │            │
│  │ ┌─────────────┐ │    │ │Wallet       │ │    │ └─────────────┘ │            │
│  │ │ Arbitrage   │ │    │ │Integration  │ │    │ ┌─────────────┐ │            │
│  │ │ Detection   │ │    │ └─────────────┘ │    │ │Copy Trading │ │            │
│  │ └─────────────┘ │    │ ┌─────────────┐ │    │ │Logic        │ │            │
│  │ ┌─────────────┐ │    │ │KanaPerpsAPI │ │    │ └─────────────┘ │            │
│  │ │Copy Trading │ │    │ │   Client    │ │    │ ┌─────────────┐ │            │
│  │ │Interface    │ │    │ └─────────────┘ │    │ │Event        │ │            │
│  │ └─────────────┘ │    └─────────────────┘    │ │Emission     │ │            │
│  │ ┌─────────────┐ │                           │ └─────────────┘ │            │
│  │ │Real-time    │ │                           │ ┌─────────────┐ │            │
│  │ │Charts       │ │                           │ │TVL Tracking │ │            │
│  │ └─────────────┘ │                           │ └─────────────┘ │            │
│  └─────────────────┘                           └─────────────────┘            │
│         │                                               │                     │
│         └───────────────────┬───────────────────────────┘                     │
│                             │                                                 │
│  ┌─────────────────────────────────────────────────────────────────────────┐  │
│  │                    External Services & Integration                      │  │
│  │                                                                         │  │
│  │  ┌─────────────────┐              ┌─────────────────┐                   │  │
│  │  │   Kana Labs     │              │   Aptos         │                   │  │
│  │  │      API        │              │  Blockchain     │                   │  │
│  │  │                 │              │                 │                   │  │
│  │  │ ┌─────────────┐ │              │ ┌─────────────┐ │                   │  │
│  │  │ │Perpetual    │ │              │ │Transaction  │ │                   │  │
│  │  │ │Futures      │ │              │ │Execution    │ │                   │  │
│  │  │ └─────────────┘ │              │ └─────────────┘ │                   │  │
│  │  │ ┌─────────────┐ │              │ ┌─────────────┐ │                   │  │
│  │  │ │Market Data  │ │              │ │State        │ │                   │  │
│  │  │ └─────────────┘ │              │ │Management   │ │                   │  │
│  │  │ ┌─────────────┐ │              │ └─────────────┘ │                   │  │
│  │  │ │Risk         │ │              └─────────────────┘                   │  │
│  │  │ │Management   │ │                                                   │  │
│  │  │ └─────────────┘ │                                                   │  │
│  │  └─────────────────┘                                                   │  │
│  │                                                                         │  │
│  │  ┌─────────────────────────────────────────────────────────────────┐   │  │
│  │  │                    Wallet Integration                           │   │  │
│  │  │                                                                 │   │  │
│  │  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐             │   │  │
│  │  │  │   Petra     │  │   Martian   │  │    Rise     │             │   │  │
│  │  │  │   Wallet    │  │   Wallet    │  │   Wallet    │             │   │  │
│  │  │  └─────────────┘  └─────────────┘  └─────────────┘             │   │  │
│  │  │         │                │                │                    │   │  │
│  │  │         └────────────────┼────────────────┘                    │   │  │
│  │  │                          │                                     │   │  │
│  │  │                  ┌─────────────┐                              │   │  │
│  │  │                  │Transaction  │                              │   │  │
│  │  │                  │Signing      │                              │   │  │
│  │  │                  └─────────────┘                              │   │  │
│  │  └─────────────────────────────────────────────────────────────────┘   │  │
│  └─────────────────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────────────────┘
```

### **Data Flow Sequence**

```
User Action Flow: Deposit APT
─────────────────────────────────────────────────────────────────────────────────

1. User clicks "Deposit APT" button
   ↓
2. Frontend calls useKanaPerps.handleDeposit(amount)
   ↓
3. Hook calls KanaAdapter.deposit(amount)
   ↓
4. Adapter calls WalletIntegration.signAndSubmitTransaction()
   ↓
5. Wallet signs transaction and calls Smart Contract
   ↓
6. Smart Contract executes deposit(user, amount) on Aptos
   ↓
7. Aptos Blockchain processes transaction
   ↓
8. Transaction confirmed, event emitted
   ↓
9. Event stream updates Frontend state
   ↓
10. UI re-renders with new balance
    ↓
11. User sees success message

Real-time Updates:
─────────────────────────────────────────────────────────────────────────────────

Aptos Blockchain → Event Stream → Frontend → useKanaPerps Hook → UI Update
     ↑                                                                    ↓
     └─────────────────── Continuous Monitoring ─────────────────────────┘
```

### **System Overview**
```
┌─────────────────────────────────────────────────────────────┐
│                    KanaArbSuite Platform                   │
├─────────────────────────────────────────────────────────────┤
│  Frontend Layer (React + TypeScript)                       │
│  ├── Dashboard & Portfolio Management                      │
│  ├── Arbitrage Detection & Execution                       │
│  ├── Copy Trading Interface                               │
│  └── Real-time Market Data Visualization                  │
├─────────────────────────────────────────────────────────────┤
│  Smart Contract Layer (Move on Aptos)                      │
│  ├── Vault Management (Deposit/Withdraw)                  │
│  ├── Copy Trading Infrastructure                          │
│  ├── Event Emission & Audit Trail                         │
│  └── TVL Tracking & Position Management                   │
├─────────────────────────────────────────────────────────────┤
│  Kana Labs Integration Layer                               │
│  ├── Perpetual Futures API                                │
│  ├── Market Orders & Position Management                  │
│  ├── Risk Management (TP/SL, Margin)                     │
│  └── Real-time Price Feeds                                │
└─────────────────────────────────────────────────────────────┘
```

### **Data Flow Architecture**
```
User Action (Frontend)
    ↓
React Component (Dashboard/Arbitrage/CopyTrading)
    ↓
useKanaPerps Hook (State Management)
    ↓
KanaAdapter (High-Level API)
    ↓
KanaPerpsWalletIntegration (Transaction Layer)
    ↓
KanaPerpsAPI (REST Client)
    ↓
Kana Labs API Server
    ↓
Aptos Blockchain
```

### **Component Architecture**
```
src/
├── components/
│   ├── ui/                    # shadcn/ui base components
│   ├── DashboardCard.tsx     # Portfolio metrics display
│   ├── ArbOpportunityCard.tsx # Arbitrage opportunity cards
│   ├── CopyTraderCard.tsx   # Trader leader profiles
│   ├── WalletConnect.tsx     # Wallet connection modal
│   └── RiskAlert.tsx         # Risk warning components
├── pages/
│   ├── Dashboard.tsx         # Main portfolio overview
│   ├── Arbitrage.tsx         # Arbitrage detection & execution
│   ├── Portfolio.tsx         # Detailed position management
│   └── CopyTrading.tsx       # Copy trading interface
├── lib/
│   ├── kanaPerps/           # Kana Labs integration
│   │   ├── api.ts           # REST API client (570+ lines)
│   │   ├── types.ts         # TypeScript definitions
│   │   ├── utils.ts         # Price/size conversions
│   │   ├── config.ts        # Environment configuration
│   │   └── walletIntegration.ts # Wallet transaction layer
│   ├── kanaAdapter.ts       # High-level adapter
│   └── aptosClient.ts       # Aptos blockchain client
└── hooks/
    └── useKanaPerps.ts      # Custom React hook (280+ lines)
```

## 🔗 Kana Labs Integration

### **Integration Architecture**
```
┌─────────────────────────────────────────────────────────────┐
│                Kana Labs Integration                        │
├─────────────────────────────────────────────────────────────┤
│  API Client Layer (api.ts)                                 │
│  ├── Market Info & Asset Queries                           │
│  ├── Account Balance & Profile Management                  │
│  ├── Position Management (get, close, collapse)           │
│  ├── Order Operations (market, limit, multiple, cancel)    │
│  ├── Trade & Fill History                                  │
│  ├── Deposit & Withdrawal Operations                       │
│  └── Risk Management (TP/SL, add margin)                  │
├─────────────────────────────────────────────────────────────┤
│  Wallet Integration Layer (walletIntegration.ts)           │
│  ├── Aptos Wallet Connection                               │
│  ├── Transaction Signing & Submission                     │
│  ├── Trading Operations (market, limit orders)             │
│  ├── Position Management                                   │
│  ├── Account Operations (deposit, withdraw)                │
│  └── Risk Management (TP/SL, add margin)                  │
├─────────────────────────────────────────────────────────────┤
│  Utility Layer (utils.ts)                                  │
│  ├── Size Conversion (human ↔ contract format)            │
│  ├── Price Conversion (decimal ↔ integer)                  │
│  ├── APT Conversion (APT ↔ Octas)                         │
│  ├── Position Value Calculations                          │
│  ├── Unrealized PnL Calculations                          │
│  ├── Liquidation Price Calculations                        │
│  └── Risk Assessment Utilities                            │
└─────────────────────────────────────────────────────────────┘
```

### **API Endpoints Integration**

| Category | Endpoint | Purpose | Implementation |
|----------|----------|---------|----------------|
| **Market Data** | `/markets` | Get market information | ✅ Complete |
| **Account** | `/account/balance` | Get account balance | ✅ Complete |
| **Positions** | `/positions` | Get user positions | ✅ Complete |
| **Orders** | `/orders/market` | Place market order | ✅ Complete |
| **Orders** | `/orders/limit` | Place limit order | ✅ Complete |
| **Risk** | `/positions/tp-sl` | Set take profit/stop loss | ✅ Complete |
| **Risk** | `/positions/margin` | Add margin to position | ✅ Complete |
| **History** | `/trades` | Get trade history | ✅ Complete |
| **Funding** | `/funding-rates` | Get funding rates | ✅ Complete |

### **Market Configuration**

#### **Mainnet Markets**
```typescript
export const MAINNET_MARKETS = {
  APT_USD: { 
    id: "14", 
    symbol: "APT-USD", 
    base_decimals: 8, 
    lot_size_multiplier: 100000, 
    price_precision: 3 
  },
  BTC_USD: { 
    id: "15", 
    symbol: "BTC-USD", 
    base_decimals: 8, 
    lot_size_multiplier: 1000, 
    price_precision: 0 
  },
  ETH_USD: { 
    id: "16", 
    symbol: "ETH-USD", 
    base_decimals: 8, 
    lot_size_multiplier: 10000, 
    price_precision: 1 
  },
  SOL_USD: { 
    id: "31", 
    symbol: "SOL-USD", 
    base_decimals: 8, 
    lot_size_multiplier: 10000, 
    price_precision: 2 
  }
};
```

#### **Testnet Markets**
```typescript
export const TESTNET_MARKETS = {
  APT_USD: { id: "1338", symbol: "APT-USD" },
  BTC_USD: { id: "1339", symbol: "BTC-USD" },
  ETH_USD: { id: "1340", symbol: "ETH-USD" },
  SOL_USD: { id: "2387", symbol: "SOL-USD" }
};
```

### **Price & Size Conversion System**

#### **Size Conversion**
```typescript
// Human-readable to contract format
export function convertSizeToContract(
  humanSize: number, 
  lotSizeMultiplier: number
): string {
  return new BigNumber(humanSize)
    .multipliedBy(lotSizeMultiplier)
    .toString();
}

// Contract format to human-readable
export function convertSizeFromContract(
  contractSize: string, 
  lotSizeMultiplier: number
): number {
  return new BigNumber(contractSize)
    .dividedBy(lotSizeMultiplier)
    .toNumber();
}
```

#### **Price Conversion**
```typescript
// Decimal price to integer format
export function convertPriceToInteger(
  decimalPrice: number, 
  precision: number
): string {
  return new BigNumber(decimalPrice)
    .multipliedBy(Math.pow(10, precision))
    .toString();
}

// Integer format to decimal price
export function convertPriceFromInteger(
  integerPrice: string, 
  precision: number
): number {
  return new BigNumber(integerPrice)
    .dividedBy(Math.pow(10, precision))
    .toNumber();
}
```

### **Risk Management Integration**

#### **Position Health Monitoring**
```typescript
export function calculatePositionHealth(
  position: Position,
  currentPrice: number
): {
  unrealizedPnL: number;
  marginRatio: number;
  liquidationPrice: number;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
} {
  const unrealizedPnL = calculateUnrealizedPnL(position, currentPrice);
  const marginRatio = calculateMarginRatio(position);
  const liquidationPrice = calculateLiquidationPrice(position);
  
  let riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  if (marginRatio > 0.5) riskLevel = 'LOW';
  else if (marginRatio > 0.3) riskLevel = 'MEDIUM';
  else if (marginRatio > 0.1) riskLevel = 'HIGH';
  else riskLevel = 'CRITICAL';
  
  return {
    unrealizedPnL,
    marginRatio,
    liquidationPrice,
    riskLevel
  };
}
```

#### **Arbitrage Detection**
```typescript
export function detectArbitrageOpportunities(
  markets: Market[],
  fundingRates: FundingRate[]
): ArbitrageOpportunity[] {
  const opportunities: ArbitrageOpportunity[] = [];
  
  for (const market of markets) {
    const fundingRate = fundingRates.find(fr => fr.marketId === market.id);
    if (!fundingRate) continue;
    
    // Calculate potential profit from funding rate arbitrage
    const potentialProfit = calculateFundingArbitrageProfit(
      market,
      fundingRate
    );
    
    if (potentialProfit > MINIMUM_PROFIT_THRESHOLD) {
      opportunities.push({
        market: market.symbol,
        fundingRate: fundingRate.rate,
        potentialProfit,
        riskScore: calculateRiskScore(market, fundingRate),
        estimatedGasCost: estimateGasCost(market),
        netProfit: potentialProfit - estimateGasCost(market)
      });
    }
  }
  
  return opportunities.sort((a, b) => b.netProfit - a.netProfit);
}
```

## 🛠️ Technology Stack

### **Frontend**
- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **UI Library**: shadcn/ui + Radix UI
- **Styling**: TailwindCSS
- **Charts**: Recharts
- **State Management**: React Query
- **Routing**: React Router DOM

### **Blockchain**
- **Network**: Aptos Mainnet/Testnet
- **Language**: Move
- **SDK**: Aptos TypeScript SDK
- **Wallets**: Petra, Martian, Rise

### **APIs & Integrations**
- **Kana Labs**: Perpetual Futures API
- **Price Feeds**: Real-time market data
- **Deployment**: Vercel

## 📦 Project Structure

```
kanaarbsuite/
├── 📁 frontend/                    # React frontend application
│   ├── 📁 src/
│   │   ├── 📁 components/          # React components
│   │   ├── 📁 pages/              # Page components
│   │   ├── 📁 lib/                # Core libraries
│   │   └── 📁 hooks/              # Custom React hooks
│   └── package.json
├── 📁 contract/                    # Move smart contract
│   ├── 📁 sources/
│   │   └── kana_arb_suite.move    # Main vault contract
│   ├── 📁 tests/
│   │   └── test_vault.move        # Test suite
│   └── Move.toml
└── README.md                       # This file
```

## 🚀 Quick Start

### **Prerequisites**
- Node.js 16+ and npm/yarn
- Aptos wallet (Petra, Martian, or Rise)
- Kana Labs API key

### **1. Clone Repository**
```bash
git clone https://github.com/aliveevie/kanaarbsuite.git
cd kanaarbsuite
```

### **2. Frontend Setup**
```bash
cd frontend
npm install
```

### **3. Environment Configuration**
```bash
cp .env.example .env
```

Edit `.env` with your configuration:
```env
VITE_KANA_API_KEY=your_kana_api_key_here
VITE_KANA_API_BASE_URL=https://perps-tradeapi.kanalabs.io
VITE_APTOS_NETWORK=mainnet
```

### **4. Start Development Server**
```bash
npm run dev
```

Visit `http://localhost:5173` to see the application.

### **5. Smart Contract Setup**
```bash
cd ../contract
aptos move compile
aptos move test
```

## 📊 Smart Contract Details

### **Contract Address**
```
0xc54b7181b561f12543e68f49efa040468350b38e1cee08c208657395acb546c8
```

### **Key Functions**

| Function | Purpose | Gas Estimate |
|----------|---------|--------------|
| `deposit(user, amount)` | Deposit APT into vault | ~1,000 gas |
| `withdraw(user, amount)` | Withdraw APT from vault | ~1,200 gas |
| `follow_leader(user, leader)` | Follow a trading leader | ~800 gas |
| `unfollow_leader(user)` | Unfollow current leader | ~600 gas |

## 🔑 Kana Labs Integration

### **Supported Markets**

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

## 🧪 Testing

### **Smart Contract Tests**
```bash
cd contract
aptos move test
```

**Test Results:**
```
✅ test_deposit_and_withdraw          PASSED
✅ test_follow_unfollow                PASSED  
✅ test_withdraw_insufficient_balance  PASSED

Test result: OK. Total tests: 3; passed: 3; failed: 0
```

## 🚀 Deployment

### **Frontend (Vercel)**
```bash
cd frontend
vercel --prod
```

### **Smart Contract (Aptos)**
```bash
cd contract
aptos move publish \
  --named-addresses kana_arb_suite=0xc54b7181b561f12543e68f49efa040468350b38e1cee08c208657395acb546c8 \
  --network mainnet
```

## 🎓 Usage Examples

### **Deposit APT**
```typescript
import { useKanaPerps } from '@/hooks/useKanaPerps';

const { handleDeposit } = useKanaPerps();

// Deposit 100 APT
await handleDeposit(100);
```

### **Place Market Order**
```typescript
const { handlePlaceMarketOrder } = useKanaPerps();

// Buy 10 APT with 5x leverage
await handlePlaceMarketOrder('APT-USD', 'buy', 10, 5);
```

## 🤝 Contributing

We welcome contributions! Please see our contributing guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

### **Documentation**
- [Kana Labs Docs](https://docs.kanalabs.io/)
- [Aptos Documentation](https://aptos.dev/)
- [Move Language](https://move-language.github.io/move/)

### **Community**
- **GitHub Issues**: [Report bugs or request features](https://github.com/aliveevie/kanaarbsuite/issues)

## ⚠️ Disclaimer

This is a trading application. Always trade responsibly and only risk what you can afford to lose. This software is provided "as is" without warranty of any kind.

---

<div align="center">

**Built with ❤️ for the Aptos and Kana Labs DeFi ecosystem**

[![GitHub](https://img.shields.io/badge/GitHub-Repository-black?style=for-the-badge&logo=github)](https://github.com/aliveevie/kanaarbsuite)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-Try%20Now-brightgreen?style=for-the-badge&logo=vercel)](https://kanaarbsuit.vercel.app/)
[![Video Demo](https://img.shields.io/badge/Video%20Demo-Watch-red?style=for-the-badge&logo=youtube)](https://youtu.be/A-Emu6pQOzY)

</div>