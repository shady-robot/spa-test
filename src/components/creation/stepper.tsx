import React from "react";
import { useFormContext } from "react-hook-form";
import { TextField, Box } from "@mui/material";

export function BasicInfoStep() {
  const {
    register,
    formState: { errors },
  } = useFormContext();
  return (
    <Box>
      <TextField
        label="Name"
        {...register("name")}
        error={!!errors.name}
        helperText={errors.name?.message as string}
        fullWidth
        margin="normal"
      />
    </Box>
  );
}

export function DetailsStep() {
  const {
    register,
    formState: { errors },
  } = useFormContext();
  return (
    <Box>
      <TextField
        label="Description"
        {...register("description")}
        error={!!errors.description}
        helperText={errors.description?.message as string}
        fullWidth
        margin="normal"
      />
    </Box>
  );
}

export function ReviewStep() {
  const { getValues } = useFormContext();
  const values = getValues();
  return (
    <Box>
      <pre>{JSON.stringify(values, null, 2)}</pre>
    </Box>
  );
}
