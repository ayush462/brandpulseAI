import { z } from "zod";

export const competitorSchema = z.object({

  name: z
    .string()
    .trim()
    .min(2, "Name must contain at least 2 characters")
    .max(150, "Name cannot exceed 150 characters"),

  website: z
    .string()
    .trim()
    .refine((value) => {

      if (!value) return true;

      try {
        const url = new URL(
          /^https?:\/\//i.test(value)
            ? value
            : `https://${value}`
        );

        return (
          ["http:", "https:"].includes(url.protocol) &&
          url.hostname.includes(".") &&
          !/\s/.test(value)
        );

      } catch {
        return false;
      }

    }, "Enter a valid website URL"),

  description: z
    .string()
    .trim()
    .max(1000, "Description cannot exceed 1000 characters"),

});