/**
 * Kana Perps Wallet Integration
 * Connects Aptos wallet with Kana Perps API
 */

import { InputTransactionData } from "@aptos-labs/wallet-adapter-core";
import { getKanaPerpsAPI } from "./api";
import {
  PlaceOrderRequest,
  OrderType,
  OrderSide,
  TransactionPayload,
  Position,
  OpenOrder,
  MARKETS,
} from "./types";
import {
  convertSizeToContract,
  convertPriceToContract,
  convertSizeFromContract,
  convertPriceFromContract,
  getMarketConfig,
} from "./utils";
import { getConfig } from "./config";

export interface WalletIntegrationOptions {
  apiKey?: string;
  network?: "mainnet" | "testnet";
}

export class KanaPerpsWalletIntegration {
  private api: ReturnType<typeof getKanaPerpsAPI>;
  private network: "mainnet" | "testnet";

  constructor(options: WalletIntegrationOptions = {}) {
    const config = getConfig();
    this.network = options.network || config.network;
    this.api = getKanaPerpsAPI(options.apiKey);
  }

  /**
   * Execute transaction payload with wallet
   */
  async executeTransaction(
    payload: TransactionPayload,
    signAndSubmitTransaction: (transaction: InputTransactionData) => Promise<any>
  ): Promise<string> {
    const transaction: InputTransactionData = {
      data: {
        function: payload.function,
        typeArguments: payload.type_arguments,
        functionArguments: payload.arguments,
      },
    };

    const response = await signAndSubmitTransaction(transaction);
    return response.hash;
  }

  // ==================== Trading Operations ====================

  /**
   * Place a market order (long or short)
   */
  async placeMarketOrder(
    userAddress: string,
    marketSymbol: string,
    side: OrderSide,
    size: number,
    leverage: number,
    signAndSubmitTransaction: (transaction: InputTransactionData) => Promise<any>
  ): Promise<string> {
    const market = getMarketConfig(marketSymbol, this.network);
    
    // Convert size to contract format
    const contractSize = convertSizeToContract(
      size,
      market.base_decimals,
      market.lot_size_multiplier
    );

    const orderType = side === OrderSide.BUY ? OrderType.OPEN_LONG : OrderType.OPEN_SHORT;

    const request: PlaceOrderRequest = {
      market_id: market.id,
      order_type: orderType,
      side,
      size: contractSize,
      leverage,
    };

    const response = await this.api.placeMarketOrder(userAddress, request);
    
    if (response.success && response.data) {
      return await this.executeTransaction(response.data, signAndSubmitTransaction);
    }
    
    throw new Error(response.error || "Failed to place market order");
  }

  /**
   * Place a limit order
   */
  async placeLimitOrder(
    userAddress: string,
    marketSymbol: string,
    side: OrderSide,
    size: number,
    price: number,
    leverage: number,
    signAndSubmitTransaction: (transaction: InputTransactionData) => Promise<any>,
    options?: { postOnly?: boolean; reduceOnly?: boolean }
  ): Promise<string> {
    const market = getMarketConfig(marketSymbol, this.network);
    
    // Convert size and price to contract format
    const contractSize = convertSizeToContract(
      size,
      market.base_decimals,
      market.lot_size_multiplier
    );
    
    const contractPrice = convertPriceToContract(
      price,
      market.price_precision
    );

    const orderType = side === OrderSide.BUY ? OrderType.OPEN_LONG : OrderType.OPEN_SHORT;

    const request: PlaceOrderRequest = {
      market_id: market.id,
      order_type: orderType,
      side,
      size: contractSize,
      price: contractPrice,
      leverage,
      post_only: options?.postOnly,
      reduce_only: options?.reduceOnly,
    };

    const response = await this.api.placeLimitOrder(userAddress, request);
    
    if (response.success && response.data) {
      return await this.executeTransaction(response.data, signAndSubmitTransaction);
    }
    
    throw new Error(response.error || "Failed to place limit order");
  }

  /**
   * Cancel multiple orders
   */
  async cancelOrders(
    userAddress: string,
    orderIds: string[],
    signAndSubmitTransaction: (transaction: InputTransactionData) => Promise<any>
  ): Promise<string> {
    const response = await this.api.cancelMultipleOrders(userAddress, { order_ids: orderIds });
    
    if (response.success && response.data) {
      return await this.executeTransaction(response.data, signAndSubmitTransaction);
    }
    
    throw new Error(response.error || "Failed to cancel orders");
  }

  /**
   * Close position completely
   */
  async closePosition(
    userAddress: string,
    marketSymbol: string,
    tradeId: string,
    signAndSubmitTransaction: (transaction: InputTransactionData) => Promise<any>
  ): Promise<string> {
    const market = getMarketConfig(marketSymbol, this.network);
    
    const response = await this.api.collapsePosition(userAddress, market.id, tradeId);
    
    if (response.success && response.data) {
      return await this.executeTransaction(response.data, signAndSubmitTransaction);
    }
    
    throw new Error(response.error || "Failed to close position");
  }

  // ==================== Account Management ====================

  /**
   * Deposit funds into Kana Perps
   */
  async deposit(
    userAddress: string,
    amount: number,
    signAndSubmitTransaction: (transaction: InputTransactionData) => Promise<any>
  ): Promise<string> {
    // Convert APT to Octas (1 APT = 100,000,000 Octas)
    const octas = Math.floor(amount * 100000000).toString();

    const response = await this.api.deposit(userAddress, {
      amount: octas,
    });
    
    if (response.success && response.data) {
      return await this.executeTransaction(response.data, signAndSubmitTransaction);
    }
    
    throw new Error(response.error || "Failed to deposit");
  }

