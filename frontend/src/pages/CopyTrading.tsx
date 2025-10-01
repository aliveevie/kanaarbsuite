import { useState } from "react";
import { CopyTraderCard } from "@/components/CopyTraderCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users } from "lucide-react";
import { toast } from "sonner";

// Mock data
const mockTraders = [
  {
    id: "1",
    name: "CryptoWhale",
    roi: 145.2,
    followers: 1240,
    riskScore: 3,
    isFollowing: false,
  },
  {
    id: "2",
    name: "ArbMaster",
    roi: 89.5,
    followers: 856,
    riskScore: 2,
    isFollowing: true,
  },
  {
    id: "3",
    name: "DeFiPro",
    roi: 112.8,
    followers: 2100,
    riskScore: 4,
    isFollowing: false,
  },
  {
    id: "4",
    name: "SafeTrader",
    roi: 45.3,
    followers: 3400,
    riskScore: 1,
    isFollowing: false,
  },
  {
    id: "5",
    name: "MoonShot",
    roi: 234.7,
    followers: 420,
    riskScore: 8,
    isFollowing: false,
  },
  {
    id: "6",
    name: "SteadyGains",
    roi: 67.2,
    followers: 1890,
    riskScore: 2,
    isFollowing: false,
  },
];

export default function CopyTrading() {
  const [traders, setTraders] = useState(mockTraders);

  const handleFollow = (id: string) => {
    setTraders((prev) =>
      prev.map((t) => (t.id === id ? { ...t, isFollowing: true } : t))
    );
    toast.success("Successfully following trader!");
  };

  const handleUnfollow = (id: string) => {
    setTraders((prev) =>
      prev.map((t) => (t.id === id ? { ...t, isFollowing: false } : t))
    );
    toast.info("Unfollowed trader");
  };

  const followingCount = traders.filter((t) => t.isFollowing).length;
  const totalExposure = traders
    .filter((t) => t.isFollowing)
    .reduce((acc, t) => acc + t.roi, 0);

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Copy Trading
        </h1>
        <p className="text-muted-foreground">
          Follow top traders and automatically copy their strategies
        </p>
      </div>

      <Card className="gradient-card border-border/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            Your Copy Trading Status
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <div className="text-sm text-muted-foreground">Following</div>
              <div className="text-2xl font-bold">{followingCount} Traders</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Total Exposure</div>
              <div className="text-2xl font-bold">${(totalExposure * 100).toFixed(0)}</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Status</div>
              <Badge variant="default" className="mt-2">Active</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <h2 className="text-2xl font-bold">Top Traders Leaderboard</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {traders.map((trader) => (
            <CopyTraderCard
              key={trader.id}
              trader={trader}
              onFollow={handleFollow}
              onUnfollow={handleUnfollow}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
