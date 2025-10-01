/**
 * Kana Perps API Client
 * Professional implementation following Kana Labs API documentation
 * https://docs.kanalabs.io/perpetual-futures/kana-perps/api-docs
 */

import axios, { AxiosInstance, AxiosError } from "axios";
import {
  ApiResponse,
  MarketInfo,
  Position,
  OpenOrder,
  OrderHistory,
  Fill,
  AccountBalance,
  ProfileBalance,
  MarketPrice,
  FundingRate,
  PlaceOrderRequest,
  PlaceOrderResponse,
  CancelOrderRequest,
  DepositRequest,
  WithdrawRequest,
  PerpetualAssetInfo,
  TransactionPayload,
} from "./types";
import { getConfig } from "./config";

export class KanaPerpsAPI {
  private client: AxiosInstance;
  private apiKey: string;
  private baseUrl: string;

  constructor(apiKey?: string) {
    const config = getConfig();
    this.apiKey = apiKey || config.apiKey;
    this.baseUrl = config.apiBaseUrl;

    this.client = axios.create({
      baseURL: this.baseUrl,
      headers: {
        "Content-Type": "application/json",
        "x-api-key": this.apiKey,
      },
      timeout: 30000, // 30 seconds
    });

    // Add response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      this.handleError
    );
  }

  /**
   * Handle API errors
   */
  private handleError(error: AxiosError): Promise<never> {
    if (error.response) {
      const message = (error.response.data as any)?.message || error.message;
      console.error(`API Error [${error.response.status}]:`, message);
      throw new Error(message);
    } else if (error.request) {
      console.error("Network Error:", error.message);
      throw new Error("Network error. Please check your connection.");
    } else {
      console.error("Error:", error.message);
      throw error;
    }
  }

  // ==================== Market Info APIs ====================

  /**
   * Get market information
   * @param marketId - Market ID (e.g., "14" for APT-USD mainnet)
   */
  async getMarketInfo(marketId: string): Promise<ApiResponse<MarketInfo>> {
    const response = await this.client.get("/getMarketInfo", {
      params: { marketId },
    });
    return response.data;
  }

  /**
   * Get all perpetual market assets
   */
  async getAllPerpetualMarketAssets(): Promise<ApiResponse<PerpetualAssetInfo[]>> {
    const response = await this.client.get("/getAllPerpetualMarketAssets");
    return response.data;
  }

  /**
   * Get perpetual asset info for specific market
   */
  async getPerpetualAssetInfo(marketId: string): Promise<ApiResponse<PerpetualAssetInfo>> {
    const response = await this.client.get("/getPerpetualAssetInfo", {
      params: { marketId },
    });
    return response.data;
  }

  /**
   * Get current market price
   */
  async getMarketPrice(marketId: string): Promise<ApiResponse<MarketPrice>> {
    const response = await this.client.get("/getMarketPrice", {
      params: { marketId },
    });
    return response.data;
  }

  /**
   * Get last execution price
   */
  async getLastExecutionPrice(marketId: string): Promise<ApiResponse<string>> {
    const response = await this.client.get("/getLastExecutionPrice", {
      params: { marketId },
    });
    return response.data;
  }

  // ==================== Account & Balance APIs ====================

  /**
   * Get wallet account balance (APT balance)
   */
  async getWalletAccountBalance(userAddress: string): Promise<ApiResponse<AccountBalance>> {
    const response = await this.client.get("/getWalletAccountBalance", {
      params: { userAddress },
    });
    return response.data;
  }

  /**
   * Get profile balance snapshot
   */
  async getProfileBalanceSnapshot(userAddress: string): Promise<ApiResponse<ProfileBalance>> {
    const response = await this.client.get("/getProfileBalanceSnapshot", {
      params: { userAddress },
    });
    return response.data;
  }

  /**
   * Get net profile balance
   */
  async getNetProfileBalance(userAddress: string): Promise<ApiResponse<string>> {
    const response = await this.client.get("/getNetProfileBalance", {
      params: { userAddress },
    });
    return response.data;
  }

  /**
   * Get account APT balance
   */
  async getAccountAptBalance(userAddress: string): Promise<ApiResponse<string>> {
    const response = await this.client.get("/getAccountAptBalance", {
      params: { userAddress },
    });
    return response.data;
  }

  /**
   * Get profile address for a user
   */
  async getProfileAddress(userAddress: string): Promise<ApiResponse<string>> {
    const response = await this.client.get("/getProfileAddress", {
      params: { userAddress },
    });
    return response.data;
  }

  // ==================== Position APIs ====================

  /**
   * Get user positions
   */
  async getPositions(userAddress: string, marketId?: string): Promise<ApiResponse<Position[]>> {
    const response = await this.client.get("/getPositions", {
      params: { userAddress, marketId },
    });
    return response.data;
  }

  /**
   * Get positions from contract (direct contract query)
   */
  async getPositionsFromContract(userAddress: string): Promise<ApiResponse<Position[]>> {
    const response = await this.client.get("/getPositionsFromContract", {
      params: { userAddress },
    });
    return response.data;
  }

  /**
   * Collapse/close position
   */
  async collapsePosition(
    userAddress: string,
    marketId: string,
    tradeId: string
  ): Promise<ApiResponse<TransactionPayload>> {
    const response = await this.client.post("/collapsePosition", {
      userAddress,
      marketId,
      tradeId,
    });
    return response.data;
  }

  // ==================== Order APIs ====================

  /**
   * Place a limit order
   */
  async placeLimitOrder(
    userAddress: string,
    request: PlaceOrderRequest
  ): Promise<ApiResponse<TransactionPayload>> {
    const response = await this.client.post("/placeLimitOrder", {
      userAddress,
      ...request,
    });
    return response.data;
  }

  /**
   * Place a market order
   */
  async placeMarketOrder(
    userAddress: string,
    request: PlaceOrderRequest
  ): Promise<ApiResponse<TransactionPayload>> {
    const response = await this.client.post("/placeMarketOrder", {
      userAddress,
      ...request,
    });
    return response.data;
  }

  /**
   * Place multiple orders
   */
  async placeMultipleOrders(
    userAddress: string,
    orders: PlaceOrderRequest[]
  ): Promise<ApiResponse<TransactionPayload>> {
    const response = await this.client.post("/placeMultipleOrders", {
      userAddress,
      orders,
    });
    return response.data;
  }

  /**
   * Cancel multiple orders
   */
  async cancelMultipleOrders(
    userAddress: string,
    request: CancelOrderRequest
  ): Promise<ApiResponse<TransactionPayload>> {
    const response = await this.client.post("/cancelMultipleOrders", {
      userAddress,
      ...request,
    });
    return response.data;
  }

  /**
   * Cancel and place multiple orders (atomic operation)
   */
  async cancelAndPlaceMultipleOrders(
    userAddress: string,
    cancelRequest: CancelOrderRequest,
    placeRequests: PlaceOrderRequest[]
  ): Promise<ApiResponse<TransactionPayload>> {
    const response = await this.client.post("/cancelAndPlaceMultipleOrders", {
      userAddress,
      cancelOrders: cancelRequest,
      placeOrders: placeRequests,
    });
    return response.data;
  }

  /**
   * Get open orders
   */
  async getOpenOrders(userAddress: string, marketId?: string): Promise<ApiResponse<OpenOrder[]>> {
    const response = await this.client.get("/getOpenOrders", {
      params: { userAddress, marketId },
    });
    return response.data;
  }

  /**
   * Get open orders from contract (direct contract query)
   */
  async getOpenOrdersFromContract(
    userAddress: string,
    marketId?: string
  ): Promise<ApiResponse<OpenOrder[]>> {
    const response = await this.client.get("/getOpenOrdersFromContract", {
      params: { userAddress, marketId },
    });
    return response.data;
  }

  /**
   * Get all open order IDs
   */
  async getAllOpenOrderIds(userAddress: string): Promise<ApiResponse<string[]>> {
    const response = await this.client.get("/getAllOpenOrderIds", {
      params: { userAddress },
    });
    return response.data;
  }

  /**
   * Get order history
   */
  async getOrderHistory(
    userAddress: string,
    marketId?: string,
    limit?: number,
    offset?: number
  ): Promise<ApiResponse<OrderHistory[]>> {
    const response = await this.client.get("/getOrderHistory", {
      params: { userAddress, marketId, limit, offset },
    });
    return response.data;
  }

  /**
   * Get order status by order ID
   */
  async getOrderStatusById(orderId: string): Promise<ApiResponse<any>> {
    const response = await this.client.get("/getOrderStatusById", {
      params: { orderId },
    });
    return response.data;
  }

  /**
   * Fetch order status by ID
   */
  async fetchOrderStatusById(orderId: string): Promise<ApiResponse<any>> {
    const response = await this.client.get("/fetchOrderStatusById", {
      params: { orderId },
    });
    return response.data;
  }

  // ==================== Trade & Fill APIs ====================

  /**
   * Get all trades for a user
   */
  async getAllTrades(
    userAddress: string,
    marketId?: string,
    limit?: number,
    offset?: number
  ): Promise<ApiResponse<Fill[]>> {
    const response = await this.client.get("/getAllTrades", {
      params: { userAddress, marketId, limit, offset },
    });
    return response.data;
  }

  /**
   * Get fills (executed trades)
   */
  async getFills(
    userAddress: string,
    marketId?: string,
    orderId?: string
  ): Promise<ApiResponse<Fill[]>> {
    const response = await this.client.get("/getFills", {
      params: { userAddress, marketId, orderId },
    });
    return response.data;
  }

  /**
   * Get fills for given timestamp
   */
  async getFillsForGivenTimestamp(
    userAddress: string,
    timestamp: number
  ): Promise<ApiResponse<Fill[]>> {
    const response = await this.client.get("/getFillsForGivenTimestamp", {
      params: { userAddress, timestamp },
    });
    return response.data;
  }

  /**
   * Get trade history
   */
  async getTradeHistory(
    userAddress: string,
    marketId?: string,
    limit?: number,
    offset?: number
  ): Promise<ApiResponse<any[]>> {
    const response = await this.client.get("/getTradeHistory", {
      params: { userAddress, marketId, limit, offset },
    });
    return response.data;
  }

  // ==================== Deposit & Withdraw APIs ====================

  /**
   * Deposit funds
   */
  async deposit(
    userAddress: string,
    request: DepositRequest
  ): Promise<ApiResponse<TransactionPayload>> {
    const response = await this.client.post("/deposit", {
      userAddress,
      ...request,
    });
    return response.data;
  }

  /**
   * Withdraw from specific market
   */
  async withdraw(
    userAddress: string,
    request: WithdrawRequest
  ): Promise<ApiResponse<TransactionPayload>> {
    const response = await this.client.post("/withdraw", {
      userAddress,
      ...request,
    });
    return response.data;
  }

  /**
   * Get deposit and withdraw history
   */
  async getDepositAndWithdrawHistory(
    userAddress: string,
    limit?: number,
    offset?: number
  ): Promise<ApiResponse<any[]>> {
    const response = await this.client.get("/getDepositAndWithdrawHistory", {
      params: { userAddress, limit, offset },
    });
    return response.data;
  }

  // ==================== Risk Management APIs ====================

  /**
   * Update take profit
   */
  async updateTakeProfit(
    userAddress: string,
    marketId: string,
    tradeId: string,
    takeProfit: string
  ): Promise<ApiResponse<TransactionPayload>> {
    const response = await this.client.post("/updateTakeProfit", {
      userAddress,
      marketId,
      tradeId,
      takeProfit,
    });
    return response.data;
  }

  /**
   * Update stop loss
   */
  async updateStopLoss(
    userAddress: string,
    marketId: string,
    tradeId: string,
    stopLoss: string
  ): Promise<ApiResponse<TransactionPayload>> {
    const response = await this.client.post("/updateStopLoss", {
      userAddress,
      marketId,
      tradeId,
      stopLoss,
    });
    return response.data;
  }

  /**
   * Add margin to position
   */
  async addMargin(
    userAddress: string,
    marketId: string,
    tradeId: string,
    amount: string
  ): Promise<ApiResponse<TransactionPayload>> {
    const response = await this.client.post("/addMargin", {
      userAddress,
      marketId,
      tradeId,
      amount,
    });
    return response.data;
  }

  /**
   * Settle PnL
   */
  async settlePnl(
    userAddress: string,
    marketId: string
  ): Promise<ApiResponse<TransactionPayload>> {
    const response = await this.client.post("/settlePnl", {
      userAddress,
      marketId,
    });
    return response.data;
  }

  // ==================== Funding Rate APIs ====================

  /**
   * Get funding history
   */
  async getFundingHistory(
    userAddress: string,
    marketId?: string,
    limit?: number,
    offset?: number
  ): Promise<ApiResponse<FundingRate[]>> {
    const response = await this.client.get("/getFundingHistory", {
      params: { userAddress, marketId, limit, offset },
    });
    return response.data;
  }
}

// Create singleton instance
let apiInstance: KanaPerpsAPI | null = null;

/**
 * Get Kana Perps API instance
 */
export function getKanaPerpsAPI(apiKey?: string): KanaPerpsAPI {
  if (!apiInstance || apiKey) {
    apiInstance = new KanaPerpsAPI(apiKey);
  }
  return apiInstance;
}

/**
 * Initialize Kana Perps API with custom API key
 */
export function initKanaPerpsAPI(apiKey: string): KanaPerpsAPI {
  apiInstance = new KanaPerpsAPI(apiKey);
  return apiInstance;
}

