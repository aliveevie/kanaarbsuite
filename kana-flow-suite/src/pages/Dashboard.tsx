import { DollarSign, TrendingUp, Activity, Percent, RefreshCw, Loader2 } from "lucide-react";
import { DashboardCard } from "@/components/DashboardCard";
import { PortfolioChart } from "@/components/PortfolioChart";
import { Button } from "@/components/ui/button";
import { RiskAlert } from "@/components/RiskAlert";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useKanaPerps } from "@/hooks/useKanaPerps";
import { useState, useMemo, useEffect } from "react";
import { formatUSD, formatPercentage, isClosToLiquidation } from "@/lib/kanaPerps/utils";

export default function Dashboard() {
  const {
    accountBalance,
    positions,
    arbOpportunities,
    loading,
    connected,
    refreshData,
    handleDeposit,
    handleWithdraw,
    fetchMarketPrice,
  } = useKanaPerps();

  const [showDepositDialog, setShowDepositDialog] = useState(false);
  const [showWithdrawDialog, setShowWithdrawDialog] = useState(false);
  const [depositAmount, setDepositAmount] = useState("");
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [withdrawMarket, setWithdrawMarket] = useState("APT-USD");
  const [actionLoading, setActionLoading] = useState(false);
  const [marketPrices, setMarketPrices] = useState<Record<string, number>>({});

  // Fetch market prices for positions
  useEffect(() => {
    const fetchPrices = async () => {
      const prices: Record<string, number> = {};
      for (const pos of positions) {
        const price = await fetchMarketPrice(pos.market);
        if (price) prices[pos.market] = price;
      }
      setMarketPrices(prices);
    };

    if (positions.length > 0) {
      fetchPrices();
    }
  }, [positions, fetchMarketPrice]);

  // Calculate dashboard metrics
  const metrics = useMemo(() => {
    const totalValue = accountBalance?.total || 0;
    const totalPnl = positions.reduce((sum, pos) => sum + pos.pnl, 0);
    const positionCount = positions.length;
    const avgFundingRate = arbOpportunities.length > 0
      ? arbOpportunities.reduce((sum, opp) => sum + opp.fundingRate, 0) / arbOpportunities.length
      : 0;

    return {
      totalValue,
      totalPnl,
      positionCount,
      avgFundingRate,
    };
  }, [accountBalance, positions, arbOpportunities]);

  // Check for positions at risk
  const positionsAtRisk = useMemo(() => {
    return positions.filter((pos) => {
      const currentPrice = marketPrices[pos.market];
      if (!currentPrice) return false;
      
      // Estimate liquidation price (this is simplified)
      const liqPrice = pos.entryPrice * (1 - 0.8 / (1 + pos.marginRatio));
      return isClosToLiquidation(currentPrice, liqPrice, 0.15); // 15% threshold
    });
  }, [positions, marketPrices]);

  // Mock chart data (in production, fetch from API)
  const chartData = useMemo(() => {
    const baseValue = metrics.totalValue;
    return Array.from({ length: 30 }, (_, i) => ({
      date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toLocaleDateString(),
      value: baseValue * (0.9 + Math.random() * 0.2),
    }));
  }, [metrics.totalValue]);

  const handleDepositSubmit = async () => {
    const amount = parseFloat(depositAmount);
    if (!amount || amount <= 0) {
      toast.error("Please enter a valid amount");
      return;
    }

    setActionLoading(true);
    try {
      await handleDeposit(amount);
      toast.success(`Successfully deposited ${amount} APT`);
      setShowDepositDialog(false);
      setDepositAmount("");
    } catch (error: any) {
      toast.error(error.message || "Deposit failed");
    } finally {
      setActionLoading(false);
    }
  };

  const handleWithdrawSubmit = async () => {
    const amount = parseFloat(withdrawAmount);
    if (!amount || amount <= 0) {
      toast.error("Please enter a valid amount");
      return;
    }

    setActionLoading(true);
    try {
      await handleWithdraw(amount, withdrawMarket);
      toast.success(`Successfully withdrew ${amount} APT from ${withdrawMarket}`);
      setShowWithdrawDialog(false);
      setWithdrawAmount("");
    } catch (error: any) {
      toast.error(error.message || "Withdraw failed");
    } finally {
      setActionLoading(false);
    }
  };

  const handleExecuteArb = () => {
    if (arbOpportunities.length > 0) {
      toast.info("Navigate to Arbitrage page to execute opportunities");
    } else {
      toast.info("No arbitrage opportunities available at the moment");
    }
  };

  if (!connected) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
          <Wallet className="h-16 w-16 text-muted-foreground" />
          <h2 className="text-2xl font-bold">Connect Your Wallet</h2>
          <p className="text-muted-foreground text-center max-w-md">
            Please connect your Aptos wallet to view your dashboard and start trading on Kana Perps
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <div className="flex justify-between items-center">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Dashboard
          </h1>
          <p className="text-muted-foreground">
            Monitor your portfolio performance and arbitrage opportunities
          </p>
        </div>
        <Button 
          onClick={refreshData} 
          disabled={loading}
          variant="outline"
          size="sm"
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <RefreshCw className="h-4 w-4" />
          )}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard
          title="Total Value Locked"
          value={accountBalance ? formatUSD(accountBalance.total) : "$0.00"}
          change={accountBalance ? `${formatUSD(accountBalance.available)} available` : "Connect wallet"}
          changeType="neutral"
          icon={DollarSign}
        />
        <DashboardCard
          title="Open Positions"
          value={metrics.positionCount.toString()}
          change={positionsAtRisk.length > 0 ? `${positionsAtRisk.length} at risk` : "All healthy"}
          changeType={positionsAtRisk.length > 0 ? "negative" : "positive"}
          icon={Activity}
        />
        <DashboardCard
          title="Avg Funding Rate"
          value={formatPercentage(metrics.avgFundingRate)}
          change={arbOpportunities.length > 0 ? `${arbOpportunities.length} opportunities` : "No opportunities"}
          changeType={arbOpportunities.length > 0 ? "positive" : "neutral"}
          icon={Percent}
        />
        <DashboardCard
          title="Unrealized PnL"
          value={formatUSD(metrics.totalPnl)}
          change={formatPercentage((metrics.totalPnl / (metrics.totalValue || 1)) * 100)}
          changeType={metrics.totalPnl >= 0 ? "positive" : "negative"}
          icon={TrendingUp}
        />
      </div>

      {positionsAtRisk.length > 0 && (
        <RiskAlert
          title="⚠️ Positions At Risk"
          description={`${positionsAtRisk.length} position(s) are approaching liquidation threshold. Consider adding margin or closing positions: ${positionsAtRisk.map(p => p.market).join(", ")}`}
          severity="warning"
        />
      )}

      {accountBalance && accountBalance.total > 0 && (
        <PortfolioChart data={chartData} title="Portfolio Value (Last 30 Days)" />
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Button 
          onClick={() => setShowDepositDialog(true)} 
          size="lg" 
          className="gradient-primary text-white"
        >
          <DollarSign className="h-5 w-5 mr-2" />
          Deposit Funds
        </Button>
        <Button 
          onClick={() => setShowWithdrawDialog(true)} 
          size="lg" 
          variant="outline"
        >
          Withdraw Funds
        </Button>
        <Button 
          onClick={handleExecuteArb} 
          size="lg" 
          className="gradient-accent text-white"
        >
          <TrendingUp className="h-5 w-5 mr-2" />
          View Arbitrage
        </Button>
      </div>

      {/* Deposit Dialog */}
      <Dialog open={showDepositDialog} onOpenChange={setShowDepositDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Deposit Funds</DialogTitle>
            <DialogDescription>
              Deposit APT into your Kana Perps account to start trading
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="deposit-amount">Amount (APT)</Label>
              <Input
                id="deposit-amount"
                type="number"
                placeholder="0.00"
                value={depositAmount}
                onChange={(e) => setDepositAmount(e.target.value)}
                min="0"
                step="0.01"
              />
              <p className="text-sm text-muted-foreground">
                Available: {accountBalance ? `${accountBalance.available.toFixed(2)} APT` : "0 APT"}
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDepositDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleDepositSubmit} disabled={actionLoading}>
              {actionLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Deposit
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Withdraw Dialog */}
      <Dialog open={showWithdrawDialog} onOpenChange={setShowWithdrawDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Withdraw Funds</DialogTitle>
            <DialogDescription>
              Withdraw APT from your Kana Perps account
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="withdraw-market">Market</Label>
              <select
                id="withdraw-market"
                className="w-full px-3 py-2 border rounded-md"
                value={withdrawMarket}
                onChange={(e) => setWithdrawMarket(e.target.value)}
              >
                <option value="APT-USD">APT-USD</option>
                <option value="BTC-USD">BTC-USD</option>
                <option value="ETH-USD">ETH-USD</option>
                <option value="SOL-USD">SOL-USD</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="withdraw-amount">Amount (APT)</Label>
              <Input
                id="withdraw-amount"
                type="number"
                placeholder="0.00"
                value={withdrawAmount}
                onChange={(e) => setWithdrawAmount(e.target.value)}
                min="0"
                step="0.01"
              />
              <p className="text-sm text-muted-foreground">
                Available: {accountBalance ? `${accountBalance.available.toFixed(2)} APT` : "0 APT"}
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowWithdrawDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleWithdrawSubmit} disabled={actionLoading}>
              {actionLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Withdraw
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Wallet({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
      <path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
      <path d="M18 12a2 2 0 0 0 0 4h4v-4Z" />
    </svg>
  );
}
