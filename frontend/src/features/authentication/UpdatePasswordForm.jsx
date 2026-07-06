import { useForm } from "react-hook-form";

import Button from "../../ui/Button";
import Form from "../../ui/Form";
import FormRow from "../../ui/FormRow";
import Input from "../../ui/Input";

import useUpdatePassword from "../users/useUpdatePassword";
import styled from "styled-components";

const StyledPasswordForm = styled.div`
  form {
    border: none;
    box-shadow: none;
    padding: 0;
  }
`;
function UpdatePasswordForm() {
  const { register, handleSubmit, formState, getValues, reset } = useForm();

  const { errors } = formState;

  const { updatePassword, isUpdating } = useUpdatePassword();

  function onSubmit({ passwordCurrent, password, passwordConfirm }) {
    updatePassword(
      {
        passwordCurrent,
        password,
        passwordConfirm,
      },
      {
        onSuccess: () => reset(),
      },
    );
  }

  return (
    <StyledPasswordForm>
      <Form onSubmit={handleSubmit(onSubmit)}>
        <FormRow
          label="Current password"
          error={errors?.passwordCurrent?.message}
        >
          <Input
            type="password"
            id="passwordCurrent"
            autoComplete="current-password"
            disabled={isUpdating}
            {...register("passwordCurrent", {
              required: "This field is required",
            })}
          />
        </FormRow>

        <FormRow
          label="New password (min 8 chars)"
          error={errors?.password?.message}
        >
          <Input
            type="password"
            id="password"
            autoComplete="new-password"
            disabled={isUpdating}
            {...register("password", {
              required: "This field is required",
              minLength: {
                value: 8,
                message: "Password needs a minimum of 8 characters",
              },
            })}
          />
        </FormRow>

        <FormRow
          label="Confirm password"
          error={errors?.passwordConfirm?.message}
        >
          <Input
            type="password"
            id="passwordConfirm"
            autoComplete="new-password"
            disabled={isUpdating}
            {...register("passwordConfirm", {
              required: "This field is required",
              validate: (value) =>
                value === getValues().password || "Passwords need to match",
            })}
          />
        </FormRow>

        <FormRow>
          <Button
            type="reset"
            variation="secondary"
            onClick={reset}
            disabled={isUpdating}
          >
            Cancel
          </Button>

          <Button disabled={isUpdating}>
            {isUpdating ? "Updating..." : "Update password"}
          </Button>
        </FormRow>
      </Form>
    </StyledPasswordForm>
  );
}

export default UpdatePasswordForm;
