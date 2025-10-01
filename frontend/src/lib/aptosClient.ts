/**
 * Aptos Client Helper
 * 
 * This module provides helper functions to interact with the Aptos blockchain.
 * Now integrated with actual Aptos wallet connection.
 */

export type NetworkType = "mainnet" | "testnet" | "devnet";

export interface AptosConfig {
  network: NetworkType;
  nodeUrl?: string;
}

export class AptosClient {
  private network: NetworkType;
  private nodeUrl: string;

  constructor(config: AptosConfig) {
    this.network = config.network;
    this.nodeUrl = config.nodeUrl || this.getDefaultNodeUrl(config.network);
  }

  private getDefaultNodeUrl(network: NetworkType): string {
    const urls = {
      mainnet: "https://fullnode.mainnet.aptoslabs.com/v1",
      testnet: "https://fullnode.testnet.aptoslabs.com/v1",
      devnet: "https://fullnode.devnet.aptoslabs.com/v1",
    };
    return urls[network] || urls.testnet;
  }

  /**
   * Get account balance
   */
  async getAccountBalance(address: string): Promise<number> {
    try {
      const response = await fetch(
        `${this.nodeUrl}/accounts/${address}/resource/0x1::coin::CoinStore<0x1::aptos_coin::AptosCoin>`
      );
      
      if (!response.ok) {
        console.error("Failed to fetch balance");
        return 0;
      }

      const data = await response.json();
      const balance = data.data?.coin?.value || 0;
      return Number(balance) / 100000000; // Convert from Octas to APT
    } catch (error) {
      console.error("Error fetching balance:", error);
      return 0;
    }
  }

  /**
   * Get account resources
   */
  async getAccountResources(address: string): Promise<any[]> {
    try {
      const response = await fetch(`${this.nodeUrl}/accounts/${address}/resources`);
      
      if (!response.ok) {
        console.error("Failed to fetch resources");
        return [];
      }

      return await response.json();
    } catch (error) {
      console.error("Error fetching resources:", error);
      return [];
    }
  }

  /**
   * Get node URL for transactions
   */
  getNodeUrl(): string {
    return this.nodeUrl;
  }

  /**
   * Get network
   */
  getNetwork(): NetworkType {
    return this.network;
  }
}

// Create default client instance
export const aptosClient = new AptosClient({
  network: "testnet",
});