  /**
   * Withdraw funds from Kana Perps
   */
  async withdraw(
    userAddress: string,
    marketSymbol: string,
    amount: number,
    signAndSubmitTransaction: (transaction: InputTransactionData) => Promise<any>
  ): Promise<string> {
    const market = getMarketConfig(marketSymbol, this.network);
    const octas = Math.floor(amount * 100000000).toString();

    const response = await this.api.withdraw(userAddress, {
      market_id: market.id,
      amount: octas,
    });
    
    if (response.success && response.data) {
      return await this.executeTransaction(response.data, signAndSubmitTransaction);
    }
    
    throw new Error(response.error || "Failed to withdraw");
  }

  // ==================== Risk Management ====================

  /**
   * Set take profit for a position
   */
  async setTakeProfit(
    userAddress: string,
    marketSymbol: string,
    tradeId: string,
    takeProfitPrice: number,
    signAndSubmitTransaction: (transaction: InputTransactionData) => Promise<any>
  ): Promise<string> {
    const market = getMarketConfig(marketSymbol, this.network);
    const contractPrice = convertPriceToContract(takeProfitPrice, market.price_precision);

    const response = await this.api.updateTakeProfit(
      userAddress,
      market.id,
      tradeId,
      contractPrice
    );
    
    if (response.success && response.data) {
      return await this.executeTransaction(response.data, signAndSubmitTransaction);
    }
    
    throw new Error(response.error || "Failed to set take profit");
  }

  /**
   * Set stop loss for a position
   */
  async setStopLoss(
    userAddress: string,
    marketSymbol: string,
    tradeId: string,
    stopLossPrice: number,
    signAndSubmitTransaction: (transaction: InputTransactionData) => Promise<any>
  ): Promise<string> {
    const market = getMarketConfig(marketSymbol, this.network);
    const contractPrice = convertPriceToContract(stopLossPrice, market.price_precision);

    const response = await this.api.updateStopLoss(
      userAddress,
      market.id,
      tradeId,
      contractPrice
    );
    
    if (response.success && response.data) {
      return await this.executeTransaction(response.data, signAndSubmitTransaction);
    }
    
    throw new Error(response.error || "Failed to set stop loss");
  }

  /**
   * Add margin to a position
   */
  async addMargin(
    userAddress: string,
    marketSymbol: string,
    tradeId: string,
    amount: number,
    signAndSubmitTransaction: (transaction: InputTransactionData) => Promise<any>
  ): Promise<string> {
    const market = getMarketConfig(marketSymbol, this.network);
    const octas = Math.floor(amount * 100000000).toString();

    const response = await this.api.addMargin(userAddress, market.id, tradeId, octas);
    
    if (response.success && response.data) {
      return await this.executeTransaction(response.data, signAndSubmitTransaction);
    }
    
    throw new Error(response.error || "Failed to add margin");
  }

  // ==================== Data Fetching (Read-only) ====================

  /**
   * Get user positions with formatted data
   */
  async getPositions(userAddress: string, marketSymbol?: string): Promise<Position[]> {
    const marketId = marketSymbol 
      ? getMarketConfig(marketSymbol, this.network).id 
      : undefined;

    const response = await this.api.getPositions(userAddress, marketId);
    
    if (response.success && response.data) {
      return response.data;
    }
    
    return [];
  }

  /**
   * Get open orders with formatted data
   */
  async getOpenOrders(userAddress: string, marketSymbol?: string): Promise<OpenOrder[]> {
    const marketId = marketSymbol 
      ? getMarketConfig(marketSymbol, this.network).id 
      : undefined;

    const response = await this.api.getOpenOrders(userAddress, marketId);
    
    if (response.success && response.data) {
      return response.data;
    }
    
    return [];
  }

  /**
   * Get account balance
   */
  async getAccountBalance(userAddress: string) {
    const response = await this.api.getProfileBalanceSnapshot(userAddress);
    
    if (response.success && response.data) {
      return {
        total: parseFloat(response.data.total_balance) / 100000000,
        available: parseFloat(response.data.available_balance) / 100000000,
        locked: parseFloat(response.data.locked_balance) / 100000000,
        unrealizedPnl: parseFloat(response.data.unrealized_pnl) / 100000000,
        marginRatio: parseFloat(response.data.margin_ratio),
      };
    }
    
    return null;
  }

  /**
   * Get market price
   */
  async getMarketPrice(marketSymbol: string): Promise<number | null> {
    const market = getMarketConfig(marketSymbol, this.network);
    const response = await this.api.getMarketPrice(market.id);
    
    if (response.success && response.data) {
      return parseFloat(convertPriceFromContract(
        response.data.price,
        market.price_precision
      ));
    }
    
    return null;
  }

  /**
   * Get all perpetual assets info
   */
  async getAllPerpetualAssets() {
    const response = await this.api.getAllPerpetualMarketAssets();
    
    if (response.success && response.data) {
      return response.data;
    }
    
    return [];
  }
}

// Create singleton instance
let integrationInstance: KanaPerpsWalletIntegration | null = null;

/**
 * Get Kana Perps Wallet Integration instance
 */
export function getKanaPerpsIntegration(options?: WalletIntegrationOptions): KanaPerpsWalletIntegration {
  if (!integrationInstance || options) {
    integrationInstance = new KanaPerpsWalletIntegration(options);
  }
  return integrationInstance;
}

