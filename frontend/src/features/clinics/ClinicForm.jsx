import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

import Input from "../../ui/Input";
import Form from "../../ui/Form";
import Button from "../../ui/Button";
import Textarea from "../../ui/Textarea";
import DoctorsSelect from "../../ui/DoctorsSelect";
import FormRow from "../../ui/FormRow";

import { createClinic } from "../../services/apiClinics";
import useCreateClinic from "./useCreateClinic";

function ClinicForm({ clinicToEdit = {} }) {
  const [selected, setSelected] = useState([]);

  const { id: clinicId, clinicAddress, ...editValues } = clinicToEdit;
  const isEditSession = Boolean(clinicId);

  const { register, handleSubmit, reset, setValue, formState } = useForm({
    defaultValues: isEditSession
      ? {
          ...editValues,
          address: clinicAddress?.address,
          addressDescription: clinicAddress?.description,
          lat: clinicAddress?.coordinates?.[0],
          lng: clinicAddress?.coordinates?.[1],
        }
      : {},
  });
  const { errors } = formState;

  const { createOneClinic, isCreating, isError } = useCreateClinic();

  function onSubmit(data) {
    const formattedData = {
      ...data,

      consultationFee: Number(data.fee),

      clinicAddress: {
        address: data.address,
      },

      isAvailable: data.isAvailable === "true" || data.isAvailable === true,
    };

    delete formattedData.fee;
    delete formattedData.address;

    createOneClinic(formattedData);
  }

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <FormRow label="Clinic name" error={errors?.name?.message}>
        <Input
          type="text"
          id="name"
          {...register("name", {
            required: "This field is required",
          })}
        />
      </FormRow>

      <FormRow label="Phone" error={errors?.phone?.message}>
        <Input
          type="text"
          id="phone"
          {...register("phone", {
            required: "This field is required",
          })}
        />
      </FormRow>

      <FormRow label="Specialization" error={errors?.specialization?.message}>
        <Input
          type="text"
          id="specialization"
          {...register("specialization", {
            required: "This field is required",
          })}
        />
      </FormRow>

      <FormRow label="Fee" error={errors?.consultationFee?.message}>
        <Input
          type="number"
          id="fee"
          {...register("fee", {
            required: "This field is required",
          })}
        />
      </FormRow>

      <FormRow label="Address" error={errors?.address?.message}>
        <Input
          type="text"
          id="address"
          {...register("address", {
            required: "This field is required",
          })}
        />
      </FormRow>

      <FormRow label="Bio" error={errors?.bio?.message}>
        <Textarea
          id="bio"
          {...register("bio", {
            required: "This field is required",
          })}
        />
      </FormRow>

      <FormRow label="Availability">
        <select id="isAvailable" {...register("isAvailable")}>
          <option value="true">Available</option>
          <option value="false">Unavailable</option>
        </select>
      </FormRow>

      <FormRow label="Doctors">
        <DoctorsSelect
          selected={selected}
          setSelected={setSelected}
          clinicToEdit={clinicToEdit}
          onChange={(val) => {
            setSelected(val);

            setValue(
              "doctors",
              val.map((d) => d.value),
            );
          }}
        />
      </FormRow>

      <FormRow>
        <Button variation="secondary" type="reset">
          Cancel
        </Button>

        <Button disabled={isCreating}>
          {isEditSession ? "Edit clinic" : "Create clinic"}
        </Button>
      </FormRow>
    </Form>
  );
}

export default ClinicForm;
