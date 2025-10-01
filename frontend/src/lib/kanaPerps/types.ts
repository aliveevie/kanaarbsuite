/**
 * Kana Perps Type Definitions
 * Based on Kana Labs API Documentation
 */

export type Network = "mainnet" | "testnet";

/**
 * Market Information
 */
export interface MarketInfo {
  market_id: string;
  asset: string;
  description: string;
  base_decimals: number;
  lot_size_multiplier: number;
  price_precision: number;
  min_size: string;
  max_size: string;
  tick_size: string;
}

/**
 * Supported Markets
 */
export const MARKETS = {
  testnet: {
    APT_USD: { id: "1338", symbol: "APT-USD", base_decimals: 8, lot_size_multiplier: 100000, price_precision: 3 },
    BTC_USD: { id: "1339", symbol: "BTC-USD", base_decimals: 8, lot_size_multiplier: 1000, price_precision: 0 },
    ETH_USD: { id: "1340", symbol: "ETH-USD", base_decimals: 8, lot_size_multiplier: 10000, price_precision: 1 },
    SOL_USD: { id: "2387", symbol: "SOL-USD", base_decimals: 8, lot_size_multiplier: 10000, price_precision: 2 },
  },
  mainnet: {
    APT_USD: { id: "14", symbol: "APT-USD", base_decimals: 8, lot_size_multiplier: 100000, price_precision: 3 },
    BTC_USD: { id: "15", symbol: "BTC-USD", base_decimals: 8, lot_size_multiplier: 1000, price_precision: 0 },
    ETH_USD: { id: "16", symbol: "ETH-USD", base_decimals: 8, lot_size_multiplier: 10000, price_precision: 1 },
    SOL_USD: { id: "31", symbol: "SOL-USD", base_decimals: 8, lot_size_multiplier: 10000, price_precision: 2 },
  },
} as const;

/**
 * Order Types
 */
export enum OrderType {
  OPEN_LONG = 1,
  OPEN_SHORT = 2,
  INCREASE_LONG = 3,
  INCREASE_SHORT = 4,
  DECREASE_LONG = 5,
  DECREASE_SHORT = 6,
  CLOSE_LONG = 7,
  CLOSE_SHORT = 8,
}

/**
 * Order Side
 */
export enum OrderSide {
  BUY = "buy",
  SELL = "sell",
}

/**
 * Position Information
 */
export interface Position {
  address: string;
  market_id: string;
  leverage: number;
  trade_side: boolean; // true for long, false for short
  size: string;
  available_order_size: string;
  value: string;
  entry_price: string;
  liq_price: string;
  margin: string;
  tp: string; // take profit
  sl: string; // stop loss
  trade_id: string;
  unrealizedPnl?: number;
  realizedPnl?: number;
}

/**
 * Open Order Information
 */
export interface OpenOrder {
  address: string;
  market_id: string;
  leverage: number;
  order_type: number;
  price: string;
  total_size: string;
  remaining_size: string;
  order_value: string;
  order_id: string;
  trade_id: string;
}

/**
 * Order History
 */
export interface OrderHistory {
  order_id: string;
  market_id: string;
  order_type: number;
  price: string;
  size: string;
  status: string;
  created_at: number;
  updated_at: number;
}

/**
 * Trade/Fill Information
 */
export interface Fill {
  trade_id: string;
  market_id: string;
  order_id: string;
  size: string;
  price: string;
  fee: string;
  timestamp: number;
  side: OrderSide;
}

/**
 * Account Balance
 */
export interface AccountBalance {
  available: string;
  reserved: string;
  total: string;
}

/**
 * Profile Balance Snapshot
 */
export interface ProfileBalance {
  total_balance: string;
  available_balance: string;
  locked_balance: string;
  unrealized_pnl: string;
  margin_ratio: string;
}

/**
 * Market Price
 */
export interface MarketPrice {
  market_id: string;
  price: string;
  timestamp: number;
}

/**
 * Funding Rate
 */
export interface FundingRate {
  market_id: string;
  rate: string;
  timestamp: number;
}

/**
 * Place Order Request
 */
export interface PlaceOrderRequest {
  market_id: string;
  order_type: OrderType;
  side: OrderSide;
  size: string;
  price?: string; // Required for limit orders
  leverage?: number;
  reduce_only?: boolean;
  post_only?: boolean;
  time_in_force?: "GTC" | "IOC" | "FOK";
  client_order_id?: string;
}

/**
 * Place Order Response
 */
export interface PlaceOrderResponse {
  success: boolean;
  message: string;
  data: {
    order_id: string;
    transaction_hash: string;
  };
}

/**
 * Cancel Order Request
 */
export interface CancelOrderRequest {
  order_ids: string[];
  market_id?: string;
}

/**
 * Deposit Request
 */
export interface DepositRequest {
  amount: string;
  coin_type?: string;
}

/**
 * Withdraw Request
 */
export interface WithdrawRequest {
  market_id: string;
  amount: string;
}

/**
 * API Response Wrapper
 */
export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}

/**
 * Perpetual Asset Info
 */
export interface PerpetualAssetInfo {
  market_id: string;
  symbol: string;
  base_asset: string;
  quote_asset: string;
  price: string;
  index_price: string;
  funding_rate: string;
  open_interest: string;
  volume_24h: string;
  change_24h: string;
}

/**
 * Transaction Payload for Aptos Wallet
 */
export interface TransactionPayload {
  function: string;
  type_arguments: string[];
  arguments: any[];
}

