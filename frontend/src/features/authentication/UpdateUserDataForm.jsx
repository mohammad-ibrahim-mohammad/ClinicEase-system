import { useState } from "react";

import Button from "../../ui/Button";
import FileInput from "../../ui/FileInput";
import Form from "../../ui/Form";
import FormRow from "../../ui/FormRow";
import Input from "../../ui/Input";

import useUser from "./useUser";
import useUpdateCurrentUser from "../users/useUpdateCurrentUser";
import styled from "styled-components";
const StyledUserForm = styled.div`
  form {
    border: none;
    box-shadow: none;
    padding: 0;
  }
`;
function UpdateUserDataForm() {
  const { updateUser, isUpdating } = useUpdateCurrentUser();

  const {
    user: { email, name: currentName },
  } = useUser();

  const [fullName, setFullName] = useState(currentName || "");
  const [avatar, setAvatar] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();

    updateUser(
      {
        name: fullName,
        avatar,
      },
      {
        onSuccess: () => {
          setAvatar(null);
          e.target.reset();
        },
      },
    );
  }

  function handleCancel() {
    setFullName(currentName || "");
    setAvatar(null);
  }

  return (
    <StyledUserForm>
      <Form onSubmit={handleSubmit}>
        <FormRow label="Email address">
          <Input value={email} disabled />
        </FormRow>

        <FormRow label="Full name">
          <Input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            id="fullName"
            disabled={isUpdating}
          />
        </FormRow>

        <FormRow label="Avatar image">
          <FileInput
            id="avatar"
            accept="image/*"
            disabled={isUpdating}
            onChange={(e) => setAvatar(e.target.files[0])}
          />
        </FormRow>

        <FormRow>
          <Button
            type="reset"
            variation="secondary"
            onClick={handleCancel}
            disabled={isUpdating}
          >
            Cancel
          </Button>

          <Button disabled={isUpdating}>
            {isUpdating ? "Updating..." : "Update account"}
          </Button>
        </FormRow>
      </Form>
    </StyledUserForm>
  );
}

export default UpdateUserDataForm;
