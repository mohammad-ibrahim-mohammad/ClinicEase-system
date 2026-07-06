import styled from "styled-components";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

import Form from "../../ui/Form";
import Button from "../../ui/Button";

import useUpdateUser from "./useUpdateUser";

const FormRow = styled.div`
  display: grid;
  align-items: start;
  grid-template-columns: 16rem 1fr;
  gap: 2rem;
  padding: 1.4rem 0;

  &:not(:last-child) {
    border-bottom: 1px solid var(--color-grey-100);
  }

  &:has(button) {
    display: flex;
    justify-content: flex-end;
    gap: 1.2rem;
    border-bottom: none;
    padding-top: 2rem;
  }
`;

const Label = styled.label`
  font-weight: 500;
  padding-top: 0.6rem;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.8rem 1.2rem;
  border: 1px solid var(--color-grey-300);
  border-radius: var(--border-radius-sm);
  font-size: 1.4rem;
  font-family: inherit;

  &:focus {
    outline: none;
    border-color: var(--color-brand-600);
  }
`;

const Select = styled.select`
  width: 100%;
  padding: 0.8rem 1.2rem;
  border: 1px solid var(--color-grey-300);
  border-radius: var(--border-radius-sm);
  font-size: 1.4rem;
`;

const Error = styled.span`
  display: block;
  margin-top: 0.6rem;
  font-size: 1.3rem;
  color: var(--color-red-700);
`;

const RoleContainer = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
`;

const RoleCard = styled.label`
  flex: 1;
  min-width: 12rem;
  border: 2px solid var(--color-grey-200);
  border-radius: var(--border-radius-md);
  padding: 1.2rem;
  cursor: pointer;
  transition: all 0.2s ease;
  text-align: center;

  &:hover {
    border-color: var(--color-brand-500);
    transform: translateY(-2px);
  }

  input {
    display: none;
  }

  &:has(input:checked) {
    border-color: var(--color-brand-600);
    background: var(--color-brand-50);
  }
`;

function UserForm({ userToEdit = {}, onCloseModal }) {
  const { t } = useTranslation();
  const { updateUser, isUpdating } = useUpdateUser();

  const { _id: userId, ...editValues } = userToEdit;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: editValues.name || "",
      email: editValues.email || "",
      phone: editValues.phone || "",
      age: editValues.age || "",
      gender: editValues.gender || "male",
      role: editValues.role || "patient",
    },
  });

  function onSubmit(data) {
    updateUser(
      {
        id: userId,
        updatedData: data,
      },
      {
        onSuccess: () => {
          reset();
          onCloseModal?.();
        },
      },
    );
  }

  return (
    <Form onSubmit={handleSubmit(onSubmit)} type="modal">
      {/* NAME */}
      <FormRow>
        <Label htmlFor="name">Full Name</Label>

        <div>
          <Input
            id="name"
            type="text"
            {...register("name", {
              required: "Name is required",
            })}
          />

          {errors.name && <Error>{errors.name.message}</Error>}
        </div>
      </FormRow>

      {/* EMAIL */}
      <FormRow>
        <Label htmlFor="email">Email</Label>

        <div>
          <Input
            id="email"
            type="email"
            {...register("email", {
              required: "Email is required",
            })}
          />

          {errors.email && <Error>{errors.email.message}</Error>}
        </div>
      </FormRow>

      {/* PHONE */}
      <FormRow>
        <Label htmlFor="phone">Phone</Label>

        <div>
          <Input
            id="phone"
            type="text"
            {...register("phone", {
              required: "Phone number is required",
            })}
          />

          {errors.phone && <Error>{errors.phone.message}</Error>}
        </div>
      </FormRow>

      {/* AGE */}
      <FormRow>
        <Label htmlFor="age">Age</Label>

        <div>
          <Input
            id="age"
            type="number"
            {...register("age", {
              required: "Age is required",
              min: {
                value: 1,
                message: "Invalid age",
              },
            })}
          />

          {errors.age && <Error>{errors.age.message}</Error>}
        </div>
      </FormRow>

      {/* GENDER */}
      <FormRow>
        <Label htmlFor="gender">Gender</Label>

        <Select id="gender" {...register("gender")}>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </Select>
      </FormRow>

      {/* ROLE MANAGEMENT */}
      <FormRow>
        <Label>User Role</Label>

        <RoleContainer>
          <RoleCard>
            <input type="radio" value="patient" {...register("role")} />
            Patient
          </RoleCard>

          <RoleCard>
            <input type="radio" value="doctor" {...register("role")} />
            Doctor
          </RoleCard>

          <RoleCard>
            <input type="radio" value="admin" {...register("role")} />
            Admin
          </RoleCard>
        </RoleContainer>
      </FormRow>

      {/* ACTION BUTTONS */}
      <FormRow>
        <Button variation="secondary" type="button" onClick={onCloseModal}>
          {t("cancel")}
        </Button>

        <Button type="submit" disabled={isUpdating}>
          Update User
        </Button>
      </FormRow>
    </Form>
  );
}

export default UserForm;
