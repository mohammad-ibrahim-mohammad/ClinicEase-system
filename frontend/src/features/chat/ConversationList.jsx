import styled from "styled-components";
import { formatDistanceToNow } from "date-fns";
import { ar, enUS } from "date-fns/locale";
import { HiOutlineChatBubbleLeftRight } from "react-icons/hi2";
import { useTranslation } from "react-i18next";
import { useLanguage } from "../../context/LanguageContext";
import Spinner from "../../ui/Spinner";

const Wrap = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--color-grey-0);
  border-left: 1px solid var(--color-grey-100);
`;

const Header = styled.div`
  padding: 2rem 2.4rem 1.6rem;
  border-bottom: 1px solid var(--color-grey-100);
  h2 {
    font-size: 1.8rem;
    font-weight: 700;
    color: var(--color-grey-800);
  }
  p {
    font-size: 1.3rem;
    color: var(--color-grey-400);
    margin-top: 0.2rem;
  }
`;

const List = styled.ul`
  flex: 1;
  overflow-y: auto;
  padding: 0.8rem 0;
  list-style: none;

  &::-webkit-scrollbar { width: 4px; }
  &::-webkit-scrollbar-track { background: transparent; }
  &::-webkit-scrollbar-thumb { background: var(--color-grey-200); border-radius: 4px; }
`;

const Item = styled.li`
  display: flex;
  align-items: center;
  gap: 1.4rem;
  padding: 1.4rem 2rem;
  cursor: pointer;
  transition: background 0.15s;
  border-radius: 0;
  position: relative;

  background: ${(p) => p.$active ? "var(--color-brand-50)" : "transparent"};
  border-right: ${(p) => p.$active ? "3px solid var(--color-brand-600)" : "3px solid transparent"};

  &:hover {
    background: ${(p) => p.$active ? "var(--color-brand-50)" : "var(--color-grey-50)"};
  }
`;

const Avatar = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 14px;
  overflow: hidden;
  flex-shrink: 0;
  background: var(--color-brand-100);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--color-brand-600);
  position: relative;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const UnreadDot = styled.span`
  position: absolute;
  top: -4px;
  left: -4px;
  min-width: 20px;
  height: 20px;
  border-radius: 10px;
  background: var(--color-brand-600);
  color: #fff;
  font-size: 1.1rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 4px;
  border: 2px solid var(--color-grey-0);
`;

const Info = styled.div`
  flex: 1;
  min-width: 0;
`;

const TopRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.3rem;
`;

const Name = styled.span`
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--color-grey-800);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 160px;
`;

const RoleLabel = styled.span`
  font-size: 1.1rem;
  color: var(--color-brand-500);
  font-weight: 500;
  display: block;
  margin-bottom: 0.2rem;
`;

const Time = styled.span`
  font-size: 1.1rem;
  color: var(--color-grey-400);
  flex-shrink: 0;
`;

const LastMsg = styled.p`
  font-size: 1.3rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-weight: ${(p) => p.$unread ? "600" : "400"};
  color: ${(p) => p.$unread ? "var(--color-grey-700)" : "var(--color-grey-500)"};
`;

const Empty = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1.2rem;
  padding: 3rem;
  text-align: center;
  color: var(--color-grey-400);

  svg {
    font-size: 4rem;
    color: var(--color-grey-300);
  }

  p { font-size: 1.4rem; line-height: 1.6; }
`;

function getInitials(name = "") {
  return name.split(" ").slice(0, 2).map((w) => w[0]).join("").toUpperCase();
}

function getOtherParty(conv, role) {
  return role === "user" ? conv.doctor : conv.patient;
}

export default function ConversationList({
  conversations,
  isLoading,
  activeId,
  onSelect,
  currentUserRole,
}) {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const dateLocale = language === "ar" ? ar : enUS;

  if (isLoading) {
    return (
      <Wrap>
        <Header>
          <h2>{t("conversations")}</h2>
        </Header>
        <Empty>
          <Spinner />
        </Empty>
      </Wrap>
    );
  }

  const getUnread = (conv) =>
    currentUserRole === "user" ? conv.unreadByPatient : conv.unreadByDoctor;

  return (
    <Wrap>
      <Header>
        <h2>{t("conversations")}</h2>
        <p>{conversations.length} {t("conversations").toLowerCase()}</p>
      </Header>

      {conversations.length === 0 ? (
        <Empty>
          <HiOutlineChatBubbleLeftRight />
          <p>{t("noConversations")}</p>
        </Empty>
      ) : (
        <List>
          {conversations.map((conv) => {
            const unread = getUnread(conv);
            const other = getOtherParty(conv, currentUserRole);
            const displayName = other?.name || (currentUserRole === "user" ? t("doctor") : t("patient"));
            const roleLabel = currentUserRole === "user" ? t("doctor") : t("patient");
            const avatarSrc =
              other?.photo && other.photo !== "default.jpg"
                ? `/img/users/${other.photo}`
                : null;
            const isActive = activeId === conv._id;

            return (
              <Item
                key={conv._id}
                $active={isActive}
                onClick={() => onSelect(conv)}
              >
                <Avatar>
                  {avatarSrc ? (
                    <img src={avatarSrc} alt={displayName} />
                  ) : (
                    getInitials(displayName)
                  )}
                  {unread > 0 && <UnreadDot>{unread > 99 ? "99+" : unread}</UnreadDot>}
                </Avatar>

                <Info>
                  <TopRow>
                    <Name>{displayName}</Name>
                    {conv.lastMessageAt && (
                      <Time>
                        {formatDistanceToNow(new Date(conv.lastMessageAt), {
                          locale: dateLocale,
                          addSuffix: false,
                        })}
                      </Time>
                    )}
                  </TopRow>
                  <RoleLabel>{roleLabel}</RoleLabel>
                  <LastMsg $unread={unread > 0}>
                    {conv.lastMessage || t("startConversation")}
                  </LastMsg>
                </Info>
              </Item>
            );
          })}
        </List>
      )}
    </Wrap>
  );
}
