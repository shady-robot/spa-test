import { z } from "zod";

export const basicInfoSchema = z.object({
  name: z.string().min(1, "Name is required"),
});

export const detailsSchema = z.object({
  description: z.string().min(1, "Description is required"),
});

export const fullSchema = basicInfoSchema.merge(detailsSchema);

export type FormData = z.infer<typeof fullSchema>;
