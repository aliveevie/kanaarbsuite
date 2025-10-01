import { DollarSign, TrendingUp, Activity, Percent } from "lucide-react";
import { DashboardCard } from "@/components/DashboardCard";
import { PortfolioChart } from "@/components/PortfolioChart";
import { Button } from "@/components/ui/button";
import { RiskAlert } from "@/components/RiskAlert";
import { toast } from "sonner";

// Mock data
const mockChartData = [
  { date: "Jan 1", value: 10000 },
  { date: "Jan 5", value: 10500 },
  { date: "Jan 10", value: 11200 },
  { date: "Jan 15", value: 10800 },
  { date: "Jan 20", value: 12000 },
  { date: "Jan 25", value: 12800 },
  { date: "Jan 30", value: 13500 },
];

export default function Dashboard() {
  const handleDeposit = () => {
    toast.info("Deposit feature coming soon!");
  };

  const handleWithdraw = () => {
    toast.info("Withdraw feature coming soon!");
  };

  const handleExecuteArb = () => {
    toast.success("Arbitrage execution initiated!");
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Dashboard
        </h1>
        <p className="text-muted-foreground">
          Monitor your portfolio performance and arbitrage opportunities
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard
          title="Total Value Locked"
          value="$125,430"
          change="+12.5% from last month"
          changeType="positive"
          icon={DollarSign}
        />
        <DashboardCard
          title="Open Positions"
          value="8"
          change="2 new positions"
          changeType="neutral"
          icon={Activity}
        />
        <DashboardCard
          title="Current Funding Rate"
          value="0.045%"
          change="-0.012% from avg"
          changeType="negative"
          icon={Percent}
        />
        <DashboardCard
          title="24h PnL"
          value="+$2,450"
          change="+18.5%"
          changeType="positive"
          icon={TrendingUp}
        />
      </div>

      <RiskAlert
        title="Low Margin Alert"
        description="Position BTC-PERP is approaching liquidation threshold. Consider adding margin or closing the position."
        severity="warning"
      />

      <PortfolioChart data={mockChartData} title="Portfolio Value (Last 30 Days)" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Button onClick={handleDeposit} size="lg" className="gradient-primary text-white">
          <DollarSign className="h-5 w-5 mr-2" />
          Deposit Funds
        </Button>
        <Button onClick={handleWithdraw} size="lg" variant="outline">
          Withdraw Funds
        </Button>
        <Button onClick={handleExecuteArb} size="lg" className="gradient-accent text-white">
          <TrendingUp className="h-5 w-5 mr-2" />
          Execute Arbitrage
        </Button>
      </div>
    </div>
  );
}
