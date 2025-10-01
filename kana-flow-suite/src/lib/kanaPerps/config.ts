/**
 * Kana Perps Configuration
 * Based on Kana Labs API Documentation
 */

import { Network } from "./types";

export interface KanaPerpsConfig {
  apiKey: string;
  apiBaseUrl: string;
  network: Network;
}

// Default configuration
export const DEFAULT_CONFIG: Omit<KanaPerpsConfig, "apiKey"> = {
  apiBaseUrl: "https://perps-tradeapi.kanalabs.io",
  network: "mainnet",
};

/**
 * Get configuration from environment variables
 */
export function getConfig(): KanaPerpsConfig {
  const apiKey = import.meta.env.VITE_KANA_API_KEY || "";
  const apiBaseUrl = import.meta.env.VITE_KANA_API_BASE_URL || DEFAULT_CONFIG.apiBaseUrl;
  const network = (import.meta.env.VITE_APTOS_NETWORK || DEFAULT_CONFIG.network) as Network;

  if (!apiKey) {
    console.warn("⚠️ VITE_KANA_API_KEY is not set. Some API features may not work.");
  }

  return {
    apiKey,
    apiBaseUrl,
    network,
  };
}

/**
 * Aptos Network URLs
 */
export const APTOS_NETWORK_URLS = {
  mainnet: "https://fullnode.mainnet.aptoslabs.com/v1",
  testnet: "https://fullnode.testnet.aptoslabs.com/v1",
};

/**
 * Get Aptos Network URL
 */
export function getAptosNetworkUrl(network: Network): string {
  return APTOS_NETWORK_URLS[network];
}

