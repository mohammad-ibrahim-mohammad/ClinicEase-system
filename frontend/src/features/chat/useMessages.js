import { useQuery } from "@tanstack/react-query";
import { getMessages } from "../../services/apiChat";

export function useMessages(conversationId) {
  const { data, isLoading, error } = useQuery({
    queryKey: ["messages", conversationId],
    queryFn: () => getMessages({ conversationId, page: 1, limit: 50 }),
    enabled: !!conversationId,
    staleTime: 0,
  });

  return {
    messages: data?.messages ?? [],
    total: data?.total ?? 0,
    hasMore: data?.hasMore ?? false,
    isLoading,
    error,
  };
}
