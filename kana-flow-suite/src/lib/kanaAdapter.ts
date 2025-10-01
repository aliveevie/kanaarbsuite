/**
 * Kana Labs Adapter
 * 
 * This module provides functions to interact with Kana Labs Perpetual Futures contracts.
 * Integrated with Aptos wallet for transaction signing.
 */

import { aptosClient } from "./aptosClient";
import { InputTransactionData } from "@aptos-labs/wallet-adapter-core";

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

/**
 * Deposit funds into the protocol
 * Note: Pass the signAndSubmitTransaction function from useWallet hook
 */
export async function deposit(
  amount: number,
  signAndSubmitTransaction?: (transaction: InputTransactionData) => Promise<any>
): Promise<string> {
  console.log(`Depositing ${amount} APT`);
  
  if (!signAndSubmitTransaction) {
    throw new Error("Wallet not connected");
  }

  const transaction: InputTransactionData = {
    data: {
      function: "kana_perps::deposit",
      typeArguments: [],
      functionArguments: [amount],
    },
  };

  try {
    const response = await signAndSubmitTransaction(transaction);
    return response.hash;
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
  signAndSubmitTransaction?: (transaction: InputTransactionData) => Promise<any>
): Promise<string> {
  console.log(`Withdrawing ${amount} APT`);
  
  if (!signAndSubmitTransaction) {
    throw new Error("Wallet not connected");
  }

  const transaction: InputTransactionData = {
    data: {
      function: "kana_perps::withdraw",
      typeArguments: [],
      functionArguments: [amount],
    },
  };

  try {
    const response = await signAndSubmitTransaction(transaction);
    return response.hash;
  } catch (error) {
    console.error("Withdraw failed:", error);
    throw error;
  }
}

/**
 * Execute arbitrage trade
 */
export async function executeArbitrage(
  market: string,
  size: number,
  signAndSubmitTransaction?: (transaction: InputTransactionData) => Promise<any>
): Promise<string> {
  console.log(`Executing arbitrage on ${market} with size ${size}`);
  
  if (!signAndSubmitTransaction) {
    throw new Error("Wallet not connected");
  }

  const transaction: InputTransactionData = {
    data: {
      function: "kana_perps::execute_arbitrage",
      typeArguments: [],
      functionArguments: [market, size],
    },
  };

  try {
    const response = await signAndSubmitTransaction(transaction);
    return response.hash;
  } catch (error) {
    console.error("Arbitrage execution failed:", error);
    throw error;
  }
}

/**
 * Get user positions
 */
export async function getUserPositions(address: string): Promise<Position[]> {
  console.log(`Fetching positions for ${address}`);
  // Mock data - replace with actual contract queries
  return [
    {
      market: "BTC-PERP",
      size: 0.5,
      entryPrice: 45230,
      marginRatio: 0.42,
      pnl: 975,
    },
  ];
}

/**
 * Get current funding rate
 */
export async function getFundingRate(market: string): Promise<number> {
  console.log(`Fetching funding rate for ${market}`);
  // Mock data - funding rate as percentage
  return 0.045;
}

/**
 * Get arbitrage opportunities
 */
export async function getArbOpportunities(): Promise<ArbOpportunity[]> {
  console.log("Fetching arbitrage opportunities");
  // Mock data
  return [
    {
      market: "BTC-PERP",
      spread: 2.5,
      fundingRate: 0.045,
      estimatedProfit: 245,
    },
  ];
}

/**
 * Follow a trader for copy trading
 */
export async function followTrader(
  traderId: string,
  signAndSubmitTransaction?: (transaction: InputTransactionData) => Promise<any>
): Promise<string> {
  console.log(`Following trader ${traderId}`);
  
  if (!signAndSubmitTransaction) {
    throw new Error("Wallet not connected");
  }

  const transaction: InputTransactionData = {
    data: {
      function: "kana_perps::follow_trader",
      typeArguments: [],
      functionArguments: [traderId],
    },
  };

  try {
    const response = await signAndSubmitTransaction(transaction);
    return response.hash;
  } catch (error) {
    console.error("Follow trader failed:", error);
    throw error;
  }
}

/**
 * Unfollow a trader
 */
export async function unfollowTrader(
  traderId: string,
  signAndSubmitTransaction?: (transaction: InputTransactionData) => Promise<any>
): Promise<string> {
  console.log(`Unfollowing trader ${traderId}`);
  
  if (!signAndSubmitTransaction) {
    throw new Error("Wallet not connected");
  }

  const transaction: InputTransactionData = {
    data: {
      function: "kana_perps::unfollow_trader",
      typeArguments: [],
      functionArguments: [traderId],
    },
  };

  try {
    const response = await signAndSubmitTransaction(transaction);
    return response.hash;
  } catch (error) {
    console.error("Unfollow trader failed:", error);
    throw error;
  }
}
