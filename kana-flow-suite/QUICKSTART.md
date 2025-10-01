# 🚀 Quick Start Guide - Kana Perps Integration

## Setup Instructions

### 1. Install Dependencies

```bash
cd kana-flow-suite
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the `kana-flow-suite` directory:

```bash
cp .env.example .env
```

Edit `.env` and add your Kana Labs API key:

```env
VITE_KANA_API_KEY=your_actual_api_key_here
VITE_KANA_API_BASE_URL=https://perps-tradeapi.kanalabs.io
VITE_APTOS_NETWORK=mainnet
```

**Get your API key**: Visit [Kana Labs Documentation](https://docs.kanalabs.io/perpetual-futures/kana-perps/api-docs) to obtain your API key.

### 3. Start Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## 📱 Using the Application

### Connect Wallet

1. Click "Connect Wallet" button in the top right
2. Select your wallet (Petra, Martian, or Rise)
3. Approve the connection in your wallet extension

### Deposit Funds

1. Navigate to the Dashboard
2. Click "Deposit Funds" button
3. Enter the amount of APT to deposit
4. Confirm the transaction in your wallet

### Place Orders

#### Market Order
```typescript
// Automatically handled in the UI
// Or programmatically:
import { placeMarketOrder } from '@/lib/kanaAdapter';

await placeMarketOrder(
  'APT-USD',      // market symbol
  'buy',          // side: 'buy' or 'sell'
  10,             // size
  5,              // leverage (1-10x)
  userAddress,
  signAndSubmitTransaction
);
```

#### Limit Order
```typescript
import { placeLimitOrder } from '@/lib/kanaAdapter';

await placeLimitOrder(
  'BTC-USD',      // market symbol
  'buy',          // side: 'buy' or 'sell'
  0.5,            // size
  95000,          // price
  10,             // leverage
  userAddress,
  signAndSubmitTransaction
);
```

## 🎯 Key Features Implemented

### ✅ Complete Kana Perps API Integration

- **Market Data**: Real-time prices, funding rates, perpetual asset info
- **Account Management**: Deposits, withdrawals, balance queries
- **Trading**: Market orders, limit orders, position management
- **Risk Management**: Take profit, stop loss, margin management
- **Order Management**: Place, cancel, and query orders

### ✅ Supported Markets

**Mainnet:**
- APT-USD (ID: 14)
- BTC-USD (ID: 15)
- ETH-USD (ID: 16)
- SOL-USD (ID: 31)

**Testnet:**
- APT-USD (ID: 1338)
- BTC-USD (ID: 1339)
- ETH-USD (ID: 1340)
- SOL-USD (ID: 2387)

### ✅ Wallet Integration

- Petra Wallet
- Martian Wallet
- Rise Wallet
- Auto-connect on page load
- Transaction signing and submission

## 📚 Code Examples

### Using the `useKanaPerps` Hook

```typescript
import { useKanaPerps } from '@/hooks/useKanaPerps';

function MyComponent() {
  const {
    accountBalance,
    positions,
    openOrders,
    arbOpportunities,
    loading,
    connected,
    handlePlaceMarketOrder,
    handleDeposit,
    refreshData,
  } = useKanaPerps();

  // Place a market order
  const handleTrade = async () => {
    try {
      const txHash = await handlePlaceMarketOrder(
        'APT-USD',
        'buy',
        10,
        5
      );
      console.log('Order placed:', txHash);
    } catch (error) {
      console.error('Trade failed:', error);
    }
  };

  return (
    <div>
      <p>Balance: {accountBalance?.total} APT</p>
      <p>Positions: {positions.length}</p>
      <button onClick={handleTrade}>Buy APT</button>
    </div>
  );
}
```

### Direct API Usage

```typescript
import { getKanaPerpsAPI } from '@/lib/kanaPerps';

const api = getKanaPerpsAPI('your-api-key');

// Get market info
const marketInfo = await api.getMarketInfo('14'); // APT-USD mainnet

// Get positions
const positions = await api.getPositions(userAddress);

// Get all perpetual assets
const assets = await api.getAllPerpetualMarketAssets();
```

### Price and Size Conversions

```typescript
import { 
  convertSizeToContract, 
  convertPriceToContract,
  getMarketConfig 
} from '@/lib/kanaPerps/utils';

const market = getMarketConfig('APT-USD', 'mainnet');

// Convert 5.67 APT to contract format
const contractSize = convertSizeToContract(
  5.67,
  market.base_decimals,
  market.lot_size_multiplier
);

// Convert $8.356 to contract format
const contractPrice = convertPriceToContract(
  8.356,
  market.price_precision
);
```

## 🔧 Configuration

### Network Switching

To switch between mainnet and testnet, update your `.env` file:

```env
# For mainnet
VITE_APTOS_NETWORK=mainnet

# For testnet
VITE_APTOS_NETWORK=testnet
```

### Custom API Endpoint

If you need to use a custom API endpoint:

```env
VITE_KANA_API_BASE_URL=https://your-custom-endpoint.com
```

## 🐛 Troubleshooting

### "API key not set" Error

Make sure you've created a `.env` file and added your API key:
```env
VITE_KANA_API_KEY=your_actual_key_here
```

Restart the development server after creating/modifying `.env`.

### "Wallet not connected" Error

Ensure:
1. You have a supported wallet extension installed
2. You clicked "Connect Wallet" button
3. You approved the connection in your wallet

### Network Mismatch

Make sure your wallet is on the same network (mainnet/testnet) as configured in your `.env` file.

## 📖 Documentation Links

- [Kana Labs Documentation](https://docs.kanalabs.io/)
- [Kana Perps API](https://docs.kanalabs.io/perpetual-futures/kana-perps/api-docs)
- [Aptos Documentation](https://aptos.dev/)
- [TypeScript React Guide](https://react-typescript-cheatsheet.netlify.app/)

## 🎓 Learn More

### Market ID Reference

Check `src/lib/kanaPerps/types.ts` for the complete list of market IDs and configurations.

### API Methods

See `src/lib/kanaPerps/api.ts` for all available API methods with detailed documentation.

### Utility Functions

Explore `src/lib/kanaPerps/utils.ts` for helper functions like:
- Price/size conversions
- PnL calculations
- Liquidation price calculations
- Number formatting

## 🚀 Next Steps

1. **Test on Testnet**: Start with testnet to familiarize yourself with the platform
2. **Add API Key**: Obtain and configure your Kana Labs API key
3. **Fund Wallet**: Add APT to your wallet for testing
4. **Place Test Order**: Try placing a small market order
5. **Monitor Positions**: Check the Portfolio page for your positions
6. **Explore Arbitrage**: View arbitrage opportunities on the Arbitrage page

## ⚠️ Important Notes

- Always test on testnet before using mainnet
- Keep your private keys and API keys secure
- Never share your `.env` file
- Start with small amounts to test functionality
- Understand the risks of leverage trading

## 💡 Tips

- Use the refresh button to update data manually
- Check the console for detailed API responses
- Monitor your positions regularly
- Set take profit and stop loss for risk management
- Keep some APT available for transaction fees

---

**Happy Trading! 🎉**

For support, refer to the [Kana Labs Documentation](https://docs.kanalabs.io/) or open an issue on GitHub.

