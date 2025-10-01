import { TrendingUp, Clock, DollarSign } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface ArbOpportunity {
  id: string;
  market: string;
  spread: number;
  fundingRate: number;
  estimatedProfit: number;
  timestamp: string;
}

interface ArbOpportunityCardProps {
  opportunity: ArbOpportunity;
  onExecute: (id: string) => void;
}

export const ArbOpportunityCard = ({ opportunity, onExecute }: ArbOpportunityCardProps) => {
  return (
    <Card className="gradient-card border-border/50 hover:shadow-lg transition-smooth">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">{opportunity.market}</CardTitle>
          <Badge variant={opportunity.estimatedProfit > 100 ? "default" : "secondary"}>
            Live
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <TrendingUp className="h-4 w-4" />
            Spread
          </div>
          <span className="font-semibold text-success">{opportunity.spread}%</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            Funding Rate
          </div>
          <span className="font-semibold">{opportunity.fundingRate}%</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <DollarSign className="h-4 w-4" />
            Est. Profit
          </div>
          <span className="font-semibold text-success">${opportunity.estimatedProfit}</span>
        </div>
        <div className="text-xs text-muted-foreground pt-2 border-t border-border">
          {opportunity.timestamp}
        </div>
      </CardContent>
      <CardFooter>
        <Button
          onClick={() => onExecute(opportunity.id)}
          className="w-full gradient-accent text-white"
        >
          Execute Arbitrage
        </Button>
      </CardFooter>
    </Card>
  );
};
