import { z } from "zod";

export const heroSchema = z.object({
  name: z.string({
    error: (iss) =>
      iss.input === undefined
        ? "Name is required"
        : "Name must be a string",
  }),
  power: z.string({
    error: (iss) =>
      iss.input === undefined
        ? "Power is required"
        : "Power must be a string",
  }),
  team_id: z.number().int().positive().optional()
});
