import Button from "../../ui/Button";
import Form from "../../ui/Form";
import SpinnerMini from "../../ui/SpinnerMini";
import Input from "../../ui/Input";
import FormRowVertical from "../../ui/FormRowVertical";
import { useForm, Controller } from "react-hook-form";
import Select from "react-select";
import useSignup from "./useSignup";

function SignupForm() {
  const { signup, isLoading } = useSignup();

  const {
    register,
    handleSubmit,
    control,
    getValues,
    formState: { errors },
    reset,
  } = useForm();

  function onSubmit(data) {
    signup(data, {
      onSettled: reset,
    });
  }

  const genderOptions = [
    { value: "male", label: "Male" },
    { value: "female", label: "Female" },
  ];

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      {/* ROW 1: NAME + EMAIL */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <FormRowVertical label="Full name" error={errors?.name?.message}>
          <Input
            disabled={isLoading}
            type="text"
            {...register("name", { required: "Name is required" })}
          />
        </FormRowVertical>

        <FormRowVertical label="Email" error={errors?.email?.message}>
          <Input
            disabled={isLoading}
            type="email"
            {...register("email", { required: "Email is required" })}
          />
        </FormRowVertical>
      </div>

      {/* ROW 2: PHONE + AGE */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
        <FormRowVertical label="Phone" error={errors?.phone?.message}>
          <Input
            disabled={isLoading}
            type="text"
            {...register("phone", { required: "Phone is required" })}
          />
        </FormRowVertical>

        <FormRowVertical label="Age" error={errors?.age?.message}>
          <Input
            disabled={isLoading}
            type="number"
            {...register("age", {
              required: "Age is required",
              min: { value: 1, message: "Invalid age" },
            })}
          />
        </FormRowVertical>
      </div>

      {/* GENDER (SIMPLE LINE) */}
      <div className="mt-3">
        <FormRowVertical label="Gender" error={errors?.gender?.message}>
          <Controller
            name="gender"
            control={control}
            rules={{ required: "Gender is required" }}
            render={({ field }) => (
              <Select
                options={genderOptions}
                isSearchable={false}
                isDisabled={isLoading}
                value={genderOptions.find((o) => o.value === field.value)}
                onChange={(option) => field.onChange(option.value)}
              />
            )}
          />
        </FormRowVertical>
      </div>

      {/* PASSWORDS (STACKED = less wide form feel) */}
      <div className="mt-3 space-y-3">
        <FormRowVertical label="Password" error={errors?.password?.message}>
          <Input
            disabled={isLoading}
            type="password"
            {...register("password", {
              required: "Password is required",
              minLength: { value: 8, message: "Min 8 characters" },
            })}
          />
        </FormRowVertical>

        <FormRowVertical
          label="Confirm password"
          error={errors?.passwordConfirm?.message}
        >
          <Input
            disabled={isLoading}
            type="password"
            {...register("passwordConfirm", {
              required: "Confirm password is required",
              validate: (value) =>
                value === getValues().password || "Passwords do not match",
            })}
          />
        </FormRowVertical>
      </div>

      {/* BUTTON */}
      <div className="mt-5">
        <Button size="large" disabled={isLoading}>
          {!isLoading ? "Create account" : <SpinnerMini />}
        </Button>
      </div>
    </Form>
  );
}

export default SignupForm;
