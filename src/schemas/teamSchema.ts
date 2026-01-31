import { z } from "zod";

export const teamSchema = z.object({
    name: z.string("El campo solo acepta string").min(2)
})

export type  Team = z.infer<typeof teamSchema>