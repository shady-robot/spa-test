import React, { useState } from "react";
import { Stepper, Step, StepLabel, Button, Box } from "@mui/material";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { basicInfoSchema, detailsSchema, fullSchema } from "./schema";
import type { FormData } from "./schema";
import { BasicInfoStep, DetailsStep, ReviewStep } from "./stepper";

const steps = ["Basic Info", "Details", "Review"];

export default function CreateFormStepper() {
  const methods = useForm<FormData>({
    resolver: zodResolver(fullSchema),
    defaultValues: { name: "", description: "" },
    mode: "onBlur",
  });

  const [activeStep, setActiveStep] = useState(0);

  const stepSchemas = [basicInfoSchema, detailsSchema];

  const handleNext = async () => {
    if (activeStep < stepSchemas.length) {
      const currentSchema = stepSchemas[activeStep];
      const currentData = methods.getValues();
      const result = currentSchema.safeParse(currentData);
      if (!result.success) {
        await methods.trigger(); // show errors
        return;
      }
    }
    setActiveStep((prev) => prev + 1);
  };

  const handleBack = () => setActiveStep((prev) => prev - 1);

  const onSubmit = (data: FormData) => {
    console.log("Final submit", data);
  };

  return (
    <FormProvider {...methods}>
      <Box
        sx={{ width: "100%" }}
        component="form"
        onSubmit={methods.handleSubmit(onSubmit)}
      >
        <Stepper activeStep={activeStep}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        <Box sx={{ mt: 4 }}>
          {activeStep === 0 && <BasicInfoStep />}
          {activeStep === 1 && <DetailsStep />}
          {activeStep === 2 && <ReviewStep />}
        </Box>

        <Box sx={{ mt: 2 }}>
          {activeStep > 0 && <Button onClick={handleBack}>Back</Button>}
          {activeStep < steps.length - 1 ? (
            <Button variant="contained" onClick={handleNext}>
              Next
            </Button>
          ) : (
            <Button type="submit" variant="contained">
              Submit
            </Button>
          )}
        </Box>
      </Box>
    </FormProvider>
  );
}
