import styled from "styled-components";

import UpdatePasswordForm from "../features/authentication/UpdatePasswordForm";
import UpdateUserDataForm from "../features/authentication/UpdateUserDataForm";
import Heading from "../ui/Heading";
import Row from "../ui/Row";

const StyledAccount = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3.2rem;
`;

const Box = styled.div`
  background-color: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: var(--border-radius-lg);
  padding: 3.2rem;
  box-shadow: var(--shadow-sm);
`;

function Account() {
  return (
    <StyledAccount>
      <Heading as="h1">Update your account</Heading>

      <Heading as="h3">Update user data</Heading>
      <Box>
        <Row>
          <UpdateUserDataForm />
        </Row>
      </Box>

      <Heading as="h3">Update password</Heading>
      <Box>
        <Row>
          <UpdatePasswordForm />
        </Row>
      </Box>
    </StyledAccount>
  );
}

export default Account;
