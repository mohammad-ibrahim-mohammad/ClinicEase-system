import { useState, useEffect } from "react";
import styled from "styled-components";
import { useSearchParams } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import ConversationList from "./ConversationList";
import ChatWindow from "./ChatWindow";
import { useConversations } from "./useConversations";
import { useStartConversation } from "./useStartConversation";
import useUser from "../authentication/useUser";
import Spinner from "../../ui/Spinner";

const Layout = styled.div`
  display: grid;
  grid-template-columns: 320px 1fr;
  flex: 1;
  min-height: 0;
  height: calc(100vh - 18rem);
  border-radius: var(--border-radius-lg);
  overflow: hidden;
  border: 1px solid var(--color-grey-100);
  box-shadow: var(--shadow-md);
  background: var(--color-grey-0);

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const LoadingWrap = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 40rem;
`;

export default function ChatLayout() {
  const { user, isLoading: userLoading } = useUser();
  const { conversations, isLoading } = useConversations();
  const { startConversation, isPending } = useStartConversation();
  const [activeConversation, setActiveConversation] = useState(null);
  const [searchParams] = useSearchParams();
  const queryClient = useQueryClient();

  // Chat is only for patients (user) and doctors — never for admin
  const doctorId = searchParams.get("doctorId");
  const conversationId = searchParams.get("conversationId");

  // Auto-select by conversationId (from notification click)
  useEffect(() => {
    if (!conversationId || isLoading || !conversations) return;
    const conv = conversations.find((c) => c._id?.toString() === conversationId);
    if (conv) setActiveConversation(conv);
  }, [conversationId, conversations, isLoading]);

  // Auto-open or create conversation by doctorId
  useEffect(() => {
    if (!doctorId || !user || user.role !== "user") return;
    if (isPending || isLoading) return;

    // Try to find an existing conversation with this doctor
    const existing = conversations?.find((c) => {
      const cDoctorId =
        c.doctor?._id?.toString() ?? c.doctor?.toString() ?? c.doctor;
      return cDoctorId === doctorId;
    });

    if (existing) {
      setActiveConversation(existing);
      return;
    }

    // Create a new conversation
    startConversation(
      { doctorId },
      {
        onSuccess: (conv) => {
          setActiveConversation(conv);
          queryClient.invalidateQueries({ queryKey: ["conversations"] });
        },
      }
    );
  }, [doctorId, user, conversations, isLoading]);

  if (userLoading || isLoading) {
    return (
      <LoadingWrap>
        <Spinner />
      </LoadingWrap>
    );
  }

  // Stringify at source — handles plain string, ObjectId instance, or missing field
  const currentUserId =
    user?._id?.toString?.() ?? user?.id?.toString?.() ?? null;

  return (
    <Layout>
      <ConversationList
        conversations={conversations}
        isLoading={isLoading}
        activeId={activeConversation?._id}
        onSelect={setActiveConversation}
        currentUserRole={user?.role}
      />
      <ChatWindow
        conversation={activeConversation}
        currentUserId={currentUserId}
        currentUserRole={user?.role}
      />
    </Layout>
  );
}
