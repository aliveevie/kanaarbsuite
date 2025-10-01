/**
 * Kana Labs Adapter
 * 
 * This module provides functions to interact with Kana Labs Perpetual Futures contracts.
 * Integrated with Aptos wallet for transaction signing and real Kana Perps API.
 */

import { InputTransactionData } from "@aptos-labs/wallet-adapter-core";
import { getKanaPerpsIntegration } from "./kanaPerps";
import { OrderSide } from "./kanaPerps/types";

// Re-export types for backwards compatibility
export interface Position {
  market: string;
  size: number;
  entryPrice: number;
  marginRatio: number;
  pnl: number;
}

export interface ArbOpportunity {
  market: string;
  spread: number;
  fundingRate: number;
  estimatedProfit: number;
}

// Get Kana Perps integration instance
const kanaPerps = getKanaPerpsIntegration();

/**
 * Deposit funds into the protocol
 * Note: Pass the signAndSubmitTransaction function from useWallet hook
 */
export async function deposit(
  amount: number,
  userAddress: string,
  signAndSubmitTransaction: (transaction: InputTransactionData) => Promise<any>
): Promise<string> {
  console.log(`Depositing ${amount} APT for ${userAddress}`);
  
  try {
    return await kanaPerps.deposit(userAddress, amount, signAndSubmitTransaction);
  } catch (error) {
    console.error("Deposit failed:", error);
    throw error;
  }
}

/**
 * Withdraw funds from the protocol
 */
export async function withdraw(
  amount: number,
  marketSymbol: string,
  userAddress: string,
  signAndSubmitTransaction: (transaction: InputTransactionData) => Promise<any>
): Promise<string> {
  console.log(`Withdrawing ${amount} APT from ${marketSymbol} for ${userAddress}`);
  
  try {
    return await kanaPerps.withdraw(userAddress, marketSymbol, amount, signAndSubmitTransaction);
  } catch (error) {
    console.error("Withdraw failed:", error);
    throw error;
  }
}

/**
 * Place a market order (buy/sell)
 */
export async function placeMarketOrder(
  marketSymbol: string,
  side: "buy" | "sell",
  size: number,
  leverage: number,
  userAddress: string,
  signAndSubmitTransaction: (transaction: InputTransactionData) => Promise<any>
): Promise<string> {
  console.log(`Placing ${side} market order on ${marketSymbol} with size ${size} and leverage ${leverage}x`);
  
  try {
    const orderSide = side === "buy" ? OrderSide.BUY : OrderSide.SELL;
    return await kanaPerps.placeMarketOrder(
      userAddress,
      marketSymbol,
      orderSide,
      size,
      leverage,
      signAndSubmitTransaction
    );
  } catch (error) {
    console.error("Market order failed:", error);
    throw error;
  }
}

/**
 * Place a limit order
 */
export async function placeLimitOrder(
  marketSymbol: string,
  side: "buy" | "sell",
  size: number,
  price: number,
  leverage: number,
  userAddress: string,
  signAndSubmitTransaction: (transaction: InputTransactionData) => Promise<any>
): Promise<string> {
  console.log(`Placing ${side} limit order on ${marketSymbol} at ${price} with size ${size} and leverage ${leverage}x`);
  
  try {
    const orderSide = side === "buy" ? OrderSide.BUY : OrderSide.SELL;
    return await kanaPerps.placeLimitOrder(
      userAddress,
      marketSymbol,
      orderSide,
      size,
      price,
      leverage,
      signAndSubmitTransaction
    );
  } catch (error) {
    console.error("Limit order failed:", error);
    throw error;
  }
}

/**
 * Close a position
 */
export async function closePosition(
  marketSymbol: string,
  tradeId: string,
  userAddress: string,
  signAndSubmitTransaction: (transaction: InputTransactionData) => Promise<any>
): Promise<string> {
  console.log(`Closing position ${tradeId} on ${marketSymbol}`);
  
  try {
    return await kanaPerps.closePosition(
      userAddress,
      marketSymbol,
      tradeId,
      signAndSubmitTransaction
    );
  } catch (error) {
    console.error("Close position failed:", error);
    throw error;
  }
}

/**
 * Get user positions
 */
export async function getUserPositions(address: string, marketSymbol?: string): Promise<Position[]> {
  console.log(`Fetching positions for ${address}`);
  
  try {
    const positions = await kanaPerps.getPositions(address, marketSymbol);
    
    // Transform to legacy format
    return positions.map((pos) => ({
      market: pos.market_id,
      size: parseFloat(pos.size),
      entryPrice: parseFloat(pos.entry_price),
      marginRatio: parseFloat(pos.margin) / parseFloat(pos.value),
      pnl: pos.unrealizedPnl || 0,
    }));
  } catch (error) {
    console.error("Failed to fetch positions:", error);
    return [];
  }
}

/**
 * Get account balance
 */
