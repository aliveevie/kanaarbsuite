/**
 * Kana Perps Utility Functions
 * Size and Price conversion utilities based on Kana Labs documentation
 */

import BigNumber from "bignumber.js";
import { MARKETS, Network } from "./types";

// Configure BigNumber
BigNumber.config({
  DECIMAL_PLACES: 8,
  ROUNDING_MODE: BigNumber.ROUND_FLOOR,
});

/**
 * Get market configuration
 */
export function getMarketConfig(marketSymbol: string, network: Network) {
  const markets = MARKETS[network];
  const market = Object.values(markets).find((m) => m.symbol === marketSymbol);
  
  if (!market) {
    throw new Error(`Market ${marketSymbol} not found on ${network}`);
  }
  
  return market;
}

/**
 * Convert human-readable size to contract size
 * 
 * Formula: convertedSize = (size * 10^baseDecimals) / lotSizeMultiplier
 * 
 * @param size - Human readable size (e.g., 5.67)
 * @param baseDecimals - Base decimals for the market (e.g., 8)
 * @param lotSizeMultiplier - Lot size multiplier for the market (e.g., 100000 for APT)
 * @returns Contract size as string
 * 
 * @example
 * // APT Market: baseDecimals=8, lotSizeMultiplier=100000
 * convertSizeToContract("5.67", 8, 100000) // Returns size for contract
 */
export function convertSizeToContract(
  size: string | number,
  baseDecimals: number,
  lotSizeMultiplier: number
): string {
  const sizeNum = new BigNumber(size);
  const sizeScalingFactor = new BigNumber(10).pow(baseDecimals);
  const lotSize = new BigNumber(lotSizeMultiplier);
  
  const convertedSize = sizeNum
    .multipliedBy(sizeScalingFactor)
    .dividedBy(lotSize)
    .integerValue(BigNumber.ROUND_FLOOR);
  
  return convertedSize.toString();
}

/**
 * Convert contract size to human-readable size
 * 
 * @param contractSize - Size from contract
 * @param baseDecimals - Base decimals for the market
 * @param lotSizeMultiplier - Lot size multiplier for the market
 * @returns Human readable size
 */
export function convertSizeFromContract(
  contractSize: string | number,
  baseDecimals: number,
  lotSizeMultiplier: number
): string {
  const sizeNum = new BigNumber(contractSize);
  const sizeScalingFactor = new BigNumber(10).pow(baseDecimals);
  const lotSize = new BigNumber(lotSizeMultiplier);
  
  const humanSize = sizeNum
    .multipliedBy(lotSize)
    .dividedBy(sizeScalingFactor);
  
  return humanSize.toFixed(8);
}

/**
 * Convert human-readable price to contract price
 * 
 * Formula: convertedPrice = price * 10^pricePrecision
 * 
 * @param price - Human readable price (e.g., 8.356)
 * @param pricePrecision - Price precision for the market (e.g., 3 for APT)
 * @returns Contract price as string
 * 
 * @example
 * // APT Market: pricePrecision=3
 * convertPriceToContract("8.356", 3) // Returns "8356"
 */
export function convertPriceToContract(
  price: string | number,
  pricePrecision: number
): string {
  const priceNum = new BigNumber(price);
  const priceMultiplier = new BigNumber(10).pow(pricePrecision);
  
  const convertedPrice = priceNum
    .multipliedBy(priceMultiplier)
    .integerValue(BigNumber.ROUND_FLOOR);
  
  return convertedPrice.toString();
}

/**
 * Convert contract price to human-readable price
 * 
 * @param contractPrice - Price from contract
 * @param pricePrecision - Price precision for the market
 * @returns Human readable price
 */
export function convertPriceFromContract(
  contractPrice: string | number,
  pricePrecision: number
): string {
  const priceNum = new BigNumber(contractPrice);
  const priceMultiplier = new BigNumber(10).pow(pricePrecision);
  
  const humanPrice = priceNum.dividedBy(priceMultiplier);
  
  return humanPrice.toFixed(pricePrecision);
}

/**
 * Convert APT amount from Octas to APT
 */
export function fromOctas(octas: string | number): string {
  const octasNum = new BigNumber(octas);
  const apt = octasNum.dividedBy(100000000);
  return apt.toFixed(8);
}

