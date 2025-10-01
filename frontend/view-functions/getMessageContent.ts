import { surfClient } from "@/utils/surfClient";
import { MESSAGE_BOARD_ABI } from "@/utils/message_board_abi";

export const getMessageContent = async (): Promise<string> => {
  try {
    const content = await surfClient()
      .useABI(MESSAGE_BOARD_ABI)
      .view.get_message_content({
        functionArguments: [],
        typeArguments: [],
      });
    return content[0];
  } catch (error) {
    console.error("Error fetching message content:", error);
    return "message not exist";
  }
};
