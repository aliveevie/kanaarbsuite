import { useState } from "react";
import { ArbOpportunityCard } from "@/components/ArbOpportunityCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";

// Mock data
const mockOpportunities = [
  {
    id: "1",
    market: "BTC-PERP",
    spread: 2.5,
    fundingRate: 0.045,
    estimatedProfit: 245,
    timestamp: "2 minutes ago",
  },
  {
    id: "2",
    market: "ETH-PERP",
    spread: 1.8,
    fundingRate: 0.032,
    estimatedProfit: 180,
    timestamp: "5 minutes ago",
  },
  {
    id: "3",
    market: "APT-PERP",
    spread: 3.2,
    fundingRate: 0.058,
    estimatedProfit: 320,
    timestamp: "8 minutes ago",
  },
];

const mockHistory = [
  {
    id: "h1",
    market: "BTC-PERP",
    spread: 2.1,
    fundingRate: 0.042,
    estimatedProfit: 210,
    timestamp: "2 hours ago",
  },
  {
    id: "h2",
    market: "SOL-PERP",
    spread: 1.5,
    fundingRate: 0.028,
    estimatedProfit: 150,
    timestamp: "4 hours ago",
  },
];

export default function Arbitrage() {
  const [opportunities] = useState(mockOpportunities);
  const [history] = useState(mockHistory);

  const handleExecute = (id: string) => {
    toast.success("Arbitrage trade executed successfully!");
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Arbitrage Opportunities
        </h1>
        <p className="text-muted-foreground">
          Real-time arbitrage signals across Kana Labs perpetual futures
        </p>
      </div>

      <Tabs defaultValue="live" className="space-y-6">
        <TabsList>
          <TabsTrigger value="live">Live Opportunities</TabsTrigger>
          <TabsTrigger value="history">Trade History</TabsTrigger>
        </TabsList>

        <TabsContent value="live" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {opportunities.map((opp) => (
              <ArbOpportunityCard
                key={opp.id}
                opportunity={opp}
                onExecute={handleExecute}
              />
            ))}
          </div>
          {opportunities.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              No arbitrage opportunities available at the moment.
            </div>
          )}
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {history.map((opp) => (
              <ArbOpportunityCard
                key={opp.id}
                opportunity={opp}
                onExecute={handleExecute}
              />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
