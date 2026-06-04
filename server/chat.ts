// import { db } from "@/drizzle/db";
// import { usersTable } from "@/drizzle/schema";
// import { zValidator } from "@hono/zod-validator";
// import { Hono } from "hono";
// import { z } from "zod";

// const chatSchema = z.object({
//   name: z.string(),
//   email: z.string(),
//   address: z.string(),
// });
// const app = new Hono()
// 	.get("/", async (c) => {
// 		const result = await db.select().from(usersTable);
// 		if (result.length === 0) return c.json({ message: "No users found" });
// 		return c.json(result);
// 	})
// 	.post("/", zValidator("json", chatSchema),async (c) => {
        
// 		const { name,email,address} = await c.req.json();
// 		const [data] = await db.insert(usersTable).values({name,email,address}).returning();
// 		return c.json(data, 201);
// 	});

// export default app;
