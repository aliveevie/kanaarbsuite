import { TrendingUp, Users, Shield } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface Trader {
  id: string;
  name: string;
  roi: number;
  followers: number;
  riskScore: number;
  isFollowing: boolean;
}

interface CopyTraderCardProps {
  trader: Trader;
  onFollow: (id: string) => void;
  onUnfollow: (id: string) => void;
}

export const CopyTraderCard = ({ trader, onFollow, onUnfollow }: CopyTraderCardProps) => {
  const getRiskBadgeVariant = (score: number) => {
    if (score >= 7) return "destructive";
    if (score >= 4) return "secondary";
    return "default";
  };

  const getRiskLabel = (score: number) => {
    if (score >= 7) return "High Risk";
    if (score >= 4) return "Medium Risk";
    return "Low Risk";
  };

  return (
    <Card className="gradient-card border-border/50 hover:shadow-lg transition-smooth">
      <CardHeader>
        <div className="flex items-center gap-3">
          <Avatar className="h-12 w-12">
            <AvatarFallback className="gradient-accent text-white">
              {trader.name.substring(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <CardTitle className="text-lg">{trader.name}</CardTitle>
            <Badge variant={getRiskBadgeVariant(trader.riskScore)} className="mt-1">
              <Shield className="h-3 w-3 mr-1" />
              {getRiskLabel(trader.riskScore)}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <TrendingUp className="h-4 w-4" />
            ROI
          </div>
          <span className={`font-semibold ${trader.roi > 0 ? "text-success" : "text-destructive"}`}>
            {trader.roi > 0 ? "+" : ""}{trader.roi}%
          </span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Users className="h-4 w-4" />
            Followers
          </div>
          <span className="font-semibold">{trader.followers}</span>
        </div>
      </CardContent>
      <CardFooter>
        {trader.isFollowing ? (
          <Button
            onClick={() => onUnfollow(trader.id)}
            variant="outline"
            className="w-full"
          >
            Unfollow
          </Button>
        ) : (
          <Button
            onClick={() => onFollow(trader.id)}
            className="w-full gradient-accent text-white"
          >
            Follow Trader
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};
