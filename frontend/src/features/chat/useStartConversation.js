import { useMutation, useQueryClient } from "@tanstack/react-query";
import { startConversation } from "../../services/apiChat";
import toast from "react-hot-toast";

export function useStartConversation() {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: startConversation,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["conversations"] });
    },
    onError: () => {
      toast.error("تعذّر بدء المحادثة، حاول مرة أخرى");
    },
  });

  return { startConversation: mutate, isPending };
}
