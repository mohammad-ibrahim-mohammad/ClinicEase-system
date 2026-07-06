import styled from "styled-components";
import Heading from "../../ui/Heading";
import Row from "../../ui/Row";
import ChatLayout from "../../features/chat/ChatLayout";

const Page = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.6rem;
  flex: 1;
  min-height: 0;
`;

export default function Chat() {
  return (
    <Page>
      <Row type="horizontal">
        <Heading as="h1">المحادثات</Heading>
      </Row>
      <ChatLayout />
    </Page>
  );
}
