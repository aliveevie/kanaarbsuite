/**
 * Custom React Hook for Kana Perps
 * Provides easy access to Kana Perps functionality with React state management
 */

import { useState, useEffect, useCallback } from "react";
import { useWallet } from "@aptos-labs/wallet-adapter-react";
import {
  getAccountBalance,
  getUserPositions,
  getOpenOrders,
  getArbOpportunities,
  getMarketPrice,
  deposit,
  withdraw,
  placeMarketOrder,
  placeLimitOrder,
  closePosition,
  Position,
  ArbOpportunity,
} from "@/lib/kanaAdapter";
import { OpenOrder } from "@/lib/kanaPerps/types";

export interface AccountBalanceData {
  total: number;
  available: number;
  locked: number;
  unrealizedPnl: number;
  marginRatio: number;
}

/**
 * Hook for fetching and managing Kana Perps data
 */
export function useKanaPerps() {
  const { account, connected, signAndSubmitTransaction } = useWallet();
  const [accountBalance, setAccountBalance] = useState<AccountBalanceData | null>(null);
  const [positions, setPositions] = useState<Position[]>([]);
  const [openOrders, setOpenOrders] = useState<OpenOrder[]>([]);
  const [arbOpportunities, setArbOpportunities] = useState<ArbOpportunity[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const userAddress = account?.address?.toString();

  /**
   * Fetch account balance
   */
  const fetchAccountBalance = useCallback(async () => {
    if (!userAddress) return;
    
    try {
      const balance = await getAccountBalance(userAddress);
      setAccountBalance(balance);
    } catch (err) {
      console.error("Failed to fetch account balance:", err);
      setError("Failed to fetch account balance");
    }
  }, [userAddress]);

  /**
   * Fetch user positions
   */
  const fetchPositions = useCallback(async () => {
    if (!userAddress) return;
    
    try {
      const positionsData = await getUserPositions(userAddress);
      setPositions(positionsData);
    } catch (err) {
      console.error("Failed to fetch positions:", err);
      setError("Failed to fetch positions");
    }
  }, [userAddress]);

  /**
   * Fetch open orders
   */
  const fetchOpenOrders = useCallback(async () => {
    if (!userAddress) return;
    
    try {
      const orders = await getOpenOrders(userAddress);
      setOpenOrders(orders);
    } catch (err) {
      console.error("Failed to fetch open orders:", err);
      setError("Failed to fetch open orders");
    }
  }, [userAddress]);

  /**
   * Fetch arbitrage opportunities
   */
  const fetchArbOpportunities = useCallback(async () => {
    try {
      const opportunities = await getArbOpportunities();
      setArbOpportunities(opportunities);
    } catch (err) {
      console.error("Failed to fetch arbitrage opportunities:", err);
      setError("Failed to fetch arbitrage opportunities");
    }
  }, []);

  /**
   * Refresh all data
   */
  const refreshData = useCallback(async () => {
    if (!connected || !userAddress) return;
    
    setLoading(true);
    setError(null);
    
    try {
      await Promise.all([
        fetchAccountBalance(),
        fetchPositions(),
        fetchOpenOrders(),
        fetchArbOpportunities(),
      ]);
    } catch (err) {
      console.error("Failed to refresh data:", err);
      setError("Failed to refresh data");
    } finally {
      setLoading(false);
    }
  }, [connected, userAddress, fetchAccountBalance, fetchPositions, fetchOpenOrders, fetchArbOpportunities]);

  /**
   * Deposit funds
   */
  const handleDeposit = useCallback(async (amount: number) => {
    if (!userAddress || !signAndSubmitTransaction) {
      throw new Error("Wallet not connected");
    }
    
    setLoading(true);
    try {
      const txHash = await deposit(amount, userAddress, signAndSubmitTransaction);
      await refreshData();
      return txHash;
    } catch (err) {
      console.error("Deposit failed:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [userAddress, signAndSubmitTransaction, refreshData]);

  /**
   * Withdraw funds
   */
  const handleWithdraw = useCallback(async (amount: number, marketSymbol: string) => {
    if (!userAddress || !signAndSubmitTransaction) {
      throw new Error("Wallet not connected");
    }
    
    setLoading(true);
    try {
      const txHash = await withdraw(amount, marketSymbol, userAddress, signAndSubmitTransaction);
      await refreshData();
      return txHash;
    } catch (err) {
      console.error("Withdraw failed:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [userAddress, signAndSubmitTransaction, refreshData]);

  /**
   * Place market order
   */
  const handlePlaceMarketOrder = useCallback(async (
    marketSymbol: string,
    side: "buy" | "sell",
    size: number,
    leverage: number
  ) => {
    if (!userAddress || !signAndSubmitTransaction) {
      throw new Error("Wallet not connected");
    }
    
    setLoading(true);
    try {
      const txHash = await placeMarketOrder(
        marketSymbol,
        side,
        size,
        leverage,
        userAddress,
        signAndSubmitTransaction
      );
      await refreshData();
      return txHash;
    } catch (err) {
      console.error("Place market order failed:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [userAddress, signAndSubmitTransaction, refreshData]);

  /**
   * Place limit order
   */
  const handlePlaceLimitOrder = useCallback(async (
    marketSymbol: string,
    side: "buy" | "sell",
    size: number,
    price: number,
    leverage: number
  ) => {
    if (!userAddress || !signAndSubmitTransaction) {
      throw new Error("Wallet not connected");
    }
    
    setLoading(true);
    try {
      const txHash = await placeLimitOrder(
        marketSymbol,
        side,
        size,
        price,
        leverage,
        userAddress,
        signAndSubmitTransaction
      );
      await refreshData();
      return txHash;
    } catch (err) {
      console.error("Place limit order failed:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [userAddress, signAndSubmitTransaction, refreshData]);

  /**
   * Close position
   */
  const handleClosePosition = useCallback(async (
    marketSymbol: string,
    tradeId: string
  ) => {
    if (!userAddress || !signAndSubmitTransaction) {
      throw new Error("Wallet not connected");
    }
    
    setLoading(true);
    try {
      const txHash = await closePosition(
        marketSymbol,
        tradeId,
        userAddress,
        signAndSubmitTransaction
      );
      await refreshData();
      return txHash;
    } catch (err) {
      console.error("Close position failed:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [userAddress, signAndSubmitTransaction, refreshData]);

  /**
   * Get market price
   */
  const fetchMarketPrice = useCallback(async (marketSymbol: string) => {
    try {
      return await getMarketPrice(marketSymbol);
    } catch (err) {
      console.error(`Failed to fetch price for ${marketSymbol}:`, err);
      return 0;
    }
  }, []);

  // Auto-refresh data when wallet connects
  useEffect(() => {
    if (connected && userAddress) {
      refreshData();
    }
  }, [connected, userAddress]);

  return {
    // State
    accountBalance,
    positions,
    openOrders,
    arbOpportunities,
    loading,
    error,
    connected,
    userAddress,
    
    // Actions
    refreshData,
    handleDeposit,
    handleWithdraw,
    handlePlaceMarketOrder,
    handlePlaceLimitOrder,
    handleClosePosition,
    fetchMarketPrice,
    
    // Individual fetchers
    fetchAccountBalance,
    fetchPositions,
    fetchOpenOrders,
    fetchArbOpportunities,
  };
}