export async function getAccountBalance(address: string) {
  console.log(`Fetching account balance for ${address}`);
  
  try {
    return await kanaPerps.getAccountBalance(address);
  } catch (error) {
    console.error("Failed to fetch account balance:", error);
    return null;
  }
}

/**
 * Get open orders
 */
export async function getOpenOrders(address: string, marketSymbol?: string) {
  console.log(`Fetching open orders for ${address}`);
  
  try {
    return await kanaPerps.getOpenOrders(address, marketSymbol);
  } catch (error) {
    console.error("Failed to fetch open orders:", error);
    return [];
  }
}

/**
 * Get market price
 */
export async function getMarketPrice(marketSymbol: string): Promise<number> {
  console.log(`Fetching market price for ${marketSymbol}`);
  
  try {
    const price = await kanaPerps.getMarketPrice(marketSymbol);
    return price || 0;
  } catch (error) {
    console.error("Failed to fetch market price:", error);
    return 0;
  }
}

/**
 * Get current funding rate
 */
export async function getFundingRate(marketSymbol: string): Promise<number> {
  console.log(`Fetching funding rate for ${marketSymbol}`);
  
  try {
    const assets = await kanaPerps.getAllPerpetualAssets();
    const market = assets.find((a) => a.symbol === marketSymbol);
    return market ? parseFloat(market.funding_rate) : 0;
  } catch (error) {
    console.error("Failed to fetch funding rate:", error);
    return 0;
  }
}

/**
 * Get arbitrage opportunities
 */
export async function getArbOpportunities(): Promise<ArbOpportunity[]> {
  console.log("Fetching arbitrage opportunities");
  
  try {
    const assets = await kanaPerps.getAllPerpetualAssets();
    
    // Calculate arbitrage opportunities based on funding rates and spreads
    return assets
      .filter((asset) => parseFloat(asset.funding_rate) > 0.01)
      .map((asset) => ({
        market: asset.symbol,
        spread: Math.abs(parseFloat(asset.price) - parseFloat(asset.index_price)),
        fundingRate: parseFloat(asset.funding_rate),
        estimatedProfit: parseFloat(asset.funding_rate) * parseFloat(asset.volume_24h) * 0.001, // Rough estimate
      }))
      .slice(0, 10); // Top 10 opportunities
  } catch (error) {
    console.error("Failed to fetch arbitrage opportunities:", error);
    return [];
  }
}

/**
 * Set take profit for a position
 */
export async function setTakeProfit(
  marketSymbol: string,
  tradeId: string,
  takeProfitPrice: number,
  userAddress: string,
  signAndSubmitTransaction: (transaction: InputTransactionData) => Promise<any>
): Promise<string> {
  console.log(`Setting take profit for ${tradeId} at ${takeProfitPrice}`);
  
  try {
    return await kanaPerps.setTakeProfit(
      userAddress,
      marketSymbol,
      tradeId,
      takeProfitPrice,
      signAndSubmitTransaction
    );
  } catch (error) {
    console.error("Set take profit failed:", error);
    throw error;
  }
}

/**
 * Set stop loss for a position
 */
export async function setStopLoss(
  marketSymbol: string,
  tradeId: string,
  stopLossPrice: number,
  userAddress: string,
  signAndSubmitTransaction: (transaction: InputTransactionData) => Promise<any>
): Promise<string> {
  console.log(`Setting stop loss for ${tradeId} at ${stopLossPrice}`);
  
  try {
    return await kanaPerps.setStopLoss(
      userAddress,
      marketSymbol,
      tradeId,
      stopLossPrice,
      signAndSubmitTransaction
    );
  } catch (error) {
    console.error("Set stop loss failed:", error);
    throw error;
  }
}

/**
 * Add margin to a position
 */
export async function addMargin(
  marketSymbol: string,
  tradeId: string,
  amount: number,
  userAddress: string,
  signAndSubmitTransaction: (transaction: InputTransactionData) => Promise<any>
): Promise<string> {
  console.log(`Adding ${amount} margin to position ${tradeId}`);
  
  try {
    return await kanaPerps.addMargin(
      userAddress,
      marketSymbol,
      tradeId,
      amount,
      signAndSubmitTransaction
    );
  } catch (error) {
    console.error("Add margin failed:", error);
    throw error;
  }
}

/**
 * Follow a trader for copy trading (Future feature)
 */
export async function followTrader(
  traderId: string,
  signAndSubmitTransaction: (transaction: InputTransactionData) => Promise<any>
): Promise<string> {
  console.log(`Following trader ${traderId}`);
  throw new Error("Copy trading feature coming soon");
}

/**
 * Unfollow a trader (Future feature)
 */
export async function unfollowTrader(
  traderId: string,
  signAndSubmitTransaction: (transaction: InputTransactionData) => Promise<any>
): Promise<string> {
  console.log(`Unfollowing trader ${traderId}`);
  throw new Error("Copy trading feature coming soon");
}
