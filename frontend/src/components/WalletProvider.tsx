import { AptosWalletAdapterProvider } from "@aptos-labs/wallet-adapter-react";
import { PetraWallet } from "petra-plugin-wallet-adapter";
import { MartianWallet } from "@martianwallet/aptos-wallet-adapter";
import { RiseWallet } from "@rise-wallet/wallet-adapter";
import { ReactNode } from "react";

interface WalletProviderProps {
  children: ReactNode;
}

export const WalletProvider = ({ children }: WalletProviderProps) => {
  const wallets = [new PetraWallet(), new MartianWallet(), new RiseWallet()];

  return (
    <AptosWalletAdapterProvider>
      {children}
    </AptosWalletAdapterProvider>
  );
};
