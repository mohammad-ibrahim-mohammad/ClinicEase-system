import { useQuery } from "@tanstack/react-query";
import { getConversations } from "../../services/apiChat";

export function useConversations() {
  const { data: conversations = [], isLoading, error } = useQuery({
    queryKey: ["conversations"],
    queryFn: getConversations,
    refetchInterval: 15000,
  });

  return { conversations, isLoading, error };
}
