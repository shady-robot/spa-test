import React, { useState } from "react";
import {
  Stepper,
  Step,
  StepLabel,
  Button,
  Box,
  Typography,
} from "@mui/material";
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
  const [stepErrors, setStepErrors] = useState<Record<number, string | null>>(
    {}
  );

  const stepSchemas = [basicInfoSchema, detailsSchema];

  const validateStep = async (stepIndex: number) => {
    const schema = stepSchemas[stepIndex];
    if (!schema) return true; // no schema for review step
    const currentData = methods.getValues();
    const result = schema.safeParse(currentData);
    if (!result.success) {
      await methods.trigger(); // show field errors
      // Save the first error message for this step
      const firstError =
        Object.values(result.error.flatten().fieldErrors)[0]?.[0] ||
        "Invalid data";
      setStepErrors((prev) => ({ ...prev, [stepIndex]: firstError }));
      return false;
    }
    setStepErrors((prev) => ({ ...prev, [stepIndex]: null })); // clear errors
    return true;
  };

  const handleNext = async () => {
    if (!(await validateStep(activeStep))) return;
    setActiveStep((prev) => prev + 1);
  };

  const handleBack = () => setActiveStep((prev) => prev - 1);

  const handleStepClick = async (targetStep: number) => {
    if (targetStep === activeStep) return;
    if (targetStep < activeStep) {
      setActiveStep(targetStep);
      return;
    }
    for (let step = activeStep; step < targetStep; step++) {
      if (!(await validateStep(step))) return;
    }
    setActiveStep(targetStep);
  };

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
          {steps.map((label, index) => (
            <Step key={label}>
              <StepLabel
                onClick={() => handleStepClick(index)}
                sx={{ cursor: "pointer" }}
                error={!!stepErrors[index]}
                optional={
                  stepErrors[index] ? (
                    <Typography variant="caption" color="error">
                      {stepErrors[index]}
                    </Typography>
                  ) : undefined
                }
              >
                {label}
              </StepLabel>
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
