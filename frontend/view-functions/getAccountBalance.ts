import { surfClient } from "@/utils/surfClient";
import { COIN_ABI } from "@/utils/coin_abi";

export type AccountAPTBalanceArguments = {
  accountAddress: string;
};

export const getAccountAPTBalance = async (args: AccountAPTBalanceArguments): Promise<number> => {
  const { accountAddress } = args;
  try {
    const balance = await surfClient()
      .useABI(COIN_ABI)
      .view.balance({
        functionArguments: [accountAddress as `0x${string}`],
        typeArguments: ["0x1::aptos_coin::AptosCoin"],
      });
    return parseInt(balance[0]);
  } catch (error) {
    console.error("Error fetching account balance:", error);
    return 0;
  }
};
