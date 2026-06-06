import z from "zod";

export const storeSchema = z.object({
	name: z.string(),

	description: z.string().optional(),
	logo: z.string().optional(),
});
