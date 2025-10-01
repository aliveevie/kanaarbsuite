import { Wallet, TrendingUp, TrendingDown, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PortfolioChart } from "@/components/PortfolioChart";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

// Mock data
const mockPositions = [
  {
    market: "BTC-PERP",
    size: "0.5 BTC",
    entryPrice: "$45,230",
    currentPrice: "$47,180",
    marginRatio: "42%",
    pnl: "+$975",
    pnlPercent: "+4.3%",
    status: "healthy",
  },
  {
    market: "ETH-PERP",
    size: "8.2 ETH",
    entryPrice: "$3,120",
    currentPrice: "$3,045",
    marginRatio: "38%",
    pnl: "-$615",
    pnlPercent: "-2.4%",
    status: "healthy",
  },
  {
    market: "APT-PERP",
    size: "500 APT",
    entryPrice: "$12.45",
    currentPrice: "$13.20",
    marginRatio: "28%",
    pnl: "+$375",
    pnlPercent: "+6.0%",
    status: "warning",
  },
];

const mockPerformanceData = [
  { date: "Jan 1", value: 10000 },
  { date: "Jan 8", value: 10800 },
  { date: "Jan 15", value: 11500 },
  { date: "Jan 22", value: 11200 },
  { date: "Jan 29", value: 12350 },
];

export default function Portfolio() {
  const handleWithdraw = () => {
    toast.info("Withdraw feature coming soon!");
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "healthy":
        return <Badge variant="default">Healthy</Badge>;
      case "warning":
        return <Badge variant="secondary">Warning</Badge>;
      case "danger":
        return <Badge variant="destructive">Danger</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Portfolio
        </h1>
        <p className="text-muted-foreground">
          Track your positions and performance metrics
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="gradient-card border-border/50">
          <CardHeader>
            <CardTitle className="text-sm text-muted-foreground">Total Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">$125,430</div>
            <div className="flex items-center gap-1 text-sm text-success mt-1">
              <TrendingUp className="h-4 w-4" />
              +$2,735 (2.2%)
            </div>
          </CardContent>
        </Card>

        <Card className="gradient-card border-border/50">
          <CardHeader>
            <CardTitle className="text-sm text-muted-foreground">Total PnL</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-success">+$735</div>
            <div className="text-sm text-muted-foreground mt-1">All-time</div>
          </CardContent>
        </Card>

        <Card className="gradient-card border-border/50">
          <CardHeader>
            <CardTitle className="text-sm text-muted-foreground">Funding Fees</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-destructive">-$142</div>
            <div className="text-sm text-muted-foreground mt-1">Last 30 days</div>
          </CardContent>
        </Card>
      </div>

      <PortfolioChart data={mockPerformanceData} title="Portfolio Performance" />

      <Card className="gradient-card border-border/50">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Open Positions</CardTitle>
          <Button onClick={handleWithdraw} variant="outline">
            <Wallet className="h-4 w-4 mr-2" />
            Withdraw Funds
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Market</TableHead>
                <TableHead>Size</TableHead>
                <TableHead>Entry Price</TableHead>
                <TableHead>Current Price</TableHead>
                <TableHead>Margin Ratio</TableHead>
                <TableHead>PnL</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockPositions.map((position) => (
                <TableRow key={position.market}>
                  <TableCell className="font-medium">{position.market}</TableCell>
                  <TableCell>{position.size}</TableCell>
                  <TableCell>{position.entryPrice}</TableCell>
                  <TableCell>{position.currentPrice}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      {position.status === "warning" && (
                        <AlertCircle className="h-4 w-4 text-yellow-500" />
                      )}
                      {position.marginRatio}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className={position.pnl.startsWith("+") ? "text-success" : "text-destructive"}>
                      <div className="font-semibold">{position.pnl}</div>
                      <div className="text-sm">{position.pnlPercent}</div>
                    </div>
                  </TableCell>
                  <TableCell>{getStatusBadge(position.status)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