/**
 * Convert APT amount to Octas
 */
export function toOctas(apt: string | number): string {
  const aptNum = new BigNumber(apt);
  const octas = aptNum.multipliedBy(100000000);
  return octas.integerValue().toString();
}

/**
 * Calculate position value
 * 
 * @param size - Position size
 * @param price - Entry price
 * @returns Position value
 */
export function calculatePositionValue(size: string | number, price: string | number): string {
  const sizeNum = new BigNumber(size);
  const priceNum = new BigNumber(price);
  return sizeNum.multipliedBy(priceNum).toFixed(2);
}

/**
 * Calculate unrealized PnL
 * 
 * @param size - Position size
 * @param entryPrice - Entry price
 * @param currentPrice - Current market price
 * @param isLong - True for long position, false for short
 * @returns Unrealized PnL
 */
export function calculateUnrealizedPnl(
  size: string | number,
  entryPrice: string | number,
  currentPrice: string | number,
  isLong: boolean
): string {
  const sizeNum = new BigNumber(size);
  const entryPriceNum = new BigNumber(entryPrice);
  const currentPriceNum = new BigNumber(currentPrice);
  
  const priceDiff = isLong 
    ? currentPriceNum.minus(entryPriceNum)
    : entryPriceNum.minus(currentPriceNum);
  
  const pnl = sizeNum.multipliedBy(priceDiff);
  return pnl.toFixed(2);
}

/**
 * Calculate liquidation price
 * 
 * @param entryPrice - Entry price
 * @param leverage - Leverage used
 * @param isLong - True for long position, false for short
 * @param maintenanceMarginRatio - Maintenance margin ratio (default 0.05 = 5%)
 * @returns Liquidation price
 */
export function calculateLiquidationPrice(
  entryPrice: string | number,
  leverage: number,
  isLong: boolean,
  maintenanceMarginRatio: number = 0.05
): string {
  const entryPriceNum = new BigNumber(entryPrice);
  const leverageNum = new BigNumber(leverage);
  const mmr = new BigNumber(maintenanceMarginRatio);
  
  // For long: liqPrice = entryPrice * (1 - 1/leverage + MMR)
  // For short: liqPrice = entryPrice * (1 + 1/leverage - MMR)
  
  const factor = new BigNumber(1).dividedBy(leverageNum);
  
  const liqPrice = isLong
    ? entryPriceNum.multipliedBy(new BigNumber(1).minus(factor).plus(mmr))
    : entryPriceNum.multipliedBy(new BigNumber(1).plus(factor).minus(mmr));
  
  return liqPrice.toFixed(2);
}

/**
 * Calculate margin requirement
 * 
 * @param positionValue - Total position value
 * @param leverage - Leverage used
 * @returns Required margin
 */
export function calculateMarginRequirement(
  positionValue: string | number,
  leverage: number
): string {
  const positionValueNum = new BigNumber(positionValue);
  const leverageNum = new BigNumber(leverage);
  
  const margin = positionValueNum.dividedBy(leverageNum);
  return margin.toFixed(2);
}

/**
 * Format number with commas
 */
export function formatNumber(num: string | number, decimals: number = 2): string {
  const numBig = new BigNumber(num);
  return numBig.toFormat(decimals);
}

/**
 * Format USD amount
 */
export function formatUSD(amount: string | number): string {
  return `$${formatNumber(amount, 2)}`;
}

/**
 * Format percentage
 */
export function formatPercentage(value: string | number): string {
  const valueBig = new BigNumber(value);
  return `${valueBig.toFixed(2)}%`;
}

/**
 * Check if position is close to liquidation
 * 
 * @param currentPrice - Current market price
 * @param liquidationPrice - Liquidation price
 * @param threshold - Warning threshold percentage (default 10%)
 * @returns True if close to liquidation
 */
export function isClosToLiquidation(
  currentPrice: string | number,
  liquidationPrice: string | number,
  threshold: number = 0.1
): boolean {
  const currentPriceNum = new BigNumber(currentPrice);
  const liqPriceNum = new BigNumber(liquidationPrice);
  
  const diff = currentPriceNum.minus(liqPriceNum).abs();
  const percentDiff = diff.dividedBy(currentPriceNum);
  
  return percentDiff.lte(threshold);
}

