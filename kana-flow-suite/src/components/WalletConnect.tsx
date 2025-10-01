import { Wallet, LogOut, Copy, Check, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useWallet } from "@aptos-labs/wallet-adapter-react";
import { toast } from "sonner";
import { useState } from "react";

export const WalletConnect = () => {
  const { connect, disconnect, account, wallets, connected } = useWallet();
  const [copied, setCopied] = useState(false);
  const [showWalletModal, setShowWalletModal] = useState(false);

  const handleConnect = (walletName: string) => {
    try {
      connect(walletName);
      setShowWalletModal(false);
      toast.success(`Connected to ${walletName}`);
    } catch (error) {
      toast.error(`Failed to connect to ${walletName}`);
      console.error("Connection error:", error);
    }
  };

  const handleDisconnect = async () => {
    try {
      await disconnect();
      toast.info("Wallet disconnected");
    } catch (error) {
      toast.error("Failed to disconnect wallet");
      console.error("Disconnect error:", error);
    }
  };

  const copyAddress = () => {
    if (account?.address) {
      const addressString = account.address.toString();
      navigator.clipboard.writeText(addressString);
      setCopied(true);
      toast.success("Address copied!");
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  if (!connected || !account) {
    return (
      <>
        <Button
          onClick={() => setShowWalletModal(true)}
          className="gradient-accent text-white shadow-glow gap-2"
        >
          <Wallet className="h-4 w-4" />
          Connect Wallet
        </Button>

        <Dialog open={showWalletModal} onOpenChange={setShowWalletModal}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Connect Wallet</DialogTitle>
              <DialogDescription>
                Choose a wallet to connect to KanaArbSuite
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-3">
              {wallets?.map((wallet) => (
                <Button
                  key={wallet.name}
                  onClick={() => handleConnect(wallet.name)}
                  variant="outline"
                  className="w-full justify-start gap-3 h-14 hover:bg-primary/10 transition-smooth"
                >
                  {wallet.icon && (
                    <img
                      src={wallet.icon}
                      alt={wallet.name}
                      className="h-8 w-8"
                    />
                  )}
                  <span className="font-medium">{wallet.name}</span>
                </Button>
              ))}
              {wallets && wallets.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  <p>No wallets detected.</p>
                  <p className="text-sm mt-2">
                    Please install Petra, Martian, or Rise wallet extension.
                  </p>
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>
      </>
    );
  }

  const addressString = account.address.toString();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="secondary" className="gap-2">
          <Wallet className="h-4 w-4" />
          {formatAddress(addressString)}
          <ChevronDown className="h-4 w-4 opacity-50" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>My Wallet</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={copyAddress}>
          {copied ? (
            <Check className="h-4 w-4 mr-2" />
          ) : (
            <Copy className="h-4 w-4 mr-2" />
          )}
          Copy Address
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleDisconnect} className="text-destructive">
          <LogOut className="h-4 w-4 mr-2" />
          Disconnect
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
